"use client";
import Link from "next/link";
import { useState } from "react";
import { VerdictLabel } from "@/components/Verdict";
import { GRID } from "@/components/Grid";
import type { Verdict } from "@/lib/verdicts";
type Item = { slug: string; name: string; year: number; ages: string; ageGroups: string[]; v: Verdict; line: string };
const sel = "rounded-lg border border-ink/30 bg-white px-3 py-2";
export function VerdictsBrowser({ items }: { items: Item[] }) {
  const [v, setV] = useState(""), [age, setAge] = useState("");
  const shown = items.filter(t => (!v || t.v === v) && (!age || t.ageGroups.includes(age)));
  return (
    <section aria-label="Verdicts">
      <form onSubmit={e => e.preventDefault()} className="mb-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col text-sm font-semibold">Verdict<select value={v} onChange={e => setV(e.target.value)} className={sel}><option value="">All verdicts</option><option value="new">Buy new</option><option value="used">Buy used</option><option value="skip">Skip</option></select></label>
        <label className="flex flex-col text-sm font-semibold">Kid&apos;s age<select value={age} onChange={e => setAge(e.target.value)} className={sel}><option value="">All ages</option><option value="0-3">0–3</option><option value="4-7">4–7</option><option value="8-12">8–12</option><option value="13-plus">13+</option></select></label>
        <p aria-live="polite" className="pb-2 text-sm text-ink/70">{shown.length} {shown.length === 1 ? "verdict" : "verdicts"}</p>
      </form>
      <ul className={GRID}>
        {shown.map(t => (
          <li key={t.slug} className="flex flex-col gap-3 bg-white p-5">
            <p className="flex items-center gap-2 text-sm font-extrabold"><span className="bg-sun px-2 py-1">Ages {t.ages}</span><span className="text-ink/70">{t.year}</span><VerdictLabel v={t.v} small /></p>
            <h2 className="text-xl font-black leading-tight"><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link></h2>
            <p className="flex-1 text-[15px] leading-snug text-ink/80">{t.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
