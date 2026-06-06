# Perspective Cropper (Python)

Web app to do a 4-corner perspective crop (deskew), optional resize, export to JPG/JPEG/PNG/PDF, rename, and download.

## What you get
- Perspective crop by dragging 4 points in the browser
- Server-side processing using Python + OpenCV + Pillow
- Export: JPG / JPEG / PNG / PDF
- PDF custom page size unit: px / mm / cm / in

## Run locally
1. Install Python 3.10+ and add it to PATH
2. From this folder:

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
uvicorn api.main:app --reload --host 127.0.0.1 --port 8000
```

3. Open:
- http://127.0.0.1:8000/

## Deploy (Render)
1. Push this repo to GitHub
2. Create a new Web Service on Render and connect the repo
3. Choose Docker (it will use the Dockerfile)
4. Deploy, then open the Render service URL
