import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TERMS, getTermBySlug, getVersesForTerm } from "@/lib/gita";

export default async function ConceptsPage({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  const resolved = await searchParams;
  const activeTerm =
    (resolved.term ? getTermBySlug(resolved.term) : undefined) ?? TERMS[0];
  const linkedVerses = getVersesForTerm(activeTerm.slug).slice(0, 8);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            LEXICON · {TERMS.length} CORE CONCEPTS
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Sanskrit concepts & verse doors
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            Each term lists verses whose Devanagari contains the concept — a
            lexical starting point into the text rather than an interpretive
            label.
          </p>
        </section>

        {/* Active Term Spotlight */}
        <section className="rounded-[24px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E8D7BE] pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#D9822B]">
                SELECTED CONCEPT · {activeTerm.verses} VERSE OCCURRENCES
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-[#3A1A0F] sm:text-3xl">
                {activeTerm.english}{" "}
                <span className="font-devanagari text-[#5A2A18]">
                  ({activeTerm.sanskrit})
                </span>
              </h2>
              <p className="mt-0.5 font-serif-editorial italic text-sm text-[#8A7566]">
                {activeTerm.iast}
              </p>
            </div>
          </div>

          <p className="mt-4 font-serif-editorial text-lg leading-relaxed text-[#3A1A0F]">
            {activeTerm.gloss}
          </p>

          {linkedVerses.length > 0 && (
            <div className="mt-6 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A7566]">
                Sample verses containing {activeTerm.sanskrit}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {linkedVerses.map((v) => (
                  <Link
                    key={v.ref}
                    href={`/en/verse/${v.ref.replace(".", "-")}`}
                    className="rounded-2xl border border-[#E8D7BE] bg-[#FBF3E6] p-4 transition-colors hover:bg-[#F5E6CC]"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#5A2A18]">
                      <span>Bhagavad Gītā {v.ref}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-serif-editorial text-sm text-[#3A1A0F]">
                      “{v.english}”
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* All 40 Concepts Grid */}
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map((t) => {
            const selected = t.slug === activeTerm.slug;
            return (
              <Link
                key={t.slug}
                href={`/en/concepts?term=${t.slug}`}
                className={`rounded-2xl border p-4 transition-colors ${
                  selected
                    ? "border-[#3A1A0F] bg-[#F5E6CC]"
                    : "border-[#E8D7BE] bg-[#FFFBF4] hover:bg-[#F5E6CC]/60"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif-editorial text-base font-bold text-[#3A1A0F]">
                    {t.english}
                  </span>
                  <span className="font-devanagari text-sm font-semibold text-[#5A2A18]">
                    {t.sanskrit}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#8A7566]">
                  {t.gloss}
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#5A2A18]">
                  {t.verses} verses
                </div>
              </Link>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}
