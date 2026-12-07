"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, WifiOff } from "lucide-react";
import { usePracticeState } from "@/lib/use-practice";

const NAV_ITEMS = [
  { href: "/en/today", label: "Today" },
  { href: "/en/plans", label: "Plans" },
  { href: "/en/ask", label: "Ask" },
  { href: "/en/library", label: "Library" },
  { href: "/en/concepts", label: "Concepts" },
  { href: "/en/voices", label: "Voices" },
  { href: "/en/me", label: "Me" },
];

export function Navbar() {
  const pathname = usePathname();
  const { illuminated, hydrated } = usePracticeState();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D7BE] bg-[#FBF3E6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand mark matching GitaLock logo + GitaDeep wordmark */}
        <Link href="/en" className="group flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#3A1A0F] text-[#F0C878] shadow-sm transition-transform group-hover:scale-105">
            <Flame className="h-4.5 w-4.5 fill-[#F0C878]/25 stroke-[#F0C878]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif-editorial text-lg font-bold leading-none tracking-tight text-[#3A1A0F]">
              GitaDeep
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A7566]">
              by GitaLock
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-[#F5E6CC]/75 p-1 border border-[#E8D7BE]"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/en" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#3A1A0F] text-[#FDF6E8] shadow-xs"
                    : "text-[#5A2A18] hover:bg-[#F1E3CC] hover:text-[#3A1A0F]"
                }`}
              >
                {item.label}
                {item.href === "/en/me" && hydrated && illuminated.length > 0 && (
                  <span className="ml-1.5 inline-flex items-center rounded-full bg-[#D9822B] px-1.5 py-0.2 text-[10px] font-bold text-[#FFFBF4]">
                    {illuminated.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Offline / Local-first Pill matching Flutter AppBar */}
        <div className="flex items-center gap-2 shrink-0">
          <span
            title="All 700 verses and your progress live locally on this device"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E3CC] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5A2A18]"
          >
            <WifiOff className="h-3 w-3 text-[#5A2A18]" />
            <span>Local · Offline</span>
          </span>
        </div>
      </div>

      {/* Mobile horizontal scrollable nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-1.5 overflow-x-auto border-t border-[#E8D7BE]/70 px-4 py-2 no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/en" && pathname?.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#3A1A0F] text-[#FDF6E8]"
                  : "bg-[#FFFBF4] text-[#5A2A18] border border-[#E8D7BE]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
