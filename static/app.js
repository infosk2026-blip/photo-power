const elFile = document.getElementById("file")
const elDrop = document.getElementById("drop")
const elDropMulti = document.getElementById("dropMulti")
const elImg = document.getElementById("img")
const elViewer = document.getElementById("viewer")
const elMergeViewer = document.getElementById("mergeViewer")
const elMergeCanvas = document.getElementById("mergeCanvas")
const elEmpty = document.getElementById("empty")
const elEmptyMerge = document.getElementById("emptyMerge")
const elOverlay = document.getElementById("overlay")
const elScribble = document.getElementById("scribble")
const elHandles = document.getElementById("handles")
const elReset = document.getElementById("reset")
const elFit = document.getElementById("fit")
const elToolMode = document.getElementById("toolMode")
const elCropMode = document.getElementById("cropMode")
const elCropHint = document.getElementById("cropHint")
const elEditAdvancedOptions = document.getElementById("editAdvancedOptions")
const elEditEnhance = document.getElementById("editEnhance")
const elEditRemoveBg = document.getElementById("editRemoveBg")
const elEditBgOptions = document.getElementById("editBgOptions")
const elEditRemoveBgQuality = document.getElementById("editRemoveBgQuality")
const elEditRefineBg = document.getElementById("editRefineBg")
const elEditRefineControls = document.getElementById("editRefineControls")
const elEditBrushMode = document.getElementById("editBrushMode")
const elEditBrushSize = document.getElementById("editBrushSize")
const elEditClearBrush = document.getElementById("editClearBrush")
const elEditBgMode = document.getElementById("editBgMode")
const elEditBgColorWrap = document.getElementById("editBgColorWrap")
const elEditBgColor = document.getElementById("editBgColor")
const elEditBgFileWrap = document.getElementById("editBgFileWrap")
const elEditBgFile = document.getElementById("editBgFile")
const elEditControls = document.getElementById("editControls")
const elResizeControls = document.getElementById("resizeControls")
const elMergeControls = document.getElementById("mergeControls")
const elMergeDir = document.getElementById("mergeDir")
const elGapCm = document.getElementById("gapCm")
const elMergeBg = document.getElementById("mergeBg")
const elMergeWhich = document.getElementById("mergeWhich")
const elMergeEdit = document.getElementById("mergeEdit")
const elMergePos = document.getElementById("mergePos")
const elMergePreview = document.getElementById("mergePreview")
const elMergeList = document.getElementById("mergeList")
const elMergePage = document.getElementById("mergePage")
const elMergePdfMode = document.getElementById("mergePdfMode")
const elIdCardControls = document.getElementById("idCardControls")
const elIdDrop = document.getElementById("idDrop")
const elIdFiles = document.getElementById("idFiles")
const elIdWhich = document.getElementById("idWhich")
const elIdList = document.getElementById("idList")
const elIdEdit = document.getElementById("idEdit")
const elIdPreview = document.getElementById("idPreview")
const elIdSwap = document.getElementById("idSwap")
const elIdDirV = document.getElementById("idDirV")
const elIdDirH = document.getElementById("idDirH")
const elIdDir = document.getElementById("idDir")
const elIdGapCm = document.getElementById("idGapCm")
const elIdArrangeProper = document.getElementById("idArrangeProper")
const elIdArrangeFree = document.getElementById("idArrangeFree")
const elIdBorder = document.getElementById("idBorder")
const elIdCrop0 = document.getElementById("idCrop0")
const elIdCrop1 = document.getElementById("idCrop1")
const elIdEdit0 = document.getElementById("idEdit0")
const elIdEdit1 = document.getElementById("idEdit1")
const elIdImg0 = document.getElementById("idImg0")
const elIdImg1 = document.getElementById("idImg1")
const elIdEmpty0 = document.getElementById("idEmpty0")
const elIdEmpty1 = document.getElementById("idEmpty1")
const elPhotoSignControls = document.getElementById("photoSignControls")
const elPsPhotoDrop = document.getElementById("psPhotoDrop")
const elPsSignDrop = document.getElementById("psSignDrop")
const elPsPhotoFile = document.getElementById("psPhotoFile")
const elPsSignFile = document.getElementById("psSignFile")
const elPsPhotoImg = document.getElementById("psPhotoImg")
const elPsSignImg = document.getElementById("psSignImg")
const elPsPhotoEmpty = document.getElementById("psPhotoEmpty")
const elPsSignEmpty = document.getElementById("psSignEmpty")
const elPsRemoveBg = document.getElementById("psRemoveBg")
const elPsPhotoEnhance = document.getElementById("psPhotoEnhance")
const elPsPhotoRemoveBg = document.getElementById("psPhotoRemoveBg")
const elPsPhotoBgOptions = document.getElementById("psPhotoBgOptions")
const elPsPhotoRemoveBgQuality = document.getElementById("psPhotoRemoveBgQuality")
const elPsPhotoBgMode = document.getElementById("psPhotoBgMode")
const elPsPhotoBgColorWrap = document.getElementById("psPhotoBgColorWrap")
const elPsPhotoBgColor = document.getElementById("psPhotoBgColor")
const elPsPhotoBgFileWrap = document.getElementById("psPhotoBgFileWrap")
const elPsPhotoBgFile = document.getElementById("psPhotoBgFile")
const elPsSize = document.getElementById("psSize")
const elPsSizeValue = document.getElementById("psSizeValue")
const elPsBottom = document.getElementById("psBottom")
const elPsBottomValue = document.getElementById("psBottomValue")
const elPsOpacity = document.getElementById("psOpacity")
const elPsOpacityValue = document.getElementById("psOpacityValue")
const elPsPreview = document.getElementById("psPreview")
const elPsEditPhotoCrop = document.getElementById("psEditPhotoCrop")
const elPsEditSignCrop = document.getElementById("psEditSignCrop")
const elPsOutW = document.getElementById("psOutW")
const elPsOutH = document.getElementById("psOutH")
const elMeta = document.getElementById("meta")
const elFmt = document.getElementById("fmt")
const elQualityWrap = document.getElementById("qualityWrap")
const elQuality = document.getElementById("quality")
const elQualityValue = document.getElementById("qualityValue")
const elPdfWrap = document.getElementById("pdfWrap")
const elPw = document.getElementById("pw")
const elPh = document.getElementById("ph")
const elPu = document.getElementById("pu")
const elTkb = document.getElementById("tkb")
const elRw = document.getElementById("rw")
const elRh = document.getElementById("rh")
const elName = document.getElementById("name")
const elDownload = document.getElementById("download")
const elStatus = document.getElementById("status")
const elFiles = document.getElementById("files")

let currentFile = null
let currentFiles = []
let mergeItems = []
let mergeActiveIdx = 0
let mergeStage = "preview"
let points = null
let cropRect = null
let activeIdx = null
let dragMode = null
let dragStart = null
let raf = 0
let fitMode = "contain"
let cropMode = "rect"
let toolMode = "edit"
let mergePosDrag = null
let idItems = []
let idActiveIdx = 0
let idStage = "preview"
let idArrange = "proper"
let detectTokenEdit = 0
let detectTokenMerge = 0
let detectTokenId = 0
let editBrushFgCanvas = null
let editBrushBgCanvas = null
let editBrushLast = null
let psPhoto = null
let psSign = null
let psSignRemovedBlob = null
let psPhotoUrl = ""
let psSignUrl = ""
let psSignRemovedUrl = ""
let detectTokenPs = 0
let psStage = "preview"
let psActive = "photo"
let psPhotoItem = null
let psSignItem = null
let psUseServerPreview = false
let psPreviewToken = 0

function setStatus(text, kind) {
  elStatus.textContent = text || ""
  elStatus.className = `status${kind ? ` ${kind}` : ""}`
}

