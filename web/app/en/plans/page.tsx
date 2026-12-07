"use client";

import Link from "next/link";
import { CheckCircle2, Circle, Play, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRACTICE_PLANS } from "@/lib/gita";
import { usePracticeState } from "@/lib/use-practice";

export default function PlansPage() {
  const { activePlan, startPlan, togglePlanDay, hydrated } = usePracticeState();

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF3E6] text-[#3A1A0F]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 pt-8 sm:px-6 sm:pt-12">
        <section className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A7566]">
            GUIDED RHYTHMS · 18-DAY CHALLENGE & PLANS
          </span>
          <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-[#3A1A0F] sm:text-4xl">
            Read at a pace that stays with you.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A2A18]">
            Choose an 18-evening chapter challenge, an unhurried 18-week full
            reading, or a focused 7-day study on steadiness. Progress stays
            locally on your browser.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {PRACTICE_PLANS.map((plan) => {
            const isCurrent = hydrated && activePlan?.planId === plan.id;
            const completedCount = isCurrent
              ? activePlan.completedDays.length
              : 0;
            const pct = Math.round((completedCount / plan.totalSteps) * 100);

            return (
              <div
                key={plan.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E8D7BE] bg-[#FFFBF4] p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5E6CC] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A2A18]">
                      {plan.badge}
                    </span>
                    <span className="text-xs font-semibold text-[#8A7566]">
                      {plan.paceLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif-editorial text-xl font-bold text-[#3A1A0F]">
                    {plan.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A2A18]">
                    {plan.description}
                  </p>

                  {isCurrent && (
                    <div className="mt-4 rounded-2xl bg-[#FBF3E6] p-3.5 border border-[#E8D7BE]">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#5A2A18]">
                        <span>
                          {completedCount} of {plan.totalSteps} steps complete
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F1E3CC]">
                        <div
                          className="h-full rounded-full bg-[#D9822B] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-5 max-h-64 space-y-1.5 overflow-y-auto pr-1">
                    {plan.days.map((step) => {
                      const done =
                        isCurrent && activePlan.completedDays.includes(step.day);
                      const firstRef = step.refs[0]?.replace(".", "-");
                      return (
                        <div
                          key={step.day}
                          className="flex items-center justify-between gap-2 rounded-xl bg-[#FBF3E6]/75 px-3 py-2 text-xs border border-[#E8D7BE]/60"
                        >
                          <button
                            type="button"
                            onClick={() => togglePlanDay(plan.id, step.day)}
                            className="flex items-center gap-2 text-left cursor-pointer"
                          >
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D9822B]" />
                            ) : (
                              <Circle className="h-4 w-4 shrink-0 text-[#8A7566]" />
                            )}
                            <span
                              className={
                                done
                                  ? "line-through text-[#8A7566]"
                                  : "font-medium text-[#3A1A0F]"
                              }
                            >
                              {step.title}
                            </span>
                          </button>

                          {firstRef && (
                            <Link
                              href={`/en/verse/${firstRef}`}
                              className="shrink-0 font-semibold text-[#5A2A18] hover:text-[#3A1A0F]"
                            >
                              {step.refs[0]} →
                            </Link>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8D7BE] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => startPlan(plan.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3A1A0F] px-4 py-2 text-xs font-semibold text-[#FDF6E8] transition-colors hover:bg-[#5A2A18] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{isCurrent ? "Restart plan" : "Start plan"}</span>
                  </button>

                  <Link
                    href={`/en/verse/${plan.days[0]?.refs[0]?.replace(".", "-") ?? "1-1"}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5A2A18] hover:text-[#3A1A0F]"
                  >
                    <span>Open first verse</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}
