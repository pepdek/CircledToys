"use client";
import { useSyncExternalStore } from "react";
import { track } from "./track";
// The circled list lives only in this browser: toy slugs, no accounts, no names.
const KEY = "circled", EMPTY: string[] = [];
let cache: string[] | null = null;
const subs = new Set<() => void>();
function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter(x => typeof x === "string") : [];
  } catch { cache = []; }
  return cache!;
}
export function toggle(slug: string) {
  const cur = read();
  cache = cur.includes(slug) ? cur.filter(s => s !== slug) : [...cur, slug];
  if (!cur.includes(slug)) track("circle_toy", { toy: slug });
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: list lasts for this visit */ }
  subs.forEach(f => f());
}
function subscribe(f: () => void) {
  subs.add(f);
  const sync = (e: StorageEvent) => { if (e.key === KEY) { cache = null; f(); } };
  window.addEventListener("storage", sync);
  return () => { subs.delete(f); window.removeEventListener("storage", sync); };
}
export const useCircled = () => useSyncExternalStore(subscribe, read, () => EMPTY);