function formatBytes(bytes) {
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  let v = bytes
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i += 1
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

function clamp01(n) {
  return Math.max(0, Math.min(1, n))
}

function clampRect(r) {
  const x0 = clamp01(Math.min(r.x0, r.x1))
  const y0 = clamp01(Math.min(r.y0, r.y1))
  const x1 = clamp01(Math.max(r.x0, r.x1))
  const y1 = clamp01(Math.max(r.y0, r.y1))
  const minSize = 0.02
  const w = Math.max(minSize, x1 - x0)
  const h = Math.max(minSize, y1 - y0)
  const nx0 = clamp01(x0)
  const ny0 = clamp01(y0)
  const nx1 = clamp01(nx0 + w)
  const ny1 = clamp01(ny0 + h)
  return { x0: nx0, y0: ny0, x1: nx1, y1: ny1 }
}

function rectFromPoints(pts) {
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const x0 = Math.min(...xs)
  const y0 = Math.min(...ys)
  const x1 = Math.max(...xs)
  const y1 = Math.max(...ys)
  return clampRect({ x0, y0, x1, y1 })
}

async function autoDetectEdges(file) {
  try {
    const fd = new FormData()
    fd.append("image", file, file.name)
    const res = await fetch("/api/autodetect", { method: "POST", body: fd })
    if (!res.ok) return null
    const data = await res.json()
    const pts = data?.points
    if (!Array.isArray(pts) || pts.length !== 4) return null
    const norm = pts.map((p) => ({
      x: clamp01(Number(p?.x)),
      y: clamp01(Number(p?.y)),
    }))
    if (norm.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) return null
    return norm
  } catch {
    return null
  }
}

function applyDetectedToItem(item, pts) {
  item.cropMode = "perspective"
  item.points = pts.map((p) => ({ x: p.x, y: p.y }))
  item.cropRect = rectFromPoints(pts)
}

function getActivePhotoSignItem() {
  if (toolMode !== "photosign") return null
  return psActive === "sign" ? psSignItem : psPhotoItem
}

function saveCropToActivePhotoSignItem() {
  const item = getActivePhotoSignItem()
  if (!item) return
  item.cropMode = cropMode
  item.points = points ? points.map((p) => ({ x: p.x, y: p.y })) : null
  item.cropRect = cropRect ? { ...cropRect } : null
}

function loadCropFromPhotoSignItem(item) {
  cropMode = item.cropMode || "rect"
  if (elCropMode) elCropMode.value = cropMode
  points = item.points ? item.points.map((p) => ({ x: p.x, y: p.y })) : null
  cropRect = item.cropRect ? { ...item.cropRect } : null
  syncCropUI()
}

function initPhotoSignItem(file) {
  return {
    file,
    cropMode: "rect",
    points: null,
    cropRect: { x0: 0.0, y0: 0.0, x1: 1.0, y1: 1.0 },
    w: null,
    h: null,
  }
}

async function photoSignItemPointsJson(item) {
  if (!item) return ""
  const bmp = await createImageBitmap(item.file)
  item.w = bmp.width
  item.h = bmp.height
  if (item.cropMode === "perspective" && item.points) {
    return JSON.stringify(item.points.map((p) => ({ x: p.x * bmp.width, y: p.y * bmp.height })))
  }
  if (item.cropRect) {
    const r = item.cropRect
    return JSON.stringify([
      { x: r.x0 * bmp.width, y: r.y0 * bmp.height },
      { x: r.x1 * bmp.width, y: r.y0 * bmp.height },
      { x: r.x1 * bmp.width, y: r.y1 * bmp.height },
      { x: r.x0 * bmp.width, y: r.y1 * bmp.height },
    ])
  }
  return JSON.stringify([
    { x: 0, y: 0 },
    { x: bmp.width - 1, y: 0 },
    { x: bmp.width - 1, y: bmp.height - 1 },
    { x: 0, y: bmp.height - 1 },
  ])
}

function clearPhotoSignUI() {
  psPhoto = null
  psSign = null
  psSignRemovedBlob = null
  psPhotoItem = null
  psSignItem = null
  psStage = "preview"
  psActive = "photo"
  if (psPhotoUrl) URL.revokeObjectURL(psPhotoUrl)
  if (psSignUrl) URL.revokeObjectURL(psSignUrl)
  if (psSignRemovedUrl) URL.revokeObjectURL(psSignRemovedUrl)
  psPhotoUrl = ""
  psSignUrl = ""
  psSignRemovedUrl = ""
  if (elPsPhotoImg) {
    elPsPhotoImg.style.display = "none"
    elPsPhotoImg.src = ""
  }
  if (elPsSignImg) {
    elPsSignImg.style.display = "none"
    elPsSignImg.src = ""
  }
  if (elPsPhotoEmpty) elPsPhotoEmpty.style.display = "grid"
  if (elPsSignEmpty) elPsSignEmpty.style.display = "grid"
}

function updatePhotoSignPreviews() {
  if (psPhoto && elPsPhotoImg) {
    if (psPhotoUrl) URL.revokeObjectURL(psPhotoUrl)
    psPhotoUrl = URL.createObjectURL(psPhoto)
    elPsPhotoImg.onload = () => {
      if (psPhotoUrl) URL.revokeObjectURL(psPhotoUrl)
      psPhotoUrl = ""
    }
    elPsPhotoImg.src = psPhotoUrl
    elPsPhotoImg.style.display = "block"
    if (elPsPhotoEmpty) elPsPhotoEmpty.style.display = "none"
  } else {
    if (elPsPhotoImg) elPsPhotoImg.style.display = "none"
    if (elPsPhotoEmpty) elPsPhotoEmpty.style.display = "grid"
  }

  const signToShow = elPsRemoveBg?.checked && psSignRemovedBlob ? psSignRemovedBlob : psSign
  if (signToShow && elPsSignImg) {
    if (psSignRemovedUrl) URL.revokeObjectURL(psSignRemovedUrl)
    if (psSignUrl) URL.revokeObjectURL(psSignUrl)
    const url = URL.createObjectURL(signToShow)
    if (elPsRemoveBg?.checked) psSignRemovedUrl = url
    else psSignUrl = url
    elPsSignImg.onload = () => {
      if (elPsRemoveBg?.checked && psSignRemovedUrl) {
        URL.revokeObjectURL(psSignRemovedUrl)
        psSignRemovedUrl = ""
      } else if (psSignUrl) {
        URL.revokeObjectURL(psSignUrl)
        psSignUrl = ""
      }
    }
    elPsSignImg.src = url
    elPsSignImg.style.display = "block"
    if (elPsSignEmpty) elPsSignEmpty.style.display = "none"
  } else {
    if (elPsSignImg) elPsSignImg.style.display = "none"
    if (elPsSignEmpty) elPsSignEmpty.style.display = "grid"
  }
}

async function removeBgForSignature(file) {
  const fd = new FormData()
  fd.append("image", file, file.name)
  const res = await fetch("/api/remove_bg", { method: "POST", body: fd })
  if (!res.ok) throw new Error(await res.text())
  return await res.blob()
}

async function ensureSignatureRemoved() {
  if (!psSign) return
  if (psSignRemovedBlob) return
  const tok = (detectTokenPs += 1)
  setStatus("Removing signature background…")
  try {
    const srcFile = psSign
    if (psSignItem) {
      const c = await renderCropCanvasForPhotoSign(psSignItem)
      const b0 = await canvasToPngBlob(c)
      const f0 = new File([b0], "signature.png", { type: "image/png" })
      const b = await removeBgForSignature(f0)
      if (tok !== detectTokenPs) return
      psSignRemovedBlob = b
    } else {
      const b = await removeBgForSignature(srcFile)
      if (tok !== detectTokenPs) return
      psSignRemovedBlob = b
    }
    if (tok !== detectTokenPs) return
    setStatus("")
    updatePhotoSignPreviews()
    if (toolMode === "photosign") renderPhotoSignPreview()
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  }
}

async function renderPhotoSignPreviewServer() {
  if (toolMode !== "photosign") return
  if (!psPhoto || !psSign) {
    showMergeEmpty()
    return
  }
  showMergeViewer()
  const dpr = ensureMergeCanvas()
  const ctx = elMergeCanvas.getContext("2d")
  if (!ctx) return
  const { w: vw, h: vh } = getMergeViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const tok = (psPreviewToken += 1)
  setStatus("Rendering preview…")
  try {
    const fd = new FormData()
    fd.append("photo", psPhoto, psPhoto.name || "photo")
    fd.append("sign", psSign, psSign.name || "signature")
    fd.append("remove_bg", elPsRemoveBg?.checked ? "1" : "0")
    fd.append("photo_enhance", elPsPhotoEnhance?.checked ? "1" : "0")
    fd.append("photo_remove_bg", elPsPhotoRemoveBg?.checked ? "1" : "0")
    if (elPsPhotoRemoveBg?.checked) {
      const mode = String(elPsPhotoBgMode?.value || "transparent")
      fd.append("photo_remove_bg_quality", String(elPsPhotoRemoveBgQuality?.value || "hq"))
      fd.append("photo_bg_mode", mode)
      if (mode === "color") fd.append("photo_bg_color", String(elPsPhotoBgColor?.value || "#ffffff"))
      if (mode === "image") {
        const f = elPsPhotoBgFile?.files?.[0]
        if (!f) throw new Error("Select a background image first.")
        fd.append("photo_bg_image", f, f.name || "background")
      }
    }
    fd.append("photo_points_json", await photoSignItemPointsJson(psPhotoItem))
    fd.append("sign_points_json", await photoSignItemPointsJson(psSignItem))
    fd.append("sign_size_pct", String(elPsSize?.value || "32"))
    fd.append("bottom_margin_pct", String(elPsBottom?.value || "5"))
    fd.append("opacity_pct", String(elPsOpacity?.value || "100"))
    fd.append("resize_width", "")
    fd.append("resize_height", "")
    fd.append("output_format", "png")
    fd.append("output_name", "")
    fd.append("jpeg_quality", "85")
    fd.append("target_kb", "")
    fd.append("pdf_width", "")
    fd.append("pdf_height", "")
    fd.append("pdf_unit", "px")

    const res = await fetch("/api/photo_sign", { method: "POST", body: fd })
    if (!res.ok) throw new Error(await res.text())
    const blob = await res.blob()
    if (tok !== psPreviewToken) return

    const bmp = await createImageBitmap(blob)
    const bw = bmp.width || 1
    const bh = bmp.height || 1
    const s = Math.min(vw / bw, vh / bh)
    const ox = (vw - bw * s) / 2
    const oy = (vh - bh * s) / 2
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(bmp, ox, oy, bw * s, bh * s)
    setStatus("")
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  }
}

async function renderPhotoSignPreview() {
  if (toolMode !== "photosign") return
  if (psUseServerPreview && psStage === "preview") {
    await renderPhotoSignPreviewServer()
    return
  }
  if (!psPhoto) {
    showMergeEmpty()
    return
  }
  showMergeViewer()
  const dpr = ensureMergeCanvas()
  const ctx = elMergeCanvas.getContext("2d")
  if (!ctx) return
  const { w: vw, h: vh } = getMergeViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const baseCanvas = psPhotoItem ? await renderCropCanvasForPhotoSign(psPhotoItem) : null
  const baseBmp = baseCanvas ? baseCanvas : await createImageBitmap(psPhoto)
  const bw = baseBmp.width || 1
  const bh = baseBmp.height || 1
  const s = Math.min(vw / bw, vh / bh)
  const ox = (vw - bw * s) / 2
  const oy = (vh - bh * s) / 2
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(baseBmp, ox, oy, bw * s, bh * s)

  const wantRemove = Boolean(elPsRemoveBg?.checked)
  if (wantRemove) await ensureSignatureRemoved()
  const signBlob = wantRemove && psSignRemovedBlob ? psSignRemovedBlob : psSign
  if (!signBlob) return

  const signBmp = await createImageBitmap(signBlob)
  const sizePct = Number(elPsSize?.value || 32)
  const bottomPct = Number(elPsBottom?.value || 5)
  const opacityPct = Number(elPsOpacity?.value || 100)

  const signW = Math.max(1, Math.round(bw * (Math.max(10, Math.min(80, sizePct)) / 100)))
  const signH = Math.max(1, Math.round((signBmp.height * signW) / Math.max(1, signBmp.width)))
  const marginPx = Math.round(bh * (Math.max(0, Math.min(40, bottomPct)) / 100))
  const x = Math.round((bw - signW) / 2)
  const y = Math.round(bh - marginPx - signH)

  ctx.save()
  ctx.globalAlpha = Math.max(0, Math.min(1, opacityPct / 100))
  ctx.drawImage(signBmp, ox + x * s, oy + y * s, signW * s, signH * s)
  ctx.restore()
}

function orderPoints(pts) {
  const s = pts.map((p) => p.x + p.y)
  const d = pts.map((p) => p.x - p.y)
  const tl = pts[s.indexOf(Math.min(...s))]
  const br = pts[s.indexOf(Math.max(...s))]
  const tr = pts[d.indexOf(Math.min(...d))]
  const bl = pts[d.indexOf(Math.max(...d))]
  return [tl, tr, br, bl]
}

function dist(a, b) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.sqrt(dx * dx + dy * dy)
}

function computeWarpSize(pts) {
  const [tl, tr, br, bl] = orderPoints(pts)
  const widthA = dist(br, bl)
  const widthB = dist(tr, tl)
  const heightA = dist(tr, br)
  const heightB = dist(tl, bl)
  return { w: Math.max(1, Math.round(Math.max(widthA, widthB))), h: Math.max(1, Math.round(Math.max(heightA, heightB))) }
}

function triTransform(s0, s1, s2, d0, d1, d2) {
  const den = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y)
  if (!den) return null
  const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / den
  const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / den
  const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / den
  const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / den
  const e =
    (d0.x * (s1.x * s2.y - s2.x * s1.y) + d1.x * (s2.x * s0.y - s0.x * s2.y) + d2.x * (s0.x * s1.y - s1.x * s0.y)) /
    den
  const f =
    (d0.y * (s1.x * s2.y - s2.x * s1.y) + d1.y * (s2.x * s0.y - s0.x * s2.y) + d2.y * (s0.x * s1.y - s1.x * s0.y)) /
    den
  return { a, b, c, d, e, f }
}

function warpBitmap(bmp, pts, outW, outH) {
  const oc = document.createElement("canvas")
  oc.width = outW
  oc.height = outH
  const octx = oc.getContext("2d")
  if (!octx) return oc
  const [tl, tr, br, bl] = orderPoints(pts)
  const t1 = triTransform(tl, tr, br, { x: 0, y: 0 }, { x: outW, y: 0 }, { x: outW, y: outH })
  const t2 = triTransform(tl, br, bl, { x: 0, y: 0 }, { x: outW, y: outH }, { x: 0, y: outH })
  octx.imageSmoothingEnabled = true
  octx.imageSmoothingQuality = "high"
  if (t1) {
    octx.save()
    octx.beginPath()
    octx.moveTo(0, 0)
    octx.lineTo(outW, 0)
    octx.lineTo(outW, outH)
    octx.closePath()
    octx.clip()
    octx.setTransform(t1.a, t1.b, t1.c, t1.d, t1.e, t1.f)
    octx.drawImage(bmp, 0, 0)
    octx.restore()
  }
  if (t2) {
    octx.save()
    octx.beginPath()
    octx.moveTo(0, 0)
    octx.lineTo(outW, outH)
    octx.lineTo(0, outH)
    octx.closePath()
    octx.clip()
    octx.setTransform(t2.a, t2.b, t2.c, t2.d, t2.e, t2.f)
    octx.drawImage(bmp, 0, 0)
    octx.restore()
  }
  octx.setTransform(1, 0, 0, 1, 0, 0)
  return oc
}

async function renderCropCanvasForPhotoSign(item) {
  const bmp = await createImageBitmap(item.file)
  item.w = bmp.width
  item.h = bmp.height
  if (item.cropMode === "perspective" && item.points) {
    const pts = item.points.map((p) => ({ x: p.x * bmp.width, y: p.y * bmp.height }))
    const { w: outW, h: outH } = computeWarpSize(pts)
    return warpBitmap(bmp, pts, outW, outH)
  }
  if (item.cropRect) {
    const r = item.cropRect
    const sx0 = Math.round(Math.max(0, Math.min(1, r.x0)) * bmp.width)
    const sy0 = Math.round(Math.max(0, Math.min(1, r.y0)) * bmp.height)
    const sx1 = Math.round(Math.max(0, Math.min(1, r.x1)) * bmp.width)
    const sy1 = Math.round(Math.max(0, Math.min(1, r.y1)) * bmp.height)
    const sw = Math.max(1, sx1 - sx0)
    const sh = Math.max(1, sy1 - sy0)
    const oc = document.createElement("canvas")
    oc.width = sw
    oc.height = sh
    const octx = oc.getContext("2d")
    if (octx) octx.drawImage(bmp, sx0, sy0, sw, sh, 0, 0, sw, sh)
    return oc
  }
  const oc = document.createElement("canvas")
  oc.width = bmp.width
  oc.height = bmp.height
  const octx = oc.getContext("2d")
  if (octx) octx.drawImage(bmp, 0, 0)
  return oc
}

function canvasToPngBlob(canvas0) {
  return new Promise((resolve, reject) => {
    canvas0.toBlob((b) => {
      if (!b) reject(new Error("Failed to build image"))
      else resolve(b)
    }, "image/png")
  })
}

function getViewerSize() {
  const r = elViewer.getBoundingClientRect()
  return { w: r.width, h: r.height }
}

function getMergeViewerSize() {
  const r = elMergeViewer.getBoundingClientRect()
  return { w: r.width, h: r.height }
}

function getImageBox() {
  const { w: vw, h: vh } = getViewerSize()
  const iw = elImg.naturalWidth || 1
  const ih = elImg.naturalHeight || 1
  const scale = fitMode === "cover" ? Math.max(vw / iw, vh / ih) : Math.min(vw / iw, vh / ih)
  const w = iw * scale
  const h = ih * scale
  const x = (vw - w) / 2
  const y = (vh - h) / 2
  return { x, y, w, h, scale }
}

function ensureCanvas() {
  const { w, h } = getViewerSize()
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  elOverlay.width = Math.round(w * dpr)
  elOverlay.height = Math.round(h * dpr)
  elOverlay.style.width = `${w}px`
  elOverlay.style.height = `${h}px`
  return dpr
}

function ensureScribbleCanvas() {
  const { w, h } = getViewerSize()
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  if (elScribble) {
    elScribble.width = Math.round(w * dpr)
    elScribble.height = Math.round(h * dpr)
    elScribble.style.width = `${w}px`
    elScribble.style.height = `${h}px`
  }
  return dpr
}

