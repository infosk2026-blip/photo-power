from __future__ import annotations

import json
import math
import os
from io import BytesIO
from pathlib import Path
from typing import Literal, TypedDict

import cv2
import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from PIL import Image, ImageOps
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas


class Point(TypedDict):
    x: float
    y: float


PdfUnit = Literal["px", "mm", "cm", "in"]
OutputFormat = Literal["png", "jpg", "jpeg", "pdf"]
MergeDir = Literal["vertical", "horizontal"]
MergeBg = Literal["white", "transparent"]
MergePage = Literal["a4", "a4sheet", "none"]
PdfMode = Literal["stitched", "pages"]

app = FastAPI(title="PhotoPower API")
_AI_FACE_ENHANCER = None
_REMBG_SESSIONS: dict[str, object] = {}

_allowed = os.getenv("ALLOWED_ORIGINS", "*")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in _allowed.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> JSONResponse:
    return JSONResponse({"status": "ok"})

def _order_points_px(pts: np.ndarray) -> list[Point]:
    p = pts.astype(np.float32)
    s = p.sum(axis=1)
    d = p[:, 1] - p[:, 0]
    tl = p[int(np.argmin(s))]
    br = p[int(np.argmax(s))]
    tr = p[int(np.argmin(d))]
    bl = p[int(np.argmax(d))]
    return [
        {"x": float(tl[0]), "y": float(tl[1])},
        {"x": float(tr[0]), "y": float(tr[1])},
        {"x": float(br[0]), "y": float(br[1])},
        {"x": float(bl[0]), "y": float(bl[1])},
    ]


def _detect_doc_quad_px(cv_bgr: np.ndarray) -> list[Point] | None:
    if cv_bgr.ndim != 3:
        return None
    gray = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2GRAY)
    gray = cv2.GaussianBlur(gray, (5, 5), 0)
    edges = cv2.Canny(gray, 40, 140)
    edges = cv2.dilate(edges, np.ones((3, 3), dtype=np.uint8), iterations=2)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return None
    cnt = max(contours, key=cv2.contourArea)
    peri = cv2.arcLength(cnt, True)
    approx = cv2.approxPolyDP(cnt, 0.02 * peri, True)
    if approx is not None and len(approx) == 4:
        pts = approx.reshape(4, 2)
        return _order_points_px(pts)
    rect = cv2.minAreaRect(cnt)
    box = cv2.boxPoints(rect)
    return _order_points_px(box)
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def index() -> FileResponse:
    return FileResponse("static/index.html")


def _order_points(pts: np.ndarray) -> np.ndarray:
    s = pts.sum(axis=1)
    diff = np.diff(pts, axis=1)

    tl = pts[np.argmin(s)]
    br = pts[np.argmax(s)]
    tr = pts[np.argmin(diff)]
    bl = pts[np.argmax(diff)]

    return np.array([tl, tr, br, bl], dtype=np.float32)


def _distance(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.linalg.norm(a - b))


def _unit_to_points(value: float, unit: PdfUnit) -> float:
    if unit == "in":
        return value * 72.0
    if unit == "mm":
        return value * (72.0 / 25.4)
    if unit == "cm":
        return value * (72.0 / 2.54)
    return value * (72.0 / 96.0)

def _cm_to_px(cm: float) -> int:
    return int(round(cm * (96.0 / 2.54)))


def _parse_positive_int(value: str | None) -> int | None:
    if value is None:
        return None
    s = value.strip()
    if not s:
        return None
    try:
        n = int(s)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid integer input")
    if n <= 0:
        raise HTTPException(status_code=400, detail="Value must be > 0")
    return n


def _parse_positive_float(value: str | None) -> float | None:
    if value is None:
        return None
    s = value.strip()
    if not s:
        return None
    try:
        n = float(s)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid number input")
    if n <= 0:
        raise HTTPException(status_code=400, detail="Value must be > 0")
    return n


def _safe_filename(name: str, default_stem: str) -> str:
    n = name.strip()
    if not n:
        n = default_stem
    banned = '<>:"/\\\\|?*'
    for ch in banned:
        n = n.replace(ch, "_")
    n = n.strip(" .")
    return n or default_stem


def _cv_to_pil(img_bgr_or_bgra: np.ndarray) -> Image.Image:
    if img_bgr_or_bgra.ndim != 3:
        raise HTTPException(status_code=400, detail="Invalid image")
    if img_bgr_or_bgra.shape[2] == 3:
        rgb = cv2.cvtColor(img_bgr_or_bgra, cv2.COLOR_BGR2RGB)
        return Image.fromarray(rgb)
    if img_bgr_or_bgra.shape[2] == 4:
        rgba = cv2.cvtColor(img_bgr_or_bgra, cv2.COLOR_BGRA2RGBA)
        return Image.fromarray(rgba)
    raise HTTPException(status_code=400, detail="Invalid image channels")


def _pil_to_cv(pil: Image.Image) -> np.ndarray:
    if pil.mode in ("RGBA", "LA"):
        rgba = np.array(pil.convert("RGBA"))
        return cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGRA)
    rgb = np.array(pil.convert("RGB"))
    return cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)


def _parse_hex_color(value: str | None) -> tuple[int, int, int] | None:
    if value is None:
        return None
    s = value.strip()
    if not s:
        return None
    if s.startswith("#"):
        s = s[1:]
    if len(s) != 6:
        raise HTTPException(status_code=400, detail="Invalid background color (use #RRGGBB)")
    try:
        r = int(s[0:2], 16)
        g = int(s[2:4], 16)
        b = int(s[4:6], 16)
    except ValueError as e:
        raise HTTPException(status_code=400, detail="Invalid background color (use #RRGGBB)") from e
    return (r, g, b)


def _flatten_alpha_color(img: Image.Image, rgb: tuple[int, int, int]) -> Image.Image:
    if img.mode in ("RGBA", "LA"):
        base = Image.new("RGB", img.size, rgb)
        base.paste(img, mask=img.split()[-1])
        return base
    if img.mode != "RGB":
        return img.convert("RGB")
    return img


def _flatten_alpha_white(img: Image.Image) -> Image.Image:
    return _flatten_alpha_color(img, (255, 255, 255))


def _resize_cover(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    tw, th = size
    if tw <= 0 or th <= 0:
        raise HTTPException(status_code=400, detail="Invalid background size")
    src = img
    if src.mode not in ("RGB", "RGBA", "LA"):
        src = src.convert("RGBA")
    w, h = src.size
    if w <= 0 or h <= 0:
        raise HTTPException(status_code=400, detail="Invalid background image size")
    scale = max(float(tw) / float(w), float(th) / float(h))
    nw = max(1, int(math.ceil(float(w) * scale)))
    nh = max(1, int(math.ceil(float(h) * scale)))
    resized = src.resize((nw, nh), resample=Image.Resampling.LANCZOS)
    x0 = max(0, int(round((nw - tw) / 2.0)))
    y0 = max(0, int(round((nh - th) / 2.0)))
    return resized.crop((x0, y0, x0 + tw, y0 + th))


def _apply_bg_mode(
    img: Image.Image,
    bg_mode: str | None,
    bg_color: str | None,
    bg_image: Image.Image | None,
    output_format: OutputFormat,
) -> Image.Image:
    mode = str(bg_mode or "").strip().lower()
    if not mode or mode == "transparent":
        return img.convert("RGBA")

    cutout = img.convert("RGBA")
    if mode == "color":
        rgb = _parse_hex_color(bg_color)
        if rgb is None:
            raise HTTPException(status_code=400, detail="Background color is required")
        return _flatten_alpha_color(cutout, rgb)

    if mode == "image":
        if bg_image is None:
            raise HTTPException(status_code=400, detail="Background image is required")
        bg = _resize_cover(bg_image, cutout.size).convert("RGBA")
        bg.alpha_composite(cutout)
        if output_format in ("jpg", "jpeg", "pdf"):
            return bg.convert("RGB")
        return bg.convert("RGB")

    raise HTTPException(status_code=400, detail="Invalid background mode")


def _remove_bg_signature(img: Image.Image) -> Image.Image:
    src = img.convert("RGB")
    cv_bgr = _pil_to_cv(src)
    gray = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2GRAY)
    gray = cv2.GaussianBlur(gray, (5, 5), 0)
    mask = cv2.adaptiveThreshold(
        gray,
        255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY_INV,
        35,
        10,
    )
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((3, 3), dtype=np.uint8), iterations=1)
    mask = cv2.dilate(mask, np.ones((3, 3), dtype=np.uint8), iterations=1)
    mask = cv2.GaussianBlur(mask, (3, 3), 0)

    ys, xs = np.where(mask > 10)
    if xs.size and ys.size:
        pad = 10
        x0 = max(0, int(xs.min()) - pad)
        y0 = max(0, int(ys.min()) - pad)
        x1 = min(mask.shape[1], int(xs.max()) + pad + 1)
        y1 = min(mask.shape[0], int(ys.max()) + pad + 1)
        cv_bgr = cv_bgr[y0:y1, x0:x1]
        mask = mask[y0:y1, x0:x1]

    rgb = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2RGB)
    rgba = np.dstack([rgb, mask.astype(np.uint8)])
    return Image.fromarray(rgba, mode="RGBA")


