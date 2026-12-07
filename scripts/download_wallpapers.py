#!/usr/bin/env python3
"""Curate and download 145 reusable GitaLock wallpaper photos from Wikimedia Commons.

Only licences allowing commercial reuse and derivatives are accepted. Each file's
source, author, licence and attribution are written to assets/wallpapers/manifest.json.
Run from repository root: python3 scripts/download_wallpapers.py
"""
from __future__ import annotations

import html
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "wallpapers"
MANIFEST = OUT / "manifest.json"
API = "https://commons.wikimedia.org/w/api.php"
TARGETS = [
    ("himalayan_serenity", "Himalayan mountains landscape||Himalaya mountain Nepal landscape", 20),
    ("indian_landscapes", "India landscape||Himachal Pradesh landscape||Kashmir valley landscape||Ladakh landscape||Goa beach landscape||India mountain lake", 20),
    ("sunrise_skies", "sunrise golden hour sky clouds||sunrise landscape", 20),
    ("rivers_waterfalls", "river waterfall nature||India river waterfall||waterfall landscape", 15),
    ("forest_nature", "forest landscape trees||Indian forest landscape||forest lake||woodland forest", 20),
    ("lotus_flowers", "lotus flower||water lily flower||Nelumbo nucifera flower||lotus bloom", 15),
    ("minimal_abstract", "nature stone sand texture abstract||sand dune landscape||stone texture", 20),
    ("heritage_architecture", "Indian heritage architecture||Indian temple architecture exterior||Indian palace architecture||Indian stepwell||Indian fort architecture", 15),
]
# CC0/public-domain and attribution licences are acceptable for commercial
# distribution and cropping. NC and ND variants are intentionally excluded.
ALLOWED = {
    "cc0", "cc0 1.0", "cc by 4.0", "cc by-sa 4.0",
    "public domain", "public domain mark", "pd-us", "pd-old",
    "pd-art", "pd-self", "pd-author", "pd-india",
}
USER_AGENT = "GitaLockWallpaperCurator/1.0 (open-source asset intake; contact via project repository)"
MAX_BYTES = 8 * 1024 * 1024
MIN_WIDTH = 1280
MIN_HEIGHT = 900

def plain(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", value or "")
    return re.sub(r"\s+", " ", html.unescape(value)).strip()

def request_json(params: dict) -> dict:
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=12) as response:
        return json.loads(response.read().decode("utf-8"))

def safe_name(value: str) -> str:
    value = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return value[:65] or "wallpaper"

def without_file_prefix(value: str) -> str:
    return value[5:] if value.startswith("File:") else value

def license_allowed(short: str) -> bool:
    s = plain(short).lower().replace("creative commons", "cc")
    return s in ALLOWED or bool(re.match(r"^cc by(?:-sa)? [234]\.0$", s))

