"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, User } from "lucide-react";
import { usePracticeState } from "@/lib/use-practice";

const NAV_ITEMS = [
  { href: "/today", label: "Today" },
  { href: "/plans", label: "Plans" },
  { href: "/ask", label: "Ask" },
  { href: "/library", label: "Library" },
  { href: "/concepts", label: "Concepts" },
];

export function Navbar() {
  const pathname = usePathname();
  const { illuminated, hydrated } = usePracticeState();
  const isMeActive = pathname === "/me" || pathname?.startsWith("/me/");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2CEB0] bg-[#FBF3E6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#3A1A0F] text-[#F0C878] shadow-xs transition-transform group-hover:scale-105">
            <Flame className="h-4.5 w-4.5 fill-[#F0C878]/25 stroke-[#F0C878]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif-editorial text-lg font-bold leading-none tracking-tight text-[#3A1A0F]">
              GitaDeep
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6F5B4E]">
              by GitaLock
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-[#F5E6CC]/75 p-1 border border-[#E2CEB0]"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#3A1A0F] text-[#FDF6E8] shadow-2xs"
                    : "text-[#5A2A18] hover:bg-[#F1E3CC] hover:text-[#3A1A0F]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/me"
            aria-label="Me profile"
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors border ${
              isMeActive
                ? "border-[#3A1A0F] bg-[#3A1A0F] text-[#FDF6E8]"
                : "border-[#E2CEB0] bg-[#F1E3CC] text-[#5A2A18] hover:bg-[#F3DDBA] hover:text-[#3A1A0F]"
            }`}
          >
            <User className="h-3.5 w-3.5 text-[#D9822B]" />
            <span>Me</span>
            {hydrated && illuminated.length > 0 && (
              <span
                className={`inline-flex items-center rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  isMeActive
                    ? "bg-[#F0C878] text-[#3A1A0F]"
                    : "bg-[#D9822B] text-[#FFFBF4]"
                }`}
              >
                {illuminated.length}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-1.5 overflow-x-auto border-t border-[#E2CEB0]/70 px-4 py-2 no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#3A1A0F] text-[#FDF6E8]"
                  : "bg-[#FFFBF4] text-[#5A2A18] border border-[#E2CEB0]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/me"
          className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
            isMeActive
              ? "bg-[#3A1A0F] text-[#FDF6E8]"
              : "bg-[#FFFBF4] text-[#5A2A18] border border-[#E2CEB0]"
          }`}
        >
          <User className="h-3 w-3 text-[#D9822B]" />
          <span>Me</span>
        </Link>
      </nav>
    </header>
  );
}
