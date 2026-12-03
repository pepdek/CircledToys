"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Light } from "@/lib/catalog";
const STEP = 48;
export function Card({ t }: { t: Light }) {
  return (
    <li className="flex flex-col rounded-xl border border-ink/10 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold text-brand">{t.year} · ages {t.ages}</p>
      <h3 className="mt-1 font-bold leading-snug"><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link></h3>
      <p className="mt-2 flex-1 text-sm text-ink/80">{t.blurb}</p>
      <a href={t.href} target="_blank" rel="sponsored nofollow noopener" className="mt-3 rounded-lg bg-ink px-3 py-2 text-center text-sm font-semibold text-white hover:bg-brand">
        {t.source === "Amazon" ? "See current price on Amazon" : "Find it on eBay"}<span className="sr-only"> for {t.name} (opens in new tab)</span>
      </a>
    </li>
  );
}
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
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.slice(0, n).map(t => <Card key={t.slug} t={t} />)}</ul>
      {n < items.length && (
        <div ref={end} className="py-8 text-center">
          <button onClick={() => setN(v => v + STEP)} className="rounded-full border-2 border-ink px-6 py-2 font-semibold hover:bg-ink hover:text-white">Load more ({items.length - n} left)</button>
        </div>
      )}
    </>
  );
}
