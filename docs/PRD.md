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

## 12. Monetization strategy

### Positioning

Position GitaLock as **a personal Bhagavad Gita lock-screen and daily-wisdom companion**, not simply another Gita reader.

**Core promise:** Carry Krishna's wisdom wherever you go. Help users encounter a thoughtful verse in their everyday phone routine, with a beautiful and respectful lock-screen experience.

The signature differentiator should be a polished Wallpaper Studio. The app must remain useful and respectful without a purchase; users are paying for enhanced presentation, learning tools, and personalisation, not for access to scripture itself.

### Business model: freemium + optional purchases

Use a generous free tier with optional Premium subscription and one-time purchases. Treat the following India prices as hypotheses for user testing, not final commitments:

| Offer | Initial price hypothesis | Entitlement |
|---|---:|---|
| Free | ₹0 | Complete 700-verse library, Sanskrit and Hindi text, basic chapter browsing, favourites, daily verse, a small set of wallpapers, basic sharing, optional daily reminder |
| Premium monthly | ₹49/month | Premium wallpaper studio and collections, advanced customisation, audio where licensed, guided journeys, mood discovery, reflection tools |
| Premium yearly | ₹399/year | Same Premium benefits; communicate the annual saving clearly |
| Lifetime | ₹999 one-time | One-time unlock of the defined lifetime feature set; clearly exclude future services or content that cannot be promised indefinitely |
| Individual wallpaper packs | ₹49–₹99 per pack | One-time unlock of a clearly described collection, if the billing and entitlement design supports consumables/non-consumables appropriately |
| Voluntary support | Optional | Donation/support purchase that does not unlock essential scripture content |

Validate willingness to pay, conversion, refunds, and retention before settling prices. Do not launch every offer at once; start with one subscription and, only if useful, one-time wallpaper packs.

### Free/Premium boundaries

Keep these free:
- The complete Bhagavad Gita text bundle included in the app, subject to the applicable translation licence.
- Basic Sanskrit and Hindi reading, chapter navigation, and search of bundled content.
- Daily verse, basic favourites, and basic wallpaper functionality.
- Basic accessibility and privacy controls.

Potential Premium benefits:
- Exclusive, carefully reviewed wallpaper backgrounds and curated design packs.
- Advanced wallpaper typography, layout, colours, image selection, and saved design presets.
- Audio recitation/pronunciation and spoken explanations, only where audio and script rights are cleared.
- Mood-based verse discovery with editorially reviewed mappings and short, clearly labelled reflections.
- Guided 7-day and 18-day reading journeys, progress history, and private reflection journal.
- Additional language packs only after translation rights and quality review are complete.

A subscription must provide ongoing value. Do not describe a static bundle of wallpapers or text as a recurring service unless new or continuing benefits are actually delivered. Do not imply that a paid feature provides spiritual merit, religious status, or privileged access to scripture.

### Ads and privacy

Do not include ads in the initial release. Avoid interstitials, ads between verses, or ads on the lock-screen/wallpaper surface. If ads are ever tested in a later free tier, keep them outside reading and reflection flows, disclose relevant data practices, and provide an ad-free Premium entitlement. Do not add advertising or analytics SDKs without a separate privacy, permissions, and data-safety review. The local-only privacy promise must be updated before introducing any third-party network service.

### Payments and store compliance

For a Google Play distributed Android app, use Google Play Billing for digital subscriptions and digital content unless a documented policy exception applies. Verify current Play billing, subscriptions, tax, refund, account deletion, and Data safety requirements before release. Build entitlement restoration and purchase-state handling; do not rely only on a local boolean to grant Premium. Clearly disclose price, billing period, renewal, cancellation, trial terms (if any), and what remains available after cancellation. Review the applicable store rules again before adding external payment links or alternative billing.

### Commercial content rights

Before monetising, obtain and archive written confirmation that the Hindi translation licence/permission permits commercial app distribution, offline bundling, display, and the planned paid/free use. Keep required Hansi Gita Bhawan Trust attribution. The public-domain status of the Sanskrit original does not automatically grant rights to a particular digital edition, translation, recording, font, photograph, illustration, or wallpaper artwork. Track rights and attribution for each asset separately. Do not charge for access to scripture text as such.

### Revenue and product metrics

