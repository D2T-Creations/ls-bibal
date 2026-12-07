# GitaLock

An offline-first Bhagavad Gita companion built with Flutter.

## Current content

- Complete Bhagavad Gita: **18 chapters and 700 verses**.
- Hindi translation and original Sanskrit (Devanagari) bundled in `lib/verses.dart`.
- Daily verse, theme-filtered library and locally saved favourites.
- No verse API call is needed at runtime; the app works offline.
- Hindi translation source: Hansi Gita Bhawan Trust. See [content/GITA_SOURCE_AND_LICENSE.md](content/GITA_SOURCE_AND_LICENSE.md) for attribution and reuse terms.
- The source JSON snapshot is preserved at `assets/data/gita_corpus.json`.

The Sanskrit text is stated by the source as public domain. The Hindi translation is copyrighted by Hansi Gita Bhawan Trust, which explicitly permits it to be quoted, taught from and built on with attribution and a link to its research page. Do not remove that attribution.

## Run and validate

```bash
flutter pub get
flutter analyze
flutter test
flutter run
```

Build Android debug APK:

```bash
flutter build apk --debug
```

## Content updates

The checked-in corpus is a snapshot, not a runtime API dependency. Review source corrections and licence terms before updating it. Verify that all 18 chapters and 700 unique references remain present after any update.

## Android wallpaper

The Android live wallpaper integration is a best-effort native wallpaper surface. Android/OEM behaviour determines whether it can be selected for the lock screen and when it refreshes; it is not a guaranteed per-unlock callback.
