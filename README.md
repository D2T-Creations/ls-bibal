# GitaLock

An offline-first Bhagavad Gita verse companion built with Flutter.

## Current MVP

The first app slice is implemented:

- Daily verse home screen with a warm saffron and maroon theme.
- Starter Gita library with theme filters.
- Saved verses stored locally on the device using SharedPreferences.
- Settings screen describing offline and privacy behaviour.
- Native Android live wallpaper service (`GitaWallpaperService`) and a `gitalock/wallpaper` method channel.
- Android app display name set to **GitaLock**.

**Content note:** The starter verses are short, plain-English renderings written for this app. They are *not* a verbatim translation of any published edition, and they have not yet been reviewed by a qualified reader. They are placeholders until a verified, properly licensed or public-domain text is bundled. See [docs/PRD.md](docs/PRD.md) section 6.

## Run locally

```bash
flutter pub get
flutter run
```

Run checks:

```bash
flutter analyze
flutter test
```

Build an Android debug APK:

```bash
flutter build apk --debug
```

Output: `build/app/outputs/flutter-apk/app-debug.apk`

## Product direction

See [docs/PRD.md](docs/PRD.md) for the product requirements, offline data architecture, text licensing notes, Devanagari rendering considerations, Android lock-screen feasibility constraints, and roadmap.

## Next engineering milestones

1. Choose and verify the Sanskrit and English text sources and their licences.
2. Prove the Android lock-screen wallpaper integration on a real device.
3. Validate Devanagari rendering in Flutter and the native wallpaper renderer.
4. Replace the starter in-code verse list with a bundled local SQLite database.
5. Add wallpaper composition, preview, and device-specific setup guidance.

**Important:** The current app does not yet change the Android system lock screen. Android restricts third-party lock-screen replacement; the integration needs a device-tested approach and a clear fallback.
