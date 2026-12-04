"use client";
import { useMemo, useState } from "react";
import { firstPicks } from "@/lib/age";
import { describe } from "@/lib/stats";
import type { Light } from "@/lib/catalog";
import { Card, GRID } from "./Card";
import { Grid } from "./Grid";
const pill = (on: boolean) => `inline-flex min-h-11 flex-none items-center rounded-full border-2 border-ink px-4 font-extrabold ${on ? "bg-ink text-white" : "bg-white"}`;
// An age page: a dozen to start with, the rest behind "Show all" (still in the HTML), and filters that apply to everything below them.
export function AgeBrowser({ target, also, cats }: { target: Light[]; also: Light[]; cats: [string, string][] }) {
  const [cat, setCat] = useState(""), [amazon, setAmazon] = useState(false), [all, setAll] = useState(false);
  const keep = (t: Light) => (!cat || t.cats.includes(cat)) && (!amazon || t.source === "Amazon");
  const tg = useMemo(() => target.filter(keep), [target, cat, amazon]); // eslint-disable-line react-hooks/exhaustive-deps
  const ak = useMemo(() => also.filter(keep), [also, cat, amazon]); // eslint-disable-line react-hooks/exhaustive-deps
  const first = useMemo(() => firstPicks(tg, 12, cat ? Infinity : 3), [tg, cat]); // a chosen category is not capped at 3
  const rest = tg.filter(t => !first.includes(t));
  const names = first.slice(0, 3).map(t => t.name).join("; ");
  return (
    <>
      <div className="mt-6">
        <button type="button" aria-pressed={amazon} onClick={() => setAmazon(a => !a)} className={pill(amazon)}>On Amazon</button>
      </div>
      <div role="group" aria-label="Type of toy" tabIndex={0} className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        <button type="button" aria-pressed={!cat} onClick={() => setCat("")} className={pill(!cat)}>All</button>
        {cats.map(([c, l]) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={pill(cat === c)}>{l}</button>)}
      </div>
      <h2 className="mt-6 mb-2 text-2xl font-black">Right on target</h2>
      {tg.length > 0 ? (
        <>
          <p className="mb-3 max-w-3xl" aria-live="polite">
            {rest.length ? `Here are ${first.length} of the ${tg.length} toys right on target.` : `${tg.length} toys right on target.`} {cat ? `Try ${names} first.` : describe(first)}
          </p>
          <ul className={GRID}>{first.map(t => <Card key={t.slug} t={t} />)}</ul>
          {rest.length > 0 && (
            <>
              <div className="py-6 text-center">
                <button type="button" aria-expanded={all} onClick={() => setAll(v => !v)} className="min-h-12 rounded-full border-2 border-ink px-6 font-extrabold hover:bg-ink hover:text-white">{all ? "Show fewer" : `Show all (${rest.length} more)`}</button>
              </div>
              <ul hidden={!all} className={GRID}>{rest.map(t => <Card key={t.slug} t={t} />)}</ul>
            </>
          )}
        </>
      ) : <p className="mb-3 text-lg font-bold" aria-live="polite">Nothing right on target with those filters. Try one fewer.</p>}
      {ak.length > 0 && (
        <details className="group mt-10 border-2 border-ink bg-white">
          <summary className="cursor-pointer list-none p-4 text-xl font-black marker:hidden">Also works ({ak.length})<span className="ml-2 text-base font-semibold text-ink/70 group-open:hidden">Aimed a little younger, still fits.</span></summary>
          <div className="p-4 pt-0"><Grid key={`${cat}|${amazon}`} items={ak} /></div>
        </details>
      )}
    </>
  );
}
