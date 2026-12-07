import corpusData from "@/data/gita_corpus.json";

export interface GitaTerm {
  slug: string;
  sanskrit: string;
  iast: string;
  english: string;
  hindi: string;
  gloss: string;
  verses: number;
}

export interface GitaChapter {
  n: number;
  sanskrit: string;
  iast: string;
  english: string;
  hindi: string;
  verses: number;
  url: string;
  satka: "Karma" | "Bhakti" | "Jñāna";
  summary: string;
}

export interface GitaVerse {
  ref: string;
  chapter: number;
  verse: number;
  speaker: "krishna" | "arjuna" | "sanjaya" | "dhritarashtra";
  sanskrit: string;
  iast: string;
  english: string;
  hindi: string;
  terms: string[];
  url: string;
}

interface RawCorpus {
  name: string;
  publisher: string;
  url: string;
  generated: string;
  counts: {
    verses: number;
    chapters: number;
    bySpeaker: Record<string, number>;
  };
  terms: GitaTerm[];
  notes: Record<string, string>;
  chapters: Array<{
    n: number;
    sanskrit: string;
    iast: string;
    english: string;
    hindi: string;
    verses: number;
    url: string;
  }>;
  verses: GitaVerse[];
}

const raw = corpusData as RawCorpus;

const CHAPTER_SUMMARIES: Record<number, string> = {
  1: "On the field of Kurukṣetra, Arjuna looks across both armies and loses the will to fight.",
  2: "Kṛṣṇa begins with the imperishable self, steady wisdom (sthitaprajña), and action without clinging to results.",
  3: "Why action is unavoidable, and how work offered as yajña frees rather than binds.",
  4: "The ancient lineage of karma-yoga, action within inaction, and the fire of knowledge.",
  5: "Renunciation of action versus action in devotion — two paths leading to the same stillness.",
  6: "The discipline of meditation, the restless mind, and the compassionate fate of the seeker who falls short.",
  7: "Knowing Kṛṣṇa in full — both manifested nature and the supreme source beyond it.",
  8: "The imperishable Brahman, the moment of departure, and constant remembrance.",
  9: "The sovereign secret: how the Divine pervades all beings while remaining untouched.",
  10: "Divine manifestations — wherever splendour, strength, or beauty appears in the world.",
  11: "Arjuna is granted the cosmic vision of the Universal Form, awe-inspiring and overwhelming.",
  12: "Devotion with form and contemplation of the unmanifest, and the marks of a dear devotee.",
  13: "The field (kṣetra) and the knower of the field (kṣetrajña) — discerning awareness from matter.",
  14: "The three strands of nature — sattva, rajas, and tamas — and rising beyond them.",
  15: "The inverted cosmic banyan tree and the Supreme Person (Puruṣottama).",
  16: "The divine and the demoniac temperaments — clarity, fearlessness, and self-restraint versus pride.",
  17: "How faith, food, sacrifice, austerity, and giving take three shapes according to the guṇas.",
  18: "The synthesis of the entire Gītā: renunciation, svadharma, surrender, and Arjuna’s clarity restored.",
};

export const CORPUS_META = {
  name: raw.name,
  publisher: raw.publisher,
  url: raw.url,
  generated: raw.generated,
  counts: raw.counts,
  notes: raw.notes,
};

export const CHAPTERS: GitaChapter[] = raw.chapters.map((ch) => ({
  ...ch,
  satka: ch.n <= 6 ? "Karma" : ch.n <= 12 ? "Bhakti" : "Jñāna",
  summary: CHAPTER_SUMMARIES[ch.n] ?? "",
}));

export const TERMS: GitaTerm[] = raw.terms;

export const VERSES: GitaVerse[] = raw.verses;

const verseMap = new Map<string, GitaVerse>(
  VERSES.map((v) => [v.ref, v])
);

const termMap = new Map<string, GitaTerm>(
  TERMS.map((t) => [t.slug, t])
);

export function getVerseByRef(ref: string): GitaVerse | undefined {
  const normalized = ref.replace("-", ".").trim();
  return verseMap.get(normalized);
}

export function getVersesByChapter(chapter: number): GitaVerse[] {
  return VERSES.filter((v) => v.chapter === chapter);
}

export function getTermBySlug(slug: string): GitaTerm | undefined {
  return termMap.get(slug);
}

export function getVersesForTerm(slug: string): GitaVerse[] {
  return VERSES.filter((v) => v.terms.includes(slug));
}

export function getDailyVerse(date = new Date()): GitaVerse {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return VERSES[(dayOfYear * 7 + 47) % VERSES.length] ?? VERSES[47];
}

