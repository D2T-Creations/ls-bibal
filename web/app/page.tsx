import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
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

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-12 px-4 pt-8 sm:px-6 sm:pt-12">
        {/* Editorial Hero */}
        <section className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6F5B4E]">
            Seven hundred verses, one at a time
          </p>

          <h1 className="font-serif-editorial max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#3A1A0F] sm:text-5xl md:text-[52px]">
            The Bhagavad Gītā, read, listened to, practiced.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#5A2A18] sm:text-[17px]">
            A quiet daily practice with the Bhagavad Gītā — read, listen, and
            understand, in your own rhythm. Free, ad-free, and local-first.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/today"
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-6 py-3 text-sm font-semibold text-[#FDF6E8] transition-colors hover:bg-[#5A2A18]"
            >
              <span>Begin today’s verse</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2CEB0] bg-[#FFFBF4] px-5 py-3 text-sm font-semibold text-[#5A2A18] transition-colors hover:bg-[#F5E6CC]"
            >
              <BookOpen className="h-4 w-4 text-[#D9822B]" />
              <span>Browse 18 chapters</span>
            </Link>
          </div>
        </section>

        {/* Primary Verse Card + Daily & 18-Day Challenge */}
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
            <div className="rounded-[22px] border border-[#E2CEB0] bg-[#FFFBF4] p-5 sm:p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6F5B4E]">
                TODAY’S DAILY VERSE · {dailyVerse.ref}
              </span>
              <h2 className="mt-1.5 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                “{dailyVerse.english}”
              </h2>
              <p className="mt-2.5 font-devanagari whitespace-pre-line text-sm leading-relaxed text-[#5A2A18]">
                {dailyVerse.sanskrit}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#E2CEB0] pt-3.5 text-xs font-bold">
                <Link
                  href="/today"
                  className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[#5A2A18] hover:text-[#3A1A0F]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D9822B]" />
                  <span>Open Today’s practice</span>
                </Link>
                <Link
                  href={`/verse/${dailyVerse.ref.replace(".", "-")}`}
                  className="text-[#6F5B4E] hover:text-[#3A1A0F]"
                >
                  Study {dailyVerse.ref} →
                </Link>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#E2CEB0] bg-[#F5E6CC] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#FFFBF4] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A2A18]">
                  {challengePlan.badge}
                </span>
                <span className="text-xs font-semibold text-[#6F5B4E]">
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
                  <span>Start reading plan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The name, in 84 seconds */}
        <NameExplainerCard />

        {/* Ask the Gītā */}
        <AskGitaSection />

        {/* Three Traditional Ṣaṭkas */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6F5B4E]">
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
                className="flex flex-col justify-between rounded-[20px] border border-[#E2CEB0] bg-[#FFFBF4] p-5"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B86819]">
                    {group.subtitle}
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-lg font-bold text-[#3A1A0F]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A2A18]">
                    {group.body}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#E2CEB0] pt-3">
                  {group.sampleChapters.map((ch) => (
                    <Link
                      key={ch.n}
                      href={`/verse/${ch.n}-1`}
                      className="flex items-center justify-between text-xs font-medium text-[#5A2A18] hover:text-[#3A1A0F]"
                    >
                      <span>
                        Ch. {ch.n} · {ch.english}
                      </span>
                      <span className="font-devanagari text-[#6F5B4E]">
                        {ch.verses} श्लोक
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Sanskrit Concepts */}
        <section className="rounded-[24px] border border-[#E2CEB0] bg-[#FFFBF4] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6F5B4E]">
                SANSKRIT CONCEPTS · {TERMS.length} CORE TERMS
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-[#3A1A0F]">
                Doors into the vocabulary of the Gītā
              </h2>
            </div>
            <Link
              href="/concepts"
              className="text-sm font-semibold text-[#5A2A18] hover:text-[#3A1A0F]"
            >
              View all {TERMS.length} concepts →
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TERMS.slice(0, 8).map((term) => (
              <Link
                key={term.slug}
                href={`/concepts?term=${term.slug}`}
                className="group rounded-2xl border border-[#E2CEB0] bg-[#FBF3E6] p-4 transition-colors hover:bg-[#F5E6CC]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif-editorial text-base font-bold text-[#3A1A0F] group-hover:text-[#7A3418]">
                    {term.english}
                  </span>
                  <span className="font-devanagari text-sm font-semibold text-[#5A2A18]">
                    {term.sanskrit}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6F5B4E]">
                  {term.gloss}
                </p>
                <span className="mt-2.5 inline-block text-[11px] font-semibold text-[#5A2A18]">
                  {term.verses} verses →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