Track only metrics that are necessary and transparently disclosed. Initial product metrics to evaluate:
- Activation: users who complete first wallpaper setup or read/save their first verse.
- Retention: day-1, day-7, and day-30 return rates.
- Habit: daily verse views, completed reading days, and voluntary reminder engagement.
- Wallpaper value: preview-to-apply conversion and repeat wallpaper customisation.
- Monetisation: Premium trial/start rate, paid conversion, renewal, cancellation, refund, and purchase restoration success.
- Quality: crash-free sessions, wallpaper setup success by device family, and support issues.

Do not collect mood entries, journal text, or reading history for advertising. Prefer on-device storage and aggregate, privacy-preserving measurement if analytics is introduced after explicit product/privacy review.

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


## 19. Growth, differentiation, and post-MVP roadmap

### Product differentiation

Own the category of a beautiful, reliable Bhagavad Gita lock-screen experience. The wallpaper should be the first-use "wow" moment and the primary reason to recommend the app. Keep the reading experience calm, fast, accessible, and free of interruptions.

### Feature roadmap

| Priority | Feature | User value | Monetization role |
|---|---|---|---|
| P0 next | Wallpaper Studio | Preview a verse on a selection of respectful backgrounds; choose Sanskrit/Hindi layers, font size, alignment, colour, and reference visibility; save presets | Core free studio with premium designs/customisation |
| P0 next | Reliable static wallpaper fallback | Generate and preview a correctly sized image and apply it through Android's supported wallpaper flow | Free core utility; supports trust and activation |
| P1 | Chapter navigation and search | Browse all 18 chapters, jump to chapter/verse, search Sanskrit/Hindi text, resume reading | Free engagement foundation |
| P1 | Shareable verse cards | Export polished image cards with reference and required attribution | Free organic discovery; optional premium templates |
| P1 | Daily reminders | User-controlled reminder time and frequency; clear permission explanation | Free retention feature |
| P1 | Mood-based discovery | Choose a feeling or situation and explore editor-reviewed related verses | Premium discovery/curation may be tested; basic access should remain useful free |
| P1 | Guided reading journeys | 7-day introduction and 18-day chapter journey with progress and reflection prompts | Premium ongoing value, with a free introductory journey |
| P2 | Audio shlokas | Sanskrit recitation, pronunciation support, and Hindi explanation audio | Premium, subject to recording and distribution rights |
| P2 | Private reflection journal | Optional notes linked to a verse, stored locally, with export/delete controls | Premium convenience only; never use journal content for ads |
| P2 | Additional language packs | Reviewed translations and interface localisation | Premium add-on only if rights and user research support it |

### Wallpaper Studio requirements

- Provide a starter set of free backgrounds and clearly labelled premium collections.
- Let users select Sanskrit only, Hindi meaning only, or both, where text length permits.
- Support readable Devanagari typography, font sizing, alignment, text/background contrast, and reference visibility.
- Preview the result at the user's screen aspect ratio, including clock, camera cut-outs, and system UI safe areas where feasible.
- Allow users to select a verse, pin a favourite, or use the daily verse.
- Offer a static image fallback even if live wallpaper is unavailable or unsupported on a device.
- Clearly label dynamic wallpaper refresh as best effort where Android/OEM lifecycle behaviour is not guaranteed.
- Do not use deity imagery, sacred symbols, or religious art without suitable rights and a respectful design review.

### Wallpaper Studio implementation log (current build)

The first Android implementation is now in progress in the app. The current Studio MVP includes:
- Six bundled gradient background presets (no third-party image assets or network access).
- A verse picker backed by the bundled 700-verse corpus, plus the daily verse as the initial selection.
- Independent Hindi meaning, Sanskrit shloka, and verse-reference visibility controls.
- Text size adjustment and centered/left-aligned layout selection.
- A live preview in a portrait phone aspect ratio and local persistence of the last design choices.
- Android Live Wallpaper hand-off through the system wallpaper preview; the native renderer receives the selected verse and design settings.

Current limitations and next implementation steps:
- The preview is an approximation; device clock, camera cut-outs, status/navigation bars, and OEM lock-screen overlays are not yet simulated.
- The first release applies through Android Live Wallpaper only. A generated static PNG/JPEG wallpaper fallback is still required and remains a P0 task.
- Backgrounds are currently gradients, not user photos or licensed artwork packs. Image cropping, text-safe zones, and premium collections are future work.
- Validate the native renderer's Devanagari shaping, wrapping, and long-verse layout on physical devices. The existing Android canvas renderer needs explicit typography/device QA.
- Test the apply flow on multiple Android/OEM versions; do not promise per-unlock refresh.
- Add widget tests for Studio controls and selection persistence, plus a native integration/device test before release.

