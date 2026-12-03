"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GRID, Card } from "@/components/Grid";
import { useCircled } from "@/lib/circled";
import type { Light } from "@/lib/catalog";
// A shared list travels in the URL hash, which browsers don't send to the server.
const fromHash = () => new URLSearchParams(location.hash.slice(1)).get("toys")?.split(",").filter(Boolean) ?? null;
export function CircledList({ items }: { items: Light[] }) {
  const mine = useCircled();
  const [shared, setShared] = useState<string[] | null>(null);
  const [link, setLink] = useState(""), [note, setNote] = useState("");
  useEffect(() => {
    const read = () => setShared(fromHash());
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const find = (ids: string[]) => ids.map(s => items.find(t => t.slug === s)).filter((t): t is Light => !!t);
  const list = find(shared ?? mine);
  async function share() {
    const url = `${location.origin}/circled#toys=${find(mine).map(t => t.slug).join(",")}`;
    setLink(url);
    try {
      if (navigator.share) { await navigator.share({ title: "Our circled page", url }); return; }
      await navigator.clipboard.writeText(url);
      setNote("Link copied. Paste it into a text.");
    } catch { setNote("Copy the link below and send it."); }
  }
  return (
    <>
      <section className="mb-6 bg-sun px-6 py-8">
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">{shared ? "Here’s what got circled." : "My circled page"}</h1>
        <p className="mt-2 text-lg">{shared ? "A list from your family." : "Saved in this browser. No account needed."} {list.length} {list.length === 1 ? "toy" : "toys"}.</p>
        <p className="mt-4 flex flex-wrap gap-3">
          {shared
            ? <Link href="/" onClick={() => setShared(null)} className="inline-flex min-h-12 items-center rounded-md bg-accent px-5 font-extrabold text-white">Make your own circled page</Link>
            : list.length > 0 && <button type="button" onClick={share} className="min-h-12 rounded-md bg-accent px-5 font-extrabold text-white">Send this list</button>}
        </p>
        {!shared && note && <p aria-live="polite" className="mt-3 font-semibold">{note}</p>}
        {!shared && link && <label className="mt-2 block text-sm font-semibold">Your list link<input readOnly value={link} onFocus={e => e.target.select()} className="mt-1 block w-full max-w-xl rounded-md border-2 border-ink/30 bg-white px-3 py-2" /></label>}
      </section>
      {list.length ? <ul className={GRID}>{list.map(t => <Card key={t.slug} t={t} />)}</ul>
        : <p className="text-lg">Nothing circled yet. <Link href="/" className="font-extrabold text-accent underline">Go circle something.</Link></p>}
    </>
  );
}