function ensureEditBrushMasks() {
  const iw = elImg.naturalWidth || 0
  const ih = elImg.naturalHeight || 0
  if (iw <= 1 || ih <= 1) return
  if (!editBrushFgCanvas) editBrushFgCanvas = document.createElement("canvas")
  if (!editBrushBgCanvas) editBrushBgCanvas = document.createElement("canvas")
  if (editBrushFgCanvas.width !== iw || editBrushFgCanvas.height !== ih) {
    editBrushFgCanvas.width = iw
    editBrushFgCanvas.height = ih
    const c = editBrushFgCanvas.getContext("2d")
    if (c) c.clearRect(0, 0, iw, ih)
  }
  if (editBrushBgCanvas.width !== iw || editBrushBgCanvas.height !== ih) {
    editBrushBgCanvas.width = iw
    editBrushBgCanvas.height = ih
    const c = editBrushBgCanvas.getContext("2d")
    if (c) c.clearRect(0, 0, iw, ih)
  }
}

function clearEditBrush() {
  const iw = elImg.naturalWidth || 0
  const ih = elImg.naturalHeight || 0
  if (editBrushFgCanvas) {
    const c = editBrushFgCanvas.getContext("2d")
    if (c) c.clearRect(0, 0, iw, ih)
  }
  if (editBrushBgCanvas) {
    const c = editBrushBgCanvas.getContext("2d")
    if (c) c.clearRect(0, 0, iw, ih)
  }
  editBrushLast = null
  redrawScribbleOverlay()
}

function redrawScribbleOverlay() {
  if (!elScribble) return
  const dpr = ensureScribbleCanvas()
  const ctx = elScribble.getContext("2d")
  if (!ctx) return
  const { w, h } = getViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)
}

function syncEditRefineUI() {
  const on = Boolean(elEditRemoveBg?.checked) && Boolean(elEditRefineBg?.checked) && toolMode === "edit"
  if (elEditRefineControls) elEditRefineControls.style.display = on ? "block" : "none"
  if (elScribble) elScribble.style.pointerEvents = on ? "auto" : "none"
  if (on) {
    ensureEditBrushMasks()
    redrawScribbleOverlay()
  } else {
    redrawScribbleOverlay()
  }
}

function viewerPointToNatural(px, py) {
  const box = getImageBox()
  if (px < box.x || py < box.y || px > box.x + box.w || py > box.y + box.h) return null
  const nx = (px - box.x) / box.scale
  const ny = (py - box.y) / box.scale
  return { x: nx, y: ny, scale: box.scale }
}

function editBrushStrokeTo(px0, py0, px1, py1) {
  if (!elEditBrushSize || !elEditBrushMode) return
  ensureEditBrushMasks()
  const nat0 = viewerPointToNatural(px0, py0)
  const nat1 = viewerPointToNatural(px1, py1)
  if (!nat0 || !nat1) return
  const rDisp = Number(elEditBrushSize.value || 20)
  const rNat = rDisp / Math.max(0.0001, nat0.scale)
  const mode = String(elEditBrushMode.value || "keep")
  const target = mode === "remove" ? editBrushBgCanvas : editBrushFgCanvas
  const tctx = target?.getContext("2d")
  if (tctx) {
    tctx.strokeStyle = "white"
    tctx.lineCap = "round"
    tctx.lineJoin = "round"
    tctx.lineWidth = Math.max(1, rNat * 2)
    tctx.beginPath()
    tctx.moveTo(nat0.x, nat0.y)
    tctx.lineTo(nat1.x, nat1.y)
    tctx.stroke()
  }

  const dpr = ensureScribbleCanvas()
  const sctx = elScribble?.getContext("2d")
  if (sctx) {
    const col = mode === "remove" ? "rgba(255,60,60,0.85)" : "rgba(60,255,120,0.85)"
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    sctx.strokeStyle = col
    sctx.lineCap = "round"
    sctx.lineJoin = "round"
    sctx.lineWidth = Math.max(1, rDisp * 2)
    sctx.beginPath()
    sctx.moveTo(px0, py0)
    sctx.lineTo(px1, py1)
    sctx.stroke()
  }
}

function ensureMergeCanvas() {
  const { w, h } = getMergeViewerSize()
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
  elMergeCanvas.width = Math.round(w * dpr)
  elMergeCanvas.height = Math.round(h * dpr)
  elMergeCanvas.style.width = `${w}px`
  elMergeCanvas.style.height = `${h}px`
  return dpr
}

function getPolyNorm() {
  if (cropMode === "perspective") return points
  if (!cropRect) return null
  return [
    { x: cropRect.x0, y: cropRect.y0 },
    { x: cropRect.x1, y: cropRect.y0 },
    { x: cropRect.x1, y: cropRect.y1 },
    { x: cropRect.x0, y: cropRect.y1 },
  ]
}

function renderHandles() {
  const poly = getPolyNorm()
  if (!poly) return
  const box = getImageBox()
  elHandles.innerHTML = ""
  for (let i = 0; i < 4; i += 1) {
    const p = poly[i]
    const x = box.x + p.x * box.w
    const y = box.y + p.y * box.h
    const d = document.createElement("div")
    d.className = "handle"
    d.style.left = `${x}px`
    d.style.top = `${y}px`
    d.dataset.idx = String(i)
    d.addEventListener("pointerdown", onHandleDown)
    elHandles.appendChild(d)
  }
}

function renderOverlay() {
  const polyNorm = getPolyNorm()
  if (!polyNorm) return
  const dpr = ensureCanvas()
  const ctx = elOverlay.getContext("2d")
  if (!ctx) return
  const { w: vw, h: vh } = getViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const box = getImageBox()
  const poly = polyNorm.map((p) => ({
    x: box.x + p.x * box.w,
    y: box.y + p.y * box.h,
  }))

  ctx.fillStyle = "rgba(0,0,0,0.38)"
  ctx.fillRect(0, 0, vw, vh)

  ctx.globalCompositeOperation = "destination-out"
  ctx.beginPath()
  ctx.moveTo(poly[0].x, poly[0].y)
  for (let i = 1; i < poly.length; i += 1) ctx.lineTo(poly[i].x, poly[i].y)
  ctx.closePath()
  ctx.fill()

  ctx.globalCompositeOperation = "source-over"
  ctx.lineWidth = 2
  ctx.strokeStyle = "rgba(164,255,94,0.95)"
  ctx.shadowColor = "rgba(164,255,94,0.25)"
  ctx.shadowBlur = 12
  ctx.beginPath()
  ctx.moveTo(poly[0].x, poly[0].y)
  for (let i = 1; i < poly.length; i += 1) ctx.lineTo(poly[i].x, poly[i].y)
  ctx.closePath()
  ctx.stroke()

  ctx.shadowBlur = 0
  ctx.lineWidth = 1
  ctx.setLineDash([6, 6])
  ctx.strokeStyle = "rgba(100,214,255,0.8)"
  ctx.beginPath()
  ctx.moveTo(poly[0].x, poly[0].y)
  for (let i = 1; i < poly.length; i += 1) ctx.lineTo(poly[i].x, poly[i].y)
  ctx.closePath()
  ctx.stroke()
  ctx.setLineDash([])
}

function scheduleRender() {
  if (raf) cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    raf = 0
    renderHandles()
    renderOverlay()
  })
}

function setDefaultPoints() {
  points = [
    { x: 0.14, y: 0.18 },
    { x: 0.86, y: 0.16 },
    { x: 0.88, y: 0.84 },
    { x: 0.12, y: 0.86 },
  ]
}

function setDefaultRect() {
  cropRect = { x0: 0.18, y0: 0.20, x1: 0.82, y1: 0.82 }
}

function setFullPoints() {
  points = [
    { x: 0.0, y: 0.0 },
    { x: 1.0, y: 0.0 },
    { x: 1.0, y: 1.0 },
    { x: 0.0, y: 1.0 },
  ]
}

function setFullRect() {
  cropRect = { x0: 0.0, y0: 0.0, x1: 1.0, y1: 1.0 }
}

function getActiveMergeItem() {
  if (toolMode !== "merge") return null
  return mergeItems[mergeActiveIdx] || null
}

function getActiveIdItem() {
  if (toolMode !== "idcard") return null
  return idItems[idActiveIdx] || null
}

function saveCropToActiveMergeItem() {
  const item = getActiveMergeItem()
  if (!item) return
  item.cropMode = cropMode
  item.points = points ? points.map((p) => ({ x: p.x, y: p.y })) : null
  item.cropRect = cropRect ? { ...cropRect } : null
}

function saveCropToActiveIdItem() {
  const item = getActiveIdItem()
  if (!item) return
  item.cropMode = cropMode
  item.points = points ? points.map((p) => ({ x: p.x, y: p.y })) : null
  item.cropRect = cropRect ? { ...cropRect } : null
}

function saveMergePositionToActiveItem(posX, posY) {
  const item = getActiveMergeItem()
  if (!item) return
  item.posX = clamp01(posX)
  item.posY = clamp01(posY)
}

function getIdDirValue() {
  return elIdDirH?.checked ? "horizontal" : "vertical"
}

function syncIdDirValue() {
  if (elIdDir) elIdDir.value = getIdDirValue()
}

function getIdArrangeValue() {
  return elIdArrangeFree?.checked ? "free" : "proper"
}

function clearIdSideUI() {
  if (elIdImg0) elIdImg0.style.display = "none"
  if (elIdImg1) elIdImg1.style.display = "none"
  if (elIdEmpty0) elIdEmpty0.style.display = "grid"
  if (elIdEmpty1) elIdEmpty1.style.display = "grid"
  if (elIdImg0) elIdImg0.src = ""
  if (elIdImg1) elIdImg1.src = ""
  if (elIdCrop0) elIdCrop0.value = "rect"
  if (elIdCrop1) elIdCrop1.value = "rect"
}

function updateIdSideUI() {
  const front = idItems[0]?.file || null
  const back = idItems[1]?.file || null
  const urls = []
  if (front && elIdImg0) {
    const url = URL.createObjectURL(front)
    urls.push(url)
    elIdImg0.onload = () => URL.revokeObjectURL(url)
    elIdImg0.src = url
    elIdImg0.style.display = "block"
    if (elIdEmpty0) elIdEmpty0.style.display = "none"
  } else if (elIdImg0) {
    elIdImg0.style.display = "none"
    if (elIdEmpty0) elIdEmpty0.style.display = "grid"
  }
  if (back && elIdImg1) {
    const url = URL.createObjectURL(back)
    urls.push(url)
    elIdImg1.onload = () => URL.revokeObjectURL(url)
    elIdImg1.src = url
    elIdImg1.style.display = "block"
    if (elIdEmpty1) elIdEmpty1.style.display = "none"
  } else if (elIdImg1) {
    elIdImg1.style.display = "none"
    if (elIdEmpty1) elIdEmpty1.style.display = "grid"
  }

  if (elIdCrop0) elIdCrop0.value = idItems[0]?.cropMode === "perspective" ? "perspective" : "rect"
  if (elIdCrop1) elIdCrop1.value = idItems[1]?.cropMode === "perspective" ? "perspective" : "rect"
}

function loadCropFromMergeItem(item) {
  cropMode = item.cropMode || "rect"
  if (elCropMode) elCropMode.value = cropMode
  points = item.points ? item.points.map((p) => ({ x: p.x, y: p.y })) : null
  cropRect = item.cropRect ? { ...item.cropRect } : null
  syncCropUI()
}

function showViewer() {
  elEmpty.style.display = "none"
  elEmptyMerge.style.display = "none"
  elViewer.style.display = "block"
  elMergeViewer.style.display = "none"
  elViewer.setAttribute("aria-hidden", "false")
  elMergeViewer.setAttribute("aria-hidden", "true")
  scheduleRender()
}

function hideViewer() {
  elEmpty.style.display = "grid"
  elEmptyMerge.style.display = "none"
  elViewer.style.display = "none"
  elMergeViewer.style.display = "none"
  elViewer.setAttribute("aria-hidden", "true")
  elMergeViewer.setAttribute("aria-hidden", "true")
}

function showMergeViewer() {
  elEmpty.style.display = "none"
  elEmptyMerge.style.display = "none"
  elViewer.style.display = "none"
  elMergeViewer.style.display = "block"
  elViewer.setAttribute("aria-hidden", "true")
  elMergeViewer.setAttribute("aria-hidden", "false")
}

function showMergeEmpty() {
  elEmpty.style.display = "none"
  elEmptyMerge.style.display = "grid"
  elViewer.style.display = "none"
  elMergeViewer.style.display = "none"
  elViewer.setAttribute("aria-hidden", "true")
  elMergeViewer.setAttribute("aria-hidden", "true")
}

function loadFile(file) {
  currentFile = file
  currentFiles = []
  mergeItems = []
  setStatus("")
  if (!file) {
    hideViewer()
    return
  }

  const tok = (detectTokenEdit += 1)
  const url = URL.createObjectURL(file)
  elImg.onload = () => {
    setDefaultPoints()
    setDefaultRect()
    clearEditBrush()
    showViewer()
    elMeta.textContent = `${file.name} · ${elImg.naturalWidth}×${elImg.naturalHeight} · ${formatBytes(file.size)}`
    URL.revokeObjectURL(url)
    syncEditRefineUI()
  }
  elImg.src = url

  autoDetectEdges(file).then((pts) => {
    if (!pts) return
    if (tok !== detectTokenEdit) return
    if (toolMode !== "edit") return
    if (currentFile !== file) return
    cropMode = "perspective"
    if (elCropMode) elCropMode.value = "perspective"
    points = pts.map((p) => ({ x: p.x, y: p.y }))
    cropRect = rectFromPoints(pts)
    syncCropUI()
    scheduleRender()
  })
}

