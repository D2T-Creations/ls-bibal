"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import { DAILY_INQUIRIES } from "@/lib/gita";

const SAMPLE_QUESTIONS = [
  "What does the Gītā say about anger?",
  "How do I act without attachment?",
  "How do I steady a restless mind?",
  "What is svadharma?",
];

export function AskGitaSection({
  initialQuery = "",
  compact = false,
}: {
  initialQuery?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const todayInquiry = DAILY_INQUIRIES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/en/ask?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="rounded-[24px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 sm:p-8 shadow-xs">
      <div className="max-w-2xl">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
          ASK THE GĪTĀ
        </span>
        <h2 className="mt-1.5 font-serif-editorial text-2xl font-bold tracking-tight text-[#3A1A0F] sm:text-3xl">
          Bring a question. The answer comes from the verses themselves.
        </h2>
        <p className="mt-2 text-sm text-[#8A7566]">
          Every answer cites its verses. A study companion — never a guru.
        </p>
      </div>

      {/* Today's inquiry callout */}
      <div className="mt-5 rounded-[18px] bg-[#F5E6CC] p-4 sm:p-5 border border-[#E8D7BE]">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#5A2A18]">
          <Sparkles className="h-3.5 w-3.5 text-[#D9822B]" />
          <span>Today’s inquiry</span>
        </div>
        <Link
          href={`/en/ask?q=${encodeURIComponent(todayInquiry)}`}
          className="mt-1.5 flex items-center justify-between gap-3 font-serif-editorial text-base font-medium text-[#3A1A0F] hover:text-[#7A3418]"
        >
          <span>{todayInquiry}</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#5A2A18]" />
        </Link>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7566]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask in English, Hindi, or enter a verse (e.g. 2.47)..."
            className="w-full rounded-full border border-[#E8D7BE] bg-[#FBF3E6] py-3 pl-11 pr-4 text-sm text-[#3A1A0F] placeholder:text-[#8A7566] focus:border-[#D9822B] focus:bg-[#FFFBF4] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3A1A0F] px-6 py-3 text-sm font-semibold text-[#FDF6E8] transition-colors hover:bg-[#5A2A18] cursor-pointer"
        >
          <span>Ask</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {/* Prompt Pills */}
      {!compact && (
        <div className="mt-4 flex flex-wrap gap-2">
          {SAMPLE_QUESTIONS.map((sample) => (
            <Link
              key={sample}
              href={`/en/ask?q=${encodeURIComponent(sample)}`}
              className="rounded-full border border-[#E8D7BE] bg-[#FBF3E6] px-3.5 py-1.5 text-xs font-medium text-[#5A2A18] transition-colors hover:bg-[#F3DDBA] hover:text-[#3A1A0F]"
            >
              {sample}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