export function getAdjacentRefs(ref: string): {
  prev: string | null;
  next: string | null;
} {
  const idx = VERSES.findIndex((v) => v.ref === ref);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? VERSES[idx - 1].ref : null,
    next: idx < VERSES.length - 1 ? VERSES[idx + 1].ref : null,
  };
}

export function formatSpeaker(speaker: GitaVerse["speaker"]): string {
  switch (speaker) {
    case "krishna":
      return "Śrī Kṛṣṇa";
    case "arjuna":
      return "Arjuna";
    case "sanjaya":
      return "Sañjaya";
    case "dhritarashtra":
      return "Dhṛtarāṣṭra";
  }
}

export interface PracticePlan {
  id: string;
  badge: string;
  title: string;
  description: string;
  durationLabel: string;
  paceLabel: string;
  totalSteps: number;
  days: Array<{
    day: number;
    title: string;
    subtitle: string;
    refs: string[];
  }>;
}

export const PRACTICE_PLANS: PracticePlan[] = [
  {
    id: "18-days",
    badge: "Gītā Jayantī challenge",
    title: "18 Chapters in 18 Days",
    description:
      "One chapter each evening, from Arjuna’s despair on the battlefield to the vision of the whole.",
    durationLabel: "18 days",
    paceLabel: "~19 min/day",
    totalSteps: 18,
    days: CHAPTERS.map((ch) => ({
      day: ch.n,
      title: `Chapter ${ch.n} · ${ch.english}`,
      subtitle: `${ch.sanskrit} (${ch.iast}) · ${ch.verses} verses`,
      refs: [`${ch.n}.1`],
    })),
  },
  {
    id: "18-weeks",
    badge: "Full immersion",
    title: "The Gītā in 18 Weeks",
    description:
      "Every one of the 700 verses, a handful a day, in order across Action, Devotion, and Knowledge.",
    durationLabel: "126 days",
    paceLabel: "~11 min/day",
    totalSteps: 18,
    days: CHAPTERS.map((ch) => ({
      day: ch.n,
      title: `Week ${ch.n} · ${ch.satka} Ṣaṭka`,
      subtitle: `${ch.english} — ${ch.verses} verses`,
      refs: [`${ch.n}.1`],
    })),
  },
  {
    id: "7-days-steadiness",
    badge: "Themed · short",
    title: "7 Days on Steadiness",
    description:
      "A week with the steady mind — the Gītā on equanimity, from the sthitaprajña to the even-hearted devotee.",
    durationLabel: "7 days",
    paceLabel: "~5 min/day",
    totalSteps: 7,
    days: [
      {
        day: 1,
        title: "Steadiness in heat and cold",
        subtitle: "Bhagavad Gītā 2.14",
        refs: ["2.14"],
      },
      {
        day: 2,
        title: "The eternal and the passing",
        subtitle: "Bhagavad Gītā 2.16",
        refs: ["2.16"],
      },
      {
        day: 3,
        title: "Your right is to the work alone",
        subtitle: "Bhagavad Gītā 2.47",
        refs: ["2.47"],
      },
      {
        day: 4,
        title: "Equanimity is yoga",
        subtitle: "Bhagavad Gītā 2.48",
        refs: ["2.48"],
      },
      {
        day: 5,
        title: "Marks of the sthitaprajña",
        subtitle: "Bhagavad Gītā 2.55–2.56",
        refs: ["2.55", "2.56"],
      },
      {
        day: 6,
        title: "Uplifting the self by the self",
        subtitle: "Bhagavad Gītā 6.5–6.6",
        refs: ["6.5", "6.6"],
      },
      {
        day: 7,
        title: "The even-hearted devotee",
        subtitle: "Bhagavad Gītā 12.13–12.14",
        refs: ["12.13", "12.14"],
      },
    ],
  },
];

export const DAILY_INQUIRIES: string[] = [
  "Whose life am I comparing mine to, and what does the comparison cost me?",
  "What am I clinging to that I could hold a little more lightly?",
  "Where today can I give my full care to the work without demanding the outcome?",
  "What restlessness in me is asking to be witnessed rather than obeyed?",
  "Which duty in front of me is genuinely mine, and which belongs to someone else?",
  "How do I speak when I am not trying to win or defend?",
  "What does steadiness look like in the middle of an ordinary interruption?",
];

