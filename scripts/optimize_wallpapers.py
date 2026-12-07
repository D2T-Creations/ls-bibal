#!/usr/bin/env python3
"""Convert bundled wallpaper masters to high-quality WebP derivatives."""
import json
from pathlib import Path
from PIL import Image, ImageOps, features

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "assets/wallpapers/manifest.json"
if not features.check("webp"):
    raise SystemExit("Pillow must be built with WebP support")

data = json.loads(MANIFEST.read_text(encoding="utf-8"))
saved_before = 0
saved_after = 0
for item in data["images"]:
    source = ROOT / item["asset"]
    if not source.is_file():
        raise SystemExit(f"Missing source image: {source}")
    saved_before += source.stat().st_size
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
        destination = source.with_suffix(".webp")
        options = {"format": "WEBP", "quality": 78, "method": 6}
        if image.info.get("icc_profile"):
            options["icc_profile"] = image.info["icc_profile"]
        if source == destination:
            temporary = destination.with_name(destination.stem + ".optimized.webp")
            image.save(temporary, **options)
            temporary.replace(destination)
        else:
            image.save(destination, **options)
    item["asset"] = str(destination.relative_to(ROOT))
    with Image.open(destination) as optimized:
        item["width"], item["height"] = optimized.size
    saved_after += destination.stat().st_size
    if source != destination:
        source.unlink()
    item["attribution"] = (
        f'{item.get("title", "")} — {item.get("author", "")} — '
        f'{item.get("license", "")} — converted to WebP and cropped for phone wallpaper display'
    )

MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Converted {len(data['images'])} images to WebP quality 78.")
print(f"Before: {saved_before / 1048576:.1f} MiB")
print(f"After:  {saved_after / 1048576:.1f} MiB")
print(f"Saved:  {(saved_before - saved_after) / 1048576:.1f} MiB")
