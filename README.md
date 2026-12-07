# GitaLock

GitaLock is organized as a small monorepo:

- `app/` — Flutter mobile/desktop application, native platform projects, bundled content, assets, tests and scripts.
- `web/` — Next.js website for the web version of GitaLock (scaffold to be added).
- `content/` — shared content provenance and licensing notes.
- `docs/` — product requirements and project documentation.

## Flutter app

Run Flutter commands from `app/`:

```bash
cd app
flutter pub get
flutter analyze
flutter test
flutter run
flutter build apk --debug
```

The Flutter app includes the Bhagavad Gita corpus and its Android live-wallpaper integration. See `content/GITA_SOURCE_AND_LICENSE.md` for content attribution and reuse terms.

## Web app

The separate Next.js application will be initialized in `web/`. It is intentionally independent of the Flutter web target, which remains at `app/web/`.
