import Link from "next/link";
import { BookOpen, ShieldCheck, Smartphone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E8D7BE] bg-[#F5E6CC]/55 text-[#5A2A18]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif-editorial text-lg font-bold text-[#3A1A0F]">
                GitaDeep
              </span>
              <span className="rounded-full bg-[#F1E3CC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5A2A18]">
                GitaLock Edition
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#8A7566]">
              Seven hundred verses, one at a time. A quiet daily practice with
              the Bhagavad Gītā — read, listen, and understand, in your own
              rhythm. Free, ad-free, and private by design.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#8A7566]">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D9822B]" />
                No account or tracking
              </span>
              <span className="inline-flex items-center gap-1">
                <Smartphone className="h-3.5 w-3.5 text-[#D9822B]" />
                Companion to GitaLock Android
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
              Practice & Study
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/en/today"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  Today’s verse & daily inquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/en/plans"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  18-day challenge & reading plans
                </Link>
              </li>
              <li>
                <Link
                  href="/en/library"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  All 18 chapters (Karma, Bhakti, Jñāna)
                </Link>
              </li>
              <li>
                <Link
                  href="/en/concepts"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  40 Sanskrit concepts & verse doors
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A7566]">
              Trust & Provenance
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/en/sources"
                  className="inline-flex items-center gap-1.5 text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#D9822B]" />
                  Sources & licensing
                </Link>
              </li>
              <li>
                <Link
                  href="/en/voices"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  Voices across twenty-five centuries
                </Link>
              </li>
              <li>
                <Link
                  href="/en/me"
                  className="text-[#5A2A18] hover:text-[#3A1A0F] hover:underline"
                >
                  Your illuminated Gītā (700 diyas)
                </Link>
              </li>
            </ul>
            <p className="pt-2 text-xs leading-relaxed text-[#8A7566]">
              Text corpus: Hansi Gita Bhawan Trust (CC / open attribution) ·
              Public-domain Devanagari & deterministic IAST.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#E8D7BE] pt-6 text-xs text-[#8A7566] sm:flex-row">
          <span>GitaDeep · Styled with the GitaLock warm parchment palette</span>
          <span>A study companion — never a guru.</span>
        </div>
      </div>
    </footer>
  );
}
