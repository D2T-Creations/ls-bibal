"use client";

import { useState } from "react";
import { Flame, Play, X } from "lucide-react";

export function NameExplainerCard() {
  const [dismissed, setDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (dismissed) return null;

  return (
    <section className="relative rounded-[20px] border border-[#E8D7BE] bg-[#FFFBF4] p-5 sm:p-6 shadow-xs">
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss explainer"
        className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8A7566] transition-colors hover:bg-[#F5E6CC] hover:text-[#3A1A0F] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between pr-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5E6CC] text-[#D9822B]">
              <Flame className="h-3.5 w-3.5" />
            </span>
            <h2 className="font-serif-editorial text-lg font-bold text-[#3A1A0F]">
              The name, in 84 seconds.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5A2A18] max-w-2xl">
            <strong className="text-[#3A1A0F]">Deep</strong>, and{" "}
            <span className="font-devanagari font-semibold text-[#3A1A0F]">
              दीप
            </span>
            . In English, <em>deep</em> means profound; in Hindi,{" "}
            <span className="font-devanagari font-semibold">दीप</span> is a
            lamp. A little lamp shows what GitaDeep is for — the verse, every
            word, six teachers side by side, and your own questions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#F5E6CC] px-4 py-2 text-xs font-bold text-[#5A2A18] transition-colors hover:bg-[#F3DDBA] cursor-pointer"
        >
          <Play className="h-3.5 w-3.5 fill-[#5A2A18]" />
          <span>{expanded ? "Hide story" : "Watch · 1:24"}</span>
        </button>
      </div>

      {expanded && (
        <div className="mt-5 grid gap-3 border-t border-[#E8D7BE] pt-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#FBF3E6] p-4 border border-[#E8D7BE]/80">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D9822B]">
              01 · The Verse
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A2A18]">
              Clean Devanagari, sandhi-continuous IAST transliteration, and
              unhurried English & Hindi translations without clutter.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FBF3E6] p-4 border border-[#E8D7BE]/80">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D9822B]">
              02 · Six Teachers
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A2A18]">
              Advaita, Viśiṣṭādvaita, Dvaita, and modern practitioners read side
              by side — so no single school speaks over the text.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FBF3E6] p-4 border border-[#E8D7BE]/80">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#D9822B]">
              03 · Every Diya Lit
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A2A18]">
              All 700 verses sit as quiet lamps on your device. Read one, and
              its dot turns warm saffron gold — no account needed.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