def _parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    s = str(value).strip().lower()
    if s in ("1", "true", "yes", "y", "on"):
        return True
    if s in ("0", "false", "no", "n", "off", ""):
        return False
    return default


def _guided_filter(guide: np.ndarray, src: np.ndarray, radius: int, eps: float) -> np.ndarray:
    r = max(1, radius)
    g = guide.astype(np.float32)
    p = src.astype(np.float32)
    ksize = (2 * r + 1, 2 * r + 1)
    mean_I = cv2.blur(g, ksize)
    mean_p = cv2.blur(p, ksize)
    mean_Ip = cv2.blur(g * p, ksize)
    cov_Ip = mean_Ip - mean_I * mean_p
    mean_II = cv2.blur(g * g, ksize)
    var_I = mean_II - mean_I * mean_I
    a = cov_Ip / (var_I + eps)
    b = mean_p - a * mean_I
    return cv2.blur(a, ksize) * g + cv2.blur(b, ksize)


def _enhance_photo_basic(img: Image.Image, strength: float = 0.65) -> Image.Image:
    try:
        s = float(strength)
    except Exception:
        s = 0.65
    if not math.isfinite(s):
        s = 0.65
    strength = max(0.0, min(1.0, s))

    base = _flatten_alpha_white(img).convert("RGB")
    cv_bgr = _pil_to_cv(base)
    gray = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2GRAY)
    gray_eq = cv2.equalizeHist(gray)

    faces = np.array([])
    eye_cascade = None
    try:
        lbp_path = cv2.data.haarcascades + "lbpcascade_frontalface_improved.xml"
        fc = cv2.CascadeClassifier(lbp_path)
        if not fc.empty():
            faces = fc.detectMultiScale(gray_eq, scaleFactor=1.05, minNeighbors=4, minSize=(40, 40))
    except Exception:
        pass
    if not (isinstance(faces, np.ndarray) and faces.size):
        try:
            haar_path = cv2.data.haarcascades + "haarcascade_frontalface_alt2.xml"
            fc2 = cv2.CascadeClassifier(haar_path)
            if not fc2.empty():
                faces = fc2.detectMultiScale(gray_eq, scaleFactor=1.06, minNeighbors=5, minSize=(40, 40))
        except Exception:
            pass
    if not (isinstance(faces, np.ndarray) and faces.size):
        try:
            fc3 = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
            faces = fc3.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(40, 40))
        except Exception:
            faces = np.array([])
    try:
        eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye_tree_eyeglasses.xml")
        if eye_cascade.empty():
            eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye.xml")
    except Exception:
        eye_cascade = None

    def _skin_mask_dual(bgr_roi: np.ndarray) -> np.ndarray:
        ycbcr = cv2.cvtColor(bgr_roi, cv2.COLOR_BGR2YCrCb)
        y_ch, cr, cb = cv2.split(ycbcr)
        hsv = cv2.cvtColor(bgr_roi, cv2.COLOR_BGR2HSV)
        h_ch, s_ch, v_ch = cv2.split(hsv)
        skin_ycbcr = (
            (cr >= 128) & (cr <= 178) &
            (cb >= 72)  & (cb <= 132) &
            (y_ch >= 45)
        ).astype(np.uint8)
        skin_hsv = (
            ((h_ch <= 25) | (h_ch >= 165)) &
            (s_ch >= 25) & (s_ch <= 200) &
            (v_ch >= 50)
        ).astype(np.uint8)
        skin = np.clip(skin_ycbcr.astype(np.int16) + skin_hsv.astype(np.int16), 0, 1).astype(np.uint8) * 255
        k = max(3, (bgr_roi.shape[0] // 16) | 1)
        skin = cv2.morphologyEx(skin, cv2.MORPH_CLOSE, np.ones((k, k), np.uint8))
        skin = cv2.morphologyEx(skin, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        skin = cv2.GaussianBlur(skin.astype(np.float32), (0, 0), sigmaX=float(k) * 0.5)
        return np.clip(skin / 255.0, 0.0, 1.0).astype(np.float32)

    def _remove_blemishes(roi_f: np.ndarray, skin: np.ndarray) -> np.ndarray:
        roi_u8 = np.clip(roi_f, 0, 255).astype(np.uint8)
        lab = cv2.cvtColor(roi_u8, cv2.COLOR_BGR2LAB)
        l_ch = lab[:, :, 0].astype(np.float32)
        r = max(21, int(roi_f.shape[0] * 0.13) | 1)
        if r % 2 == 0:
            r += 1
        local_mean = cv2.GaussianBlur(l_ch, (r, r), 0)
        diff = local_mean - l_ch
        blemish = np.clip((diff - 6.0) / 16.0, 0.0, 1.0) * (skin > 0.22).astype(np.float32)
        inpaint_mask = (blemish > 0.35).astype(np.uint8) * 255
        if inpaint_mask.sum() > 0:
            inpainted = cv2.inpaint(roi_u8, inpaint_mask, 5, cv2.INPAINT_TELEA).astype(np.float32)
            m = blemish[:, :, None]
            return roi_f * (1.0 - m) + inpainted * m
        return roi_f

    def _smooth_skin_guided(roi_f: np.ndarray, skin: np.ndarray) -> np.ndarray:
        roi_u8 = np.clip(roi_f, 0, 255).astype(np.uint8)
        gray_roi = cv2.cvtColor(roi_u8, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
        r = max(6, int(roi_f.shape[0] * 0.06))
        eps = 0.01 + 0.03 * (1.0 - strength)
        channels = []
        for c in range(3):
            ch = roi_f[:, :, c] / 255.0
            smooth = _guided_filter(gray_roi, ch, r, eps)
            detail = ch - smooth
            detail_reduced = detail * (0.30 + 0.25 * (1.0 - strength))
            out_ch = np.clip(smooth + detail_reduced, 0.0, 1.0) * 255.0
            channels.append(out_ch)
        smoothed = np.stack(channels, axis=2)
        m = skin[:, :, None] * (0.78 + 0.18 * strength)
        return roi_f * (1.0 - m) + smoothed * m

    def _lighten_and_grade(roi_f: np.ndarray) -> np.ndarray:
        lab = cv2.cvtColor(np.clip(roi_f, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB)
        l_ch, a_ch, b_ch = cv2.split(lab)
        l_f = l_ch.astype(np.float32)
        l_f = l_f + (128.0 - l_f) * 0.06 * strength
        t = np.linspace(0, 255, 256, dtype=np.float32)
        s = strength * 0.18
        lut = np.clip(t + s * (t * (255.0 - t) / 128.0), 0, 255).astype(np.uint8)
        l_f = lut[np.clip(l_f, 0, 255).astype(np.uint8)].astype(np.float32)
        clahe = cv2.createCLAHE(clipLimit=1.2 + 1.2 * strength, tileGridSize=(6, 6))
        l_f = clahe.apply(np.clip(l_f, 0, 255).astype(np.uint8)).astype(np.float32)
        result = cv2.cvtColor(cv2.merge((
            np.clip(l_f, 0, 255).astype(np.uint8), a_ch, b_ch
        )), cv2.COLOR_LAB2BGR).astype(np.float32)
        result[:, :, 2] = np.clip(result[:, :, 2] + 6.0 * strength, 0, 255)
        result[:, :, 1] = np.clip(result[:, :, 1] + 2.5 * strength, 0, 255)
        result[:, :, 0] = np.clip(result[:, :, 0] - 3.5 * strength, 0, 255)
        return result

    def _brighten_eyes(roi_f: np.ndarray, roi_gray: np.ndarray) -> np.ndarray:
        if eye_cascade is None or eye_cascade.empty():
            return roi_f
        try:
            eyes = eye_cascade.detectMultiScale(roi_gray, scaleFactor=1.07, minNeighbors=4, minSize=(12, 12))
        except Exception:
            return roi_f
        result = roi_f.copy()
        for (ex, ey, ew, eh) in eyes:
            eye_roi = result[ey:ey + eh, ex:ex + ew]
            if eye_roi.size == 0:
                continue
            hsv = cv2.cvtColor(np.clip(eye_roi, 0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV)
            sclera = ((hsv[:, :, 1] < 50) & (hsv[:, :, 2] > 90)).astype(np.float32)
            sclera = cv2.GaussianBlur(sclera, (3, 3), 0)
            gray_eye = cv2.cvtColor(np.clip(eye_roi, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
            eye_f = eye_roi.astype(np.float32)
            for c in range(3):
                ch = eye_f[:, :, c] / 255.0
                smooth_ch = _guided_filter(gray_eye, ch, max(2, ew // 6), 0.005)
                detail_ch = ch - smooth_ch
                eye_f[:, :, c] = np.clip((smooth_ch + detail_ch * 1.6) * 255.0, 0, 255)
            eye_f += sclera[:, :, None] * 22.0 * strength
            result[ey:ey + eh, ex:ex + ew] = np.clip(eye_f, 0, 255)
        return result

    def _selective_sharpen(roi_f: np.ndarray, skin: np.ndarray) -> np.ndarray:
        roi_u8 = np.clip(roi_f, 0, 255).astype(np.uint8)
        gray_roi = cv2.cvtColor(roi_u8, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
        r = max(4, int(roi_f.shape[0] * 0.04))
        sharpened = np.zeros_like(roi_f)
        for c in range(3):
            ch = roi_f[:, :, c] / 255.0
            smooth = _guided_filter(gray_roi, ch, r, 0.005)
            detail = ch - smooth
            sharpened[:, :, c] = np.clip((smooth + detail * (1.0 + 0.8 * strength)) * 255.0, 0, 255)
        inv_skin = 1.0 - skin[:, :, None] * 0.9
        return roi_f * (1.0 - inv_skin) + sharpened * inv_skin

    def _enhance_face_roi(roi_bgr: np.ndarray, roi_gray: np.ndarray) -> np.ndarray:
        roi_f = roi_bgr.astype(np.float32)
        skin = _skin_mask_dual(roi_bgr)
        roi_f = _lighten_and_grade(roi_f)
        roi_f = _remove_blemishes(roi_f, skin)
        roi_f = _smooth_skin_guided(roi_f, skin)
        roi_f = _brighten_eyes(roi_f, roi_gray)
        roi_f = _selective_sharpen(roi_f, skin)
        return np.clip(roi_f, 0, 255).astype(np.uint8)

    if isinstance(faces, np.ndarray) and faces.size:
        out = cv_bgr.copy()
        h_full, w_full = out.shape[0], out.shape[1]
        for (x, y, w, h) in faces:
            pad = int(round(0.24 * max(w, h)))
            x0 = max(0, x - pad)
            y0 = max(0, y - pad)
            x1 = min(w_full, x + w + pad)
            y1 = min(h_full, y + h + pad)
            roi = out[y0:y1, x0:x1]
            roi_gray_crop = gray[y0:y1, x0:x1]
            if roi.size == 0:
                continue
            enh = _enhance_face_roi(roi, roi_gray_crop)
            mh, mw = roi.shape[0], roi.shape[1]
            cx, cy = mw / 2.0, mh / 2.0
            rx, ry = max(1.0, mw * 0.50), max(1.0, mh * 0.58)
            yy, xx = np.ogrid[:mh, :mw]
            ell = ((xx - cx) ** 2) / (rx ** 2) + ((yy - cy) ** 2) / (ry ** 2)
            blend = np.clip(1.25 - ell, 0.0, 1.0)
            blend = cv2.GaussianBlur(blend, (0, 0), sigmaX=float(max(mw, mh)) * 0.10)
            blend = np.clip(blend, 0.0, 1.0)[:, :, None]
            merged = (roi.astype(np.float32) * (1.0 - blend) + enh.astype(np.float32) * blend).astype(np.uint8)
            out[y0:y1, x0:x1] = merged
        return _cv_to_pil(out)

    lab = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2LAB)
    l_ch, a_ch, b_ch = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=1.4 + 1.6 * strength, tileGridSize=(8, 8))
    l2 = clahe.apply(l_ch)
    bgr2 = cv2.cvtColor(cv2.merge((l2, a_ch, b_ch)), cv2.COLOR_LAB2BGR)
    gray_guide = cv2.cvtColor(bgr2, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
    channels = []
    for c in range(3):
        ch = bgr2[:, :, c].astype(np.float32) / 255.0
        smooth = _guided_filter(gray_guide, ch, 8, 0.02)
        detail = ch - smooth
        channels.append(np.clip((smooth + detail * (1.0 + 0.7 * strength)) * 255.0, 0, 255).astype(np.uint8))
    return _cv_to_pil(np.stack(channels, axis=2))


def _get_ai_face_enhancer():
    global _AI_FACE_ENHANCER
    if _AI_FACE_ENHANCER is not None:
        return _AI_FACE_ENHANCER

    try:
        from basicsr.archs.rrdbnet_arch import RRDBNet
        from basicsr.utils.download_util import load_file_from_url
        from gfpgan import GFPGANer
        from realesrgan import RealESRGANer
    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail="AI enhancer not installed. Install: torch, torchvision, basicsr, facexlib, gfpgan, realesrgan",
        ) from e

    weights_dir = Path(__file__).resolve().parent / "weights"
    weights_dir.mkdir(parents=True, exist_ok=True)

    rrdbnet = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)
    realesrgan_url = "https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth"
    realesrgan_path = load_file_from_url(
        url=realesrgan_url,
        model_dir=str(weights_dir),
        progress=False,
        file_name="RealESRGAN_x4plus.pth",
    )
    upsampler = RealESRGANer(scale=4, model_path=realesrgan_path, model=rrdbnet, tile=0, tile_pad=10, pre_pad=0, half=False)

    gfpgan_url = "https://github.com/TencentARC/GFPGAN/releases/download/v1.3.4/GFPGANv1.4.pth"
    gfpgan_path = load_file_from_url(
        url=gfpgan_url,
        model_dir=str(weights_dir),
        progress=False,
        file_name="GFPGANv1.4.pth",
    )
    _AI_FACE_ENHANCER = GFPGANer(model_path=gfpgan_path, upscale=2, arch="clean", channel_multiplier=2, bg_upsampler=upsampler)
    return _AI_FACE_ENHANCER


def _enhance_photo(img: Image.Image) -> Image.Image:
    try:
        enhancer = _get_ai_face_enhancer()
    except HTTPException as e:
        if e.status_code == 503:
            return _enhance_photo_basic(img)
        raise

    base = _flatten_alpha_white(img).convert("RGB")
    cv_bgr = _pil_to_cv(base)
    try:
        _, _, out_bgr = enhancer.enhance(cv_bgr, has_aligned=False, only_center_face=False, paste_back=True)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"AI face enhancement failed: {e}") from e
    return _cv_to_pil(out_bgr)


def _get_rembg_session(model_name: str):
    global _REMBG_SESSIONS
    key = (model_name or "").strip().lower() or "u2net"
    if key in _REMBG_SESSIONS:
        return _REMBG_SESSIONS[key]
    try:
        from rembg import new_session
    except Exception as e:
        raise HTTPException(status_code=503, detail="Background remover not installed. Install: rembg, onnxruntime") from e
    sess = new_session(key)
    _REMBG_SESSIONS[key] = sess
    return sess


def _refine_cutout_rgba(img: Image.Image) -> Image.Image:
    rgba = img.convert("RGBA")
    arr = np.array(rgba)
    if arr.ndim != 3 or arr.shape[2] != 4:
        return rgba
    rgb = arr[:, :, :3]
    a = arr[:, :, 3].astype(np.float32)

    a_u8 = np.clip(a, 0, 255).astype(np.uint8)
    k_close = np.ones((7, 7), dtype=np.uint8)
    k_open = np.ones((3, 3), dtype=np.uint8)
    a_u8 = cv2.morphologyEx(a_u8, cv2.MORPH_CLOSE, k_close, iterations=2)
    a_u8 = cv2.morphologyEx(a_u8, cv2.MORPH_OPEN, k_open, iterations=1)

    k_tri = np.ones((17, 17), dtype=np.uint8)
    fg_sure = cv2.erode(a_u8, k_tri, iterations=2)
    bg_dilated = cv2.dilate(a_u8, k_tri, iterations=2)
    uncertain = ((fg_sure < 255) & (bg_dilated > 0)).astype(np.float32)

    gray_guide = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY).astype(np.float32) / 255.0
    a_norm = a_u8.astype(np.float32) / 255.0
    a_fine = _guided_filter(gray_guide, a_norm, radius=4, eps=1e-5)
    a_broad = _guided_filter(gray_guide, a_norm, radius=14, eps=1e-4)
    a_refined = np.clip(a_fine * 0.65 + a_broad * 0.35, 0.0, 1.0)

    hard_fg = (a_u8 > 246).astype(np.float32)
    hard_bg = (a_u8 < 9).astype(np.float32)
    soft = np.clip(1.0 - hard_fg - hard_bg, 0.0, 1.0)
    a_final = hard_fg + soft * a_refined
    arr[:, :, 3] = np.clip(a_final * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, mode="RGBA")


def _remove_bg_photo_refined(
    img: Image.Image,
    fg_scribble_gray: np.ndarray | None,
    bg_scribble_gray: np.ndarray | None,
    quality: str | None = None,
) -> Image.Image:
    base_rgb = _flatten_alpha_white(img).convert("RGB")
    cv_bgr = _pil_to_cv(base_rgb)
    h, w = cv_bgr.shape[0], cv_bgr.shape[1]
    if w <= 2 or h <= 2:
        raise HTTPException(status_code=400, detail="Invalid image size")

    initial = _remove_bg_photo(base_rgb, quality=quality).convert("RGBA")
    alpha = np.array(initial.split()[-1].convert("L"))

    mask = np.full((h, w), cv2.GC_BGD, dtype=np.uint8)
    mask[alpha >= 200] = cv2.GC_FGD
    mask[(alpha >= 40) & (alpha < 200)] = cv2.GC_PR_FGD

    if fg_scribble_gray is not None:
        if fg_scribble_gray.shape[0] != h or fg_scribble_gray.shape[1] != w:
            raise HTTPException(status_code=400, detail="Foreground scribble size mismatch")
        mask[fg_scribble_gray > 10] = cv2.GC_FGD
    if bg_scribble_gray is not None:
        if bg_scribble_gray.shape[0] != h or bg_scribble_gray.shape[1] != w:
            raise HTTPException(status_code=400, detail="Background scribble size mismatch")
        mask[bg_scribble_gray > 10] = cv2.GC_BGD

    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    try:
        cv2.grabCut(cv_bgr, mask, None, bgd, fgd, 5, cv2.GC_INIT_WITH_MASK)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Background refinement failed: {e}") from e

    keep = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), dtype=np.uint8), iterations=1)
    keep = cv2.GaussianBlur(keep, (0, 0), sigmaX=0.9)

    rgb = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2RGB)
    rgba = np.dstack([rgb, keep])
    return _refine_cutout_rgba(Image.fromarray(rgba, mode="RGBA"))


def _remove_bg_photo_ai(img: Image.Image, quality: str | None = None) -> Image.Image:
    try:
        from rembg import remove
    except Exception as e:
        raise HTTPException(status_code=503, detail="Background remover not installed. Install: rembg, onnxruntime") from e

    q = str(quality or "").strip().lower() or "hq"

    if q in ("portrait",):
        model_chain = ["birefnet-portrait", "birefnet-general", "isnet-general-use", "u2net"]
    elif q in ("fast",):
        model_chain = ["u2net"]
    else:
        model_chain = ["birefnet-general", "birefnet-portrait", "isnet-general-use", "u2net"]

    session = None
    for _m in model_chain:
        try:
            session = _get_rembg_session(_m)
            if session is not None:
                break
        except Exception:
            continue
    if session is None:
        raise HTTPException(status_code=503, detail="No background removal model available")

    src = img.convert("RGBA")
    orig_w, orig_h = src.size

    max_side = 1024
    scale = 1.0
    if max(orig_w, orig_h) > max_side:
        scale = max_side / max(orig_w, orig_h)
        proc_w = max(1, int(orig_w * scale))
        proc_h = max(1, int(orig_h * scale))
        src_proc = src.resize((proc_w, proc_h), Image.LANCZOS)
    else:
        src_proc = src

    buf = BytesIO()
    src_proc.save(buf, format="PNG")
    raw = buf.getvalue()

    out_bytes = None
    if q not in ("fast",):
        try:
            out_bytes = remove(
                raw,
                session=session,
                alpha_matting=True,
                alpha_matting_foreground_threshold=240,
                alpha_matting_background_threshold=15,
                alpha_matting_erode_size=8,
            )
        except Exception:
            out_bytes = None

    if out_bytes is None:
        try:
            out_bytes = remove(raw, session=session)
        except Exception as e:
            raise HTTPException(status_code=422, detail=f"Background removal failed: {e}") from e

    try:
        out = Image.open(BytesIO(out_bytes)).convert("RGBA")
        out.load()
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Background removal output error: {e}") from e

    if scale < 1.0:
        out = out.resize((orig_w, orig_h), Image.LANCZOS)

    return _refine_cutout_rgba(out)


def _remove_bg_photo_grabcut(img: Image.Image) -> Image.Image:
    base = _flatten_alpha_white(img).convert("RGB")
    cv_bgr = _pil_to_cv(base)
    h, w = cv_bgr.shape[0], cv_bgr.shape[1]
    if w <= 2 or h <= 2:
        raise HTTPException(status_code=400, detail="Invalid image size")

    rect = (
        int(round(0.06 * w)),
        int(round(0.06 * h)),
        max(2, int(round(0.88 * w))),
        max(2, int(round(0.88 * h))),
    )
    mask = np.zeros((h, w), np.uint8)
    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    try:
        cv2.grabCut(cv_bgr, mask, rect, bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Background removal failed: {e}") from e

    keep = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), dtype=np.uint8), iterations=1)
    keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, np.ones((3, 3), dtype=np.uint8), iterations=1)
    keep = cv2.GaussianBlur(keep, (0, 0), sigmaX=1.2)

    cv_bgra = cv2.cvtColor(cv_bgr, cv2.COLOR_BGR2BGRA)
    cv_bgra[:, :, 3] = keep
    return _cv_to_pil(cv_bgra)


