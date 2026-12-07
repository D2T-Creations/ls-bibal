"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "gitalock_illuminated_verses_v1";
const SAVED_KEY = "gitalock_saved_verses_v1";
const PLAN_KEY = "gitalock_active_plan_v1";

export interface ActivePlanState {
  planId: string;
  completedDays: number[];
  startedAt: string;
}

export function usePracticeState() {
  const [illuminated, setIlluminated] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [activePlan, setActivePlan] = useState<ActivePlanState | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawIllum = localStorage.getItem(STORAGE_KEY);
      if (rawIllum) setIlluminated(JSON.parse(rawIllum));
      const rawSaved = localStorage.getItem(SAVED_KEY);
      if (rawSaved) setSaved(JSON.parse(rawSaved));
      const rawPlan = localStorage.getItem(PLAN_KEY);
      if (rawPlan) setActivePlan(JSON.parse(rawPlan));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  const illuminateVerse = useCallback((ref: string) => {
    setIlluminated((prev) => {
      if (prev.includes(ref)) return prev;
      const next = [...prev, ref];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const toggleSaveVerse = useCallback((ref: string) => {
    setSaved((prev) => {
      const next = prev.includes(ref)
        ? prev.filter((r) => r !== ref)
        : [...prev, ref];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const startPlan = useCallback((planId: string) => {
    const next: ActivePlanState = {
      planId,
      completedDays: [],
      startedAt: new Date().toISOString(),
    };
    setActivePlan(next);
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const togglePlanDay = useCallback((planId: string, day: number) => {
    setActivePlan((prev) => {
      const base: ActivePlanState =
        prev && prev.planId === planId
          ? prev
          : { planId, completedDays: [], startedAt: new Date().toISOString() };
      const exists = base.completedDays.includes(day);
      const completedDays = exists
        ? base.completedDays.filter((d) => d !== day)
        : [...base.completedDays, day];
      const next = { ...base, completedDays };
      try {
        localStorage.setItem(PLAN_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return {
    hydrated,
    illuminated,
    saved,
    activePlan,
    illuminateVerse,
    toggleSaveVerse,
    startPlan,
    togglePlanDay,
  };
}
