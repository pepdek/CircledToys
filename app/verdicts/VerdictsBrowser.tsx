"use client";
import Link from "next/link";
import { useState } from "react";
import { VerdictLabel } from "@/components/Verdict";
import { GRID } from "@/components/Card";
import { ageList, ageName, byAge } from "@/lib/age";
import type { Verdict } from "@/lib/verdicts";
type Item = { slug: string; name: string; year: number; ages: string; minAge: number; maxAge: number; v: Verdict; level: "researched" | "tested"; line: string };
const sel = "rounded-lg border border-ink/30 bg-white px-3 py-2";
export function VerdictsBrowser({ items }: { items: Item[] }) {
  const [v, setV] = useState(""), [age, setAge] = useState("");
  const base = items.filter(t => !v || t.v === v);
  const shown = age ? (({ target, also }) => [...target, ...also])(byAge(base, +age)) : base; // right on target first
  return (
    <section aria-label="Verdicts">
      <form onSubmit={e => e.preventDefault()} className="mb-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col text-sm font-semibold">Verdict<select value={v} onChange={e => setV(e.target.value)} className={sel}><option value="">All verdicts</option><option value="new">Buy new</option><option value="used">Buy used</option><option value="skip">Skip</option></select></label>
        <label className="flex flex-col text-sm font-semibold">How old is your kid?<select value={age} onChange={e => setAge(e.target.value)} className={sel}><option value="">Any age</option>{ageList.map(a => <option key={a} value={a}>{ageName(a)}</option>)}</select></label>
        <p aria-live="polite" className="pb-2 text-sm text-ink/70">{shown.length} {shown.length === 1 ? "verdict" : "verdicts"}</p>
      </form>
      <ul className={GRID}>
        {shown.map(t => (
          <li key={t.slug} className="flex flex-col gap-3 bg-white p-5">
            <p className="flex items-center gap-2 text-sm font-extrabold"><span className="bg-sun px-2 py-1">Ages {t.ages}</span><span className="text-ink/70">{t.year}</span><VerdictLabel v={t.v} small /><span className="text-xs font-bold uppercase tracking-wide text-ink/70">{t.level}</span></p>
            <h2 className="text-xl font-black leading-tight"><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link></h2>
            <p className="flex-1 text-[15px] leading-snug text-ink/80">{t.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