def _remove_bg_photo(img: Image.Image, quality: str | None = None) -> Image.Image:
    try:
        return _remove_bg_photo_ai(img, quality=quality)
    except HTTPException as e:
        if e.status_code == 503:
            return _remove_bg_photo_grabcut(img)
        raise


def _encode_jpeg(img: Image.Image, quality: int) -> bytes:
    out = BytesIO()
    q = max(5, min(95, int(quality)))
    img = _flatten_alpha_white(img).convert("RGB")
    img.save(out, format="JPEG", quality=q, optimize=True, progressive=True)
    return out.getvalue()


def _encode_png(img: Image.Image, colors: int | None) -> bytes:
    out = BytesIO()
    if colors is None:
        src = img.convert("RGBA") if img.mode not in ("RGB", "RGBA") else img
        src.save(out, format="PNG", optimize=True, compress_level=9)
        return out.getvalue()

    src = _flatten_alpha_white(img).convert("RGB")
    pal = src.quantize(colors=max(2, min(256, int(colors))))
    pal.save(out, format="PNG", optimize=True, compress_level=9)
    return out.getvalue()


def _best_under_target(candidates: list[bytes], target_bytes: int) -> bytes | None:
    under = [b for b in candidates if len(b) <= target_bytes]
    if not under:
        return None
    return max(under, key=len)


