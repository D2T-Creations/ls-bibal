# गीतालॉक (GitaLock)

Monorepo for **गीतालॉक** — a Bhagavad Gītā reading, recitation, and daily practice companion across Flutter (`app/`) and Next.js (`web/`).

## Repository Layout

- `app/` — Flutter mobile/desktop app, native platform projects, bundled Gita corpus and wallpapers, tests, and scripts (`app/web/` holds the separate Flutter web build target).
- `web/` — Next.js 16 (App Router, TypeScript, Tailwind CSS v4) web application styled with the warm parchment and maroon palette (`#FBF3E6`, `#FFFBF4`, `#F5E6CC`, `#3A1A0F`, `#5A2A18`, `#D9822B`, `#F0C878`).
- `audio/` — 700 verse recitation MP3 files (`{chapter}.{verse}.mp3`), `manifest.json`, and `README.txt`.
- `docs/` — Product requirements (`docs/PRD.md`) and source/licensing documentation (`docs/GITA_SOURCE_AND_LICENSE.md`).

## Web App (`web/`)

### Features & Routes

- `/` — Editorial overview with signature verse (`2.47`), daily verse callout, 18-day challenge summary, name explainer, cited verse search prompt, *ṣaṭkas* overview, and core Sanskrit concepts.
- `/today` — Daily verse card and daily reflection inquiry.
- `/plans` — Guided reading plans (*18 Chapters in 18 Days*, *The Gītā in 18 Weeks*, and *7 Days on Steadiness*) with local `localStorage` step tracking.
- `/ask` — Local search across all 700 verses by query, concept, Hindi/English phrase, or `chapter.verse` reference.
- `/library` — All 18 chapters organized across the Karma, Bhakti, and Jñāna *ṣaṭkas*.
- `/concepts` — 40 Sanskrit concepts with verse occurrence counts and links to matching verses.
- `/verse/[ref]` — Individual verse reader (`1-1`, `2-47`, etc.) with Devanagari, IAST transliteration, English and Hindi translations, concept tags, and previous/next navigation.
- `/me` — Local-first *700 Diyas* progress grid and bookmarked verses stored in browser `localStorage`.
- `/sources` — Corpus provenance, publisher notes, and licensing details.

### Theme, Navigation & Audio

- **Palette & Typography:** Warm cream (`#FBF3E6`), soft parchment cards (`#FFFBF4` / `#F5E6CC`), deep maroon (`#3A1A0F`), warm maroon (`#5A2A18`), saffron (`#D9822B`), and gold (`#F0C878`), paired with `Lora`, `Inter`, and `Noto Sans Devanagari`.
- **Header Navigation:** Displays the **गीतालॉक** Hindi mark, route links (`/today`, `/plans`, `/ask`, `/library`, `/concepts`), and the `Me` profile tab (with `/` highlighting **Today** and `/verse/*` highlighting **Library**).
- **Audio Recitation:** Streams `{chapter}.{verse}.mp3` from `https://raw.githubusercontent.com/D2T-Creations/ls-bibal/main/audio` with a live time counter and progress/scrub bar (and `speechSynthesis` fallback if streaming fails), without duplicating MP3 files into `web/public/`.

### Running & Building `web/`

Note: Use Node v22+ (for example via `nvm`) and run `next` with `--webpack` if Turbopack encounters `@tailwindcss/postcss` resolution issues in your environment:

```bash
cd web
npm install
npm run lint
npx next build --webpack
npx next dev --webpack
```

## Flutter App (`app/`)

Run Flutter commands from `app/`:

```bash
cd app
flutter pub get
flutter analyze
flutter test
flutter run
flutter build apk --debug
```

See `docs/GITA_SOURCE_AND_LICENSE.md` and `docs/PRD.md` for content provenance and platform details.
