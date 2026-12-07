# GitaLock — Product Requirements Document

**Status:** Proposed / discovery  
**Working name:** GitaLock (renameable)  
**Repository:** `hindu`  
**Initial platform:** Android  
**Framework:** Flutter + native Kotlin integration  
**Architecture:** Offline-first, local-only; no application backend  
**Initial text source:** Bhagavad Gita (700 verses, 18 chapters). English text source to be finalized — see Section 6.

---

## 1. Product summary

GitaLock is a Bhagavad Gita companion that places a verse where users are most likely to see it: on or alongside their phone's lock-screen experience.

The intended experience is simple: a user wakes or locks their phone and encounters a short verse from the Gita for reflection, steadiness, duty, devotion, or calm.

The product must be honest about operating-system limitations. A normal third-party Flutter app cannot universally draw arbitrary content over every Android lock screen, and iOS controls lock-screen widget refresh. Therefore the product will provide the best supported native experience on each platform, with transparent fallbacks.

**Product promise:** The verses are available offline, without an account, and without sending a user's reading activity to a server.

## 2. Problem and opportunity

Many people want the Gita's teachings to be part of ordinary daily routines without having to open a book or search for a verse. A lock-screen surface creates frequent, low-friction opportunities to read and reflect on a verse.

The product should feel peaceful, respectful, lightweight, and focused on the text — not like a notification-heavy social app or a full commentary platform. The Gita is read by people of many traditions and schools (Advaita, Vishishtadvaita, Dvaita, and others), so the product should present the text without pushing one interpretive school.

## 3. Goals

1. Make Gita verses easy to encounter throughout the day.
2. Make the core experience work fully offline.
3. Require no account, backend, or network connection for core functionality.
4. Let users choose verse selection preferences, script display, and visual presentation.
5. Preserve favourites, settings, and display history locally.
6. Use text and translations only when their redistribution and display rights are understood and documented.
7. Be battery-conscious and respect OS scheduling and background limits.

### Non-goals for the first release

- User accounts, cloud sync, social feeds, comments, or community features.
- A backend CMS or remote verse API.
- AI-generated verses or paraphrases presented as the scripture itself.
- Original commentary or doctrinal interpretation presented as authoritative.
- Replacing the operating system's secure lock screen.
- Guaranteeing a new verse on every unlock on every device.
- Supporting multiple translations/languages before their licensing and content pipelines are ready.

## 4. Target users and use cases

### Primary users
People who want brief, regular exposure to the Gita's teachings and prefer a simple, private, offline application. This includes practising Hindus, students of Indian philosophy, and general readers.

### Core use cases
- As a user, I can install the app and see an explanation of how lock-screen display works on my device.
- As a user, I can use the app without creating an account or connecting to the internet.
- As a user, I can choose which text layers to show (Sanskrit, transliteration, English).
- As a user, I can choose a verse rotation mode.
- As a user, I can select themes and adjust typography for readability.
- As a user, I can save, revisit, and share a verse.
- As a user, I can browse the Gita by chapter and verse.
- As a user, I can control whether notifications are enabled.

## 5. Platform strategy and technical feasibility

### Android — first platform

Flutter will implement the main app UI and domain logic. Kotlin will implement OS-specific integrations. (The current repository already includes a native `GitaWallpaperService` and a `gitalock/wallpaper` method channel as the starting point for the spike.)

Investigate these display methods:

1. **Live Wallpaper Service (technical spike):** A native Android wallpaper service may render a verse as wallpaper content. Its visibility callbacks are a potential signal for refreshing the rendered verse. Wallpaper visibility is not equivalent to a guaranteed screen-unlock event, and lock-screen support and lifecycle behaviour can vary by device and launcher/OEM.
2. **Static lock-screen wallpaper:** Generate an image containing the selected verse and offer the system wallpaper picker / supported WallpaperManager flow. Android's WallpaperManager exposes a lock-screen destination on supported versions/devices.
3. **Lock-screen notification:** Optional, user-controlled notifications can show a verse when permitted by Android notification and lock-screen privacy settings. This is not the same as persistent lock-screen content.
4. **Widget support:** Investigate supported Android versions and OEM-specific lock-screen widget functionality. Do not make this the universal MVP dependency.