def _downscale(img: Image.Image, scale: float) -> Image.Image | None:
    if not (math.isfinite(scale) and scale > 0):
        return None
    w, h = img.size
    nw = max(32, int(round(w * scale)))
    nh = max(32, int(round(h * scale)))
    if nw >= w and nh >= h:
        return None
    if nw == w and nh == h:
        return None
    return img.resize((nw, nh), resample=Image.Resampling.LANCZOS)


def _fit_jpeg(img: Image.Image, target_bytes: int) -> bytes:
    def search_quality(src: Image.Image) -> tuple[bytes, bool]:
        lo, hi = 5, 95
        candidates: list[bytes] = []
        for _ in range(9):
            if lo > hi:
                break
            mid = (lo + hi) // 2
            b = _encode_jpeg(src, mid)
            candidates.append(b)
            if len(b) > target_bytes:
                hi = mid - 1
            else:
                lo = mid + 1
        best = _best_under_target(candidates, target_bytes)
        if best is not None:
            return best, True
        return min(candidates, key=len), False

    b0, ok0 = search_quality(img)
    if ok0:
        return b0

    scale = 0.92
    curr = img
    for _ in range(14):
        nxt = _downscale(curr, scale)
        if nxt is None:
            break
        curr = nxt
        b, ok = search_quality(curr)
        if ok:
            return b
        scale *= 0.86

    return b0


def _fit_png(img: Image.Image, target_bytes: int) -> bytes:
    def search_palette(src: Image.Image) -> tuple[bytes, bool]:
        candidates: list[bytes] = []
        candidates.append(_encode_png(src, None))
        for colors in (256, 192, 128, 96, 64, 48, 32, 24, 16, 12, 8, 4):
            candidates.append(_encode_png(src, colors))
        best = _best_under_target(candidates, target_bytes)
        if best is not None:
            return best, True
        return min(candidates, key=len), False

    b0, ok0 = search_palette(img)
    if ok0:
        return b0

    scale = 0.92
    curr = img
    for _ in range(14):
        nxt = _downscale(curr, scale)
        if nxt is None:
            break
        curr = nxt
        b, ok = search_palette(curr)
        if ok:
            return b
        scale *= 0.86

    return b0


