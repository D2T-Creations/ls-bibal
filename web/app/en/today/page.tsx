import Link from "next/link";
import { ArrowRight, Sparkles, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VerseHeroCard } from "@/components/VerseHeroCard";
import { getDailyVerse, DAILY_INQUIRIES, CHAPTERS } from "@/lib/gita";

export default function TodayPage() {
  const now = new Date();
  const verse = getDailyVerse(now);
  const chapter = CHAPTERS.find((c) => c.n === verse.chapter) ?? CHAPTERS[1];
  const inquiry =
    DAILY_INQUIRIES[now.getDate() % DAILY_INQUIRIES.length] ??
    DAILY_INQUIRIES[0];

  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            {dateStr} · A DAILY MOMENT
          </div>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Today’s verse & quiet inquiry.
          </h1>
          <p className="text-sm text-[#5A2A18]">
            Chapter {chapter.n} · {chapter.english} (
            <span className="font-devanagari">{chapter.sanskrit}</span>)
          </p>
        </section>

        <VerseHeroCard
          verse={verse}
          eyebrow={`Today’s verse · ${verse.ref}`}
          showHindi
          showDeepLink
          large
        />

        {/* Daily Inquiry Card */}
        <section className="rounded-[22px] border border-[#E8D7BE] bg-[#F5E6CC] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A2A18]">
            <Sparkles className="h-4 w-4 text-[#D9822B]" />
            <span>Daily inquiry for reflection</span>
          </div>
          <p className="mt-3 font-serif-editorial text-xl font-medium leading-relaxed text-[#3A1A0F]">
            “{inquiry}”
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={`/en/ask?q=${encodeURIComponent(inquiry)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-5 py-2.5 text-xs font-semibold text-[#FDF6E8] transition-colors hover:bg-[#5A2A18]"
            >
              <span>Explore verses around this inquiry</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/en/plans"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBF4] px-4 py-2.5 text-xs font-semibold text-[#5A2A18] border border-[#E8D7BE] hover:bg-[#F1E3CC]"
            >
              <Compass className="h-3.5 w-3.5 text-[#D9822B]" />
              <span>Join a reading plan</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
