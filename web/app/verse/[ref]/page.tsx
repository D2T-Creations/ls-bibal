import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VerseHeroCard } from "@/components/VerseHeroCard";
import {
  getVerseByRef,
  getAdjacentRefs,
  getTermBySlug,
  CHAPTERS,
  formatSpeaker,
} from "@/lib/gita";

export default async function VerseDetailPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const resolved = await params;
  const verse = getVerseByRef(resolved.ref);

  if (!verse) {
    notFound();
  }

  const chapter = CHAPTERS.find((c) => c.n === verse.chapter);
  const { prev, next } = getAdjacentRefs(verse.ref);
  const concepts = verse.terms
    .map((slug) => getTermBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/library"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5A2A18] hover:text-[#3A1A0F]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#D9822B]" />
            <span>
              Chapter {verse.chapter}
              {chapter ? ` · ${chapter.english}` : ""}
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {prev ? (
              <Link
                href={`/verse/${prev.replace(".", "-")}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#E2CEB0] bg-[#FFFBF4] px-3.5 py-1.5 text-xs font-semibold text-[#5A2A18] hover:bg-[#F5E6CC]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prev}</span>
              </Link>
            ) : (
              <span />
            )}

            {next && (
              <Link
                href={`/verse/${next.replace(".", "-")}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#E2CEB0] bg-[#FFFBF4] px-3.5 py-1.5 text-xs font-semibold text-[#5A2A18] hover:bg-[#F5E6CC]"
              >
                <span>{next}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        <VerseHeroCard
          verse={verse}
          eyebrow={`Bhagavad Gītā ${verse.ref} · ${formatSpeaker(verse.speaker)}`}
          showHindi
          showDeepLink={false}
          large
        />

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#E2CEB0] bg-[#FFFBF4] p-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6F5B4E]">
              HINDI RENDERING · HANSI GITA BHAWAN TRUST
            </span>
            <p className="mt-3 font-devanagari text-lg leading-relaxed text-[#3A1A0F]">
              {verse.hindi}
            </p>
          </div>

          <div className="rounded-[20px] border border-[#E2CEB0] bg-[#FFFBF4] p-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6F5B4E]">
              LEXICAL SANSKRIT TERMS IN THIS VERSE
            </span>
            {concepts.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {concepts.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/concepts?term=${c.slug}`}
                    className="rounded-full bg-[#F5E6CC] px-3.5 py-1.5 text-xs font-semibold text-[#5A2A18] hover:bg-[#F3DDBA]"
                  >
                    {c.english} <span className="font-devanagari">({c.sanskrit})</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#6F5B4E]">
                No indexed concept tags for this verse. Explore all 40 concepts
                in the lexicon.
              </p>
            )}
          </div>
        </section>

        <div className="flex items-center justify-between border-t border-[#E2CEB0] pt-6">
          {prev ? (
            <Link
              href={`/verse/${prev.replace(".", "-")}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-5 py-2.5 text-xs font-semibold text-[#FDF6E8] hover:bg-[#5A2A18]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous verse ({prev})</span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`/verse/${next.replace(".", "-")}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-5 py-2.5 text-xs font-semibold text-[#FDF6E8] hover:bg-[#5A2A18]"
            >
              <span>Next verse ({next})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