def _save_raster(
    img: Image.Image,
    fmt: OutputFormat,
    quality: int,
    target_kb: int | None,
) -> tuple[bytes, str]:
    if target_kb is not None:
        target_bytes = int(target_kb * 1024)
        if fmt in ("jpg", "jpeg"):
            return _fit_jpeg(img, target_bytes), "image/jpeg"
        if fmt == "png":
            return _fit_png(img, target_bytes), "image/png"
        raise HTTPException(status_code=400, detail="Unsupported raster format")

    if fmt in ("jpg", "jpeg"):
        return _encode_jpeg(img, quality), "image/jpeg"

    if fmt == "png":
        return _encode_png(img, None), "image/png"

    raise HTTPException(status_code=400, detail="Unsupported raster format")


def _save_pdf(
    img: Image.Image,
    page_w: float,
    page_h: float,
    unit: PdfUnit,
) -> bytes:
    page_w_pt = _unit_to_points(page_w, unit)
    page_h_pt = _unit_to_points(page_h, unit)
    if not (math.isfinite(page_w_pt) and math.isfinite(page_h_pt)):
        raise HTTPException(status_code=400, detail="Invalid PDF size")

    page_w_pt = max(72.0, min(page_w_pt, 72.0 * 200.0))
    page_h_pt = max(72.0, min(page_h_pt, 72.0 * 200.0))

    if img.mode in ("RGBA", "LA"):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    else:
        img = img.convert("RGB")

    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(page_w_pt, page_h_pt))

    iw, ih = img.size
    scale = min(page_w_pt / float(iw), page_h_pt / float(ih))
    dw = float(iw) * scale
    dh = float(ih) * scale
    dx = (page_w_pt - dw) / 2.0
    dy = (page_h_pt - dh) / 2.0

    c.drawImage(ImageReader(img), dx, dy, width=dw, height=dh)
    c.showPage()
    c.save()
    return buf.getvalue()


def _save_pdf_with_jpeg(
    img: Image.Image,
    page_w: float,
    page_h: float,
    unit: PdfUnit,
    jpeg_quality: int,
) -> bytes:
    page_w_pt = _unit_to_points(page_w, unit)
    page_h_pt = _unit_to_points(page_h, unit)
    if not (math.isfinite(page_w_pt) and math.isfinite(page_h_pt)):
        raise HTTPException(status_code=400, detail="Invalid PDF size")

    page_w_pt = max(72.0, min(page_w_pt, 72.0 * 200.0))
    page_h_pt = max(72.0, min(page_h_pt, 72.0 * 200.0))

    jpeg_bytes = _encode_jpeg(img, jpeg_quality)

    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(page_w_pt, page_h_pt))

    iw, ih = img.size
    scale = min(page_w_pt / float(iw), page_h_pt / float(ih))
    dw = float(iw) * scale
    dh = float(ih) * scale
    dx = (page_w_pt - dw) / 2.0
    dy = (page_h_pt - dh) / 2.0

    c.drawImage(ImageReader(BytesIO(jpeg_bytes)), dx, dy, width=dw, height=dh)
    c.showPage()
    c.save()
    return buf.getvalue()


def _fit_pdf(img: Image.Image, page_w: float, page_h: float, unit: PdfUnit, target_bytes: int) -> bytes:
    def search_quality(src: Image.Image) -> tuple[bytes, bool]:
        lo, hi = 5, 95
        candidates: list[bytes] = []
        for _ in range(9):
            if lo > hi:
                break
            mid = (lo + hi) // 2
            b = _save_pdf_with_jpeg(src, page_w, page_h, unit, mid)
            candidates.append(b)
            if len(b) > target_bytes:
                hi = mid - 1
            else:
                lo = mid + 1
        best = _best_under_target(candidates, target_bytes)
        if best is not None:
            return best, True
        return min(candidates, key=len), False

    b0, ok0 = search_quality(img)
    if ok0:
        return b0

    scale = 0.92
    curr = img
    for _ in range(14):
        nxt = _downscale(curr, scale)
        if nxt is None:
            break
        curr = nxt
        b, ok = search_quality(curr)
        if ok:
            return b
        scale *= 0.86

    return b0


def _pad_to_exact_size(data: bytes, fmt: OutputFormat, target_bytes: int) -> bytes:
    if target_bytes <= 0:
        raise HTTPException(status_code=400, detail="Invalid target size")
    if len(data) > target_bytes:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot reach {target_bytes} bytes even after adjusting quality and dimensions. Current output is {len(data)} bytes.",
        )
    if len(data) == target_bytes:
        return data

    pad_len = target_bytes - len(data)
    if fmt == "pdf":
        if pad_len < 3:
            return data + (b" " * pad_len)
        return data + b"\n%" + (b"0" * (pad_len - 2))
    return data + (b"\0" * pad_len)


def _warp_cv(cv_img: np.ndarray, pts_list: list[Point]) -> np.ndarray:
    h, w = cv_img.shape[0], cv_img.shape[1]
    pts = np.array([[p["x"], p["y"]] for p in pts_list], dtype=np.float32)
    pts[:, 0] = np.clip(pts[:, 0], 0.0, float(w - 1))
    pts[:, 1] = np.clip(pts[:, 1], 0.0, float(h - 1))
    ordered = _order_points(pts)

    tl, tr, br, bl = ordered
    width_a = _distance(br, bl)
    width_b = _distance(tr, tl)
    height_a = _distance(tr, br)
    height_b = _distance(tl, bl)

    dst_w = max(1, int(round(max(width_a, width_b))))
    dst_h = max(1, int(round(max(height_a, height_b))))

    dst = np.array(
        [
            [0.0, 0.0],
            [float(dst_w - 1), 0.0],
            [float(dst_w - 1), float(dst_h - 1)],
            [0.0, float(dst_h - 1)],
        ],
        dtype=np.float32,
    )

    m = cv2.getPerspectiveTransform(ordered, dst)
    return cv2.warpPerspective(cv_img, m, (dst_w, dst_h), flags=cv2.INTER_CUBIC)


def _save_pdf_pages(images: list[Image.Image], page_w_pt: float, page_h_pt: float) -> bytes:
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(page_w_pt, page_h_pt))
    for im in images:
        if im.mode in ("RGBA", "LA"):
            im = _flatten_alpha_white(im).convert("RGB")
        else:
            im = im.convert("RGB")
        c.drawImage(ImageReader(im), 0.0, 0.0, width=page_w_pt, height=page_h_pt)
        c.showPage()
    c.save()
    return buf.getvalue()


