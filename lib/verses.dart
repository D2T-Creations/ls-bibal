/// Starter Bhagavad Gita verse library for GitaLock.
///
/// Content note: the `text` of each entry is a short, plain-English rendering
/// written for this app. It is NOT a verbatim copy of any published
/// translation. See docs/PRD.md section 6 for the content/licensing plan
/// (planned full-text source: Sir Edwin Arnold, "The Song Celestial", 1885,
/// public domain via Project Gutenberg #2388).
class Verse {
  const Verse(this.reference, this.text, this.theme);

  /// e.g. "Gita 2.47" (chapter.verse)
  final String reference;
  final String text;
  final String theme;
}

const gitaVerses = <Verse>[
  Verse(
    'Gita 2.47',
    'You have the right to your actions, but never to their fruits. Act without chasing rewards, and without clinging to inaction.',
    'Karma',
  ),
  Verse(
    'Gita 2.14',
    'Heat and cold, pleasure and pain come and go. They are fleeting. Learn to bear them calmly.',
    'Peace',
  ),
  Verse(
    'Gita 2.20',
    'The soul is never born and never dies. It is ancient, unchanging, and is not destroyed when the body is.',
    'Self',
  ),
  Verse(
    'Gita 2.48',
    'Stand firm in yoga and act, letting go of attachment, staying even-minded in success and failure. That balance is yoga.',
    'Peace',
  ),
  Verse(
    'Gita 2.62',
    'Dwelling on sense objects breeds attachment; attachment breeds desire; desire breeds anger.',
    'Wisdom',
  ),
  Verse(
    'Gita 3.19',
    'Do your duty without attachment. By acting selflessly, a person reaches the highest good.',
    'Karma',
  ),
  Verse(
    'Gita 4.7',
    'Whenever righteousness declines and wrong rises, I come into being to restore balance.',
    'Devotion',
  ),
  Verse(
    'Gita 6.5',
    'Lift yourself by your own mind; do not let it pull you down. The mind can be your friend or your enemy.',
    'Self',
  ),
  Verse(
    'Gita 6.35',
    'The mind is restless and hard to hold, yet with steady practice and detachment it can be trained.',
    'Peace',
  ),
  Verse(
    'Gita 9.22',
    'For those who think of me with steady devotion, I carry what they lack and protect what they have.',
    'Devotion',
  ),
  Verse(
    'Gita 12.13',
    'One who bears no hatred, who is kind and compassionate, free of ego, and even in joy and sorrow, is dear to me.',
    'Devotion',
  ),
  Verse(
    'Gita 18.66',
    'Let go of all other paths and take refuge in me alone. Do not grieve; I will free you.',
    'Devotion',
  ),
];
