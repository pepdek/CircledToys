"use client";
import { useEffect, useRef, useState } from "react";
import type { Light } from "@/lib/catalog";
import { Card, GRID } from "./Card";
export { Card }; // a client reference: server pages pass it plain data, which ships smaller than a server-rendered copy
const STEP = 48;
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
