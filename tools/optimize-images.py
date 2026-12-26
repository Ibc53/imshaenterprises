"""Optional local image optimisation: pip install Pillow; python tools/optimize-images.py.
Creates WebP derivatives and updates website references. Originals are retained."""
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parents[1]
assets = root / "assets"
for src in sorted(assets.glob("*.png")):
    dst = src.with_suffix(".webp")
    with Image.open(src) as im:
        im.thumbnail((1200, 1200))
        im.convert("RGB").save(dst, "WEBP", quality=84, method=6)
    if dst.stat().st_size >= src.stat().st_size:
        dst.unlink()
        continue
    for html in root.glob("*.html"):
        content = html.read_text(encoding="utf-8")
        new = content.replace("assets/" + src.name, "assets/" + dst.name)
        if new != content:
            html.write_text(new, encoding="utf-8")
    print(f"{src.name}: {src.stat().st_size:,} -> {dst.stat().st_size:,} bytes")