### Wallpaper image library implementation

The Studio now has an image-library integration in addition to its six gradient presets:
- A resumable Wikimedia Commons downloader (`scripts/download_wallpapers.py`) searches eight visual collections and accepts only CC0/public-domain or attribution licences that permit commercial reuse and derivatives (CC BY / CC BY-SA versions 2.0–4.0). NonCommercial and NoDerivatives files are excluded.
- Each image is stored locally under `assets/wallpapers/`; `manifest.json` records the source file page, creator, licence name/URL, dimensions, retrieval date, and attribution text.
- The Flutter Studio reads the manifest, filters thumbnails by collection, previews the selected photograph, persists the selected image, and exposes image credits/licences in an expandable section.
- `scripts/generate_wallpaper_catalog.py` generates a Dart const catalogue from the manifest so the gallery metadata is available synchronously and remains easy to test; image bytes remain bundled assets.
- Applying a photo copies the bundled asset to app-private support storage and passes its path to the Android wallpaper service. The native renderer center-crops the image to the device surface and adds a dark overlay for verse legibility; gradients remain available as a fallback.
- The initial catalogue of 145 images across eight collections has been downloaded. `scripts/validate_wallpapers.py` passes: all expected files exist, IDs/paths are unique, dimensions meet the 900px short-edge threshold, file sizes are within intake bounds, and required licence/source metadata is present.
- All 145 images are bundled as high-quality WebP derivatives (about 71.8 MiB total) for offline use. The optimiser uses quality 78 to balance detail and app size; rerun `scripts/validate_wallpapers.py` after optimisation. `scripts/requirements-wallpapers.txt` lists its Pillow requirement.
- Before release, manually review visual quality/content and audit each asset's licence/attribution and any separate privacy, publicity, trademark, or cultural-rights issues. Commons metadata is community supplied and is not a substitute for human rights review.
- Measure final APK/AAB size and consider on-device storage/download packs if the bundled catalogue becomes too large. The static PNG/JPEG wallpaper export/apply fallback remains a separate P0 task.

### Wallpaper image sourcing and licence policy

The Studio image library uses curated, high-quality photographs alongside gradient presets. Do not treat a site's general "free for commercial use" statement as automatic permission to redistribute its files as standalone wallpapers inside GitaLock. Review the actual asset licence and the site's platform/API terms for this distribution model before downloading or bundling anything.

Preferred discovery and sourcing candidates (checked 2026-12-07):
- Smithsonian Open Access: use only assets explicitly marked CC0. Its FAQ permits commercial reuse of CC0 assets, subject to third-party rights.
- The Metropolitan Museum of Art Open Access: use only collection items marked Open Access/CC0; the museum makes those public-domain images available for unrestricted commercial and non-commercial reuse.
- Wikimedia Commons: useful for Indian landscapes, temples, architecture, and cultural heritage; every file has its own licence and attribution requirements, which must be recorded.
- Openverse: discovery/search index for openly licensed media; verify the original source page and exact licence for each selected file. Prefer CC0 or licences compatible with commercial app distribution and derivative wallpaper designs.
- Library of Congress Free to Use and Reuse: useful rights-cleared historical collections; verify item-level rights and any stated restrictions.
- Rawpixel: use only assets explicitly marked Public Domain/CC0, not editorial-only or other restricted categories.
- Burst by Shopify: potential stock-photo source, but confirm that its current terms cover bundling and distributing images as wallpaper assets before use.

Do not use Unsplash, Pexels, or Pixabay as the default bundled wallpaper library without explicit written permission for this use. Their current terms include restrictions relevant to competing image services or standalone wallpaper distribution. Their general commercial-use permission is not sufficient for this app's wallpaper catalogue model.

