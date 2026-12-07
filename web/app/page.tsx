import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Layers,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VerseHeroCard } from "@/components/VerseHeroCard";
import { NameExplainerCard } from "@/components/NameExplainerCard";
import { AskGitaSection } from "@/components/AskGitaSection";
import {
  getDailyVerse,
  getVerseByRef,
  PRACTICE_PLANS,
  CHAPTERS,
  TERMS,
} from "@/lib/gita";

export default function GitaDeepHomePage() {
  const dailyVerse = getDailyVerse();
  const featuredVerse = getVerseByRef("2.47") ?? dailyVerse;
  const challengePlan = PRACTICE_PLANS[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-14 px-4 pt-8 sm:px-6 sm:pt-12">
        {/* Hero Header Block matching gitadeep.com */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E6CC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A2A18] border border-[#E8D7BE]">
              <Flame className="h-3.5 w-3.5 text-[#D9822B]" />
              <span>Seven hundred verses, one at a time</span>
            </span>
            <span className="rounded-full bg-[#FFFBF4] px-3 py-1 text-[11px] font-semibold text-[#8A7566] border border-[#E8D7BE]">
              18 chapters · 40 concepts · Free & local-first
            </span>
          </div>

          <h1 className="font-serif-editorial text-4xl font-bold leading-[1.12] tracking-tight text-[#3A1A0F] sm:text-5xl md:text-[54px] max-w-3xl">
            The Bhagavad Gītā, read, listened to, practiced.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#5A2A18] sm:text-lg">
            A quiet daily practice with the Bhagavad Gītā — read, listen, and
            understand, in your own rhythm. No sign-ups, no feeds, no noise.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/today"
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-6 py-3 text-sm font-semibold text-[#FDF6E8] shadow-sm transition-colors hover:bg-[#5A2A18]"
            >
              <span>Begin today’s verse</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8D7BE] bg-[#FFFBF4] px-5 py-3 text-sm font-semibold text-[#5A2A18] transition-colors hover:bg-[#F5E6CC]"
            >
              <BookOpen className="h-4 w-4 text-[#D9822B]" />
              <span>Browse 18 chapters</span>
            </Link>
          </div>
        </section>

        {/* Primary Verse Showcase + Today's Practice Callout */}
        <section className="grid gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <VerseHeroCard
              verse={featuredVerse}
              eyebrow={`Signature verse · ${featuredVerse.ref}`}
              showHindi
              showDeepLink
              large
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[22px] border border-[#E8D7BE] bg-[#FFFBF4] p-5 sm:p-6 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
                TODAY’S DAILY PRACTICE
              </span>
              <h2 className="mt-1.5 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                Verse {dailyVerse.ref} · {dailyVerse.english.slice(0, 62)}
                {dailyVerse.english.length > 62 ? "…" : ""}
              </h2>
              <p className="mt-2 font-devanagari text-sm leading-relaxed text-[#5A2A18]">
                {dailyVerse.sanskrit}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#E8D7BE] pt-4">
                <Link
                  href="/today"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5A2A18] hover:text-[#3A1A0F]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D9822B]" />
                  <span>Open Today’s practice</span>
                </Link>
                <Link
                  href={`/verse/${dailyVerse.ref.replace(".", "-")}`}
                  className="text-xs font-semibold text-[#8A7566] hover:text-[#3A1A0F]"
                >
                  Study verse →
                </Link>
              </div>
            </div>

            {/* 18-Day Challenge Card */}
            <div className="rounded-[22px] border border-[#E8D7BE] bg-[#F5E6CC] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#FFFBF4] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A2A18]">
                  {challengePlan.badge}
                </span>
                <span className="text-xs font-semibold text-[#8A7566]">
                  {challengePlan.paceLabel}
                </span>
              </div>
              <h3 className="mt-3 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                {challengePlan.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5A2A18]">
                {challengePlan.description}
              </p>
              <div className="mt-4">
                <Link
                  href="/plans"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-4 py-2 text-xs font-semibold text-[#FDF6E8] transition-colors hover:bg-[#5A2A18]"
                >
                  <span>Explore reading plans</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* "The name, in 84 seconds." */}
        <NameExplainerCard />

        {/* Ask the Gītā Section */}
        <AskGitaSection />

        {/* Three Traditional Ṣaṭkas Preview */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
                THE ARCHITECTURE OF EIGHTEEN CHAPTERS
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-[#3A1A0F] sm:text-3xl">
                Three traditional ṣaṭkas — six chapters each
              </h2>
            </div>
            <Link
              href="/library"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#5A2A18] hover:text-[#3A1A0F]"
            >
              <span>All 18 chapters</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Karma Ṣaṭka · Ch. 1–6",
                subtitle: "Right action without clinging to fruit",
                body: "Begins with Arjuna’s crisis on Kurukṣetra and moves through svadharma, yajña, and steady meditation.",
                sampleChapters: CHAPTERS.slice(0, 3),
              },
              {
                title: "Bhakti Ṣaṭka · Ch. 7–12",
                subtitle: "Devotion, remembrance, and inner vision",
                body: "Explores divine presence in the world, constant remembrance, the cosmic vision, and marks of a steady devotee.",
                sampleChapters: CHAPTERS.slice(6, 9),
              },
              {
                title: "Jñāna Ṣaṭka · Ch. 13–18",
                subtitle: "Discernment, guṇas, and complete surrender",
                body: "Distinguishes the field from the knower, examines the three strands of nature, and culminates in Chapter 18.",
                sampleChapters: CHAPTERS.slice(12, 15),
              },
            ].map((group) => (
              <div
                key={group.title}
                className="flex flex-col justify-between rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5 shadow-xs"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D9822B]">
                    {group.subtitle}
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-lg font-bold text-[#3A1A0F]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A2A18]">
                    {group.body}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#E8D7BE] pt-3">
                  {group.sampleChapters.map((ch) => (
                    <Link
                      key={ch.n}
                      href={`/verse/${ch.n}-1`}
                      className="flex items-center justify-between text-xs font-medium text-[#5A2A18] hover:text-[#3A1A0F]"
                    >
                      <span>
                        Ch. {ch.n} · {ch.english}
                      </span>
                      <span className="font-devanagari text-[#8A7566]">
                        {ch.verses} श्लोक
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Sanskrit Concepts Strip */}
        <section className="rounded-[24px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
                SANSKRIT CONCEPTS ({TERMS.length} TERMS)
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-[#3A1A0F]">
                Doors into the vocabulary of the Gītā
              </h2>
            </div>
            <Link
              href="/concepts"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#5A2A18] hover:text-[#3A1A0F]"
            >
              <Layers className="h-4 w-4 text-[#D9822B]" />
              <span>View all {TERMS.length} concepts</span>
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TERMS.slice(0, 8).map((term) => (
              <Link
                key={term.slug}
                href={`/concepts?term=${term.slug}`}
                className="group rounded-2xl border border-[#E8D7BE] bg-[#FBF3E6] p-4 transition-colors hover:bg-[#F5E6CC]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif-editorial text-base font-bold text-[#3A1A0F] group-hover:text-[#7A3418]">
                    {term.english}
                  </span>
                  <span className="font-devanagari text-sm font-semibold text-[#5A2A18]">
                    {term.sanskrit}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#8A7566]">
                  {term.gloss}
                </p>
                <span className="mt-2.5 inline-block text-[11px] font-semibold text-[#5A2A18]">
                  {term.verses} verses →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Voices & Provenance Strip */}
        <section className="grid gap-4 md:grid-cols-2">
          <Link
            href="/voices"
            className="rounded-[20px] border border-[#E8D7BE] bg-[#F5E6CC] p-6 transition-colors hover:bg-[#F3DDBA]"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#5A2A18]">
              <MessageSquareQuote className="h-4 w-4 text-[#D9822B]" />
              <span>Commentary Traditions</span>
            </div>
            <h3 className="mt-2 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
              Voices across twenty-five centuries
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5A2A18]">
              Read perspectives from Advaita, Viśiṣṭādvaita, Dvaita, and modern
              readers side by side without a single doctrinal lens.
            </p>
          </Link>

          <Link
            href="/sources"
            className="rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 transition-colors hover:bg-[#F5E6CC]/60"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8A7566]">
              <Compass className="h-4 w-4 text-[#D9822B]" />
              <span>Corpus & Provenance</span>
            </div>
            <h3 className="mt-2 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
              Sources, licensing & faithful attribution
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5A2A18]">
              Public-domain Sanskrit Devanagari, deterministic IAST
              transliteration, and Hansi Gita Bhawan Trust translations with
              full attribution.
            </p>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