async function renderMergePreview() {
  if (toolMode !== "merge") return
  if (!mergeItems || mergeItems.length < 2) {
    showMergeEmpty()
    return
  }

  showMergeViewer()
  const dpr = ensureMergeCanvas()
  const ctx = elMergeCanvas.getContext("2d")
  if (!ctx) return

  const { w: vw, h: vh } = getMergeViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const pageMode = elMergePage?.value || "a4"
  const bg = elMergeBg?.value === "transparent" ? "transparent" : "white"
  if (bg === "white") {
    ctx.fillStyle = "rgba(255,255,255,0.08)"
    ctx.fillRect(0, 0, vw, vh)
  }

  const A4_W = Math.round((210 / 25.4) * 96)
  const A4_H = Math.round((297 / 25.4) * 96)
  const MARGIN = Math.round((10 / 25.4) * 96)

  function orderPoints(pts) {
    const s = pts.map((p) => p.x + p.y)
    const d = pts.map((p) => p.x - p.y)
    const tl = pts[s.indexOf(Math.min(...s))]
    const br = pts[s.indexOf(Math.max(...s))]
    const tr = pts[d.indexOf(Math.min(...d))]
    const bl = pts[d.indexOf(Math.max(...d))]
    return [tl, tr, br, bl]
  }

  function dist(a, b) {
    const dx = a.x - b.x
    const dy = a.y - b.y
    return Math.sqrt(dx * dx + dy * dy)
  }

  function computeWarpSize(pts) {
    const [tl, tr, br, bl] = orderPoints(pts)
    const widthA = dist(br, bl)
    const widthB = dist(tr, tl)
    const heightA = dist(tr, br)
    const heightB = dist(tl, bl)
    return { w: Math.max(1, Math.round(Math.max(widthA, widthB))), h: Math.max(1, Math.round(Math.max(heightA, heightB))) }
  }

  function triTransform(s0, s1, s2, d0, d1, d2) {
    const den = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y)
    if (!den) return null
    const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / den
    const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / den
    const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / den
    const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / den
    const e =
      (d0.x * (s1.x * s2.y - s2.x * s1.y) +
        d1.x * (s2.x * s0.y - s0.x * s2.y) +
        d2.x * (s0.x * s1.y - s1.x * s0.y)) /
      den
    const f =
      (d0.y * (s1.x * s2.y - s2.x * s1.y) +
        d1.y * (s2.x * s0.y - s0.x * s2.y) +
        d2.y * (s0.x * s1.y - s1.x * s0.y)) /
      den
    return { a, b, c, d, e, f }
  }

  function warpBitmap(bmp, pts, outW, outH) {
    const oc = document.createElement("canvas")
    oc.width = outW
    oc.height = outH
    const octx = oc.getContext("2d")
    if (!octx) return oc
    const [tl, tr, br, bl] = orderPoints(pts)
    const t1 = triTransform(tl, tr, br, { x: 0, y: 0 }, { x: outW, y: 0 }, { x: outW, y: outH })
    const t2 = triTransform(tl, br, bl, { x: 0, y: 0 }, { x: outW, y: outH }, { x: 0, y: outH })
    octx.imageSmoothingEnabled = true
    octx.imageSmoothingQuality = "high"
    if (t1) {
      octx.save()
      octx.beginPath()
      octx.moveTo(0, 0)
      octx.lineTo(outW, 0)
      octx.lineTo(outW, outH)
      octx.closePath()
      octx.clip()
      octx.setTransform(t1.a, t1.b, t1.c, t1.d, t1.e, t1.f)
      octx.drawImage(bmp, 0, 0)
      octx.restore()
    }
    if (t2) {
      octx.save()
      octx.beginPath()
      octx.moveTo(0, 0)
      octx.lineTo(outW, outH)
      octx.lineTo(0, outH)
      octx.closePath()
      octx.clip()
      octx.setTransform(t2.a, t2.b, t2.c, t2.d, t2.e, t2.f)
      octx.drawImage(bmp, 0, 0)
      octx.restore()
    }
    octx.setTransform(1, 0, 0, 1, 0, 0)
    return oc
  }

  const bitmaps = await Promise.all(mergeItems.map((it) => createImageBitmap(it.file)))
  const dir = elMergeDir?.value === "horizontal" ? "horizontal" : "vertical"
  const gapCm = Number(elGapCm?.value || 0)
  const gapPx = Number.isFinite(gapCm) ? Math.max(0, (gapCm * 96) / 2.54) : 0

  const rendered = bitmaps.map((bmp, i) => {
    const it = mergeItems[i]
    it.w = bmp.width
    it.h = bmp.height

    if (it.cropMode === "perspective" && it.points) {
      const pts = it.points.map((p) => ({ x: p.x * bmp.width, y: p.y * bmp.height }))
      const { w: outW, h: outH } = computeWarpSize(pts)
      const k = JSON.stringify({ m: "p", pts: it.points, w: bmp.width, h: bmp.height })
      if (it._warpKey !== k) {
        it._warpKey = k
        it._warpCanvas = warpBitmap(bmp, pts, outW, outH)
      }
      return { canvas: it._warpCanvas, w: outW, h: outH }
    }

    if (it.cropRect) {
      const r = it.cropRect
      const sx0 = Math.round(Math.max(0, Math.min(1, r.x0)) * bmp.width)
      const sy0 = Math.round(Math.max(0, Math.min(1, r.y0)) * bmp.height)
      const sx1 = Math.round(Math.max(0, Math.min(1, r.x1)) * bmp.width)
      const sy1 = Math.round(Math.max(0, Math.min(1, r.y1)) * bmp.height)
      const sw = Math.max(1, sx1 - sx0)
      const sh = Math.max(1, sy1 - sy0)
      const oc = document.createElement("canvas")
      oc.width = sw
      oc.height = sh
      const octx = oc.getContext("2d")
      if (octx) octx.drawImage(bmp, sx0, sy0, sw, sh, 0, 0, sw, sh)
      return { canvas: oc, w: sw, h: sh }
    }

    return { canvas: bmp, w: bmp.width, h: bmp.height }
  })

  function composeA4Sheet(items) {
    const out = document.createElement("canvas")
    out.width = A4_W
    out.height = A4_H
    const octx = out.getContext("2d")
    if (!octx) return out

    octx.fillStyle = "#ffffff"
    octx.fillRect(0, 0, A4_W, A4_H)
    octx.imageSmoothingEnabled = true
    octx.imageSmoothingQuality = "high"

    const n = items.length
    if (!n) return out
    const availW = Math.max(1, A4_W - MARGIN * 2)
    const availH = Math.max(1, A4_H - MARGIN * 2)

    if (dir === "vertical") {
      const dims = items.map((it) => {
        const s = availW / it.w
        return { w: it.w * s, h: it.h * s, s }
      })
      const totalH = dims.reduce((a, d) => a + d.h, 0) + gapPx * (n - 1)
      const g = totalH > availH ? availH / totalH : 1
      let y = MARGIN
      for (let i = 0; i < n; i += 1) {
        const it = items[i]
        const w = Math.max(1, Math.round(dims[i].w * g))
        const h = Math.max(1, Math.round(dims[i].h * g))
        const x = Math.round(MARGIN + (availW - w) / 2)
        octx.drawImage(it.canvas, x, Math.round(y), w, h)
        y += h + gapPx * g
      }
      return out
    }

    const slotW = (availW - gapPx * (n - 1)) / n
    const dims = items.map((it) => {
      const s = slotW / it.w
      return { w: it.w * s, h: it.h * s, s }
    })
    const maxH = Math.max(...dims.map((d) => d.h), 1)
    const g = maxH > availH ? availH / maxH : 1
    let x = MARGIN
    for (let i = 0; i < n; i += 1) {
      const it = items[i]
      const w = Math.max(1, Math.round(dims[i].w * g))
      const h = Math.max(1, Math.round(dims[i].h * g))
      octx.drawImage(it.canvas, Math.round(x), MARGIN, w, h)
      x += w + gapPx * g
    }
    return out
  }

  const placed = rendered.map((r, i) => {
    if (pageMode !== "a4") return { w: r.w, h: r.h, draw: r.canvas, dx: 0, dy: 0 }
    const it = mergeItems[i]
    const scale = Math.min(A4_W / r.w, A4_H / r.h)
    const iw = Math.max(1, Math.round(r.w * scale))
    const ih = Math.max(1, Math.round(r.h * scale))
    const px = typeof it.posX === "number" ? it.posX : 0.5
    const py = typeof it.posY === "number" ? it.posY : 0.0
    const dx = Math.round((A4_W - iw) * clamp01(px))
    const dy = Math.round((A4_H - ih) * clamp01(py))
    const oc = document.createElement("canvas")
    oc.width = A4_W
    oc.height = A4_H
    const octx = oc.getContext("2d")
    if (octx) {
      octx.fillStyle = "#ffffff"
      octx.fillRect(0, 0, A4_W, A4_H)
      octx.imageSmoothingEnabled = true
      octx.imageSmoothingQuality = "high"
      octx.drawImage(r.canvas, dx, dy, iw, ih)
    }
    return { w: A4_W, h: A4_H, draw: oc, dx: 0, dy: 0 }
  })

  if (pageMode === "a4sheet") {
    const sheet = composeA4Sheet(rendered)
    placed.splice(0, placed.length, { w: A4_W, h: A4_H, draw: sheet, dx: 0, dy: 0 })
  }

  const sizes = placed.map((p) => ({ w: p.w, h: p.h }))
  const maxW = Math.max(...sizes.map((s) => s.w), 1)
  const maxH = Math.max(...sizes.map((s) => s.h), 1)

  const totalW =
    dir === "horizontal"
      ? sizes.reduce((a, s) => a + s.w, 0) + gapPx * (sizes.length - 1)
      : maxW
  const totalH =
    dir === "vertical"
      ? sizes.reduce((a, s) => a + s.h, 0) + gapPx * (sizes.length - 1)
      : maxH

  const scale = Math.min(vw / totalW, vh / totalH)
  const ox = (vw - totalW * scale) / 2
  const oy = (vh - totalH * scale) / 2

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"

  let x = ox
  let y = oy
  for (let i = 0; i < placed.length; i += 1) {
    const p = placed[i]
    const sw = p.w * scale
    const sh = p.h * scale
    const dx = dir === "horizontal" ? x : ox + (maxW * scale - sw) / 2
    const dy = dir === "vertical" ? y : oy + (maxH * scale - sh) / 2
    ctx.drawImage(p.draw, dx, dy, sw, sh)
    if (dir === "horizontal") x += sw + gapPx * scale
    else y += sh + gapPx * scale
  }
}

function loadFiles(files) {
  currentFiles = Array.from(files || []).filter(Boolean)
  currentFile = null
  mergeItems = currentFiles.map((f) => ({
    file: f,
    cropMode: "rect",
    points: [
      { x: 0.0, y: 0.0 },
      { x: 1.0, y: 0.0 },
      { x: 1.0, y: 1.0 },
      { x: 0.0, y: 1.0 },
    ],
    cropRect: { x0: 0.0, y0: 0.0, x1: 1.0, y1: 1.0 },
    posX: 0.5,
    posY: 0.0,
    w: null,
    h: null,
  }))
  mergeActiveIdx = 0
  mergeStage = "preview"
  setStatus("")
  if (currentFiles.length < 2) {
    elMeta.textContent = ""
    showMergeEmpty()
    if (elMergeWhich) elMergeWhich.innerHTML = ""
    return
  }
  const names = currentFiles.length <= 3 ? currentFiles.map((f) => f.name).join(", ") : `${currentFiles.length} images`
  const bytes = currentFiles.reduce((a, f) => a + (f.size || 0), 0)
  elMeta.textContent = `${names} · ${formatBytes(bytes)}`
  if (elMergeWhich) {
    elMergeWhich.innerHTML = ""
    mergeItems.forEach((it, idx) => {
      const opt = document.createElement("option")
      opt.value = String(idx)
      opt.textContent = it.file.name
      elMergeWhich.appendChild(opt)
    })
    elMergeWhich.value = "0"
  }
  renderMergeList()
  renderMergePreview()

  const tok = (detectTokenMerge += 1)
  ;(async () => {
    for (const it of mergeItems) {
      const pts = await autoDetectEdges(it.file)
      if (tok !== detectTokenMerge) return
      if (!pts) continue
      applyDetectedToItem(it, pts)
    }
    renderMergeList()
    if (mergeStage === "preview") renderMergePreview()
    if (mergeStage === "position") renderMergePosition()
    if (mergeStage === "crop") {
      const item = getActiveMergeItem()
      if (item) loadCropFromMergeItem(item)
      scheduleRender()
    }
  })()
}

