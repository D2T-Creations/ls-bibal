"use client";

import Link from "next/link";
import { Flame, Bookmark } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VERSES, getVerseByRef } from "@/lib/gita";
import { usePracticeState } from "@/lib/use-practice";

export default function MePage() {
  const { illuminated, saved, hydrated } = usePracticeState();

  const litSet = new Set(hydrated ? illuminated : []);
  const total = VERSES.length;
  const litCount = litSet.size;
  const pct = ((litCount / total) * 100).toFixed(1);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            YOUR LOCAL-FIRST PRACTICE · NO ACCOUNT REQUIRED
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            The Illuminated Gītā · 700 Diyas
          </h1>
          <p className="max-w-2xl text-sm text-[#5A2A18]">
            Every verse you complete lights one small lamp in this 700-verse
            grid. Stored privately in your browser’s local storage.
          </p>
        </section>

        {/* Summary Stats */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A7566]">
              Diyas Illuminated
            </div>
            <div className="mt-1 font-serif-editorial text-3xl font-bold text-[#3A1A0F]">
              {litCount}{" "}
              <span className="text-base font-normal text-[#8A7566]">
                / {total}
              </span>
            </div>
            <div className="mt-1 text-xs font-semibold text-[#D9822B]">
              {pct}% of the Bhagavad Gītā
            </div>
          </div>

          <div className="rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A7566]">
              Bookmarked Verses
            </div>
            <div className="mt-1 font-serif-editorial text-3xl font-bold text-[#3A1A0F]">
              {hydrated ? saved.length : 0}
            </div>
            <div className="mt-1 text-xs text-[#8A7566]">
              Kept close for quiet re-reading
            </div>
          </div>

          <div className="rounded-[20px] border border-[#E8D7BE] bg-[#F5E6CC] p-5 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#5A2A18]">
              <Flame className="h-4 w-4 text-[#D9822B]" />
              <span>Tip: Light a diya</span>
            </div>
            <p className="text-xs leading-relaxed text-[#5A2A18]">
              Open any verse and click “Complete practice” to illuminate its
              lamp in the grid below.
            </p>
          </div>
        </section>

        {/* 700-Dot Illuminated Grid */}
        <section className="rounded-[24px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-serif-editorial text-lg font-bold text-[#3A1A0F]">
              All 700 Verses (Chapters 1–18)
            </h2>
            <div className="flex items-center gap-4 text-xs text-[#8A7566]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-xs bg-[#D9822B]" />
                <span>Lit ({litCount})</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-xs bg-[#F1E3CC] border border-[#E8D7BE]" />
                <span>Unlit ({total - litCount})</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(16px,1fr))] gap-1.5">
            {VERSES.map((v) => {
              const isLit = litSet.has(v.ref);
              return (
                <Link
                  key={v.ref}
                  href={`/en/verse/${v.ref.replace(".", "-")}`}
                  title={`Verse ${v.ref} — ${isLit ? "Illuminated" : "Read verse"}`}
                  className={`h-4 w-4 rounded-[4px] transition-transform hover:scale-125 ${
                    isLit
                      ? "bg-[#D9822B] shadow-[0_0_6px_rgba(217,130,43,0.5)]"
                      : "bg-[#F1E3CC] hover:bg-[#E8D7BE]"
                  }`}
                />
              );
            })}
          </div>
        </section>

        {/* Saved Verses List */}
        {hydrated && saved.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-[#D9822B]" />
              <h2 className="font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                Bookmarked Verses ({saved.length})
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {saved.map((ref) => {
                const v = getVerseByRef(ref);
                if (!v) return null;
                return (
                  <Link
                    key={ref}
                    href={`/en/verse/${ref.replace(".", "-")}`}
                    className="rounded-2xl border border-[#E8D7BE] bg-[#FFFBF4] p-4 hover:bg-[#F5E6CC]/60"
                  >
                    <div className="text-xs font-bold text-[#5A2A18]">
                      Bhagavad Gītā {v.ref}
                    </div>
                    <p className="mt-1 line-clamp-2 font-serif-editorial text-sm text-[#3A1A0F]">
                      “{v.english}”
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
