import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AskGitaSection } from "@/components/AskGitaSection";
import { askGita, formatSpeaker } from "@/lib/gita";

export default async function AskPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolved = await searchParams;
  const query = resolved.q?.trim() ?? "";
  const results = query ? askGita(query) : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            VERSED SEARCH · CITED ANSWERS
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Ask the Gītā
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            Search across all 700 verses by theme, concept, Hindi or English
            phrase, or jump directly to a chapter and verse number.
          </p>
        </section>

        <AskGitaSection initialQuery={query} />

        {query && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                {results.length > 0
                  ? `${results.length} cited passages for “${query}”`
                  : `No direct passage match for “${query}”`}
              </h2>
            </div>

            {results.length === 0 ? (
              <div className="rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 text-sm text-[#5A2A18]">
                Try searching for a concept like <strong>dharma</strong>,{" "}
                <strong>karma</strong>, <strong>yoga</strong>,{" "}
                <strong>steadiness</strong>, <strong>mind</strong>, or a verse
                reference such as <strong>2.47</strong> or <strong>6.5</strong>.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {results.map(({ verse, reason }) => (
                  <article
                    key={verse.ref}
                    className="flex flex-col justify-between rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#F5E6CC] px-3 py-1 text-[11px] font-bold text-[#5A2A18]">
                          Bhagavad Gītā {verse.ref}
                        </span>
                        <span className="text-[11px] font-medium text-[#8A7566]">
                          {formatSpeaker(verse.speaker)} · {reason}
                        </span>
                      </div>

                      <p className="mt-3 font-devanagari whitespace-pre-line text-sm leading-relaxed text-[#3A1A0F]">
                        {verse.sanskrit}
                      </p>

                      <p className="mt-3 font-serif-editorial text-base leading-relaxed text-[#5A2A18]">
                        “{verse.english}”
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E8D7BE] pt-3">
                      <span className="font-devanagari line-clamp-1 text-xs text-[#8A7566]">
                        {verse.hindi}
                      </span>
                      <Link
                        href={`/en/verse/${verse.ref.replace(".", "-")}`}
                        className="ml-3 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#5A2A18] hover:text-[#3A1A0F]"
                      >
                        <span>Read full</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