export const VOICES_QUOTES = [
  {
    name: "Swami Sivananda",
    role: "Founder of the Divine Life Society",
    tradition: "Modern Vedānta",
    quote:
      "The Gita is the cream of the Vedas. It is the essence of the Upanishads. It is a universal scripture applicable to people of all temperaments and for all times.",
  },
  {
    name: "Ādi Śaṅkarācārya",
    role: "8th-century philosopher · Gītā Bhāṣya",
    tradition: "Advaita Vedānta",
    quote:
      "This scripture of the Gītā is the compendium of the essence of the meaning of all the Vedas; its purpose is the highest good, the complete cessation of saṃsāra and its cause.",
  },
  {
    name: "Rāmānujācārya",
    role: "11th-century theologian · Gītā Bhāṣya",
    tradition: "Viśiṣṭādvaita",
    quote:
      "Under the pretext of persuading Arjuna to fight, the Lord revealed bhakti-yoga — sustained by knowledge and action — as the direct path to the Supreme.",
  },
  {
    name: "Madhvācārya",
    role: "13th-century philosopher · Gītā Tātparya Nirṇaya",
    tradition: "Dvaita Vedānta",
    quote:
      "Every action performed with discernment of one’s true nature and offered in devotion to Viṣṇu becomes an instrument of liberation.",
  },
  {
    name: "Mahatma Gandhi",
    role: "Anāsakti Yoga · Sabarmati",
    tradition: "Karma & Selfless Service",
    quote:
      "When doubts haunt me, when disappointments stare me in the face, and I see not one ray of hope on the horizon, I turn to the Bhagavad-Gītā and find a verse to comfort me.",
  },
  {
    name: "Sri Aurobindo",
    role: "Essays on the Gita",
    tradition: "Integral Yoga",
    quote:
      "The Gita is not a weapon for dialectical warfare; it is a gate opening on the whole spiritual truth and experience of the East.",
  },
];

export function askGita(query: string): Array<{
  verse: GitaVerse;
  score: number;
  reason: string;
}> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const refMatch = q.match(/\b(\d{1,2})[.:](\d{1,3})\b/);
  if (refMatch) {
    const exact = getVerseByRef(`${refMatch[1]}.${refMatch[2]}`);
    if (exact) {
      return [{ verse: exact, score: 100, reason: `Direct reference ${exact.ref}` }];
    }
  }

  const synonyms: Record<string, string[]> = {
    anger: ["anger", "wrath", "krodha", "desire", "delusion", "mind", "steady"],
    attachment: ["attachment", "fruit", "result", "action", "cling", "desire", "karma"],
    fear: ["fear", "fearless", "grieve", "sorrow", "despair", "courage", "eternal"],
    peace: ["peace", "still", "calm", "steady", "equanimity", "tranquil", "mind"],
    mind: ["mind", "restless", "meditation", "self", "control", "steady", "practice"],
    duty: ["duty", "dharma", "svadharma", "work", "action", "nature"],
    devotion: ["devotion", "bhakti", "love", "offer", "surrender", "heart"],
    death: ["death", "birth", "soul", "self", "eternal", "body", "imperishable"],
  };

  const rawTokens = q
    .replace(/[^a-z0-9\u0900-\u097F\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const expanded = new Set<string>(rawTokens);
  for (const token of rawTokens) {
    if (synonyms[token]) {
      for (const s of synonyms[token]) expanded.add(s);
    }
  }

  const tokens = Array.from(expanded);
  const scored: Array<{ verse: GitaVerse; score: number; reason: string }> = [];

  for (const v of VERSES) {
    const hayEn = v.english.toLowerCase();
    const hayHi = v.hindi.toLowerCase();
    const haySa = v.sanskrit.toLowerCase();
    const hayIast = v.iast.toLowerCase();
    let score = 0;
    const matched: string[] = [];

    if (hayEn.includes(q) || hayHi.includes(q) || haySa.includes(q)) {
      score += 25;
      matched.push("exact phrase");
    }

    for (const t of tokens) {
      if (v.terms.includes(t)) {
        score += 10;
        matched.push(`concept: ${t}`);
      }
      if (hayEn.includes(t)) {
        score += rawTokens.includes(t) ? 5 : 2;
        if (rawTokens.includes(t) && !matched.includes(t)) matched.push(t);
      }
      if (hayHi.includes(t) || haySa.includes(t) || hayIast.includes(t)) {
        score += 5;
        if (!matched.includes(t)) matched.push(t);
      }
    }

    if (score > 0) {
      scored.push({
        verse: v,
        score,
        reason:
          matched.length > 0
            ? `Matches ${matched.slice(0, 3).join(", ")}`
            : `Chapter ${v.chapter}`,
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, 12);
}