Asset intake requirements:
- Keep a local asset manifest with filename, original asset page URL, creator, source, exact licence/version, retrieval date, required attribution, and any model/property/trademark caveats.
- Download only individually verified assets; do not scrape or bulk-copy image libraries.
- Prefer CC0/public-domain assets or obtain a direct written licence that expressly covers commercial mobile-app bundling, offline storage, user selection, cropping, text overlay, and wallpaper application.
- Exclude NonCommercial (NC), NoDerivatives (ND), editorial-only, unclear, or incompatible share-alike assets unless the legal/licensing implications have been specifically reviewed.
- Check third-party rights separately: CC0/copyright permission does not automatically clear privacy, publicity, trademark, cultural heritage, or depicted-artwork rights.
- Keep required attribution in the app's image credits/licences screen even when not mandatory, where practical.
- Optimise image dimensions and file sizes for device storage while retaining a high-resolution master; preserve the source file and licence evidence outside the generated derivatives.

Initial visual collection themes: Indian mountains and valleys, rivers and waterfalls, sunrise/sunset skies, forests, lotus and other nature macro photography, stone/earth textures, abstract gradients, and rights-cleared heritage architecture. Keep clear text-safe zones and avoid decorative use of sacred symbols or deity imagery without a separate respectful-use review.

### Gita reader navigation implementation

- Replaced the flat 700-verse feed with an 18-chapter index and chapter-wise verse lists, using the chapter number encoded in each canonical `गीता chapter.verse` reference.
- Added offline full-text search across Hindi meaning and Sanskrit verse text, plus chapter/verse reference lookup (for example `2.47`).
- Opening a verse stores its reference in local preferences; the reader offers a `पढ़ना जारी रखें` action to resume that last-opened verse.
- Added a verse detail view with the Sanskrit text and Hindi meaning.
- Word-by-word Sanskrit glosses are deliberately not fabricated. The current corpus contains no sourced lexical/gloss data, so the detail view explains that a verified source is not yet available. Add this only after selecting a reliable lexicon/commentary source, recording edition/licence/attribution, and reviewing sandhi splits and contextual meanings with a Sanskrit-qualified editor.
- Automated tests cover chapter browsing, number/Sanskrit search, and reading-position restoration. Hindi full-text search uses the same local search path.

### Mood discovery and journeys: editorial safeguards

- Mood-to-verse associations are editorial suggestions, not diagnosis, therapy, or authoritative religious rulings.
- Show the chapter/verse reference and preserve the source wording.
- Keep commentary/reflection distinct from scripture and label its author/source.
- Have mappings and explanations reviewed by a knowledgeable human reviewer; do not present automated classifications as official Gita categories.
- Do not infer a user's emotional state from device data or sell/share mood selections.

### Launch and distribution plan

1. Validate the wallpaper setup and static fallback on real Android devices from multiple manufacturers.
2. Prepare a store listing with a clear promise, accurate screenshots, a short demo video, privacy policy, content attribution, and support contact.
3. Create short-form demonstrations showing the wallpaper preview, verse, and meaning; use shareable verse cards as an organic referral loop.
4. Invite a small beta group, measure setup completion and repeat use, and fix reliability/usability issues before paid acquisition.
5. Test Premium pricing and packaging with real users; do not assume downloads alone indicate product-market fit.
6. Expand language and platform support only after content rights, quality review, and device/platform feasibility are established.

### Commercial release gates

- [ ] Written confirmation covers commercial use and offline redistribution of every bundled translation.
- [ ] All fonts, backgrounds, illustrations, recordings, and other media have documented commercial rights and attribution.
- [ ] Google Play billing products, purchase verification, restore purchases, cancellations, refunds, and entitlement expiry are tested.
- [ ] Store listing, privacy policy, Data safety form, and subscription disclosures match actual app behaviour.
- [ ] Premium features are clearly differentiated without paywalling the core scripture reading experience.
- [ ] Wallpaper behaviour and limitations are accurately described for tested devices.
- [ ] Pricing has been tested with target users and reviewed for applicable taxes/platform fees.
- [ ] Customer support and refund/cancellation guidance are available.

## 20. Product and audience decision

Before finalising launch positioning, choose the initial audience:

- **Hindi-first India:** Hindi interface and meaning by default, Sanskrit alongside it, India-focused store listing and pricing, and initial distribution through Hindi-speaking communities.
- **International multilingual:** English-first onboarding with Hindi and Sanskrit options, broader localisation and translation-rights work, and country-specific pricing.

Do not attempt to serve every language and region in the first commercial release. Validate one primary audience first, while keeping the content model capable of adding licensed translations later.


---

**Product principle:** The verse content and the user's personal data live on the device. The operating system decides when native lock-screen surfaces refresh, so the app must provide a useful, honest fallback instead of promising behaviour it cannot guarantee.