def _pad_to_same_size(images: list[Image.Image], mode: str, fill: tuple[int, int, int, int] | tuple[int, int, int]) -> list[Image.Image]:
    if not images:
        return []
    ws = [im.size[0] for im in images]
    hs = [im.size[1] for im in images]
    tw = max(ws)
    th = max(hs)
    out: list[Image.Image] = []
    for im in images:
        base = Image.new(mode, (tw, th), fill)
        x = int((tw - im.size[0]) // 2)
        y = int((th - im.size[1]) // 2)
        if mode == "RGBA":
            base.paste(im, (x, y), im.split()[-1] if im.mode in ("RGBA", "LA") else None)
        else:
            base.paste(im, (x, y))
        out.append(base)
    return out


@app.post("/api/process")
async def process(
    image: UploadFile = File(...),
    points_json: str = Form(...),
    enhance_face: str | None = Form("0"),
    remove_bg: str | None = Form("0"),
    remove_bg_quality: str | None = Form("hq"),
    fg_scribble: UploadFile | None = File(None),
    bg_scribble: UploadFile | None = File(None),
    bg_mode: str | None = Form(""),
    bg_color: str | None = Form(None),
    bg_image: UploadFile | None = File(None),
    output_format: OutputFormat = Form(...),
    output_name: str = Form(""),
    resize_width: str | None = Form(None),
    resize_height: str | None = Form(None),
    jpeg_quality: str = Form("85"),
    target_kb: str | None = Form(None),
    pdf_width: str | None = Form(None),
    pdf_height: str | None = Form(None),
    pdf_unit: PdfUnit = Form("px"),
) -> Response:
    data = await image.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file")

    try:
        pil = Image.open(BytesIO(data))
        pil.load()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unsupported image: {e}") from e

    try:
        points_raw = json.loads(points_json)
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=400, detail="Invalid points JSON") from e

    if not isinstance(points_raw, list) or len(points_raw) != 4:
        raise HTTPException(status_code=400, detail="Exactly 4 points are required")

    pts_list: list[Point] = []
    for p in points_raw:
        if not isinstance(p, dict) or "x" not in p or "y" not in p:
            raise HTTPException(status_code=400, detail="Invalid point format")
        try:
            x = float(p["x"])
            y = float(p["y"])
        except Exception as e:
            raise HTTPException(status_code=400, detail="Invalid point values") from e
        pts_list.append({"x": x, "y": y})

    fg_gray = None
    bg_gray = None
    if fg_scribble is not None:
        fg_data = await fg_scribble.read()
        if fg_data:
            try:
                fg_pil = Image.open(BytesIO(fg_data))
                fg_pil.load()
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Unsupported foreground scribble: {e}") from e
            if fg_pil.size != pil.size:
                raise HTTPException(status_code=400, detail="Foreground scribble size mismatch")
            fg_gray = np.array(fg_pil.convert("L"))
    if bg_scribble is not None:
        bg_data = await bg_scribble.read()
        if bg_data:
            try:
                bg_pil = Image.open(BytesIO(bg_data))
                bg_pil.load()
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Unsupported background scribble: {e}") from e
            if bg_pil.size != pil.size:
                raise HTTPException(status_code=400, detail="Background scribble size mismatch")
            bg_gray = np.array(bg_pil.convert("L"))

    cv_img = _pil_to_cv(pil)
    warped = _warp_cv(cv_img, pts_list)
    warped_fg = None
    warped_bg = None
    if fg_gray is not None:
        cv_fg = cv2.cvtColor(fg_gray, cv2.COLOR_GRAY2BGR)
        warped_fg = _warp_cv(cv_fg, pts_list)[:, :, 0]
    if bg_gray is not None:
        cv_bg = cv2.cvtColor(bg_gray, cv2.COLOR_GRAY2BGR)
        warped_bg = _warp_cv(cv_bg, pts_list)[:, :, 0]

    out_w = _parse_positive_int(resize_width)
    out_h = _parse_positive_int(resize_height)
    if out_w is not None or out_h is not None:
        if out_w is None or out_h is None:
            raise HTTPException(status_code=400, detail="Resize requires both width and height")
        warped = cv2.resize(warped, (out_w, out_h), interpolation=cv2.INTER_AREA)
        if warped_fg is not None:
            warped_fg = cv2.resize(warped_fg, (out_w, out_h), interpolation=cv2.INTER_NEAREST)
        if warped_bg is not None:
            warped_bg = cv2.resize(warped_bg, (out_w, out_h), interpolation=cv2.INTER_NEAREST)

    out_pil = _cv_to_pil(warped)
    if _parse_bool(enhance_face, False):
        out_pil = _enhance_photo(out_pil)
    if _parse_bool(remove_bg, False):
        if warped_fg is not None or warped_bg is not None:
            out_pil = _remove_bg_photo_refined(out_pil, warped_fg, warped_bg, quality=remove_bg_quality)
        else:
            out_pil = _remove_bg_photo(out_pil, quality=remove_bg_quality)
        bg_pil = None
        if str(bg_mode or "").strip().lower() == "image":
            if bg_image is None:
                raise HTTPException(status_code=400, detail="Background image is required")
            bg_data = await bg_image.read()
            if not bg_data:
                raise HTTPException(status_code=400, detail="Empty background image")
            try:
                bg_pil = Image.open(BytesIO(bg_data))
                bg_pil.load()
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Unsupported background image: {e}") from e
        out_pil = _apply_bg_mode(out_pil, bg_mode, bg_color, bg_pil, output_format)
    else:
        if str(bg_mode or "").strip() or bg_color is not None or bg_image is not None:
            raise HTTPException(status_code=400, detail="Background mode requires remove_bg=1")

    stem = _safe_filename(output_name, "export")
    if output_format == "pdf":
        pw = _parse_positive_float(pdf_width) or float(out_pil.size[0])
        ph = _parse_positive_float(pdf_height) or float(out_pil.size[1])
        target = _parse_positive_int(target_kb)
        if target is None:
            pdf_bytes = _save_pdf(out_pil, pw, ph, pdf_unit)
        else:
            pdf_bytes = _fit_pdf(out_pil, pw, ph, pdf_unit, int(target * 1024))
            pdf_bytes = _pad_to_exact_size(pdf_bytes, "pdf", int(target * 1024))
        filename = f"{stem}.pdf"
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "X-Output-Bytes": str(len(pdf_bytes)),
            },
        )

    try:
        q = int(str(jpeg_quality).strip() or "85")
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid JPEG quality")

    target = _parse_positive_int(target_kb)
    raster_bytes, mime = _save_raster(out_pil, output_format, q, target)
    if target is not None:
        raster_bytes = _pad_to_exact_size(raster_bytes, output_format, int(target * 1024))
    ext = "jpg" if output_format == "jpg" else output_format
    filename = f"{stem}.{ext}"
    return Response(
        content=raster_bytes,
        media_type=mime,
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Output-Bytes": str(len(raster_bytes)),
        },
    )


@app.post("/api/autodetect")
async def autodetect(image: UploadFile = File(...)) -> dict:
    data = await image.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file")
    try:
        pil = Image.open(BytesIO(data))
        pil.load()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unsupported image: {e}") from e

    w, h = pil.size
    if w <= 1 or h <= 1:
        raise HTTPException(status_code=400, detail="Invalid image size")
    cv_img = _pil_to_cv(pil)
    if cv_img.shape[2] == 4:
        cv_img = cv2.cvtColor(cv_img, cv2.COLOR_BGRA2BGR)
    quad = _detect_doc_quad_px(cv_img)
    if not quad:
        raise HTTPException(status_code=422, detail="Could not detect document edges")
    out: list[Point] = []
    for p in quad:
        out.append({"x": max(0.0, min(1.0, p["x"] / float(w))), "y": max(0.0, min(1.0, p["y"] / float(h)))})
    return {"points": out}


@app.post("/api/remove_bg")
async def remove_bg(image: UploadFile = File(...)) -> Response:
    data = await image.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file")
    try:
        pil = Image.open(BytesIO(data))
        pil.load()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unsupported image: {e}") from e

    out = _remove_bg_signature(pil)
    png = _encode_png(out, None)
    return Response(
        content=png,
        media_type="image/png",
        headers={
            "Content-Disposition": 'attachment; filename="removed_bg.png"',
            "X-Output-Bytes": str(len(png)),
        },
    )