function renderMergeList() {
  if (!elMergeList) return
  elMergeList.innerHTML = ""
  mergeItems.forEach((it, idx) => {
    const row = document.createElement("div")
    row.className = "mergeItem"
    row.draggable = true
    row.dataset.idx = String(idx)

    const a = document.createElement("div")
    a.className = "mergeItemIndex"
    a.textContent = String(idx + 1)

    const b = document.createElement("div")
    b.className = "mergeItemName"
    b.textContent = it.file.name

    const c = document.createElement("div")
    c.className = "mergeItemTag"
    c.textContent = "drag"

    row.appendChild(a)
    row.appendChild(b)
    row.appendChild(c)

    row.addEventListener("dragstart", (e) => {
      row.classList.add("dragging")
      e.dataTransfer?.setData("text/plain", String(idx))
      e.dataTransfer?.setDragImage(row, 20, 12)
    })
    row.addEventListener("dragend", () => {
      row.classList.remove("dragging")
    })
    row.addEventListener("dragover", (e) => {
      e.preventDefault()
    })
    row.addEventListener("drop", (e) => {
      e.preventDefault()
      const from = Number(e.dataTransfer?.getData("text/plain"))
      const to = Number(row.dataset.idx)
      if (!Number.isFinite(from) || !Number.isFinite(to)) return
      if (from === to) return
      const item = mergeItems[from]
      if (!item) return
      mergeItems.splice(from, 1)
      mergeItems.splice(to, 0, item)
      currentFiles = mergeItems.map((m) => m.file)
      if (mergeActiveIdx === from) mergeActiveIdx = to
      else if (from < mergeActiveIdx && to >= mergeActiveIdx) mergeActiveIdx -= 1
      else if (from > mergeActiveIdx && to <= mergeActiveIdx) mergeActiveIdx += 1
      syncMergeWhich()
      renderMergeList()
      if (mergeStage === "preview") renderMergePreview()
      if (mergeStage === "position") renderMergePosition()
    })

    elMergeList.appendChild(row)
  })
}

function syncMergeWhich() {
  if (!elMergeWhich) return
  elMergeWhich.innerHTML = ""
  mergeItems.forEach((it, idx) => {
    const opt = document.createElement("option")
    opt.value = String(idx)
    opt.textContent = it.file.name
    elMergeWhich.appendChild(opt)
  })
  elMergeWhich.value = String(Math.max(0, Math.min(mergeItems.length - 1, mergeActiveIdx)))
}

function onHandleDown(e) {
  const idx = Number(e.currentTarget.dataset.idx)
  activeIdx = Number.isFinite(idx) ? idx : null
  dragMode = "handle"
  e.currentTarget.setPointerCapture(e.pointerId)
  e.preventDefault()
}

function pointInPoly(pt, poly) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i]
    const b = poly[j]
    const cond = (a.y > pt.y) !== (b.y > pt.y)
    const x = ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y + 1e-9) + a.x
    if (cond && pt.x < x) c = !c
  }
  return c
}

function onOverlayDown(e) {
  if (!currentFile) return
  if (cropMode !== "rect") return
  if (!cropRect) return
  const viewerRect = elViewer.getBoundingClientRect()
  const box = getImageBox()
  const x = e.clientX - viewerRect.left
  const y = e.clientY - viewerRect.top

  const polyNorm = getPolyNorm()
  if (!polyNorm) return
  const poly = polyNorm.map((p) => ({
    x: box.x + p.x * box.w,
    y: box.y + p.y * box.h,
  }))

  if (!pointInPoly({ x, y }, poly)) return
  dragMode = "move"
  dragStart = {
    x,
    y,
    rect: { ...cropRect },
  }
  elOverlay.setPointerCapture(e.pointerId)
  e.preventDefault()
}

function onPointerMove(e) {
  if (!currentFile) return
  const viewerRect = elViewer.getBoundingClientRect()
  const box = getImageBox()
  const x = e.clientX - viewerRect.left
  const y = e.clientY - viewerRect.top
  const px = (x - box.x) / box.w
  const py = (y - box.y) / box.h
  if (dragMode === "handle" && activeIdx !== null) {
    if (cropMode === "perspective") {
      if (!points) return
      points[activeIdx] = { x: clamp01(px), y: clamp01(py) }
      scheduleRender()
      return
    }
    if (cropMode === "rect") {
      if (!cropRect) return
      const nx = clamp01(px)
      const ny = clamp01(py)
      let r = { ...cropRect }
      if (activeIdx === 0) r = { ...r, x0: nx, y0: ny }
      if (activeIdx === 1) r = { ...r, x1: nx, y0: ny }
      if (activeIdx === 2) r = { ...r, x1: nx, y1: ny }
      if (activeIdx === 3) r = { ...r, x0: nx, y1: ny }
      cropRect = clampRect(r)
      scheduleRender()
    }
  }

  if (dragMode === "move" && dragStart && cropMode === "rect" && cropRect) {
    const dx = (x - dragStart.x) / box.w
    const dy = (y - dragStart.y) / box.h
    const r0 = dragStart.rect
    const w = r0.x1 - r0.x0
    const h = r0.y1 - r0.y0
    let x0 = r0.x0 + dx
    let y0 = r0.y0 + dy
    x0 = Math.max(0, Math.min(1 - w, x0))
    y0 = Math.max(0, Math.min(1 - h, y0))
    cropRect = { x0, y0, x1: x0 + w, y1: y0 + h }
    scheduleRender()
  }
}

function onPointerUp() {
  activeIdx = null
  dragMode = null
  dragStart = null
  if (toolMode === "merge" && mergeStage === "crop") saveCropToActiveMergeItem()
  if (toolMode === "idcard" && idStage === "crop") saveCropToActiveIdItem()
  if (toolMode === "photosign" && psStage === "crop") saveCropToActivePhotoSignItem()
}

function syncExportUI() {
  const v = elFmt.value
  elQualityWrap.style.display = v === "jpg" || v === "jpeg" ? "block" : "none"
  elPdfWrap.style.display = v === "pdf" ? "block" : "none"
}

function syncEditBgUI() {
  const on = Boolean(elEditRemoveBg?.checked)
  if (elEditBgOptions) elEditBgOptions.style.display = on ? "block" : "none"
  const mode = String(elEditBgMode?.value || "transparent")
  if (elEditBgColorWrap) elEditBgColorWrap.style.display = on && mode === "color" ? "block" : "none"
  if (elEditBgFileWrap) elEditBgFileWrap.style.display = on && mode === "image" ? "block" : "none"
  syncEditRefineUI()
}

function syncPsPhotoBgUI() {
  const on = Boolean(elPsPhotoRemoveBg?.checked)
  if (elPsPhotoBgOptions) elPsPhotoBgOptions.style.display = on ? "block" : "none"
  const mode = String(elPsPhotoBgMode?.value || "transparent")
  if (elPsPhotoBgColorWrap) elPsPhotoBgColorWrap.style.display = on && mode === "color" ? "block" : "none"
  if (elPsPhotoBgFileWrap) elPsPhotoBgFileWrap.style.display = on && mode === "image" ? "block" : "none"
}

function pointsToNaturalPx() {
  const polyNorm = getPolyNorm()
  if (!polyNorm) return null
  const iw = elImg.naturalWidth || 1
  const ih = elImg.naturalHeight || 1
  return polyNorm.map((p) => ({ x: p.x * iw, y: p.y * ih }))
}

async function download() {
  if (toolMode === "merge") {
    await downloadMerge()
    return
  }
  if (toolMode === "idcard") {
    await downloadIdCard()
    return
  }
  if (toolMode === "photosign") {
    await downloadPhotoSign()
    return
  }
  await downloadEdit()
}

async function downloadEdit() {
  if (!currentFile) {
    setStatus("Upload an image first.", "error")
    return
  }
  if (!getPolyNorm()) {
    setStatus("Crop selection not ready yet.", "error")
    return
  }

  const fmt = elFmt.value
  const pts = pointsToNaturalPx()
  const fd = new FormData()
  fd.append("image", currentFile, currentFile.name)
  fd.append("points_json", JSON.stringify(pts))
  fd.append("enhance_face", elEditEnhance?.checked ? "1" : "0")
  fd.append("remove_bg", elEditRemoveBg?.checked ? "1" : "0")
  if (elEditRemoveBg?.checked) {
    const mode = String(elEditBgMode?.value || "transparent")
    fd.append("remove_bg_quality", String(elEditRemoveBgQuality?.value || "hq"))
    const refineOn = Boolean(elEditRefineBg?.checked)
    if (refineOn && editBrushFgCanvas && editBrushBgCanvas) {
      const bfg = await canvasToPngBlob(editBrushFgCanvas)
      const bbg = await canvasToPngBlob(editBrushBgCanvas)
      const ffg = new File([bfg], "fg_scribble.png", { type: "image/png" })
      const fbg = new File([bbg], "bg_scribble.png", { type: "image/png" })
      fd.append("fg_scribble", ffg, ffg.name)
      fd.append("bg_scribble", fbg, fbg.name)
    }
    fd.append("bg_mode", mode)
    if (mode === "color") fd.append("bg_color", String(elEditBgColor?.value || "#ffffff"))
    if (mode === "image") {
      const f = elEditBgFile?.files?.[0]
      if (!f) {
        setStatus("Select a background image first.", "error")
        return
      }
      fd.append("bg_image", f, f.name || "background")
    }
  }
  fd.append("output_format", fmt)
  fd.append("output_name", elName.value || "")
  fd.append("resize_width", elRw.value || "")
  fd.append("resize_height", elRh.value || "")
  fd.append("jpeg_quality", String(elQuality.value || "85"))
  fd.append("target_kb", elTkb?.value || "")
  fd.append("pdf_width", elPw.value || "")
  fd.append("pdf_height", elPh.value || "")
  fd.append("pdf_unit", elPu.value || "px")

  setStatus("Processing…")
  elDownload.disabled = true
  try {
    const res = await fetch("/api/process", { method: "POST", body: fd })
    if (!res.ok) {
      const t = await res.text()
      throw new Error(t || "Request failed")
    }
    const outBytesHeader = res.headers.get("x-output-bytes")
    const blob = await res.blob()
    const cd = res.headers.get("content-disposition") || ""
    const m = /filename="([^"]+)"/.exec(cd)
    const filename = m ? m[1] : `export.${fmt}`
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    const outBytes = outBytesHeader ? Number(outBytesHeader) : blob.size
    const outText = Number.isFinite(outBytes) ? `Downloaded · ${formatBytes(outBytes)}` : "Downloaded."
    setStatus(outText)
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  } finally {
    elDownload.disabled = false
  }
}

async function downloadMerge() {
  if (!currentFiles || currentFiles.length < 2) {
    setStatus("Upload 2 or more images first.", "error")
    return
  }

  const fmt = elFmt.value
  const fd = new FormData()
  for (const it of mergeItems) fd.append("images", it.file, it.file.name)
  fd.append("merge_dir", elMergeDir?.value || "vertical")
  fd.append("gap_cm", elGapCm?.value || "")
  fd.append("merge_bg", elMergeBg?.value || "white")
  fd.append("merge_page", elMergePage?.value || "a4")
  fd.append("pdf_mode", elMergePdfMode?.value || "stitched")
  fd.append("output_format", fmt)
  fd.append("output_name", elName.value || "")
  fd.append("jpeg_quality", String(elQuality.value || "85"))
  fd.append("target_kb", elTkb?.value || "")
  fd.append("pdf_width", elPw.value || "")
  fd.append("pdf_height", elPh.value || "")
  fd.append("pdf_unit", elPu.value || "px")
  fd.append(
    "positions_json",
    JSON.stringify(
      mergeItems.map((it) => ({
        x: typeof it.posX === "number" ? it.posX : 0.5,
        y: typeof it.posY === "number" ? it.posY : 0.0,
      })),
    ),
  )
  fd.append(
    "crops_json",
    JSON.stringify(
      mergeItems.map((it) => {
        const w = it.w || 1
        const h = it.h || 1
        const cm = it.cropMode || "rect"
        if (cm === "perspective" && it.points) {
          return it.points.map((p) => ({ x: p.x * w, y: p.y * h }))
        }
        if (it.cropRect) {
          const r = it.cropRect
          return [
            { x: r.x0 * w, y: r.y0 * h },
            { x: r.x1 * w, y: r.y0 * h },
            { x: r.x1 * w, y: r.y1 * h },
            { x: r.x0 * w, y: r.y1 * h },
          ]
        }
        return null
      }),
    ),
  )

  setStatus("Merging…")
  elDownload.disabled = true
  try {
    const res = await fetch("/api/merge", { method: "POST", body: fd })
    if (!res.ok) {
      const t = await res.text()
      throw new Error(t || "Request failed")
    }
    const outBytesHeader = res.headers.get("x-output-bytes")
    const blob = await res.blob()
    const cd = res.headers.get("content-disposition") || ""
    const m = /filename="([^"]+)"/.exec(cd)
    const filename = m ? m[1] : `merged.${fmt}`
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    const outBytes = outBytesHeader ? Number(outBytesHeader) : blob.size
    const outText = Number.isFinite(outBytes) ? `Downloaded · ${formatBytes(outBytes)}` : "Downloaded."
    setStatus(outText)
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  } finally {
    elDownload.disabled = false
  }
}

