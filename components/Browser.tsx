"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Grid } from "./Grid";
import type { Light } from "@/lib/catalog";
const AGES: [string, string][] = [["", "All ages"], ["0-3", "0–3"], ["4-7", "4–7"], ["8-12", "8–12"], ["13-plus", "13+"]];
const DECADES: [string, string][] = [["", "Any year"], ["late-80s", "1986–1989"], ["90s", "1990–1999"], ["early-2000s", "2000–2006"]];
const sel = "rounded-lg border border-ink/30 bg-white px-3 py-2";
export function Browser({ items, cats, aisles }: { items: Light[]; cats: [string, string][]; aisles: [string, string][] }) {
  const [q, setQ] = useState(""), [age, setAge] = useState(""), [dec, setDec] = useState(""), [cat, setCat] = useState("");
  useEffect(() => { setQ(new URLSearchParams(location.search).get("q") ?? ""); }, []);
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(t => (!age || t.ageGroups.includes(age)) && (!dec || t.decade === dec) && (!cat || t.cats.includes(cat)) && words.every(w => t.q.includes(w)));
  }, [items, q, age, dec, cat]);
  return (
    <section aria-label="Browse the catalog">
      <form role="search" onSubmit={e => e.preventDefault()} className="mb-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col text-sm font-semibold">Kid&apos;s age<select value={age} onChange={e => setAge(e.target.value)} className={sel}>{AGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Category<select value={cat} onChange={e => setCat(e.target.value)} className={sel}><option value="">All categories</option>{cats.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Year made<select value={dec} onChange={e => setDec(e.target.value)} className={sel}>{DECADES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Search<input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="LEGO, puzzle, scooter…" className={sel + " w-64"} /></label>
        <p aria-live="polite" className="pb-2 text-sm text-ink/70">{shown.length} toys</p>
      </form>
      {shown.length ? <Grid key={`${q}|${age}|${dec}|${cat}`} items={shown} /> : (
        <div className="rounded-xl border-2 border-dashed border-ink/30 p-8 text-center">
          <p className="text-lg font-bold">Nothing matches that.</p>
          <p className="mt-1 text-sm">Loosen a filter, or try one of these:</p>
          <p className="mt-3 flex flex-wrap justify-center gap-2">{aisles.map(([v, l]) => <Link key={v} href={`/search?q=${encodeURIComponent(v)}`} className="rounded-full bg-white px-3 py-1 text-sm underline">{l}</Link>)}</p>
        </div>
      )}
    </section>
  );
}
