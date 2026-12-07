import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CHAPTERS } from "@/lib/gita";

const SATKAS: Array<{
  key: "Karma" | "Bhakti" | "Jñāna";
  title: string;
  subtitle: string;
}> = [
  {
    key: "Karma",
    title: "Karma Ṣaṭka · Chapters 1–6",
    subtitle: "Right action, svadharma, yajña, and steady meditation",
  },
  {
    key: "Bhakti",
    title: "Bhakti Ṣaṭka · Chapters 7–12",
    subtitle: "Devotion, remembrance, cosmic vision, and inner stillness",
  },
  {
    key: "Jñāna",
    title: "Jñāna Ṣaṭka · Chapters 13–18",
    subtitle: "Discernment of field and knower, guṇas, and surrender",
  },
];

export default function LibraryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-12 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            THE EIGHTEEN CHAPTERS · 700 VERSES
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Library of the Bhagavad Gītā
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            Organized across the three traditional six-chapter divisions
            (ṣaṭkas). Open any chapter’s first verse to step through every
            shloka.
          </p>
        </section>

        {SATKAS.map((satka) => {
          const items = CHAPTERS.filter((c) => c.satka === satka.key);
          return (
            <section key={satka.key} className="space-y-4">
              <div className="border-b border-[#E8D7BE] pb-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9822B]">
                  {satka.subtitle}
                </span>
                <h2 className="font-serif-editorial text-2xl font-bold text-[#3A1A0F]">
                  {satka.title}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((ch) => (
                  <Link
                    key={ch.n}
                    href={`/en/verse/${ch.n}-1`}
                    className="group flex flex-col justify-between rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#F5E6CC]/65"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3DDBA] text-xs font-bold text-[#5A2A18]">
                          {ch.n}
                        </span>
                        <span className="text-xs font-semibold text-[#8A7566]">
                          {ch.verses} verses
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif-editorial text-lg font-bold text-[#3A1A0F] group-hover:text-[#7A3418]">
                        {ch.english}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-[#8A7566]">
                        <span className="font-devanagari font-semibold text-[#5A2A18]">
                          {ch.sanskrit}
                        </span>
                        <span>·</span>
                        <span className="italic">{ch.iast}</span>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#5A2A18]">
                        {ch.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E8D7BE] pt-3 text-xs font-bold text-[#5A2A18]">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-[#D9822B]" />
                        <span>Begin {ch.n}.1</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </div>
  );
}
