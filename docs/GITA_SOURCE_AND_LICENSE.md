# Bhagavad Gita text source and attribution

## Source

Hansi Gita Bhawan Trust, *The Bhagavad Gita: 700 verses, Sanskrit with English and Hindi translation*.

- Research, source and licence statement: https://gitabhawan.org.in/gita/research
- Hindi research page: https://gitabhawan.org.in/hi/gita/research
- Verse index: https://gitabhawan.org.in/hi/gita/verses

Retrieved for the GitaLock bundled corpus on 2026-12-07. The checked-in JSON snapshot is `assets/data/gita_corpus.json`; the Dart runtime library is generated from that snapshot in `lib/verses.dart`.

## Rights and permitted reuse

The Trust states on its research page:
- The Sanskrit text is public domain.
- The Hindi and English translations are the Trust's own translations and are copyrighted by the Trust.
- The Trust permits the translations to be quoted, taught from and built on freely, provided users credit **Hansi Gita Bhawan Trust** and link to the research page.

This app includes the Hindi translation under those stated attribution terms. Preserve the attribution in the app and repository. Re-check the source terms before redistributing a modified corpus or publishing the app.

## Required attribution

Hansi Gita Bhawan Trust. *The Bhagavad Gita: 700 verses, Sanskrit with English and Hindi translation*. Hansi, Haryana. https://gitabhawan.org.in/gita/research

## Data validation

The downloaded corpus reports 18 chapters and 700 verses. The app test asserts 700 entries. Each verse has a chapter.verse reference, Hindi translation, and Sanskrit Devanagari text. Theme labels in the app are lightweight keyword groupings for browsing; they are not the Trust's official interpretation or a theological classification.
