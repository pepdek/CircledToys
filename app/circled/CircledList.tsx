"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GRID, Card } from "@/components/Card";
import { useCircled } from "@/lib/circled";
import { myShare, publish, shortLink } from "@/lib/share";
import { track } from "@/lib/track";
import type { Light } from "@/lib/catalog";

export function CircledList({ items }: { items: Light[] }) {
  const mine = useCircled();
  const [link, setLink] = useState(""), [note, setNote] = useState(""), [busy, setBusy] = useState(false), [canShare, setCanShare] = useState(false);
  const started = useRef(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const list = mine.map(s => items.find(t => t.slug === s)).filter((t): t is Light => !!t);

  useEffect(() => { const s = myShare(); if (s) setLink(shortLink(s.id)); setCanShare(typeof navigator.share === "function"); }, []);

  // The link makes itself as soon as there is something to share, so "Send it" is one tap and the share sheet opens straight from it.
  async function makeLink() {
    setBusy(true); setNote("");
    try { setLink(shortLink((await publish(list.map(t => t.slug))).id)); track("list_created", { toys: list.length }); }
    catch { setNote("Couldn't make your link. Check your connection."); started.current = false; }
    setBusy(false);
  }
  useEffect(() => {
    if (link || started.current || !list.length || myShare()) return; // an existing link is picked up by the effect above
    started.current = true; makeLink();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [link, list.length]);

  const flash = (m: string) => { setNote(m); clearTimeout(timer.current); timer.current = setTimeout(() => setNote(""), 3000); };
  async function copy() {
    try { await navigator.clipboard.writeText(link); flash("Copied to clipboard"); }
    catch { flash("Press and hold the link to copy it."); }
  }
  async function send() {
    try { await navigator.share({ title: "Our circled page", url: link }); }
    catch (e) { if ((e as Error).name !== "AbortError") copy(); } // closing the share sheet is not an error
  }
  const button = "min-h-12 rounded-md bg-accent px-5 font-extrabold text-white disabled:opacity-60";
  return (
    <>
      <section className="mb-6 bg-sun px-6 py-8">
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">My circled page</h1>
        <p className="mt-2 text-lg">The catalog and the red marker, minus the newsprint. No account needed.</p>
        <p className="text-sm font-semibold">{list.length} {list.length === 1 ? "toy" : "toys"}</p>
        {link ? (
          <div className="mt-4">
            <p className="font-semibold">Your short link. It updates as you circle.</p>
            <p className="my-2 flex flex-wrap items-center gap-3">
              <button type="button" onClick={copy} data-testid="short-link" aria-label={`Copy ${link.replace(/^https?:\/\//, "")}`} className="break-all rounded-md border-2 border-ink bg-white px-3 py-2 text-left text-lg font-extrabold">{link.replace(/^https?:\/\//, "")}</button>
              <button type="button" onClick={copy} className={button}>Copy link</button>
              {canShare && <button type="button" onClick={send} className={button}>Send to family</button>}
            </p>
            <p className="max-w-xl text-sm">Send it to whoever asks &ldquo;what do they want?&rdquo; They can claim a toy with a green stamp.</p>
          </div>
        ) : list.length > 0 && (busy
          ? <p className="mt-4 font-semibold" role="status">Making your link…</p>
          : <p className="mt-4"><button type="button" onClick={() => { started.current = true; makeLink(); }} className={button}>Get my short link</button></p>)}
        <p aria-live="polite" role="status" className="mt-3 min-h-6 font-semibold">{note}</p>
      </section>
      {list.length ? <ul className={GRID}>{list.map(t => <Card key={t.slug} t={t} />)}</ul>
        : <p className="text-lg">Nothing circled yet. Your younger self would be appalled. <Link href="/" className="font-extrabold text-accent underline">Go circle something.</Link></p>}
    </>
  );
}