def get_candidates(query: str):
    data = request_json({
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": f'filetype:bitmap {query}', "gsrnamespace": 6,
        "gsrlimit": 30, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": 1800,
    })
    pages = data.get("query", {}).get("pages", {})
    return sorted(pages.values(), key=lambda p: p.get("title", ""))

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    existing = {}
    if MANIFEST.exists():
        try:
            existing = {
                x["pageid"]: x for x in json.loads(MANIFEST.read_text()).get("images", [])
                if (ROOT / x.get("asset", "")).is_file()
            }
        except Exception:
            existing = {}
    images = list(existing.values())
    used = {x["pageid"] for x in images}
    bad_title_terms = ("redstart", "bird", "animal", "cemetery", "church", "portrait", "map", "diagram", "flag", "logo", "advertisement", "american indian", "native american", "east lothian", "phra nang", "john mix stanley", "julian onderdonk", "two indians", "ralph albert blakelock", "rousseau", "state highway", "thomas hill", "dülmen", "d-lmen", "wildpark", "forest lake high school", "forest lake roundabout", "lake forest", "grebe", "juvenile kaloula", "libellulidae", "laura riding jackson", "golden-hour-over-the-treetops", "landscape with gun", "dead and dying trees", "golden hour over the treetops", "edvard munch")
    root_counts = {}
    for item in images:
        root = re.sub(r"[-_ ]\d+.*$", "", item.get("title", "").lower())
        key = item["collection"] + "|" + root
        root_counts[key] = root_counts.get(key, 0) + 1
    for collection, query, target in TARGETS:
        current = sum(1 for x in images if x["collection"] == collection)
        print(f"[{collection}] {current}/{target}", flush=True)
        if current >= target:
            continue
        candidates = []
        seen_candidates = set()
        for search_term in query.split("||"):
            try:
                for page in get_candidates(search_term):
                    page_id = page.get("pageid")
                    if page_id not in seen_candidates:
                        candidates.append(page)
                        seen_candidates.add(page_id)
            except Exception as exc:
                print(f"Search failed for {search_term}: {exc}", file=sys.stderr)
        pending = []
        for page in candidates:
            if current + len(pending) >= target:
                break
            title = page.get("title", "")
            title_lower = title.lower()
            if any(term in title_lower for term in bad_title_terms):
                continue
            if collection == "indian_landscapes" and not any(term in title_lower for term in (
                "india", "indian landscape", "kashmir", "jammu", "himachal", "ladakh", "uttarakhand", "kerala", "rajasthan", "goa", "sikkim", "arunachal", "assam", "maharashtra", "karnataka", "tamil nadu", "udaipur", "hampi", "mysore", "darjeeling", "meghalaya", "konkan", "gujarat", "thar", "ganges", "himalaya"
            )):
                continue
            if collection == "lotus_flowers" and not any(term in title_lower for term in (
                "lotus", "nelumbo", "water lily", "flower", "bloom", "petal"
            )):
                continue
            if collection == "heritage_architecture" and not any(term in title_lower for term in (
                "india", "indian", "konark", "agra", "brihadesvara", "darasuram", "humayun", "melkote", "mahabalipuram", "salim chishti", "baoli", "stepwell", "fort"
            )):
                continue
            if collection == "forest_nature" and any(term in title_lower for term in (
                "high school", "roundabout", "homestead", "shadow lawn", "grebe", "patrol cabin"
            )):
                continue
            root = re.sub(r"[-_ ]\d+.*$", "", without_file_prefix(title).lower())
            root_key = collection + "|" + root
            if root_counts.get(root_key, 0) >= 2:
                continue
            infos = page.get("imageinfo", [])
            if not infos:
                continue
            info = infos[0]
            meta = info.get("extmetadata", {})
            license_short = plain(meta.get("LicenseShortName", {}).get("value", ""))
            if not license_allowed(license_short):
                continue
            author = plain(meta.get("Artist", {}).get("value", ""))
            if license_short.startswith(("CC BY ", "CC BY-SA ")) and not author:
                continue
            width, height = int(info.get("width", 0)), int(info.get("height", 0))
            thumb_width = int(info.get("thumbwidth", 0))
            thumb_height = int(info.get("thumbheight", 0))
            if not thumb_width or not thumb_height:
                scale = min(1.0, 1800.0 / max(width, 1))
                thumb_width = round(width * scale)
                thumb_height = round(height * scale)
            if max(thumb_width, thumb_height) < MIN_WIDTH or min(thumb_width, thumb_height) < MIN_HEIGHT:
                continue
            pageid = str(page.get("pageid", ""))
            if pageid in used:
                continue
            image_url = info.get("thumburl") or info.get("url")
            if not image_url:
                continue
            ext = Path(urllib.parse.urlparse(image_url).path).suffix.lower()
            if ext not in {".jpg", ".jpeg", ".png", ".webp"}:
                ext = ".jpg"
            filename = f"{collection}_{safe_name(without_file_prefix(title))[:40]}_{pageid}{ext}"
            path = OUT / filename
            author = author or "Unknown / not listed"
            description = plain(meta.get("ImageDescription", {}).get("value", ""))
            license_url = plain(meta.get("LicenseUrl", {}).get("value", ""))
            record = {
                "id": f"commons-{pageid}",
                "pageid": pageid,
                "collection": collection,
                "title": plain(without_file_prefix(title)),
                "asset": f"assets/wallpapers/{filename}",
                "source": "Wikimedia Commons",
                "sourcePage": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_")),
                "author": author,
                "license": license_short,
                "licenseUrl": license_url,
                "attribution": f'{plain(without_file_prefix(title))} — {author} — {license_short} — cropped for phone wallpaper display',
                "description": description[:500],
                "width": thumb_width,
                "height": thumb_height,
                "retrieved": time.strftime("%Y-%m-%d"),
            }
            pending.append((record, path, image_url, title, root_key))
            root_counts[root_key] = root_counts.get(root_key, 0) + 1
            used.add(pageid)

        def fetch(item):
            record, path, image_url, title, root_key = item
            try:
                req = urllib.request.Request(image_url, headers={"User-Agent": USER_AGENT})
                with urllib.request.urlopen(req, timeout=12) as response:
                    payload = response.read(MAX_BYTES + 1)
                if len(payload) > MAX_BYTES or len(payload) < 20_000:
                    return item, None
                return item, payload
            except Exception as exc:
                print(f"Download skipped {title}: {exc}", file=sys.stderr)
                return item, None

        with ThreadPoolExecutor(max_workers=5) as pool:
            for item, payload in pool.map(fetch, pending):
                if payload is None:
                    continue
                record, path, image_url, title, root_key = item
                try:
                    with Image.open(io.BytesIO(payload)) as decoded:
                        actual_width, actual_height = decoded.size
                except Exception:
                    continue
                if max(actual_width, actual_height) < MIN_WIDTH or min(actual_width, actual_height) < MIN_HEIGHT:
                    continue
                record["width"], record["height"] = actual_width, actual_height
                path.write_bytes(payload)
                images.append(record)
                current += 1
                MANIFEST.write_text(json.dumps({
                    "schemaVersion": 1,
                    "sourcePolicy": "Wikimedia Commons; commercial-use and derivative-compatible licences only",
                    "images": images,
                }, ensure_ascii=False, indent=2) + "\n")
                print(f"  + {current}/{target}: {path.name} [{record['license']}]", flush=True)
    totals = {key: sum(1 for x in images if x["collection"] == key) for key, _, _ in TARGETS}
    print(json.dumps({"total": len(images), "byCollection": totals}, indent=2))
    if len(images) < 145:
        print("NOTICE: fewer than 145 qualifying files were found. Re-run to retry or curate the remaining collection manually.", file=sys.stderr)
        sys.exit(2)

if __name__ == "__main__":
    main()