**Feasibility gate:** Before building the full app, validate the Live Wallpaper proof of concept on physical devices. If dynamic rotation is unreliable, the MVP must still deliver value through static wallpaper generation and optional notifications.

Do not implement a custom replacement lock screen or attempt to bypass device security.

### Devanagari rendering (Gita-specific)

Sanskrit display requires correct Devanagari shaping on the Flutter side and in the native Canvas-based wallpaper renderer. The Kotlin renderer must be tested with conjuncts and combining marks on multiple devices, and the app should bundle a suitable open-licensed font (for example Noto Sans Devanagari, SIL OFL) rather than rely on system fonts. Long verses (the Gita has many two-line shlokas) need robust wrapping and safe-area handling.

### iOS — later phase

Use a native Swift WidgetKit extension for Lock Screen widgets. Share app-prepared verse data using an App Group/shared container. WidgetKit timelines and refreshes are system-managed; the app cannot promise a refresh every time the phone is locked or unlocked. iOS support is a later platform milestone, not part of the Android MVP.

## 6. Text source, licensing, and content governance

### The Sanskrit original

The Sanskrit text of the Bhagavad Gita is ancient and not itself subject to copyright. However, specific digital editions, transliteration schemes, and critical-edition apparatus may be copyrighted or carry licence terms. The exact Sanskrit source must be chosen and its terms recorded.

### English translations — a licensing minefield

Most widely read English translations of the Gita (by well-known 20th-century translators and publishers) are **still in copyright**, including popular devotional editions with commentary. They must **not** be bundled without explicit permission. Do not assume that a translation is free to reuse because it is widely available online or because a website displays it.

