"""Regenerate responsive WebP variants for every JPG in public/images.
Usage: python3 scripts/make-webp.py   (requires Pillow)"""
from PIL import Image
import glob
for f in sorted(glob.glob('public/images/*.jpg') + glob.glob('public/images/lessons/*.jpg')):
    im = Image.open(f).convert('RGB'); base = f[:-4]
    for w in (640, 1200):
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f"{base}-{w}.webp", 'WEBP', quality=74, method=6)
