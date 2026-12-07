"use client";

import Link from "next/link";
import { Bookmark, Check, Sparkles, ArrowUpRight } from "lucide-react";
import type { GitaVerse } from "@/lib/gita";
import { formatSpeaker } from "@/lib/gita";
import { RecitationButton } from "./RecitationButton";
import { usePracticeState } from "@/lib/use-practice";

interface VerseHeroCardProps {
  verse: GitaVerse;
  eyebrow?: string;
  showHindi?: boolean;
  showDeepLink?: boolean;
  large?: boolean;
}

export function VerseHeroCard({
  verse,
  eyebrow,
  showHindi = false,
  showDeepLink = true,
  large = true,
}: VerseHeroCardProps) {
  const { illuminated, saved, illuminateVerse, toggleSaveVerse, hydrated } =
    usePracticeState();

  const isIlluminated = hydrated && illuminated.includes(verse.ref);
  const isSaved = hydrated && saved.includes(verse.ref);
  const urlSlug = verse.ref.replace(".", "-");

  return (
    <article
      className={`verse-gradient-card relative overflow-hidden border border-[#2B120A] text-[#FDF6E8] shadow-[0_14px_34px_rgba(58,26,15,0.18)] ${
        large ? "rounded-[24px] p-6 sm:p-8" : "rounded-[18px] p-5 sm:p-6"
      }`}
    >
      {/* Top metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-[#FDF6E8]/14 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F6E3C0]">
            {eyebrow ?? `Bhagavad Gītā ${verse.ref}`}
          </span>
          <span className="text-xs font-medium text-[#F6E3C0]/85">
            {formatSpeaker(verse.speaker)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleSaveVerse(verse.ref)}
          aria-label={isSaved ? "Remove bookmark" : "Bookmark verse"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF6E8]/12 text-[#F0C878] transition-colors hover:bg-[#FDF6E8]/22 cursor-pointer"
        >
          <Bookmark
            className={`h-4 w-4 ${isSaved ? "fill-[#F0C878]" : ""}`}
          />
        </button>
      </div>

      {/* Devanagari Shloka */}
      <div className={large ? "mt-6 space-y-1.5" : "mt-4 space-y-1"}>
        <p
          className={`font-devanagari whitespace-pre-line font-medium text-[#FDF6E8] ${
            large
              ? "text-xl leading-[1.85] sm:text-2xl"
              : "text-lg leading-[1.75]"
          }`}
        >
          {verse.sanskrit}
        </p>
        <p className="text-xs font-semibold tracking-wider text-[#F0C878]">
          ॥ {verse.ref} ॥
        </p>
      </div>

      {/* IAST Transliteration */}
      <p
        className={`mt-3 font-serif-editorial italic text-[#F6E3C0]/90 ${
          large ? "text-sm leading-relaxed sm:text-[15px]" : "text-xs leading-relaxed"
        }`}
      >
        {verse.iast}
      </p>

      {/* English Translation */}
      <p
        className={`mt-4 font-serif-editorial text-[#FDF6E8] ${
          large
            ? "text-lg leading-[1.62] sm:text-[21px]"
            : "text-base leading-[1.55]"
        }`}
      >
        “{verse.english}”
      </p>

      {/* Optional Hindi Translation */}
      {showHindi && (
        <p className="mt-4 border-t border-[#FDF6E8]/14 pt-3.5 font-devanagari text-sm leading-relaxed text-[#F6E3C0]">
          {verse.hindi}
        </p>
      )}

      {/* Action Footer */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t border-[#FDF6E8]/14 ${
          large ? "mt-6 pt-5" : "mt-5 pt-4"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <RecitationButton
            sanskrit={verse.sanskrit}
            english={verse.english}
            compact={!large}
          />

          <button
            type="button"
            onClick={() => illuminateVerse(verse.ref)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isIlluminated
                ? "bg-[#D9822B] text-[#FFFBF4]"
                : "bg-[#FDF6E8]/14 text-[#FDF6E8] hover:bg-[#FDF6E8]/24"
            }`}
          >
            {isIlluminated ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Diya lit</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[#F0C878]" />
                <span>Complete practice</span>
              </>
            )}
          </button>
        </div>

        {showDeepLink && (
          <Link
            href={`/verse/${urlSlug}`}
            className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-[#F0C878] hover:underline"
          >
            <span>Go deeper into {verse.ref}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
