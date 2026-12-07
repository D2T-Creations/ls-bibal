import Link from "next/link";
import { ExternalLink, ShieldCheck, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CORPUS_META } from "@/lib/gita";

export default function SourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            PROVENANCE & LICENSING
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Sources, attribution & trust
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            Every verse, transliteration, and translation in GitaDeep comes from
            a documented source with clear provenance and zero hidden tracking.
          </p>
        </section>

        <section className="rounded-[24px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D7BE] pb-4">
            <div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                {CORPUS_META.name}
              </h2>
              <p className="text-xs text-[#8A7566]">
                Publisher: {CORPUS_META.publisher} · Corpus generated{" "}
                {CORPUS_META.generated}
              </p>
            </div>
            <a
              href={CORPUS_META.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E6CC] px-4 py-2 text-xs font-bold text-[#5A2A18] hover:bg-[#F3DDBA]"
            >
              <span>Original corpus source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#FBF3E6] p-4 border border-[#E8D7BE]">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5A2A18]">
                <BookOpen className="h-4 w-4 text-[#D9822B]" />
                <span>Sanskrit & IAST</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5A2A18]">
                {CORPUS_META.notes.sanskrit} {CORPUS_META.notes.iast}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FBF3E6] p-4 border border-[#E8D7BE]">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5A2A18]">
                <ShieldCheck className="h-4 w-4 text-[#D9822B]" />
                <span>Translations & Attribution</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5A2A18]">
                {CORPUS_META.notes.translations}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/en/today"
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1A0F] px-5 py-2.5 text-xs font-semibold text-[#FDF6E8] hover:bg-[#5A2A18]"
            >
              <span>Return to Today’s practice</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
