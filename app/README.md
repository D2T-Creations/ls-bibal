# GitaLock Flutter App

The Flutter application for **गीतालॉक (GitaLock)**, a Bhagavad Gītā reading, daily practice, recitation, and live-wallpaper companion.

The Flutter app lives in `app/`. The separate Next.js website lives in the repository-root `web/` directory; it is a distinct application with its own dependencies and README.

## Features

- **Daily verse:** A daily Gita verse with Hindi text and its chapter/verse reference.
- **Gita reader:** Browse all 18 chapters and 700 verses, search by Hindi/Sanskrit text and verse reference, and resume reading.
- **Verse details:** View the verse text and Sanskrit shloka.
- **Audio recitation:** Stream the corresponding MP3 on demand from the public GitaLock audio repository. Audio files are not bundled in the Flutter app.
- **Saved verses:** Bookmark favorite verses locally.
- **Wallpaper Studio:** Choose a verse, customize text visibility, size and alignment, preview a design, and hand off to Android's live-wallpaper picker.
- **Themes:** Browse verses by theme and use the app's saffron and maroon visual style.

## Project Structure

- `lib/` — Flutter screens, widgets, models, and application logic.
- `lib/gita_audio_player.dart` — On-demand verse audio player.
- `lib/gita_reader.dart` — Gita chapter and verse reader.
- `lib/verses.dart` — Verse model and corpus access.
- `assets/data/gita_corpus.json` — Bundled Gita corpus.
- `assets/wallpapers/` — Wallpaper artwork used by the app.
- `android/` — Android project and native live-wallpaper integration.
- `test/` — Flutter tests.

## Requirements

- Flutter SDK compatible with the project's Dart SDK constraints.
- Android Studio or another configured Android SDK environment for Android builds.
- Internet access for streaming verse audio.

## Run Locally

Run these commands from this directory:

```bash
flutter pub get
flutter analyze
flutter test
flutter run
```

## Build Android

Debug APK:

```bash
flutter build apk --debug
```

Release APK:

```bash
flutter build apk --release
```

Configure and protect your Android release signing credentials before distributing a release build.

## Verse Audio

The app constructs audio URLs using the verse reference and streams the matching file from:

```
https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio/{chapter}.{verse}.mp3
```

For example, verse 2.47 is served from `audio/2.47.mp3` in that repository. Playback requires an internet connection. The MP3 collection is intentionally kept outside the Flutter asset bundle to avoid increasing the app download size.

GitHub raw hosting is currently the simple hosting setup; it is not a dedicated audio CDN and may not be suitable for high-traffic production use.

## Android Live Wallpaper

The Android app includes a native live-wallpaper service and a MethodChannel bridge used to open Android's live-wallpaper setup flow. Wallpaper behavior should be tested on physical devices and across Android versions before release.

## Related Projects & Documentation

- **Next.js website:** `../web/` — separate website project. Its setup and commands are documented in `../web/README.md`.
- **Product requirements:** `../docs/PRD.md`
- **Gita source and licensing notes:** `../docs/GITA_SOURCE_AND_LICENSE.md`

## Content & Licensing Notes

The corpus includes Sanskrit source text and Hindi translation content. Verify the applicable permissions and attribution requirements before commercial distribution. Retain the required source and audio attribution, and confirm redistribution rights for all bundled artwork and translation material.
