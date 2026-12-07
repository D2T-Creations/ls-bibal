import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E2CEB0] bg-[#F5E6CC]/55 text-[#5A2A18]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2.5 max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#3A1A0F] text-[#F0C878]">
                <Flame className="h-4 w-4 fill-[#F0C878]/25 stroke-[#F0C878]" />
              </div>
              <span className="font-devanagari text-lg font-bold text-[#3A1A0F]">
                गीतालॉक
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#6F5B4E]">
              Seven hundred verses, one at a time. A quiet daily practice with
              the Bhagavad Gītā.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <ul className="space-y-2">
              <li>
                <Link href="/today" className="hover:text-[#3A1A0F] hover:underline">
                  Today
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:text-[#3A1A0F] hover:underline">
                  Plans
                </Link>
              </li>
              <li>
                <Link href="/ask" className="hover:text-[#3A1A0F] hover:underline">
                  Ask
                </Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-[#3A1A0F] hover:underline">
                  Library
                </Link>
              </li>
            </ul>

            <ul className="space-y-2">
              <li>
                <Link href="/concepts" className="hover:text-[#3A1A0F] hover:underline">
                  Concepts
                </Link>
              </li>
              <li>
                <Link href="/sources" className="hover:text-[#3A1A0F] hover:underline">
                  Sources
                </Link>
              </li>
              <li>
                <Link href="/me" className="hover:text-[#3A1A0F] hover:underline">
                  Me
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#E2CEB0] pt-5 text-xs text-[#6F5B4E] sm:flex-row">
          <span className="font-devanagari">गीतालॉक · भगवद्गीता अध्ययन</span>
          <span>A study companion — never a guru.</span>
        </div>
      </div>
    </footer>
  );
}
