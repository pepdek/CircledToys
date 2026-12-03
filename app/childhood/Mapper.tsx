"use client";
import { useState } from "react";
import { Grid } from "@/components/Grid";
import type { Light } from "@/lib/catalog";
// kid years ~ age 5-12; items are pre-sorted by curation score
export function Mapper({ items }: { items: Light[] }) {
  const [b, setB] = useState(1985);
  const from = b + 5, to = b + 12;
  const list = items.filter(t => t.year >= from && t.year <= to);
  return (
    <>
      <label className="flex max-w-xs flex-col text-sm font-semibold">Birth year
        <input type="number" min={1950} max={2020} value={b} onChange={e => setB(+e.target.value)} className="rounded-lg border border-ink/30 bg-white px-3 py-2 text-lg" />
      </label>
      <p aria-live="polite" className="my-4">
        {list.length ? `Your toy years were ${from}–${to}. Here are ${list.length} toys from your childhood window.` : `Your childhood (${from}–${to}) falls outside our 1986–2006 shelf. Try a birth year between 1981 and 2001.`}
      </p>
      {list.length > 0 && <Grid key={b} items={list} />}
    </>
  );
}
