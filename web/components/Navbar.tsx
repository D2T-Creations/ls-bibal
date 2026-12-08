"use client";

import { useState, useEffect, useCallback } from "react";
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

function normalizeRoutePath(value: string | null | undefined): string {
  if (!value) return "/";
  const clean = value.split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean || "/";
}

function isRouteActive(currentPath: string, targetHref: string): boolean {
  const current = normalizeRoutePath(currentPath);
  const target = normalizeRoutePath(targetHref);
  if (target === "/") return current === "/";
  if (target === "/today" && current === "/") return true;
  if (target === "/library" && current.startsWith("/verse")) return true;
  return current === target || current.startsWith(`${target}/`);
}

export function Navbar() {
  const nextPathname = usePathname();
  const [browserPath, setBrowserPath] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return normalizeRoutePath(window.location.pathname);
    }
    return normalizeRoutePath(nextPathname);
  });
  const { illuminated, hydrated } = usePracticeState();

  const syncFromWindow = useCallback(() => {
    if (typeof window !== "undefined") {
      setBrowserPath(normalizeRoutePath(window.location.pathname));
    }
  }, []);

  useEffect(() => {
    syncFromWindow();
    const timer = window.setTimeout(syncFromWindow, 0);
    window.addEventListener("popstate", syncFromWindow);
    window.addEventListener("hashchange", syncFromWindow);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("popstate", syncFromWindow);
      window.removeEventListener("hashchange", syncFromWindow);
    };
  }, [nextPathname, syncFromWindow]);

  const activePathname = normalizeRoutePath(browserPath || nextPathname);
  const isMeActive = isRouteActive(activePathname, "/me");

  const activeClasses =
    "!bg-[#3A1A0F] !text-[#FDF6E8] !border-[#3A1A0F] font-semibold shadow-2xs";
  const desktopInactiveClasses =
    "text-[#5A2A18] hover:bg-[#F1E3CC] hover:text-[#3A1A0F]";
  const mobileInactiveClasses =
    "bg-[#FFFBF4] text-[#5A2A18] border-[#E2CEB0]";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2CEB0] bg-[#FBF3E6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          onClick={() => setBrowserPath("/")}
          className="group flex items-center gap-2.5 shrink-0"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#3A1A0F] text-[#F0C878] shadow-xs transition-transform group-hover:scale-105">
            <Flame className="h-4.5 w-4.5 fill-[#F0C878]/25 stroke-[#F0C878]" />
          </div>
          <span className="font-devanagari text-xl font-bold leading-none tracking-tight text-[#3A1A0F]">
            गीतालॉक
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-[#F5E6CC]/75 p-1 border border-[#E2CEB0]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(activePathname, item.href);
            return (
              <Link
                key={`${item.href}-${active ? "active" : "idle"}`}
                href={item.href}
                onClick={() => setBrowserPath(item.href)}
                aria-current={active ? "page" : undefined}
                data-active={active ? "true" : "false"}
                style={
                  active
                    ? { backgroundColor: "#3A1A0F", color: "#FDF6E8" }
                    : undefined
                }
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active ? activeClasses : desktopInactiveClasses
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            key={`me-${isMeActive ? "active" : "idle"}`}
            href="/me"
            onClick={() => setBrowserPath("/me")}
            aria-label="Me profile"
            aria-current={isMeActive ? "page" : undefined}
            data-active={isMeActive ? "true" : "false"}
            style={
              isMeActive
                ? { backgroundColor: "#3A1A0F", color: "#FDF6E8" }
                : undefined
            }
            className={`inline-flex h-8 min-w-[74px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors border ${
              isMeActive
                ? activeClasses
                : "border-[#E2CEB0] bg-[#F1E3CC] text-[#5A2A18] hover:bg-[#F3DDBA] hover:text-[#3A1A0F]"
            }`}
          >
            <User className="h-3.5 w-3.5 shrink-0 text-[#D9822B]" />
            <span>Me</span>
            <span
              aria-hidden={!hydrated || illuminated.length === 0}
              className={`inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums transition-opacity ${
                hydrated && illuminated.length > 0
                  ? isMeActive
                    ? "bg-[#F0C878] text-[#3A1A0F] opacity-100"
                    : "bg-[#D9822B] text-[#FFFBF4] opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {hydrated && illuminated.length > 0 ? illuminated.length : "0"}
            </span>
          </Link>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-1.5 overflow-x-auto border-t border-[#E2CEB0]/70 px-4 py-2 no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(activePathname, item.href);
          return (
            <Link
              key={`m-${item.href}-${active ? "active" : "idle"}`}
              href={item.href}
              onClick={() => setBrowserPath(item.href)}
              aria-current={active ? "page" : undefined}
              data-active={active ? "true" : "false"}
              style={
                active
                  ? { backgroundColor: "#3A1A0F", color: "#FDF6E8" }
                  : undefined
              }
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors border ${
                active ? activeClasses : mobileInactiveClasses
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          key={`m-me-${isMeActive ? "active" : "idle"}`}
          href="/me"
          onClick={() => setBrowserPath("/me")}
          aria-current={isMeActive ? "page" : undefined}
          data-active={isMeActive ? "true" : "false"}
          style={
            isMeActive
              ? { backgroundColor: "#3A1A0F", color: "#FDF6E8" }
              : undefined
          }
          className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors border ${
            isMeActive ? activeClasses : mobileInactiveClasses
          }`}
        >
          <User className="h-3 w-3 text-[#D9822B]" />
          <span>Me</span>
        </Link>
      </nav>
    </header>
  );
}
