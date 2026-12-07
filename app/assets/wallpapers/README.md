# GitaLock wallpaper image library

Images in this directory are curated from Wikimedia Commons using
`scripts/download_wallpapers.py`. The downloader uses the official Commons
MediaWiki API, downloads individual files only, and accepts only licences that
allow commercial reuse and derivative works (CC0/public domain, CC BY 2.0–4.0,
or CC BY-SA 2.0–4.0). NonCommercial and NoDerivatives licences are excluded.

## Attribution and licence records

`manifest.json` is the authoritative per-image record. It includes the
Commons file page, creator/artist, licence name and URL, source title,
dimensions, retrieval date, and an attribution string. The app exposes these
records in Wallpaper Studio under **Image credits & licences**.

If an image is cropped, resized, or used with verse typography, treat it as an
adapted version and follow its specific licence. In particular, CC BY-SA
adaptations must remain available under the same or a compatible licence.
Retain this directory's manifest when redistributing the app.

## Refreshing the library

From the repository root install the image tooling and run:

```sh
python3 -m pip install -r scripts/requirements-wallpapers.txt
python3 scripts/download_wallpapers.py
python3 scripts/optimize_wallpapers.py
python3 scripts/generate_wallpaper_catalog.py
python3 scripts/validate_wallpapers.py
```

The downloader is resumable and writes the manifest after every successful
download. The optimizer creates high-quality WebP quality-78 derivatives for mobile
bundling; the validator checks the expected 145 files, dimensions, sizes,
licence metadata, and collection counts. Review the manifest and images before a release. Commons metadata
is community supplied; licence and third-party rights still require human
review. Do not use an image if its rights status is unclear or if a depicted
person, artwork, trademark, or culturally sensitive subject raises separate
rights or respect concerns.