async function downloadIdCard() {
  if (!idItems || idItems.length !== 2) {
    setStatus("Upload exactly 2 images (front + back).", "error")
    return
  }

  syncIdDirValue()
  const fmt = elFmt.value
  const fd = new FormData()
  for (const it of idItems) fd.append("images", it.file, it.file.name)
  fd.append("merge_dir", elIdDir?.value || "vertical")
  fd.append("gap_cm", elIdGapCm?.value || "")
  fd.append("merge_bg", "white")
  fd.append("merge_page", "a4sheet")
  fd.append("pdf_mode", "stitched")
  fd.append("output_format", fmt)
  const stem = (elName.value || "").trim()
  const best = stem || "id_card_front_back"
  fd.append("output_name", best)
  fd.append("jpeg_quality", String(elQuality.value || "85"))
  fd.append("target_kb", elTkb?.value || "")
  fd.append("pdf_width", elPw.value || "")
  fd.append("pdf_height", elPh.value || "")
  fd.append("pdf_unit", elPu.value || "px")
  if (elIdBorder?.checked) fd.append("border_px", "2")
  fd.append(
    "positions_json",
    JSON.stringify(
      idItems.map(() => ({
        x: 0.5,
        y: 0.0,
      })),
    ),
  )
  fd.append(
    "crops_json",
    JSON.stringify(
      idItems.map((it) => {
        const w = it.w || 1
        const h = it.h || 1
        const cm = it.cropMode || "rect"
        if (cm === "perspective" && it.points) {
          return it.points.map((p) => ({ x: p.x * w, y: p.y * h }))
        }
        if (it.cropRect) {
          const r = it.cropRect
          return [
            { x: r.x0 * w, y: r.y0 * h },
            { x: r.x1 * w, y: r.y0 * h },
            { x: r.x1 * w, y: r.y1 * h },
            { x: r.x0 * w, y: r.y1 * h },
          ]
        }
        return null
      }),
    ),
  )

  setStatus("Building ID card sheet…")
  elDownload.disabled = true
  try {
    const res = await fetch("/api/merge", { method: "POST", body: fd })
    if (!res.ok) {
      const t = await res.text()
      throw new Error(t || "Request failed")
    }
    const outBytesHeader = res.headers.get("x-output-bytes")
    const blob = await res.blob()
    const cd = res.headers.get("content-disposition") || ""
    const m = /filename="([^"]+)"/.exec(cd)
    const filename = m ? m[1] : `idcard.${fmt}`
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    const outBytes = outBytesHeader ? Number(outBytesHeader) : blob.size
    const outText = Number.isFinite(outBytes) ? `Downloaded · ${formatBytes(outBytes)}` : "Downloaded."
    setStatus(outText)
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  } finally {
    elDownload.disabled = false
  }
}

async function downloadPhotoSign() {
  if (!psPhoto || !psSign) {
    setStatus("Upload photo and signature first.", "error")
    return
  }

  const fmt = elFmt.value
  const fd = new FormData()
  fd.append("photo", psPhoto, psPhoto.name || "photo")
  fd.append("sign", psSign, psSign.name || "signature")
  fd.append("remove_bg", elPsRemoveBg?.checked ? "1" : "0")
  fd.append("photo_enhance", elPsPhotoEnhance?.checked ? "1" : "0")
  fd.append("photo_remove_bg", elPsPhotoRemoveBg?.checked ? "1" : "0")
  if (elPsPhotoRemoveBg?.checked) {
    const mode = String(elPsPhotoBgMode?.value || "transparent")
    fd.append("photo_remove_bg_quality", String(elPsPhotoRemoveBgQuality?.value || "hq"))
    fd.append("photo_bg_mode", mode)
    if (mode === "color") fd.append("photo_bg_color", String(elPsPhotoBgColor?.value || "#ffffff"))
    if (mode === "image") {
      const f = elPsPhotoBgFile?.files?.[0]
      if (!f) {
        setStatus("Select a background image first.", "error")
        return
      }
      fd.append("photo_bg_image", f, f.name || "background")
    }
  }
  fd.append("photo_points_json", await photoSignItemPointsJson(psPhotoItem))
  fd.append("sign_points_json", await photoSignItemPointsJson(psSignItem))
  fd.append("sign_size_pct", String(elPsSize?.value || "32"))
  fd.append("bottom_margin_pct", String(elPsBottom?.value || "5"))
  fd.append("opacity_pct", String(elPsOpacity?.value || "100"))
  fd.append("resize_width", elPsOutW?.value || "")
  fd.append("resize_height", elPsOutH?.value || "")
  fd.append("output_format", fmt)
  fd.append("output_name", elName.value || "")
  fd.append("jpeg_quality", String(elQuality.value || "85"))
  fd.append("target_kb", elTkb?.value || "")
  fd.append("pdf_width", elPw.value || "")
  fd.append("pdf_height", elPh.value || "")
  fd.append("pdf_unit", elPu.value || "px")

  setStatus("Merging photo + signature…")
  elDownload.disabled = true
  try {
    const res = await fetch("/api/photo_sign", { method: "POST", body: fd })
    if (!res.ok) {
      const t = await res.text()
      throw new Error(t || "Request failed")
    }
    const outBytesHeader = res.headers.get("x-output-bytes")
    const blob = await res.blob()
    const cd = res.headers.get("content-disposition") || ""
    const m = /filename="([^"]+)"/.exec(cd)
    const filename = m ? m[1] : `photo_signature.${fmt}`
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    const outBytes = outBytesHeader ? Number(outBytesHeader) : blob.size
    const outText = Number.isFinite(outBytes) ? `Downloaded · ${formatBytes(outBytes)}` : "Downloaded."
    setStatus(outText)
  } catch (e) {
    setStatus(e instanceof Error ? e.message : "Error", "error")
  } finally {
    elDownload.disabled = false
  }
}

function wireDropZone() {
  elDrop.addEventListener("dragover", (e) => {
    e.preventDefault()
  })
  elDrop.addEventListener("drop", (e) => {
    e.preventDefault()
    const f = e.dataTransfer?.files?.[0]
    if (f) loadFile(f)
  })

  elDropMulti?.addEventListener("dragover", (e) => {
    e.preventDefault()
  })
  elDropMulti?.addEventListener("drop", (e) => {
    e.preventDefault()
    const files = e.dataTransfer?.files
    if (!files || !files.length) return
    if (toolMode === "idcard") loadIdFiles(files)
    else loadFiles(files)
  })

  elIdDrop?.addEventListener("dragover", (e) => {
    e.preventDefault()
  })
  elIdDrop?.addEventListener("drop", (e) => {
    e.preventDefault()
    const files = e.dataTransfer?.files
    if (!files || !files.length) return
    loadIdFiles(files)
  })

  elPsPhotoDrop?.addEventListener("dragover", (e) => {
    e.preventDefault()
  })
  elPsPhotoDrop?.addEventListener("drop", (e) => {
    e.preventDefault()
    const f = e.dataTransfer?.files?.[0]
    if (!f) return
    psPhoto = f
    psPhotoItem = initPhotoSignItem(f)
    psStage = "preview"
    setStatus("")
    elMeta.textContent = `Photo + Signature · ${f.name}`
    updatePhotoSignPreviews()
    if (toolMode === "photosign") renderPhotoSignPreview()
  })

  elPsSignDrop?.addEventListener("dragover", (e) => {
    e.preventDefault()
  })
  elPsSignDrop?.addEventListener("drop", (e) => {
    e.preventDefault()
    const f = e.dataTransfer?.files?.[0]
    if (!f) return
    psSign = f
    psSignItem = initPhotoSignItem(f)
    psSignRemovedBlob = null
    psStage = "preview"
    setStatus("")
    updatePhotoSignPreviews()
    if (toolMode === "photosign") renderPhotoSignPreview()
  })
}

elFile.addEventListener("change", (e) => {
  const f = e.target.files?.[0]
  if (f) loadFile(f)
})

elFiles?.addEventListener("change", (e) => {
  const files = e.target.files
  if (!files) return
  if (toolMode === "idcard") loadIdFiles(files)
  else loadFiles(files)
})

elReset.addEventListener("click", () => {
  if (!currentFile) return
  setDefaultPoints()
  setDefaultRect()
  scheduleRender()
})

elFit.addEventListener("click", () => {
  if (!currentFile) return
  fitMode = fitMode === "contain" ? "cover" : "contain"
  elImg.style.objectFit = fitMode
  elFit.textContent = fitMode === "contain" ? "Fit image" : "Cover image"
  scheduleRender()
})

elFmt.addEventListener("change", syncExportUI)
elQuality.addEventListener("input", () => {
  elQualityValue.textContent = String(elQuality.value)
})
elDownload.addEventListener("click", download)

elEditRemoveBg?.addEventListener("change", syncEditBgUI)
elEditBgMode?.addEventListener("change", syncEditBgUI)
elEditRemoveBgQuality?.addEventListener("change", () => {})
elEditRefineBg?.addEventListener("change", syncEditRefineUI)
elEditBrushMode?.addEventListener("change", () => {})
elEditBrushSize?.addEventListener("input", () => {})
elEditClearBrush?.addEventListener("click", () => clearEditBrush())

window.addEventListener("resize", scheduleRender)
window.addEventListener("resize", () => {
  renderMergePreview()
  renderMergePosition()
  ensureScribbleCanvas()
})
window.addEventListener("pointermove", (e) => {
  onPointerMove(e)
  onMergeCanvasMove(e)
})
window.addEventListener("pointerup", () => {
  onPointerUp()
  onMergeCanvasUp()
})
elOverlay.addEventListener("pointerdown", onOverlayDown)
elMergeCanvas.addEventListener("pointerdown", onMergeCanvasDown)
elScribble?.addEventListener("pointerdown", (e) => {
  const on = Boolean(elEditRemoveBg?.checked) && Boolean(elEditRefineBg?.checked) && toolMode === "edit"
  if (!on) return
  const vr = elViewer.getBoundingClientRect()
  const px = e.clientX - vr.left
  const py = e.clientY - vr.top
  editBrushLast = { x: px, y: py }
  editBrushStrokeTo(px, py, px, py)
  try {
    elScribble.setPointerCapture(e.pointerId)
  } catch {}
  e.preventDefault()
  e.stopPropagation()
})
elScribble?.addEventListener("pointermove", (e) => {
  const on = Boolean(elEditRemoveBg?.checked) && Boolean(elEditRefineBg?.checked) && toolMode === "edit"
  if (!on) return
  const vr = elViewer.getBoundingClientRect()
  const px = e.clientX - vr.left
  const py = e.clientY - vr.top
  if (editBrushLast) {
    editBrushStrokeTo(editBrushLast.x, editBrushLast.y, px, py)
    editBrushLast = { x: px, y: py }
  } else {
    const rDisp = Number(elEditBrushSize?.value || 20)
    const mode = String(elEditBrushMode?.value || "keep")
    const col = mode === "remove" ? "rgba(255,60,60,0.7)" : "rgba(60,255,120,0.7)"
    const dpr = ensureScribbleCanvas()
    const sctx = elScribble?.getContext("2d")
    if (sctx) {
      const { w, h } = getViewerSize()
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sctx.clearRect(0, 0, w, h)
      sctx.strokeStyle = col
      sctx.lineWidth = 1.5
      sctx.beginPath()
      sctx.arc(px, py, rDisp, 0, Math.PI * 2)
      sctx.stroke()
    }
  }
  e.preventDefault()
  e.stopPropagation()
})
elScribble?.addEventListener("pointerleave", () => {
  if (!editBrushLast) {
    const on = Boolean(elEditRemoveBg?.checked) && Boolean(elEditRefineBg?.checked) && toolMode === "edit"
    if (on) redrawScribbleOverlay()
  }
})
elScribble?.addEventListener("pointerup", (e) => {
  editBrushLast = null
  try {
    elScribble.releasePointerCapture(e.pointerId)
  } catch {}
})
elScribble?.addEventListener("pointercancel", () => {
  editBrushLast = null
})

function syncCropUI() {
  cropMode = elCropMode?.value === "perspective" ? "perspective" : "rect"
  if (elCropHint) {
    elCropHint.textContent =
      cropMode === "perspective"
        ? "Drag the 4 corner points onto the document/area you want. The server will deskew and crop."
        : "Drag the crop box corners to resize. Drag inside the box to move it."
  }
  if (currentFile) scheduleRender()
  if (toolMode === "merge" && mergeStage === "crop") saveCropToActiveMergeItem()
  if (toolMode === "idcard" && idStage === "crop") saveCropToActiveIdItem()
  if (toolMode === "photosign" && psStage === "crop") saveCropToActivePhotoSignItem()
}

elCropMode?.addEventListener("change", syncCropUI)

