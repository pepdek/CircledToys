"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Grid } from "./Grid";
import { ageList, ageName, byAge } from "@/lib/age";
import type { Light } from "@/lib/catalog";
const DECADES: [string, string][] = [["", "Any year"], ["late-80s", "1986–1989"], ["90s", "1990–1999"], ["early-2000s", "2000–2006"]];
const sel = "rounded-lg border border-ink/30 bg-white px-3 py-2";
export function Browser({ items, cats, aisles }: { items: Light[]; cats: [string, string][]; aisles: [string, string][] }) {
  const [q, setQ] = useState(""), [age, setAge] = useState(""), [dec, setDec] = useState(""), [cat, setCat] = useState("");
  useEffect(() => { setQ(new URLSearchParams(location.search).get("q") ?? ""); }, []);
  const { shown, target, also } = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const rest = items.filter(t => (!dec || t.decade === dec) && (!cat || t.cats.includes(cat)) && words.every(w => t.q.includes(w)));
    if (!age) return { shown: rest, target: rest, also: [] as Light[] };
    const { target, also } = byAge(rest, +age); // single age: right on target first, the rest under "Also works"
    return { shown: [...target, ...also], target, also };
  }, [items, q, age, dec, cat]);
  return (
    <section aria-label="Browse the catalog">
      <form role="search" onSubmit={e => e.preventDefault()} className="mb-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col text-sm font-semibold">How old is your kid?<select value={age} onChange={e => setAge(e.target.value)} className={sel}><option value="">Any age</option>{ageList.map(a => <option key={a} value={a}>{ageName(a)}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Category<select value={cat} onChange={e => setCat(e.target.value)} className={sel}><option value="">All categories</option>{cats.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Year made<select value={dec} onChange={e => setDec(e.target.value)} className={sel}>{DECADES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="flex flex-col text-sm font-semibold">Search<input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="LEGO, puzzle, scooter…" className={sel + " w-64"} /></label>
        <p aria-live="polite" className="pb-2 text-sm text-ink/70">{shown.length} toys</p>
      </form>
      {shown.length ? (
        <>
          {age && <h2 className="mb-3 text-2xl font-black">Right on target <span className="text-base font-semibold text-ink/70">({target.length})</span></h2>}
          {target.length > 0 ? <Grid key={`${q}|${age}|${dec}|${cat}`} items={target} /> : age && <p className="mb-2">Nothing here is aimed right at a {ageName(+age)}-year-old. These still fit:</p>}
          {also.length > 0 && (
            <details key={`d|${target.length === 0}`} open={target.length === 0} className="group mt-10 border-2 border-ink bg-white">
              <summary className="cursor-pointer list-none p-4 text-xl font-black marker:hidden">Also works ({also.length})<span className="ml-2 text-base font-semibold text-ink/70 group-open:hidden">Aimed a little younger, still fits.</span></summary>
              <div className="p-4 pt-0"><Grid key={`also|${q}|${age}|${dec}|${cat}`} items={also} /></div>
            </details>
          )}
        </>
      ) : (
        <div className="rounded-xl border-2 border-dashed border-ink/30 p-8 text-center">
          <p className="text-lg font-bold">Nothing matches that.</p>
          <p className="mt-1 text-sm">Try one filter fewer. It&apos;s probably hiding behind one.</p>
          <p className="mt-3 flex flex-wrap justify-center gap-2">{aisles.map(([v, l]) => <Link key={v} href={`/search?q=${encodeURIComponent(v)}`} className="rounded-full bg-white px-3 py-1 text-sm underline">{l}</Link>)}</p>
        </div>
      )}
    </section>
  );
}
