"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GRID, Card } from "@/components/Grid";
import { useCircled } from "@/lib/circled";
import { myShare, publish, shortLink } from "@/lib/share";
import { track } from "@/lib/track";
import type { Light } from "@/lib/catalog";

export function CircledList({ items }: { items: Light[] }) {
  const mine = useCircled();
  const [link, setLink] = useState(""), [note, setNote] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { const s = myShare(); if (s) setLink(shortLink(s.id)); }, []);
  const list = mine.map(s => items.find(t => t.slug === s)).filter((t): t is Light => !!t);

  // Two steps on purpose: iPhones only open the share sheet straight from a tap, not after a network wait.
  async function makeLink() {
    setBusy(true); setNote("");
    try { setLink(shortLink((await publish(list.map(t => t.slug))).id)); track("list_created", { toys: list.length }); }
    catch { setNote("Couldn't make your link. Check your connection and try again."); }
    setBusy(false);
  }
  async function send() {
    try {
      if (navigator.share) { await navigator.share({ title: "Our circled page", url: link }); return; }
      await navigator.clipboard.writeText(link);
      setNote("Link copied. Paste it into a text.");
    } catch { setNote("Press and hold the link to copy it."); }
  }
  const button = "min-h-12 rounded-md bg-accent px-5 font-extrabold text-white disabled:opacity-60";
  return (
    <>
      <section className="mb-6 bg-sun px-6 py-8">
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">My circled page</h1>
        <p className="mt-2 text-lg">No account needed. {list.length} {list.length === 1 ? "toy" : "toys"}.</p>
        {link ? (
          <div className="mt-4">
            <p className="font-semibold">Your short link. It updates as you circle.</p>
            <p className="my-2 flex flex-wrap items-center gap-3">
              <a href={link} data-testid="short-link" className="break-all rounded-md border-2 border-ink bg-white px-3 py-2 text-lg font-extrabold">{link.replace(/^https?:\/\//, "")}</a>
              <button type="button" onClick={send} className={button}>Send it</button>
            </p>
            <p className="max-w-xl text-sm">Family can claim toys with a green stamp. You won’t see the stamps, so no peeking at their phones.</p>
          </div>
        ) : list.length > 0 && <p className="mt-4"><button type="button" onClick={makeLink} disabled={busy} className={button}>{busy ? "Making your link…" : "Get my short link"}</button></p>}
        <p aria-live="polite" className="mt-3 font-semibold">{note}</p>
      </section>
      {list.length ? <ul className={GRID}>{list.map(t => <Card key={t.slug} t={t} />)}</ul>
        : <p className="text-lg">Nothing circled yet. <Link href="/" className="font-extrabold text-accent underline">Go circle something.</Link></p>}
    </>
  );
}