function syncToolUI() {
  const tv = elToolMode?.value || "edit"
  toolMode = tv === "merge" ? "merge" : tv === "idcard" ? "idcard" : tv === "photosign" ? "photosign" : "edit"
  const isMerge = toolMode === "merge"
  const isId = toolMode === "idcard"
  const isPs = toolMode === "photosign"
  if (elDropMulti) elDropMulti.style.display = isMerge ? "block" : "none"
  if (elDrop) elDrop.style.display = toolMode === "edit" ? "block" : "none"
  if (elIdDrop) elIdDrop.style.display = isId ? "block" : "none"
  if (elPhotoSignControls) elPhotoSignControls.style.display = isPs ? "block" : "none"
  if (elEditControls) elEditControls.style.display = toolMode === "edit" ? "block" : "none"
  if (elEditAdvancedOptions) elEditAdvancedOptions.style.display = toolMode === "edit" ? "block" : "none"
  if (elResizeControls) elResizeControls.style.display = toolMode === "edit" ? "block" : "none"
  if (elMergeControls) elMergeControls.style.display = isMerge ? "block" : "none"
  if (elIdCardControls) elIdCardControls.style.display = isId ? "block" : "none"
  syncEditBgUI()
  syncPsPhotoBgUI()
  if (isMerge) {
    clearPhotoSignUI()
    currentFile = null
    currentFiles = []
    mergeItems = []
    mergeStage = "preview"
    if (elMergeWhich) elMergeWhich.innerHTML = ""
    if (elMergeList) elMergeList.innerHTML = ""
    hideViewer()
    showMergeEmpty()
  } else if (isId) {
    clearPhotoSignUI()
    currentFile = null
    currentFiles = []
    mergeItems = []
    mergeStage = "preview"
    idItems = []
    idActiveIdx = 0
    idStage = "preview"
    idArrange = getIdArrangeValue()
    if (elIdWhich) elIdWhich.innerHTML = ""
    if (elIdList) elIdList.innerHTML = ""
    hideViewer()
    showMergeEmpty()
    clearIdSideUI()
  } else if (isPs) {
    psUseServerPreview = false
    psStage = "preview"
    currentFile = null
    currentFiles = []
    mergeItems = []
    mergeStage = "preview"
    idItems = []
    idActiveIdx = 0
    idStage = "preview"
    if (elIdWhich) elIdWhich.innerHTML = ""
    if (elIdList) elIdList.innerHTML = ""
    clearIdSideUI()
    hideViewer()
    showMergeEmpty()
    updatePhotoSignPreviews()
    if (psPhoto) elMeta.textContent = `Photo + Signature · ${psPhoto.name}`
    else elMeta.textContent = ""
    if (elEditControls) elEditControls.style.display = "none"
    if (elResizeControls) elResizeControls.style.display = "none"
  } else {
    currentFiles = []
    mergeItems = []
    mergeStage = "preview"
    if (elMergeWhich) elMergeWhich.innerHTML = ""
    if (elMergeList) elMergeList.innerHTML = ""
    hideViewer()
    clearPhotoSignUI()
  }
}

elToolMode?.addEventListener("change", syncToolUI)
elMergeDir?.addEventListener("change", renderMergePreview)
elGapCm?.addEventListener("input", renderMergePreview)
elMergeBg?.addEventListener("change", renderMergePreview)
elMergePage?.addEventListener("change", () => {
  if (toolMode !== "merge") return
  if (mergeStage === "position" && elMergePage.value !== "a4") startMergePreview()
  renderMergePreview()
})
elMergePdfMode?.addEventListener("change", () => {
  if (toolMode !== "merge") return
})
elMergeWhich?.addEventListener("change", () => {
  mergeActiveIdx = Number(elMergeWhich.value || "0") || 0
  if (toolMode === "merge" && mergeStage === "crop") startMergeCrop()
  if (toolMode === "merge" && mergeStage === "position") startMergePosition()
})
elMergeEdit?.addEventListener("click", () => startMergeCrop())
elMergePos?.addEventListener("click", () => startMergePosition())
elMergePreview?.addEventListener("click", () => startMergePreview())

elIdDirV?.addEventListener("change", () => {
  syncIdDirValue()
  renderIdPreview()
})
elIdDirH?.addEventListener("change", () => {
  syncIdDirValue()
  renderIdPreview()
})
elIdGapCm?.addEventListener("input", renderIdPreview)
elIdBorder?.addEventListener("change", renderIdPreview)
elIdArrangeProper?.addEventListener("change", () => {
  idArrange = getIdArrangeValue()
  renderIdList()
})
elIdArrangeFree?.addEventListener("change", () => {
  idArrange = getIdArrangeValue()
  renderIdList()
})

elIdFiles?.addEventListener("change", (e) => {
  const files = e.target.files
  if (!files) return
  loadIdFiles(files)
})

elIdSwap?.addEventListener("click", () => {
  if (!idItems || idItems.length !== 2) return
  const a = idItems[0]
  const b = idItems[1]
  idItems[0] = b
  idItems[1] = a
  if (idActiveIdx === 0) idActiveIdx = 1
  else if (idActiveIdx === 1) idActiveIdx = 0
  updateIdSideUI()
  renderIdWhich()
  renderIdList()
  if (idStage === "preview") renderIdPreview()
})

elPsPhotoFile?.addEventListener("change", (e) => {
  const f = e.target.files?.[0]
  if (!f) return
  psPhoto = f
  psPhotoItem = initPhotoSignItem(f)
  psStage = "preview"
  setStatus("")
  elMeta.textContent = `Photo + Signature · ${f.name}`
  updatePhotoSignPreviews()
  if (toolMode === "photosign") renderPhotoSignPreview()
})

elPsSignFile?.addEventListener("change", (e) => {
  const f = e.target.files?.[0]
  if (!f) return
  psSign = f
  psSignItem = initPhotoSignItem(f)
  psSignRemovedBlob = null
  psStage = "preview"
  setStatus("")
  updatePhotoSignPreviews()
  if (toolMode === "photosign") renderPhotoSignPreview()
})

elPsRemoveBg?.addEventListener("change", () => {
  updatePhotoSignPreviews()
  if (toolMode === "photosign") renderPhotoSignPreview()
})

elPsPhotoEnhance?.addEventListener("change", () => {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  renderPhotoSignPreview()
})

elPsPhotoRemoveBg?.addEventListener("change", () => {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  syncPsPhotoBgUI()
  renderPhotoSignPreview()
})

elPsPhotoBgMode?.addEventListener("change", () => {
  syncPsPhotoBgUI()
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  renderPhotoSignPreview()
})
elPsPhotoRemoveBgQuality?.addEventListener("change", () => {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  renderPhotoSignPreview()
})
elPsPhotoBgColor?.addEventListener("input", () => {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  renderPhotoSignPreview()
})
elPsPhotoBgFile?.addEventListener("change", () => {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  renderPhotoSignPreview()
})

elPsSize?.addEventListener("input", () => {
  if (elPsSizeValue) elPsSizeValue.textContent = String(elPsSize.value)
  if (toolMode === "photosign") renderPhotoSignPreview()
})
elPsBottom?.addEventListener("input", () => {
  if (elPsBottomValue) elPsBottomValue.textContent = String(elPsBottom.value)
  if (toolMode === "photosign") renderPhotoSignPreview()
})
elPsOpacity?.addEventListener("input", () => {
  if (elPsOpacityValue) elPsOpacityValue.textContent = String(elPsOpacity.value)
  if (toolMode === "photosign") renderPhotoSignPreview()
})

elPsPreview?.addEventListener("click", () => {
  if (toolMode === "photosign") startPhotoSignPreview()
})

elPsEditPhotoCrop?.addEventListener("click", () => {
  if (toolMode !== "photosign") return
  startPhotoSignCrop("photo")
})

elPsEditSignCrop?.addEventListener("click", () => {
  if (toolMode !== "photosign") return
  startPhotoSignCrop("sign")
})

function loadIdFiles(files) {
  const arr = Array.from(files || []).filter(Boolean)
  idItems = arr.slice(0, 2).map((f) => ({
    file: f,
    cropMode: "rect",
    points: [
      { x: 0.0, y: 0.0 },
      { x: 1.0, y: 0.0 },
      { x: 1.0, y: 1.0 },
      { x: 0.0, y: 1.0 },
    ],
    cropRect: { x0: 0.0, y0: 0.0, x1: 1.0, y1: 1.0 },
    w: null,
    h: null,
  }))
  idActiveIdx = 0
  idStage = "preview"
  setStatus("")
  if (idItems.length !== 2) {
    elMeta.textContent = ""
    showMergeEmpty()
    if (elIdWhich) elIdWhich.innerHTML = ""
    if (elIdList) elIdList.innerHTML = ""
    clearIdSideUI()
    return
  }

  const bytes = idItems.reduce((a, it) => a + (it.file.size || 0), 0)
  elMeta.textContent = `ID Card Maker · 2 images · ${formatBytes(bytes)}`
  syncIdDirValue()
  idArrange = getIdArrangeValue()
  updateIdSideUI()
  renderIdWhich()
  renderIdList()
  renderIdPreview()

  const tok = (detectTokenId += 1)
  ;(async () => {
    for (const it of idItems) {
      const pts = await autoDetectEdges(it.file)
      if (tok !== detectTokenId) return
      if (!pts) continue
      applyDetectedToItem(it, pts)
    }
    updateIdSideUI()
    renderIdWhich()
    renderIdList()
    if (idStage === "preview") renderIdPreview()
    if (toolMode === "idcard" && idStage === "crop") startIdCrop()
  })()
}

function renderIdWhich() {
  if (!elIdWhich) return
  elIdWhich.innerHTML = ""
  idItems.forEach((it, idx) => {
    const opt = document.createElement("option")
    opt.value = String(idx)
    opt.textContent = idx === 0 ? `Front: ${it.file.name}` : `Back: ${it.file.name}`
    elIdWhich.appendChild(opt)
  })
  elIdWhich.value = String(idActiveIdx)
}

function renderIdList() {
  if (!elIdList) return
  elIdList.innerHTML = ""
  const canReorder = idArrange === "free"
  idItems.forEach((it, idx) => {
    const row = document.createElement("div")
    row.className = "mergeItem"
    row.draggable = canReorder
    row.dataset.idx = String(idx)

    const a = document.createElement("div")
    a.className = "mergeItemIndex"
    a.textContent = idx === 0 ? "F" : "B"

    const b = document.createElement("div")
    b.className = "mergeItemName"
    b.textContent = it.file.name

    const c = document.createElement("div")
    c.className = "mergeItemTag"
    c.textContent = canReorder ? "drag" : "locked"

    row.appendChild(a)
    row.appendChild(b)
    row.appendChild(c)

    row.addEventListener("click", () => {
      idActiveIdx = idx
      renderIdWhich()
    })

    if (canReorder) {
      row.addEventListener("dragstart", (e) => {
        row.classList.add("dragging")
        e.dataTransfer?.setData("text/plain", String(idx))
        e.dataTransfer?.setDragImage(row, 20, 12)
      })
      row.addEventListener("dragend", () => {
        row.classList.remove("dragging")
      })
      row.addEventListener("dragover", (e) => {
        e.preventDefault()
      })
      row.addEventListener("drop", (e) => {
        e.preventDefault()
        const from = Number(e.dataTransfer?.getData("text/plain"))
        const to = Number(row.dataset.idx)
        if (!Number.isFinite(from) || !Number.isFinite(to)) return
        if (from === to) return
        const item = idItems[from]
        if (!item) return
        idItems.splice(from, 1)
        idItems.splice(to, 0, item)
        if (idActiveIdx === from) idActiveIdx = to
        else if (from < idActiveIdx && to >= idActiveIdx) idActiveIdx -= 1
        else if (from > idActiveIdx && to <= idActiveIdx) idActiveIdx += 1
        updateIdSideUI()
        renderIdWhich()
        renderIdList()
        if (idStage === "preview") renderIdPreview()
      })
    }

    elIdList.appendChild(row)
  })
}

async function renderIdPreview() {
  if (toolMode !== "idcard") return
  if (!idItems || idItems.length !== 2) {
    showMergeEmpty()
    return
  }

  showMergeViewer()
  const dir = getIdDirValue() === "horizontal" ? "horizontal" : "vertical"
  const gapCm = Number(elIdGapCm?.value || 0.2)
  const gapPx = Number.isFinite(gapCm) ? Math.max(0, (gapCm * 96) / 2.54) : 0
  const addBorder = Boolean(elIdBorder?.checked)

  const A4_W = Math.round((210 / 25.4) * 96)
  const A4_H = Math.round((297 / 25.4) * 96)
  const MARGIN = Math.round((10 / 25.4) * 96)

  const dpr = ensureMergeCanvas()
  const ctx = elMergeCanvas.getContext("2d")
  if (!ctx) return
  const { w: vw, h: vh } = getMergeViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const s = Math.min(vw / A4_W, vh / A4_H)
  const ox = (vw - A4_W * s) / 2
  const oy = (vh - A4_H * s) / 2
  ctx.fillStyle = "rgba(255,255,255,0.10)"
  ctx.fillRect(ox, oy, A4_W * s, A4_H * s)
  ctx.strokeStyle = "rgba(255,255,255,0.22)"
  ctx.lineWidth = 1
  ctx.strokeRect(ox + 0.5, oy + 0.5, A4_W * s - 1, A4_H * s - 1)

  const bitmaps = await Promise.all(idItems.map((it) => createImageBitmap(it.file)))
  bitmaps.forEach((bmp, i) => {
    idItems[i].w = bmp.width
    idItems[i].h = bmp.height
  })

  const availW = Math.max(1, A4_W - MARGIN * 2)
  const availH = Math.max(1, A4_H - MARGIN * 2)
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"

  const imgs = bitmaps.map((bmp) => ({ canvas: bmp, w: bmp.width, h: bmp.height }))
  if (addBorder) {
    ctx.strokeStyle = "rgba(255,255,255,0.55)"
    ctx.lineWidth = 1
  }

  if (dir === "vertical") {
    const dims = imgs.map((it) => {
      const k = availW / it.w
      return { w: it.w * k, h: it.h * k }
    })
    const totalH = dims.reduce((a, d) => a + d.h, 0) + gapPx * (imgs.length - 1)
    const g = totalH > availH ? availH / totalH : 1
    let y = MARGIN
    for (let i = 0; i < imgs.length; i += 1) {
      const w = Math.max(1, Math.round(dims[i].w * g))
      const h = Math.max(1, Math.round(dims[i].h * g))
      const x = Math.round(MARGIN + (availW - w) / 2)
      ctx.drawImage(imgs[i].canvas, ox + x * s, oy + y * s, w * s, h * s)
      if (addBorder) ctx.strokeRect(ox + x * s + 0.5, oy + y * s + 0.5, w * s - 1, h * s - 1)
      y += h + gapPx * g
    }
    return
  }

  const slotW = (availW - gapPx * (imgs.length - 1)) / imgs.length
  const dims = imgs.map((it) => {
    const k = slotW / it.w
    return { w: it.w * k, h: it.h * k }
  })
  const maxH = Math.max(...dims.map((d) => d.h), 1)
  const g = maxH > availH ? availH / maxH : 1
  let x = MARGIN
  for (let i = 0; i < imgs.length; i += 1) {
    const w = Math.max(1, Math.round(dims[i].w * g))
    const h = Math.max(1, Math.round(dims[i].h * g))
    ctx.drawImage(imgs[i].canvas, ox + x * s, oy + MARGIN * s, w * s, h * s)
    if (addBorder) ctx.strokeRect(ox + x * s + 0.5, oy + MARGIN * s + 0.5, w * s - 1, h * s - 1)
    x += w + gapPx * g
  }
}