@app.post("/api/photo_sign")
async def photo_sign(
    photo: UploadFile = File(...),
    sign: UploadFile = File(...),
    remove_bg: str | None = Form("1"),
    photo_enhance: str | None = Form("0"),
    photo_remove_bg: str | None = Form("0"),
    photo_remove_bg_quality: str | None = Form("hq"),
    photo_bg_mode: str | None = Form(""),
    photo_bg_color: str | None = Form(None),
    photo_bg_image: UploadFile | None = File(None),
    photo_points_json: str | None = Form(None),
    sign_points_json: str | None = Form(None),
    sign_size_pct: str | None = Form("32"),
    bottom_margin_pct: str | None = Form("5"),
    opacity_pct: str | None = Form("100"),
    resize_width: str | None = Form(None),
    resize_height: str | None = Form(None),
    output_format: OutputFormat = Form(...),
    output_name: str = Form(""),
    jpeg_quality: str = Form("85"),
    target_kb: str | None = Form(None),
    pdf_width: str | None = Form(None),
    pdf_height: str | None = Form(None),
    pdf_unit: PdfUnit = Form("px"),
) -> Response:
    p0 = await photo.read()
    p1 = await sign.read()
    if not p0 or not p1:
        raise HTTPException(status_code=400, detail="Empty file")
    try:
        base = Image.open(BytesIO(p0))
        base.load()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unsupported photo: {e}") from e
    try:
        sig = Image.open(BytesIO(p1))
        sig.load()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Unsupported signature: {e}") from e

    def parse_points(value: str | None) -> list[Point] | None:
        if value is None:
            return None
        s = value.strip()
        if not s:
            return None
        try:
            raw = json.loads(s)
        except json.JSONDecodeError as e:
            raise HTTPException(status_code=400, detail="Invalid points JSON") from e
        if not isinstance(raw, list) or len(raw) != 4:
            raise HTTPException(status_code=400, detail="Exactly 4 points are required")
        out: list[Point] = []
        for p in raw:
            if not isinstance(p, dict) or "x" not in p or "y" not in p:
                raise HTTPException(status_code=400, detail="Invalid point format")
            try:
                x = float(p["x"])
                y = float(p["y"])
            except Exception as e:
                raise HTTPException(status_code=400, detail="Invalid point values") from e
            out.append({"x": x, "y": y})
        return out

    pts_photo = parse_points(photo_points_json)
    if pts_photo is not None:
        cv_img = _pil_to_cv(base)
        warped = _warp_cv(cv_img, pts_photo)
        base = _cv_to_pil(warped)

    pts_sign = parse_points(sign_points_json)
    if pts_sign is not None:
        cv_img = _pil_to_cv(sig)
        warped = _warp_cv(cv_img, pts_sign)
        sig = _cv_to_pil(warped)

    if _parse_bool(photo_enhance, False):
        base = _enhance_photo(base)
    if _parse_bool(photo_remove_bg, False):
        base = _remove_bg_photo(base, quality=photo_remove_bg_quality)
        bg_pil = None
        if str(photo_bg_mode or "").strip().lower() == "image":
            if photo_bg_image is None:
                raise HTTPException(status_code=400, detail="Background image is required")
            bg_data = await photo_bg_image.read()
            if not bg_data:
                raise HTTPException(status_code=400, detail="Empty background image")
            try:
                bg_pil = Image.open(BytesIO(bg_data))
                bg_pil.load()
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Unsupported background image: {e}") from e
        base = _apply_bg_mode(base, photo_bg_mode, photo_bg_color, bg_pil, output_format)
    else:
        if str(photo_bg_mode or "").strip() or photo_bg_color is not None or photo_bg_image is not None:
            raise HTTPException(status_code=400, detail="Background mode requires photo_remove_bg=1")

    base_rgba = base.convert("RGBA")

    do_rm = str(remove_bg or "").strip().lower() not in ("0", "false", "no", "")
    if do_rm:
        sig_rgba = _remove_bg_signature(sig)
    else:
        sig_rgba = sig.convert("RGBA")

    try:
        size_pct = float(str(sign_size_pct or "").strip() or "32")
    except ValueError:
        size_pct = 32.0
    size_pct = max(10.0, min(80.0, size_pct))

    try:
        bottom_pct = float(str(bottom_margin_pct or "").strip() or "5")
    except ValueError:
        bottom_pct = 5.0
    bottom_pct = max(0.0, min(40.0, bottom_pct))

    try:
        op = float(str(opacity_pct or "").strip() or "100")
    except ValueError:
        op = 100.0
    op = max(0.0, min(100.0, op))

    bw, bh = base_rgba.size
    sw, sh = sig_rgba.size
    if bw <= 1 or bh <= 1 or sw <= 1 or sh <= 1:
        raise HTTPException(status_code=400, detail="Invalid image size")

    target_w = int(round(float(bw) * (size_pct / 100.0)))
    target_w = max(1, min(bw, target_w))
    target_h = max(1, int(round(float(sh) * (float(target_w) / float(sw)))))
    sig_rgba = sig_rgba.resize((target_w, target_h), resample=Image.Resampling.LANCZOS)

    if op < 100.0:
        a = sig_rgba.split()[-1]
        a = a.point(lambda v: int(round(float(v) * (op / 100.0))))
        sig_rgba.putalpha(a)

    margin_px = int(round(float(bh) * (bottom_pct / 100.0)))
    x = int(round((bw - target_w) / 2.0))
    y = int(round(bh - margin_px - target_h))
    x = max(0, min(bw - target_w, x))
    y = max(0, min(bh - target_h, y))

    base_rgba.paste(sig_rgba, (x, y), mask=sig_rgba.split()[-1])
    out_img = base_rgba

    out_w = _parse_positive_int(resize_width)
    out_h = _parse_positive_int(resize_height)
    if out_w is not None or out_h is not None:
        if out_w is None or out_h is None:
            raise HTTPException(status_code=400, detail="Resize requires both width and height")
        out_img = out_img.resize((out_w, out_h), resample=Image.Resampling.LANCZOS)

    stem = _safe_filename(output_name, "photo_signature")
    if output_format == "pdf":
        pw = _parse_positive_float(pdf_width) or float(out_img.size[0])
        ph = _parse_positive_float(pdf_height) or float(out_img.size[1])
        target = _parse_positive_int(target_kb)
        if target is None:
            pdf_bytes = _save_pdf(out_img, pw, ph, pdf_unit)
        else:
            pdf_bytes = _fit_pdf(out_img, pw, ph, pdf_unit, int(target * 1024))
            pdf_bytes = _pad_to_exact_size(pdf_bytes, "pdf", int(target * 1024))
        filename = f"{stem}.pdf"
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "X-Output-Bytes": str(len(pdf_bytes)),
            },
        )

    try:
        q = int(str(jpeg_quality).strip() or "85")
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid JPEG quality")

    target = _parse_positive_int(target_kb)
    raster_bytes, mime = _save_raster(out_img, output_format, q, target)
    if target is not None:
        raster_bytes = _pad_to_exact_size(raster_bytes, output_format, int(target * 1024))
    ext = "jpg" if output_format == "jpg" else output_format
    filename = f"{stem}.{ext}"
    return Response(
        content=raster_bytes,
        media_type=mime,
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Output-Bytes": str(len(raster_bytes)),
        },
    )


