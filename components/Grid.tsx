"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Light } from "@/lib/catalog";
import { CircleButton, CircleMark } from "./CircleButton";
import { VerdictLabel } from "./Verdict";
const STEP = 48;
export function Card({ t }: { t: Light }) {
  return (
    <li className="flex flex-col gap-3 bg-white p-5">
      <p className="flex items-center gap-2 text-sm font-extrabold"><span className="bg-sun px-2 py-1">Ages {t.ages}</span><span className="text-ink/70">{t.year}</span>{t.v && <VerdictLabel v={t.v} small />}</p>
      <h3 className="text-xl font-black leading-tight"><span className="relative inline-block px-1 py-1"><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link><CircleMark slug={t.slug} /></span></h3>
      <p className="flex-1 text-[15px] leading-snug text-ink/80">{t.blurb}</p>
      <CircleButton slug={t.slug} name={t.name} />
      <a href={t.href} data-toy={t.slug} data-place="grid" target="_blank" rel="sponsored nofollow noopener" className="flex min-h-11 items-center justify-center font-semibold text-accent underline">
        {t.source === "Amazon" ? "Check price on Amazon" : "Find a used one on eBay"}<span className="sr-only"> for {t.name} (opens in new tab)</span>
      </a>
    </li>
  );
}
export const GRID = "grid grid-cols-1 gap-0.5 border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
export function Grid({ items }: { items: Light[] }) {
  const [n, setN] = useState(STEP);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = end.current;
    if (!el || n >= items.length) return;
    const io = new IntersectionObserver(e => e[0].isIntersecting && setN(v => v + STEP), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [n, items.length]);
  return (
    <>
      <ul className={GRID}>{items.slice(0, n).map(t => <Card key={t.slug} t={t} />)}</ul>
      {n < items.length && (
        <div ref={end} className="py-8 text-center">
          <button onClick={() => setN(v => v + STEP)} className="min-h-12 rounded-full border-2 border-ink px-6 font-extrabold hover:bg-ink hover:text-white">Show more ({items.length - n} left)</button>
        </div>
      )}
    </>
  );
}
