from pathlib import Path
import json

BASE_URL = "https://mojtaba-jahanian.github.io/future-coders-lab/"

try:
    import qrcode
    from qrcode.image.svg import SvgImage
except Exception as e:
    raise SystemExit("Please install qrcode[pil] first: pip install qrcode[pil]")

root = Path(__file__).resolve().parents[1]
site_map = json.loads((root / "data" / "site-map.json").read_text(encoding="utf-8"))

for book in site_map["books"]:
    for ex in book["exercises"]:
        url = BASE_URL + ex["url"]
        code = ex["code"]
        png_dir = root / "assets" / "qrcodes" / book["id"]
        print_png_dir = root / "print" / "qrcodes" / book["id"] / "png"
        print_svg_dir = root / "print" / "qrcodes" / book["id"] / "svg"
        png_dir.mkdir(parents=True, exist_ok=True)
        print_png_dir.mkdir(parents=True, exist_ok=True)
        print_svg_dir.mkdir(parents=True, exist_ok=True)

        img = qrcode.make(url)
        img.save(png_dir / f"{code}.png")
        img.save(print_png_dir / f"{code}.png")

        svg = qrcode.make(url, image_factory=SvgImage)
        svg.save(print_svg_dir / f"{code}.svg")

print("QR codes generated.")