@app.post("/api/merge")
async def merge(
    images: list[UploadFile] = File(...),
    merge_dir: MergeDir = Form("vertical"),
    gap_cm: str | None = Form(None),
    border_px: str | None = Form(None),
    merge_bg: MergeBg = Form("white"),
    merge_page: MergePage = Form("a4"),
    pdf_mode: PdfMode = Form("stitched"),
    output_format: OutputFormat = Form(...),
    output_name: str = Form(""),
    jpeg_quality: str = Form("85"),
    target_kb: str | None = Form(None),
    pdf_width: str | None = Form(None),
    pdf_height: str | None = Form(None),
    pdf_unit: PdfUnit = Form("px"),
    crops_json: str | None = Form(None),
    positions_json: str | None = Form(None),
) -> Response:
    if not images or len(images) < 2:
        raise HTTPException(status_code=400, detail="Upload at least 2 images")

    if pdf_mode == "pages" and output_format != "pdf":
        raise HTTPException(status_code=400, detail="Multi-page PDF mode requires output_format=pdf")
    if pdf_mode == "pages":
        merge_page = "a4"

    try:
        gap = _parse_positive_float(gap_cm) or 0.0
    except HTTPException:
        gap = 0.0
    gap_px = max(0, _cm_to_px(gap))

    try:
        border = _parse_positive_int(border_px) or 0
    except HTTPException:
        border = 0

    loaded: list[Image.Image] = []
    for f in images:
        data = await f.read()
        if not data:
            raise HTTPException(status_code=400, detail="One of the files is empty")
        try:
            im = Image.open(BytesIO(data))
            im.load()
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Unsupported image: {e}") from e
        loaded.append(im)

    crops_raw = None
    if crops_json:
        try:
            crops_raw = json.loads(crops_json)
        except json.JSONDecodeError as e:
            raise HTTPException(status_code=400, detail="Invalid crops JSON") from e
    if crops_raw is not None:
        if not isinstance(crops_raw, list) or len(crops_raw) != len(loaded):
            raise HTTPException(status_code=400, detail="crops_json must be a list matching the images length")

    pos_raw = None
    if positions_json:
        try:
            pos_raw = json.loads(positions_json)
        except json.JSONDecodeError as e:
            raise HTTPException(status_code=400, detail="Invalid positions JSON") from e
    if pos_raw is not None:
        if not isinstance(pos_raw, list) or len(pos_raw) != len(loaded):
            raise HTTPException(status_code=400, detail="positions_json must be a list matching the images length")

    cropped: list[Image.Image] = []
    for i, im in enumerate(loaded):
        pts_list: list[Point] | None = None
        if crops_raw is not None:
            entry = crops_raw[i]
            if entry is None:
                pts_list = [
                    {"x": 0.0, "y": 0.0},
                    {"x": float(im.size[0] - 1), "y": 0.0},
                    {"x": float(im.size[0] - 1), "y": float(im.size[1] - 1)},
                    {"x": 0.0, "y": float(im.size[1] - 1)},
                ]
            elif isinstance(entry, list) and len(entry) == 4:
                parsed: list[Point] = []
                for p in entry:
                    if not isinstance(p, dict) or "x" not in p or "y" not in p:
                        raise HTTPException(status_code=400, detail="Invalid crop point format")
                    try:
                        x = float(p["x"])
                        y = float(p["y"])
                    except Exception as e:
                        raise HTTPException(status_code=400, detail="Invalid crop point values") from e
                    parsed.append({"x": x, "y": y})
                pts_list = parsed
            else:
                raise HTTPException(status_code=400, detail="Each crops_json item must be null or 4 points")

        if pts_list is None:
            cropped.append(im)
        else:
            cv_img = _pil_to_cv(im)
            warped = _warp_cv(cv_img, pts_list)
            cropped.append(_cv_to_pil(warped))

    if border > 0:
        bordered: list[Image.Image] = []
        for im in cropped:
            if merge_bg == "transparent" and merge_page == "none":
                src = im.convert("RGBA")
                bordered.append(ImageOps.expand(src, border=border, fill=(0, 0, 0, 255)))
            else:
                src = _flatten_alpha_white(im).convert("RGB")
                bordered.append(ImageOps.expand(src, border=border, fill=(0, 0, 0)))
        cropped = bordered

    if merge_page == "a4sheet" and len(cropped) == 2:
        norm: list[Image.Image] = []
        for im in cropped:
            if im.mode in ("RGBA", "LA"):
                norm.append(_flatten_alpha_white(im).convert("RGB"))
            else:
                norm.append(im.convert("RGB"))
        max_w = max(im.size[0] for im in norm)
        max_h = max(im.size[1] for im in norm)
        sized: list[Image.Image] = []
        for im in norm:
            iw, ih = im.size
            s = min(float(max_w) / float(iw), float(max_h) / float(ih)) if iw > 0 and ih > 0 else 1.0
            nw = max(1, int(round(float(iw) * s)))
            nh = max(1, int(round(float(ih) * s)))
            resized = (
                im.resize((nw, nh), resample=Image.Resampling.LANCZOS) if (nw, nh) != (iw, ih) else im
            )
            canvas0 = Image.new("RGB", (max_w, max_h), (255, 255, 255))
            x0 = int((max_w - nw) // 2)
            y0 = int((max_h - nh) // 2)
            canvas0.paste(resized, (x0, y0))
            sized.append(canvas0)
        cropped = sized

    if merge_page == "a4sheet":
        a4_w = int(round((210.0 / 25.4) * 96.0))
        a4_h = int(round((297.0 / 25.4) * 96.0))
        margin = int(round((10.0 / 25.4) * 96.0))
        avail_w = max(1, a4_w - margin * 2)
        avail_h = max(1, a4_h - margin * 2)

        items: list[Image.Image] = []
        for im in cropped:
            if im.mode in ("RGBA", "LA"):
                items.append(_flatten_alpha_white(im).convert("RGB"))
            else:
                items.append(im.convert("RGB"))

        page = Image.new("RGB", (a4_w, a4_h), (255, 255, 255))
        if items:
            if merge_dir == "vertical":
                dims: list[tuple[int, int]] = []
                total_h = 0.0
                for im in items:
                    iw, ih = im.size
                    s = float(avail_w) / float(iw)
                    nw = max(1, int(round(float(iw) * s)))
                    nh = max(1, int(round(float(ih) * s)))
                    dims.append((nw, nh))
                    total_h += float(nh)
                total_h += float(gap_px) * float(len(items) - 1)
                g = float(avail_h) / total_h if total_h > float(avail_h) else 1.0
                y = float(margin)
                for im, (nw0, nh0) in zip(items, dims, strict=False):
                    nw = max(1, int(round(float(nw0) * g)))
                    nh = max(1, int(round(float(nh0) * g)))
                    resized = im.resize((nw, nh), resample=Image.Resampling.LANCZOS)
                    x = int(round(float(margin) + (float(avail_w - nw) / 2.0)))
                    page.paste(resized, (x, int(round(y))))
                    y += float(nh) + float(gap_px) * g
            else:
                n = len(items)
                slot_w = float(avail_w - gap_px * (n - 1)) / float(n) if n > 0 else float(avail_w)
                dims = []
                max_h = 1.0
                for im in items:
                    iw, ih = im.size
                    s = slot_w / float(iw)
                    nw = max(1, int(round(float(iw) * s)))
                    nh = max(1, int(round(float(ih) * s)))
                    dims.append((nw, nh))
                    max_h = max(max_h, float(nh))
                g = float(avail_h) / max_h if max_h > float(avail_h) else 1.0
                x = float(margin)
                for im, (nw0, nh0) in zip(items, dims, strict=False):
                    nw = max(1, int(round(float(nw0) * g)))
                    nh = max(1, int(round(float(nh0) * g)))
                    resized = im.resize((nw, nh), resample=Image.Resampling.LANCZOS)
                    page.paste(resized, (int(round(x)), margin))
                    x += float(nw) + float(gap_px) * g

        prepared = [page]
        base_mode = "RGB"
        base_color = (255, 255, 255)
        paste_mask = None
    elif merge_page == "a4":
        a4_w = int(round((210.0 / 25.4) * 96.0))
        a4_h = int(round((297.0 / 25.4) * 96.0))
        pages: list[Image.Image] = []
        for i, im in enumerate(cropped):
            if im.mode in ("RGBA", "LA"):
                im = _flatten_alpha_white(im).convert("RGB")
            else:
                im = im.convert("RGB")

            iw, ih = im.size
            scale = min(float(a4_w) / float(iw), float(a4_h) / float(ih))
            nw = max(1, int(round(float(iw) * scale)))
            nh = max(1, int(round(float(ih) * scale)))
            resized = im.resize((nw, nh), resample=Image.Resampling.LANCZOS)

            pos_x = 0.5
            pos_y = 0.0
            if pos_raw is not None:
                p = pos_raw[i]
                if isinstance(p, dict):
                    try:
                        pos_x = float(p.get("x", 0.5))
                        pos_y = float(p.get("y", 0.0))
                    except Exception:
                        pos_x = 0.5
                        pos_y = 0.0
            pos_x = max(0.0, min(1.0, pos_x))
            pos_y = max(0.0, min(1.0, pos_y))

            dx = int(round(float(a4_w - nw) * pos_x))
            dy = int(round(float(a4_h - nh) * pos_y))
            dx = max(0, min(a4_w - nw, dx))
            dy = max(0, min(a4_h - nh, dy))

            page = Image.new("RGB", (a4_w, a4_h), (255, 255, 255))
            page.paste(resized, (dx, dy))
            pages.append(page)
        prepared = pages
        base_mode = "RGB"
        base_color = (255, 255, 255)
        paste_mask = None
    else:
        if merge_bg == "white":
            prepared = [_flatten_alpha_white(im).convert("RGB") for im in cropped]
            base_mode = "RGB"
            base_color = (255, 255, 255)
            paste_mask = None
        else:
            prepared = [im.convert("RGBA") for im in cropped]
            base_mode = "RGBA"
            base_color = (0, 0, 0, 0)
            paste_mask = "alpha"

    widths = [im.size[0] for im in prepared]
    heights = [im.size[1] for im in prepared]

    if output_format == "pdf" and pdf_mode == "pages":
        if _parse_positive_int(target_kb) is not None:
            raise HTTPException(status_code=400, detail="Exact output size is not supported for multi-page PDF")
        page_w_pt = _unit_to_points(210.0, "mm")
        page_h_pt = _unit_to_points(297.0, "mm")
        pdf_bytes = _save_pdf_pages(prepared, page_w_pt, page_h_pt)
        stem = _safe_filename(output_name, "merged")
        filename = f"{stem}.pdf"
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "X-Output-Bytes": str(len(pdf_bytes)),
            },
        )

    if merge_dir == "horizontal":
        out_w = int(sum(widths) + gap_px * (len(prepared) - 1))
        out_h = int(max(heights))
        out = Image.new(base_mode, (max(1, out_w), max(1, out_h)), base_color)
        x = 0
        for im in prepared:
            y = int((out_h - im.size[1]) // 2)
            if paste_mask == "alpha":
                out.paste(im, (x, y), im.split()[-1])
            else:
                out.paste(im, (x, y))
            x += im.size[0] + gap_px
    else:
        out_w = int(max(widths))
        out_h = int(sum(heights) + gap_px * (len(prepared) - 1))
        out = Image.new(base_mode, (max(1, out_w), max(1, out_h)), base_color)
        y = 0
        for im in prepared:
            x = int((out_w - im.size[0]) // 2)
            if paste_mask == "alpha":
                out.paste(im, (x, y), im.split()[-1])
            else:
                out.paste(im, (x, y))
            y += im.size[1] + gap_px

    stem = _safe_filename(output_name, "merged")
    if output_format == "pdf":
        pw = _parse_positive_float(pdf_width) or float(out.size[0])
        ph = _parse_positive_float(pdf_height) or float(out.size[1])
        target = _parse_positive_int(target_kb)
        if target is None:
            pdf_bytes = _save_pdf(out, pw, ph, pdf_unit)
        else:
            pdf_bytes = _fit_pdf(out, pw, ph, pdf_unit, int(target * 1024))
            pdf_bytes = _pad_to_exact_size(pdf_bytes, "pdf", int(target * 1024))
        filename = f"{stem}.pdf"
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "X-Output-Bytes": str(len(pdf_bytes)),
            },
        )

    try:
        q = int(str(jpeg_quality).strip() or "85")
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid JPEG quality")

    target = _parse_positive_int(target_kb)
    raster_bytes, mime = _save_raster(out, output_format, q, target)
    if target is not None:
        raster_bytes = _pad_to_exact_size(raster_bytes, output_format, int(target * 1024))
    ext = "jpg" if output_format == "jpg" else output_format
    filename = f"{stem}.{ext}"
    return Response(
        content=raster_bytes,
        media_type=mime,
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Output-Bytes": str(len(raster_bytes)),
        },
    )
