#!/usr/bin/env python3
"""Create small, fast-loading WebP versions of the site's images.

Usage (from the repo root):
    python3 scripts/make_thumbs.py

Every .png/.jpg/.jpeg in assets/img/ gets a resized copy at
assets/img/thumbs/<name>.webp. The site uses the thumbnail automatically
when it exists and falls back to the original image otherwise, so just
re-run this after adding a new figure or changing your photo.
Requires Pillow (pip install pillow).
"""
from pathlib import Path
from PIL import Image

SRC = Path(__file__).resolve().parent.parent / "assets" / "img"
DST = SRC / "thumbs"
MAX_WIDTH = 760      # ~2x the largest on-screen size (retina-sharp)
QUALITY = 84
SKIP_PREFIXES = ("favicon",)

DST.mkdir(exist_ok=True)
total_before = total_after = 0
for src in sorted(SRC.iterdir()):
    if src.suffix.lower() not in {".png", ".jpg", ".jpeg"} or src.name.startswith(SKIP_PREFIXES):
        continue
    dst = DST / (src.stem + ".webp")
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        continue
    with Image.open(src) as im:
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        if im.width > MAX_WIDTH:
            im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
        im.save(dst, "WEBP", quality=QUALITY, method=6)
    before, after = src.stat().st_size, dst.stat().st_size
    total_before += before
    total_after += after
    print(f"{src.name:32s} {before/1024:8.0f} KB -> {after/1024:6.0f} KB")

if total_before:
    print(f"{'total':32s} {total_before/1024:8.0f} KB -> {total_after/1024:6.0f} KB")
else:
    print("All thumbnails are up to date.")
