"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "gitalock_illuminated_verses_v1";
const SAVED_KEY = "gitalock_saved_verses_v1";
const PLAN_KEY = "gitalock_active_plan_v1";

export interface ActivePlanState {
  planId: string;
  completedDays: number[];
  startedAt: string;
}

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === SAVED_KEY || e.key === PLAN_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

let cachedIllumRaw: string | null | undefined;
let cachedIllumParsed: string[] = [];

function getIlluminatedSnapshot(): string[] {
  if (typeof window === "undefined") return cachedIllumParsed;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedIllumRaw) {
    cachedIllumRaw = raw;
    try {
      cachedIllumParsed = raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      cachedIllumParsed = [];
    }
  }
  return cachedIllumParsed;
}

const EMPTY_ARRAY: string[] = [];
function getIlluminatedServerSnapshot(): string[] {
  return EMPTY_ARRAY;
}

let cachedSavedRaw: string | null | undefined;
let cachedSavedParsed: string[] = [];

function getSavedSnapshot(): string[] {
  if (typeof window === "undefined") return cachedSavedParsed;
  const raw = window.localStorage.getItem(SAVED_KEY);
  if (raw !== cachedSavedRaw) {
    cachedSavedRaw = raw;
    try {
      cachedSavedParsed = raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      cachedSavedParsed = [];
    }
  }
  return cachedSavedParsed;
}

function getSavedServerSnapshot(): string[] {
  return EMPTY_ARRAY;
}

let cachedPlanRaw: string | null | undefined;
let cachedPlanParsed: ActivePlanState | null = null;

function getPlanSnapshot(): ActivePlanState | null {
  if (typeof window === "undefined") return cachedPlanParsed;
  const raw = window.localStorage.getItem(PLAN_KEY);
  if (raw !== cachedPlanRaw) {
    cachedPlanRaw = raw;
    try {
      cachedPlanParsed = raw ? (JSON.parse(raw) as ActivePlanState) : null;
    } catch {
      cachedPlanParsed = null;
    }
  }
  return cachedPlanParsed;
}

function getPlanServerSnapshot(): ActivePlanState | null {
  return null;
}

export function usePracticeState() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHydrated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const illuminated = useSyncExternalStore(
    subscribe,
    getIlluminatedSnapshot,
    getIlluminatedServerSnapshot
  );
  const saved = useSyncExternalStore(
    subscribe,
    getSavedSnapshot,
    getSavedServerSnapshot
  );
  const activePlan = useSyncExternalStore(
    subscribe,
    getPlanSnapshot,
    getPlanServerSnapshot
  );

  const illuminateVerse = useCallback((ref: string) => {
    const current = getIlluminatedSnapshot();
    if (current.includes(ref)) return;
    const next = [...current, ref];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      cachedIllumRaw = null;
    } catch {}
    emitChange();
  }, []);

  const toggleSaveVerse = useCallback((ref: string) => {
    const current = getSavedSnapshot();
    const next = current.includes(ref)
      ? current.filter((r) => r !== ref)
      : [...current, ref];
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      cachedSavedRaw = null;
    } catch {}
    emitChange();
  }, []);

  const startPlan = useCallback((planId: string) => {
    const next: ActivePlanState = {
      planId,
      completedDays: [],
      startedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(PLAN_KEY, JSON.stringify(next));
      cachedPlanRaw = null;
    } catch {}
    emitChange();
  }, []);

  const togglePlanDay = useCallback((planId: string, day: number) => {
    const current = getPlanSnapshot();
    const base: ActivePlanState =
      current && current.planId === planId
        ? current
        : { planId, completedDays: [], startedAt: new Date().toISOString() };
    const exists = base.completedDays.includes(day);
    const completedDays = exists
      ? base.completedDays.filter((d) => d !== day)
      : [...base.completedDays, day];
    const next = { ...base, completedDays };
    try {
      window.localStorage.setItem(PLAN_KEY, JSON.stringify(next));
      cachedPlanRaw = null;
    } catch {}
    emitChange();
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