function startPhotoSignCrop(which) {
  if (toolMode !== "photosign") return
  psUseServerPreview = false
  if (!psPhotoItem && psPhoto) psPhotoItem = initPhotoSignItem(psPhoto)
  if (!psSignItem && psSign) psSignItem = initPhotoSignItem(psSign)
  psActive = which === "sign" ? "sign" : "photo"
  const item = getActivePhotoSignItem()
  if (!item) return
  psStage = "crop"
  if (elEditControls) elEditControls.style.display = "block"
  if (elEditAdvancedOptions) elEditAdvancedOptions.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  loadCropFromPhotoSignItem(item)
  const url = URL.createObjectURL(item.file)
  elImg.onload = () => {
    scheduleRender()
    URL.revokeObjectURL(url)
  }
  elImg.src = url
  currentFile = item.file
  showViewer()
}

function startPhotoSignPreview() {
  if (toolMode !== "photosign") return
  psUseServerPreview = true
  psStage = "preview"
  if (elEditControls) elEditControls.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  renderPhotoSignPreview()
}

function startIdCrop() {
  if (toolMode !== "idcard") return
  if (!idItems || idItems.length !== 2) return
  idStage = "crop"
  if (elEditControls) elEditControls.style.display = "block"
  if (elEditAdvancedOptions) elEditAdvancedOptions.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  const item = getActiveIdItem()
  if (!item) return
  loadCropFromMergeItem(item)
  const url = URL.createObjectURL(item.file)
  elImg.onload = () => {
    scheduleRender()
    URL.revokeObjectURL(url)
  }
  elImg.src = url
  currentFile = item.file
  showViewer()
}

function startIdPreview() {
  if (toolMode !== "idcard") return
  idStage = "preview"
  if (elEditControls) elEditControls.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  renderIdPreview()
}

elIdWhich?.addEventListener("change", () => {
  idActiveIdx = Number(elIdWhich.value || "0") || 0
  if (toolMode === "idcard" && idStage === "crop") startIdCrop()
})
elIdEdit?.addEventListener("click", () => startIdCrop())
elIdPreview?.addEventListener("click", () => startIdPreview())

elIdEdit0?.addEventListener("click", () => {
  idActiveIdx = 0
  startIdCrop()
})
elIdEdit1?.addEventListener("click", () => {
  idActiveIdx = 1
  startIdCrop()
})

elIdCrop0?.addEventListener("change", () => {
  const item = idItems[0]
  if (!item) return
  item.cropMode = elIdCrop0.value === "perspective" ? "perspective" : "rect"
  if (toolMode === "idcard" && idStage === "crop" && idActiveIdx === 0) startIdCrop()
})
elIdCrop1?.addEventListener("change", () => {
  const item = idItems[1]
  if (!item) return
  item.cropMode = elIdCrop1.value === "perspective" ? "perspective" : "rect"
  if (toolMode === "idcard" && idStage === "crop" && idActiveIdx === 1) startIdCrop()
})
wireDropZone()
syncExportUI()
syncCropUI()
syncToolUI()
hideViewer()

function startMergePreview() {
  if (toolMode !== "merge") return
  mergeStage = "preview"
  if (elEditControls) elEditControls.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  renderMergePreview()
}

function startMergeCrop() {
  if (toolMode !== "merge") return
  if (!mergeItems || mergeItems.length < 2) return
  mergeStage = "crop"
  if (elEditControls) elEditControls.style.display = "block"
  if (elEditAdvancedOptions) elEditAdvancedOptions.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  const item = getActiveMergeItem()
  if (!item) return
  loadCropFromMergeItem(item)
  const url = URL.createObjectURL(item.file)
  elImg.onload = () => {
    scheduleRender()
    URL.revokeObjectURL(url)
  }
  elImg.src = url
  currentFile = item.file
  showViewer()
}

function startMergePosition() {
  if (toolMode !== "merge") return
  if (!mergeItems || mergeItems.length < 2) return
  if (elMergePage?.value !== "a4") {
    setStatus("Edit position works only with 'A4 (white)'.", "error")
    return
  }
  mergeStage = "position"
  if (elEditControls) elEditControls.style.display = "none"
  if (elResizeControls) elResizeControls.style.display = "none"
  showMergeViewer()
  renderMergePosition()
}

async function renderMergePosition() {
  if (toolMode !== "merge") return
  if (mergeStage !== "position") return
  const item = getActiveMergeItem()
  if (!item) return
  const bmp = await createImageBitmap(item.file)
  const dpr = ensureMergeCanvas()
  const ctx = elMergeCanvas.getContext("2d")
  if (!ctx) return
  const { w: vw, h: vh } = getMergeViewerSize()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, vw, vh)

  const A4_W = Math.round((210 / 25.4) * 96)
  const A4_H = Math.round((297 / 25.4) * 96)
  const s = Math.min(vw / A4_W, vh / A4_H)
  const ox = (vw - A4_W * s) / 2
  const oy = (vh - A4_H * s) / 2

  ctx.fillStyle = "rgba(255,255,255,0.10)"
  ctx.fillRect(ox, oy, A4_W * s, A4_H * s)
  ctx.strokeStyle = "rgba(255,255,255,0.22)"
  ctx.lineWidth = 1
  ctx.strokeRect(ox + 0.5, oy + 0.5, A4_W * s - 1, A4_H * s - 1)

  let srcCanvas = null
  let srcW = bmp.width
  let srcH = bmp.height

  if (item.cropMode === "perspective" && item.points) {
    const pts = item.points.map((p) => ({ x: p.x * bmp.width, y: p.y * bmp.height }))
    const order = (pts2) => {
      const ss = pts2.map((p) => p.x + p.y)
      const dd = pts2.map((p) => p.x - p.y)
      const tl = pts2[ss.indexOf(Math.min(...ss))]
      const br = pts2[ss.indexOf(Math.max(...ss))]
      const tr = pts2[dd.indexOf(Math.min(...dd))]
      const bl = pts2[dd.indexOf(Math.max(...dd))]
      return [tl, tr, br, bl]
    }
    const dist = (a, b) => Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2)
    const [tl, tr, br, bl] = order(pts)
    const outW = Math.max(1, Math.round(Math.max(dist(br, bl), dist(tr, tl))))
    const outH = Math.max(1, Math.round(Math.max(dist(tr, br), dist(tl, bl))))
    const k = JSON.stringify({ m: "p", pts: item.points, w: bmp.width, h: bmp.height })
    if (item._warpKey !== k) {
      item._warpKey = k
      const tmp = document.createElement("canvas")
      tmp.width = outW
      tmp.height = outH
      const tctx = tmp.getContext("2d")
      if (tctx) {
        const tri = (s0, s1, s2, d0, d1, d2) => {
          const den = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y)
          if (!den) return null
          const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / den
          const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / den
          const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / den
          const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / den
          const e =
            (d0.x * (s1.x * s2.y - s2.x * s1.y) +
              d1.x * (s2.x * s0.y - s0.x * s2.y) +
              d2.x * (s0.x * s1.y - s1.x * s0.y)) /
            den
          const f =
            (d0.y * (s1.x * s2.y - s2.x * s1.y) +
              d1.y * (s2.x * s0.y - s0.x * s2.y) +
              d2.y * (s0.x * s1.y - s1.x * s0.y)) /
            den
          return { a, b, c, d, e, f }
        }
        const [tl2, tr2, br2, bl2] = order(pts)
        const t1 = tri(tl2, tr2, br2, { x: 0, y: 0 }, { x: outW, y: 0 }, { x: outW, y: outH })
        const t2 = tri(tl2, br2, bl2, { x: 0, y: 0 }, { x: outW, y: outH }, { x: 0, y: outH })
        tctx.imageSmoothingEnabled = true
        tctx.imageSmoothingQuality = "high"
        if (t1) {
          tctx.save()
          tctx.beginPath()
          tctx.moveTo(0, 0)
          tctx.lineTo(outW, 0)
          tctx.lineTo(outW, outH)
          tctx.closePath()
          tctx.clip()
          tctx.setTransform(t1.a, t1.b, t1.c, t1.d, t1.e, t1.f)
          tctx.drawImage(bmp, 0, 0)
          tctx.restore()
        }
        if (t2) {
          tctx.save()
          tctx.beginPath()
          tctx.moveTo(0, 0)
          tctx.lineTo(outW, outH)
          tctx.lineTo(0, outH)
          tctx.closePath()
          tctx.clip()
          tctx.setTransform(t2.a, t2.b, t2.c, t2.d, t2.e, t2.f)
          tctx.drawImage(bmp, 0, 0)
          tctx.restore()
        }
        tctx.setTransform(1, 0, 0, 1, 0, 0)
      }
      item._warpCanvas = tmp
    }
    srcCanvas = item._warpCanvas
    srcW = outW
    srcH = outH
  } else if (item.cropRect) {
    const r = item.cropRect
    const sx0 = Math.round(Math.max(0, Math.min(1, r.x0)) * bmp.width)
    const sy0 = Math.round(Math.max(0, Math.min(1, r.y0)) * bmp.height)
    const sx1 = Math.round(Math.max(0, Math.min(1, r.x1)) * bmp.width)
    const sy1 = Math.round(Math.max(0, Math.min(1, r.y1)) * bmp.height)
    const sw = Math.max(1, sx1 - sx0)
    const sh = Math.max(1, sy1 - sy0)
    const tmp = document.createElement("canvas")
    tmp.width = sw
    tmp.height = sh
    const tctx = tmp.getContext("2d")
    if (tctx) tctx.drawImage(bmp, sx0, sy0, sw, sh, 0, 0, sw, sh)
    srcCanvas = tmp
    srcW = sw
    srcH = sh
  } else {
    srcCanvas = bmp
  }

  const fit = Math.min(A4_W / srcW, A4_H / srcH)
  const iw = Math.max(1, Math.round(srcW * fit))
  const ih = Math.max(1, Math.round(srcH * fit))
  const px = typeof item.posX === "number" ? item.posX : 0.5
  const py = typeof item.posY === "number" ? item.posY : 0.0
  const dx = Math.round((A4_W - iw) * clamp01(px))
  const dy = Math.round((A4_H - ih) * clamp01(py))
  const rx = ox + dx * s
  const ry = oy + dy * s

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(srcCanvas, rx, ry, iw * s, ih * s)

  item._posEditor = { ox, oy, s, A4_W, A4_H, iw, ih, dx, dy }
}

function onMergeCanvasDown(e) {
  if (toolMode !== "merge") return
  if (mergeStage !== "position") return
  const item = getActiveMergeItem()
  if (!item || !item._posEditor) return
  const r = elMergeViewer.getBoundingClientRect()
  const x = e.clientX - r.left
  const y = e.clientY - r.top
  const p = item._posEditor
  const ix0 = p.ox + p.dx * p.s
  const iy0 = p.oy + p.dy * p.s
  const ix1 = ix0 + p.iw * p.s
  const iy1 = iy0 + p.ih * p.s
  if (!(x >= ix0 && x <= ix1 && y >= iy0 && y <= iy1)) return
  mergePosDrag = { x0: x, y0: y, px: typeof item.posX === "number" ? item.posX : 0.5, py: typeof item.posY === "number" ? item.posY : 0.0, p }
  elMergeCanvas.setPointerCapture(e.pointerId)
  e.preventDefault()
}

function onMergeCanvasMove(e) {
  if (!mergePosDrag) return
  const item = getActiveMergeItem()
  if (!item) return
  const r = elMergeViewer.getBoundingClientRect()
  const x = e.clientX - r.left
  const y = e.clientY - r.top
  const d = mergePosDrag
  const freeW = Math.max(1, d.p.A4_W - d.p.iw)
  const freeH = Math.max(1, d.p.A4_H - d.p.ih)
  const dx = (x - d.x0) / (d.p.s * freeW)
  const dy = (y - d.y0) / (d.p.s * freeH)
  saveMergePositionToActiveItem(d.px + dx, d.py + dy)
  renderMergePosition()
}

function onMergeCanvasUp() {
  mergePosDrag = null
}