**Candidate public-domain English source (to verify):** *The Song Celestial; or, Bhagavad-Gîtâ* by Sir Edwin Arnold (1885), available on Project Gutenberg (ebook #2388): https://gutenberg.org/ebooks/2388. It is a verse rendering that is old and archaic in style, and it is not a verse-by-verse literal translation, so references to chapter/verse need careful alignment and may be approximate.

**Starter content in the current MVP:** The bundled starter verses in the app are short, plain-English renderings written for this app. They are labelled as simple renderings, not as a verbatim translation of any published edition. They must be reviewed by a qualified reader before release, and they should be replaced by a verified, properly licensed or public-domain text.

Before shipping:
- Verify the exact Sanskrit source and English source and their terms.
- Save a copy of the applicable licence/permission notice and retrieval date in the repository's content documentation.
- Preserve required attribution and edition/translator identification in the app.
- Do not silently edit a translation and continue attributing it to its translator.
- Confirm whether any included ancillary material (commentary, introductions, audio, artwork) has separate terms. Prefer verse text only for the initial bundle.
- Have the final distribution terms reviewed for the jurisdictions in which the app will be released.

Do not assume that an online API's access permission grants permission to redistribute its content inside an offline app.

### Content source pipeline

Preferred build-time pipeline:
1. Select and download the chosen Sanskrit and English source files.
2. Record source URL, edition identifier, retrieval date, file checksum, and licence notice.
3. Parse with a deterministic script.
4. Preserve canonical chapter/verse references and exact verse text.
5. Handle verse-numbering differences between editions deliberately (some editions split or merge verses, and some count 700 verses while others count more). Pick one canonical numbering and document it.
6. Validate all 18 chapters and their verse counts, ordering, and source-text samples.
7. Generate a compact SQLite database and a machine-readable content manifest.
8. Run repeatable validation in CI/local development before updating the bundled database.

The full-text database and curated inspirational collections must be separate. This allows full browsing while enabling thoughtful, quality-controlled verse selection.

### Curated categories

A separate local mapping may associate verse IDs with themes such as:
- Karma (action and duty)
- Peace and equanimity
- Self and the soul
- Wisdom and knowledge
- Devotion (bhakti)
- Meditation and discipline
- Courage and resolve
- Detachment
- Compassion

The Gita does not supply a universal official thematic classification. The initial collection (target: 100–200 tagged verses, subject to editorial capacity) must be human-reviewed. Category assignment is interpretive; avoid presenting it as an official classification, and avoid taking a side between schools of interpretation. Keep the source verse text unchanged and store tags separately.

### Respectful presentation

- Use accurate terminology (Bhagavad Gita, Krishna, Arjuna, dharma, karma, yoga) and avoid flattening them into inaccurate Western analogues.
- Do not use sacred imagery, deity depictions, or the Om symbol decoratively or in a way that could be disrespectful. Have visual designs reviewed with this in mind.
- Avoid stock "wisdom quote" styling that detaches verses from their context; keep the chapter and verse reference visible.

## 7. Local-only data architecture

There is no app server. The app must not depend on an API for verse retrieval, rotation, favourites, or settings.

### Proposed architecture

```
Flutter presentation and features
            |
        Domain layer
            |
     Repositories/services
            |
       Local SQLite
       /     |      \
   Gita   Favourites History/settings
            |
    Native platform bridge
        /          \
 Android Kotlin   (future) iOS Swift
 wallpaper,       WidgetKit
 wallpaper picker,
 notifications
```

### Storage choices

- **SQLite + Drift:** Structured verses, favourites, history, curated tags, and future migrations.
- **SharedPreferences:** Small non-sensitive settings only (theme selection, rotation preference, onboarding completion). Avoid using it as the verse database.
- **path_provider:** Locate app-private database/storage directories.
- **Bundled asset:** Ship a prebuilt SQLite database (or compressed database) as an app asset. On first launch, copy it into the app-private writable database location and validate schema/content version.

Recommended packages must be checked for current compatibility and maintenance before adoption.

### Proposed schema

**gita_chapters**
- `id` INTEGER PRIMARY KEY (1–18)
- `name_sanskrit` TEXT
- `name_english` TEXT
- `verse_count` INTEGER

**gita_verses**
- `id` INTEGER PRIMARY KEY (stable internal ID)
- `chapter` INTEGER
- `verse_number` INTEGER
- `sanskrit_devanagari` TEXT
- `transliteration_iast` TEXT
- `english_text` TEXT
- `translation_id` TEXT
- Unique constraint on (`translation_id`, `chapter`, `verse_number`)
- Index on (`chapter`, `verse_number`)

**verse_categories**
- `id` INTEGER PRIMARY KEY
- `slug` TEXT UNIQUE
- `display_name` TEXT

**verse_category_map**
- `verse_id` INTEGER
- `category_id` INTEGER
- Composite primary key (`verse_id`, `category_id`)

**favorite_verses**
- `verse_id` INTEGER PRIMARY KEY
- `created_at` INTEGER

**verse_history**
- `id` INTEGER PRIMARY KEY
- `verse_id` INTEGER
- `displayed_at` INTEGER
- `display_source` TEXT (e.g. app, wallpaper, notification, widget)

**app_settings** (optional if settings are in preferences)
- `key` TEXT PRIMARY KEY
- `value` TEXT

Include schema versioning and migrations. Use stable verse identifiers across builds so favourites and history remain valid when the content database is updated. The current MVP keys favourites by the reference string (for example `Gita 2.47`); this must migrate to stable IDs.

### Offline and privacy requirements

- Core features must work in airplane mode after installation.
- No account or authentication.
- No Firebase, Supabase, remote database, analytics, advertising, or remote verse API in the MVP.
- Do not request location, contacts, microphone, or unrelated permissions.
- Audit the Android manifest and transitive dependencies for network permissions and network activity. If any network access is retained for a later optional feature, document its purpose and ensure core features remain offline.
- Store user data in app-private storage.
- Explain that uninstalling the app or clearing app data may erase favourites, settings, and history. No cloud backup/sync is promised.
- Provide a local export/backup option only if it can be implemented safely and clearly in a later phase.

## 8. Verse rotation and selection rules

### User-selectable modes

1. **On wallpaper visibility (best effort):** Refresh the rendered verse when the Live Wallpaper engine receives a suitable visibility/lifecycle event. Do not claim this is a guaranteed unlock callback.
2. **Scheduled rotation:** User-selectable intervals such as 30 minutes, 1 hour, 3 hours, or 6 hours, subject to OS scheduling limits. Scheduled execution is best effort, not exact.
3. **Daily verse:** Keep one verse selected for the local calendar day.
4. **Manual:** User chooses or advances the verse themselves.

The initial default should be Daily Verse or a conservative scheduled mode until the dynamic wallpaper proof of concept validates the visibility behaviour. The UI must describe any best-effort limitations.

### Selection algorithm

- Determine eligible verses from the selected text edition and optional category filters.
- Exclude the most recent 30 displayed verse IDs where enough eligible verses exist (a smaller window than a full Bible, since the curated pool is smaller).
- Select from the remaining eligible set using a randomised selection method.
- Persist the selected verse and timestamp before passing it to the native display layer.
- If the eligible pool is too small, relax the exclusion window gradually to avoid an empty result.
- Avoid selecting the same verse twice consecutively unless the user explicitly pins a daily verse.
- Keep selection deterministic for a given saved daily verse so app restarts do not change it unexpectedly.
- Prefer verses short enough to display legibly on a lock screen; provide a "short verses only" option.
- Store history locally and offer a clear-history control.

Do not run continuous polling to detect screen state. Use platform lifecycle callbacks and OS scheduling where available.

## 9. User experience and screens

### Onboarding
- Introduce the purpose: "Let wisdom be the first thing you see."
- Explain that the app works offline and stores data locally.
- Explain the chosen lock-screen method and its limitations.
- Let the user choose which text layers to show (Sanskrit, transliteration, English).
- Guide the user through the Android wallpaper setup flow where applicable.
- Ask for notification permission only when the user enables notifications or reaches the relevant feature; do not request it without context.

### Home
- Today's/current verse and reference (chapter.verse).
- Text-source label.
- Favourite action.
- Lock-screen preview.
- Current display method and status.
- Rotation mode summary.
- Entry points to themes, the Gita library, favourites, and settings.

### Theme/customization
Initial theme concepts:
- Warm saffron and maroon (current default)
- Minimal dark
- Clean light
- Sunrise
- Soft gradient
- Temple-stone neutral

Customization:
- Font family and size (including Devanagari font)
- Text colour and alignment
- Background image/colour
- Reference visibility
- Source label visibility
- Text/background contrast
- Safe areas around clock, camera cut-outs, and notifications

Use readable contrast and avoid placing text under the system clock or important lock-screen UI. Preview the generated wallpaper at common screen ratios. Keep sacred symbols out of decorative use unless reviewed (see Section 6).

### Gita library
- Browse the 18 chapters.
- Read verses and references.
- Save a verse to favourites.
- Share a verse with source attribution.

### Favourites
- List saved verses.
- Remove a favourite.
- Search favourites.
- Share a verse.
- Set a verse as the pinned daily verse.

### Settings
- Text layers (Sanskrit / transliteration / English)
- Rotation mode and interval
- Category preferences
- Repeat prevention
- Theme and typography
- Notification preference
- Privacy and licence information
- Clear history
- Reset local data

## 10. Functional requirements and priorities

Priority definitions: P0 = required for first usable MVP; P1 = next iteration; P2 = later.

| Feature | Priority | Acceptance summary |
|---|---:|---|
| Verified, licensed Gita text bundle | P0 | Verified source, edition, licence and manifest included |
| Offline verse retrieval | P0 | Verse queries work with network disabled |
| Android Live Wallpaper spike | P0 | Physical-device feasibility report and working prototype |
| Devanagari rendering in wallpaper | P0 | Sanskrit renders correctly in Flutter and the native renderer |
| Static lock-screen wallpaper fallback | P0 | User can preview and apply a verse wallpaper |
| Local verse selection/history | P0 | Rotation follows settings and avoids recent repeats |
| Local settings | P0 | Preferences survive app restarts |
| Onboarding and setup guidance | P0 | Users understand permissions and device limitations |
| Basic home/preview UI | P0 | Current verse and display status are visible |
| Theme customization | P1 | User can adjust supported design settings |
| Favourites | P1 | Save/remove and persist locally |
| Curated categories | P1 | Human-reviewed local verse mapping |
| Daily verse notification | P1 | Optional, user-controlled, respects OS permission |
| Gita library (chapters/verses) | P1 | Browse chapters and verses offline |
| Share verse | P2 | Shares text, reference, and source label |
| Additional languages (Hindi, etc.) | P2 | Only after rights and data pipeline review |
| iOS WidgetKit | P2 | Native lock-screen widget with system-managed refresh |

## 11. Non-functional requirements

These are targets to validate, not claims of measured performance.

- Offline: all core functionality works without network.
- Startup: target under 2 seconds on agreed reference devices.
- Local verse query: target under 100 ms for ordinary indexed queries.
- Battery: no continuous polling or unnecessary persistent service.
- Reliability: graceful fallback when wallpaper/widget updates are unavailable.
- Accessibility: scalable text, adequate contrast, screen-reader labels, and touch targets; verify Devanagari is read correctly by screen readers where supported.
- Data integrity: schema migrations and stable verse IDs.
- Compatibility: define a minimum Android SDK after the native spike and Flutter dependency review.
- Privacy: no unnecessary permissions or remote data transfer.

## 12. Monetization principles

Do not include ads in the MVP. The reading experience should not be interrupted.

Possible future optional monetization:
- Paid theme packs
- Additional typography/background collections
- Voluntary donations

Do not paywall the core verse text or basic verse display. Any paid content must have clear value and must not imply that the scripture itself is being sold.

## 13. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Live Wallpaper does not update on every lock/unlock | High | Describe as best effort; static wallpaper and notifications as fallbacks |
| OEM/launcher differences | High | Test physical devices from multiple manufacturers |
| Android background limits | High | Avoid continuous service/polling; use lifecycle events and OS scheduling |
| iOS refresh is system-controlled | Medium | Use WidgetKit timelines and clear expectations |
| English translation is still in copyright | High | Use only public-domain or explicitly licensed text; preserve licence evidence |
| Paraphrased starter text misrepresents the verse | High | Label clearly as simple renderings; replace with verified text; expert review before release |
| Verse numbering differs across editions | Medium | Choose one canonical numbering and document it |
| Devanagari rendering breaks (conjuncts, wrapping) | High | Bundle an open-licensed font; test on multiple devices and sizes |
| Interpretive bias toward one school | Medium | Present text without commentary; keep category tags neutral and reviewed |
| Disrespectful use of sacred imagery or symbols | Medium | Avoid decorative use of sacred symbols; design review by a knowledgeable reviewer |
| Database updates break saved IDs | Medium | Stable IDs and migration tests |
| Notifications hidden on lock screen | Medium | Explain user privacy settings and offer wallpaper fallback |
| Battery impact | Medium | Measure on reference devices and remove unnecessary work |

## 14. Development plan and release gates

### Phase 0 — Technical and content validation
- Confirm product name and target audience.
- Choose the Sanskrit and English sources and verify their redistribution terms.
- Download source files and preserve licence/metadata.
- Build a parser and SQLite generator.
- Validate chapter/verse coverage and text samples.
- Validate the Live Wallpaper proof of concept on physical devices.
- Validate Devanagari rendering in the native renderer.
- Test on physical Pixel and Samsung devices, plus at least one other OEM where available.
- Document exactly what triggers a verse update and what is not supported.

**Gate:** Do not commit the full product UI to a per-unlock promise until this phase proves the behaviour on target devices. Do not ship any English text whose licence has not been verified.

### Phase 1 — Offline foundation
- Add the generated database as an asset.
- Implement database initialization and migrations.
- Implement the verse repository and verse selection service.
- Add local history and settings.
- Add tests for references, selection, and repeat prevention.

### Phase 2 — Flutter MVP
- Build onboarding and setup guidance.
- Build home and lock-screen preview.
- Build basic themes and settings.
- Implement static wallpaper generation/application flow.
- Integrate the native proof of concept.

### Phase 3 — Personalization and discovery
- Favourites.
- Curated categories.
- Chapter and verse browsing.
- Optional notifications.
- Sharing.

### Phase 4 — Hardening and release
- Physical-device compatibility matrix.
- Airplane-mode verification.
- Permission and manifest audit.
- Battery and performance profiling.
- Accessibility review.
- Content attribution and privacy disclosures.
- Store listing and release preparation.

### Phase 5 — iOS discovery
- Build Swift WidgetKit extension.
- Share precomputed local verse data via App Groups.
- Use widget timelines and communicate system refresh limits.
- Test on supported iOS versions and devices.

## 15. Acceptance checklist for the MVP

### Content
- [ ] All 18 chapters are present with validated verse counts.
- [ ] Verse numbering scheme is chosen and documented.
- [ ] Source edition(s), URL, retrieval date, checksum, and licence notice are documented.
- [ ] Sampled verse text matches the source.
- [ ] No commentary or headings are accidentally merged into verse text.
- [ ] Starter paraphrases are replaced by verified text, or clearly labelled and expert-reviewed.

### Local data
- [ ] App initializes its bundled database on first launch.
- [ ] Core queries work in airplane mode.
- [ ] Favourites and history persist after restart.
- [ ] Stable verse IDs survive content updates.
- [ ] Database migration tests pass.

### Rotation and display
- [ ] Selection respects category filters.
- [ ] Recent repeats are avoided when the eligible pool permits.
- [ ] Daily verse remains stable for the day.
- [ ] Live Wallpaper behaviour is documented by device/OS.
- [ ] Devanagari renders correctly on target devices.
- [ ] Static wallpaper fallback can be previewed and applied.
- [ ] Notifications are optional and respect user permission.
- [ ] UI does not claim guaranteed per-unlock updates.

### Privacy and performance
- [ ] No account or backend is required.
- [ ] Core features work with network disabled.
- [ ] Manifest and dependencies are audited for network access.
- [ ] No unnecessary permissions are requested.
- [ ] No continuous polling is used.
- [ ] Battery use is measured on reference devices.
- [ ] Data deletion and uninstall behaviour are explained.

## 16. Proposed repository structure

The following is a target structure; it should be introduced incrementally rather than creating empty folders prematurely.

```
hindu/
├── android/
│   └── app/src/main/kotlin/com/example/hindu/
│       ├── MainActivity.kt
│       └── GitaWallpaperService.kt        (current)
│           └── wallpaper/                 (target split)
│               ├── GitaWallpaperEngine.kt
│               └── WallpaperManagerHelper.kt
├── assets/
│   ├── database/
│   │   └── gita.db
│   ├── images/
│   └── fonts/                              (Devanagari font, OFL)
├── content/
│   ├── sanskrit/
│   │   └── SOURCE_AND_LICENSE.md
│   └── english/
│       ├── SOURCE_AND_LICENSE.md
│       └── manifest.json
├── scripts/
│   ├── download_sources.py
│   ├── parse_verses.py
│   ├── build_database.py
│   └── validate_gita.py
├── docs/
│   └── PRD.md
├── lib/
│   ├── main.dart
│   ├── verses.dart                         (current starter library)
│   ├── core/
│   │   ├── database/
│   │   ├── theme/
│   │   └── constants/
│   ├── data/
│   │   ├── models/
│   │   ├── repositories/
│   │   └── services/
│   ├── features/
│   │   ├── onboarding/
│   │   ├── home/
│   │   ├── library/
│   │   ├── favourites/
│   │   ├── themes/
│   │   ├── rotation/
│   │   └── settings/
│   └── shared/widgets/
├── test/
├── pubspec.yaml
└── README.md
```

## 17. Open decisions

Resolve these before finalizing product scope:
1. Which English text will be bundled? Options: public-domain Arnold (1885), a newly commissioned translation, or a translation licensed from its rights holder.
2. Which Sanskrit source and verse-numbering scheme will be canonical?
3. Should Hindi and other Indian languages be included at launch or a later phase?
4. Should Sanskrit (Devanagari) and transliteration be shown by default, or English only?
5. Which Android versions and device manufacturers are the initial support targets?
6. Should the default be one verse per day until dynamic wallpaper behaviour is validated?
7. Is "GitaLock" an acceptable working name?
8. Who will serve as the knowledgeable reviewer for content, tagging, and visual presentation?

## 18. Primary technical references

- Project Gutenberg — *The Song Celestial* (Edwin Arnold): https://gutenberg.org/ebooks/2388
- Flutter persistence: https://docs.flutter.dev/data-and-backend/persistence
- Drift: https://drift.simonbinder.eu/
- Android WallpaperManager: https://developer.android.com/reference/android/app/WallpaperManager
- Android notifications: https://developer.android.com/develop/ui/compose/notifications
- Apple WidgetKit: https://developer.apple.com/documentation/widgetkit/
- Apple widget refresh: https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date

---

**Product principle:** The verse content and the user's personal data live on the device. The operating system decides when native lock-screen surfaces refresh, so the app must provide a useful, honest fallback instead of promising behaviour it cannot guarantee.
