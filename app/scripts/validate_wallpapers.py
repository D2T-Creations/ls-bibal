#!/usr/bin/env python3
"""Validate GitaLock's bundled wallpaper catalogue and licence metadata."""
import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "assets/wallpapers/manifest.json"
EXPECTED = {
    "himalayan_serenity": 20,
    "indian_landscapes": 20,
    "sunrise_skies": 20,
    "rivers_waterfalls": 15,
    "forest_nature": 20,
    "lotus_flowers": 15,
    "minimal_abstract": 20,
    "heritage_architecture": 15,
}
ALLOWED = {"CC0", "CC0 1.0", "Public domain", "Public Domain Mark", "PD-US", "PD-old", "PD-Art", "PD-self", "PD-author"}
errors = []
data = json.loads(MANIFEST.read_text(encoding="utf-8"))
images = data.get("images", [])
ids = [item.get("id") for item in images]
paths = [item.get("asset") for item in images]
if len(images) != 145:
    errors.append(f"Expected 145 assets, found {len(images)}")
if len(set(ids)) != len(ids):
    errors.append("Duplicate image IDs found")
if len(set(paths)) != len(paths):
    errors.append("Duplicate asset paths found")
counts = Counter(item.get("collection") for item in images)
for key, expected in EXPECTED.items():
    if counts[key] != expected:
        errors.append(f"{key}: expected {expected}, found {counts[key]}")
for item in images:
    path = ROOT / item.get("asset", "")
    if not path.is_file():
        errors.append(f"Missing file: {path}")
        continue
    if path.stat().st_size < 20_000 or path.stat().st_size > 8 * 1024 * 1024:
        errors.append(f"Unexpected file size: {path} ({path.stat().st_size} bytes)")
    if min(int(item.get("width", 0)), int(item.get("height", 0))) < 900:
        errors.append(f"Resolution below 900px short edge: {path}")
    license_name = item.get("license", "")
    if not (license_name in ALLOWED or license_name.startswith("CC BY ") or license_name.startswith("CC BY-SA ")):
        errors.append(f"Licence not approved by intake policy: {path} ({license_name})")
    for field in ("sourcePage", "license", "author", "attribution"):
        if not item.get(field):
            errors.append(f"Missing {field} metadata: {path}")
    if license_name.startswith(("CC BY ", "CC BY-SA ")) and not item.get("licenseUrl"):
        errors.append(f"Missing licence URL for attribution licence: {path}")
print(f"Wallpaper assets: {len(images)}")
print("Collections:", dict(counts))
print("Total size: {:.1f} MiB".format(sum((ROOT / p).stat().st_size for p in paths if (ROOT / p).is_file()) / (1024 * 1024)))
if errors:
    print("\n".join("ERROR: " + error for error in errors), file=sys.stderr)
    sys.exit(1)
print("All wallpaper files and metadata passed validation.")
