"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GRID } from "@/components/Grid";
import { Stamp } from "@/components/Stamp";
import { VerdictLabel } from "@/components/Verdict";
import { load, setClaim, type Shared } from "@/lib/share";
import { track } from "@/lib/track";
import type { Light } from "@/lib/catalog";

export function SharedList({ items }: { items: Light[] }) {
  const [id, setId] = useState("");
  const [data, setData] = useState<Shared | null | undefined>(undefined); // undefined: loading, null: no such list
  const [error, setError] = useState(false), [note, setNote] = useState(""), [busy, setBusy] = useState("");

  const opened = useRef(false);
  const refresh = useCallback(async (listId: string) => {
    try {
      const d = await load(listId);
      setData(d); setError(false);
      if (d && !opened.current) { opened.current = true; track("list_opened", { role: d.owner ? "owner" : "visitor" }); } // no id, ever
    } catch { setError(true); }
  }, []);
  useEffect(() => {
    const listId = location.pathname.split("/")[2] ?? "";
    setId(listId);
    if (!listId) { setData(null); return; }
    refresh(listId);
    const again = () => refresh(listId); // someone else may have claimed while this tab was away
    window.addEventListener("focus", again);
    return () => window.removeEventListener("focus", again);
  }, [refresh]);

  async function claim(t: Light, on: boolean) {
    setBusy(t.slug); setNote("");
    try {
      const status = await setClaim(id, t.slug, on);
      if (status === 409) setNote(`Someone just beat you to ${t.name}.`);
      else if (status !== 200) setNote("That didn't save. Try again.");
      else if (on) { track("toy_claimed", { toy: t.slug }); setNote(`${t.name} is stamped as yours. Now go get it.`); }
      await refresh(id);
    } catch { setNote("That didn't save. Check your connection and try again."); }
    setBusy("");
  }

  const banner = (title: string, text: string, children?: React.ReactNode) => (
    <section className="mb-6 bg-sun px-6 py-8">
      <h1 className="text-3xl font-black tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-lg">{text}</p>
      {children}
    </section>
  );
  const own = <Link href="/" className="mt-4 inline-flex min-h-12 items-center rounded-md bg-accent px-5 font-extrabold text-white">Make your own circled page</Link>;

  if (data === undefined) return error
    ? banner("That didn't load.", "Check your connection.", <button onClick={() => refresh(id)} className="mt-4 min-h-12 rounded-md bg-accent px-5 font-extrabold text-white">Try again</button>)
    : <p className="text-lg" role="status">Opening the list…</p>;
  if (data === null) return banner("We can't find that list.", "Check the link, or ask whoever sent it to send it again.", own);

  const list = data.toys.map(s => items.find(t => t.slug === s)).filter((t): t is Light => !!t);
  return (
    <>
      {data.owner
        ? banner("This is your list.", "Claims are hidden here so the surprise holds. Send the link to family and they'll see what's taken.", <Link href="/circled" className="mt-4 inline-flex min-h-12 items-center rounded-md bg-accent px-5 font-extrabold text-white">Edit my circled page</Link>)
        : banner("Here’s what got circled.", "Pick one and tap “I’ve got this one.” It gets a green stamp so nobody buys it twice. The person who made the list can't see the stamps.", own)}
      <p aria-live="polite" className="mb-4 min-h-6 font-extrabold text-[#0f7a3d]">{note}</p>
      <ul className={`${GRID} overflow-x-clip`}>
        {list.map(t => {
          const mine = data.mine.includes(t.slug), taken = data.claimed.includes(t.slug);
          return (
            <li key={t.slug} className="relative flex flex-col gap-3 bg-white p-5">
              {taken && <Stamp label={mine ? "I got it!" : "Got it!"} />}
              <p className="flex items-center gap-2 text-sm font-extrabold"><span className="bg-sun px-2 py-1">Ages {t.ages}</span><span className="text-ink/70">{t.year}</span>{t.v && <VerdictLabel v={t.v} small />}</p>
              <h2 className={`text-xl font-black leading-tight ${taken ? "pr-28" : ""}`}><Link href={`/toys/${t.slug}`} className="hover:underline">{t.name}</Link></h2>
              <p className="flex-1 text-[15px] leading-snug text-ink/80">{t.blurb}</p>
              {!data.owner && (taken && !mine
                ? <p className="flex min-h-12 items-center justify-center rounded-md bg-tint font-extrabold">Someone’s got this one</p>
                : <button type="button" disabled={busy === t.slug} onClick={() => claim(t, !mine)}
                    className={`min-h-12 rounded-md border-2 border-[#0f7a3d] px-5 font-extrabold disabled:opacity-60 ${mine ? "bg-white text-[#0f7a3d]" : "bg-[#0f7a3d] text-white"}`}>
                    {mine ? "Undo my claim" : "I’ve got this one"}<span className="sr-only">: {t.name}</span>
                  </button>)}
              {(data.owner || !taken || mine) && (
                <a href={t.href} data-toy={t.slug} data-place="shared-list" target="_blank" rel="sponsored nofollow noopener" className="flex min-h-11 items-center justify-center font-semibold text-accent underline">
                  {t.source === "Amazon" ? "Check price on Amazon" : "Find a used one on eBay"}<span className="sr-only"> for {t.name} (opens in new tab)</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
