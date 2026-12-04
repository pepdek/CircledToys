import type { Claim, Owner, Recall, Source, VerdictData } from "@/lib/verdicts";
import { RESEARCHED_NOTE, isStale } from "@/lib/verdicts";
const day = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");
function Srcs({ list }: { list?: Source[] }) {
  if (!list?.length) return null;
  return (
    <span className="block text-sm text-ink/70">
      Source{list.length > 1 ? "s" : ""}: {list.map((s, i) => (
        <span key={i}>{i > 0 && ", "}{s.type === "url" ? <a href={s.url} target="_blank" rel="nofollow noopener" className="underline">{host(s.url)}</a> : `our own inspection, ${day(s.on)}`}</span>
      ))}
    </span>
  );
}
const Ed = ({ e }: { e: string }) => <span className="ml-1 whitespace-nowrap rounded bg-tint px-1.5 py-0.5 text-xs font-bold">{e}</span>;
const Item = ({ c, extra }: { c: Claim; extra?: React.ReactNode }) => <li>{extra}{c.text}<Ed e={c.edition} /><Srcs list={c.sources} /></li>;
const H = ({ children }: { children: React.ReactNode }) => <h2 className="text-xl font-extrabold">{children}</h2>;
const List = ({ children }: { children: React.ReactNode }) => <ul className="mt-2 max-w-2xl list-disc space-y-2 pl-5">{children}</ul>;

export function Claims({ title, items }: { title: string; items?: Claim[] }) {
  if (!items?.length) return null;
  return <section className="mt-6"><H>{title}</H><List>{items.map((c, i) => <Item key={i} c={c} />)}</List></section>;
}
export function ThenNow({ v, year }: { v: VerdictData; year: string }) {
  const box = "border-2 border-ink p-4";
  return (
    <section aria-label="Then and now" className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
      <div className={`${box} bg-white`}><h2 className="text-sm font-extrabold uppercase tracking-wide">Then · {year}</h2><p className="mt-1">{v.then}</p><Srcs list={v.then_sources} /></div>
      <div className={`${box} bg-tint`}><h2 className="text-sm font-extrabold uppercase tracking-wide">Now{v.edition ? ` · ${v.edition}` : ""}</h2><p className="mt-1">{v.now}</p><Srcs list={v.now_sources} /></div>
    </section>
  );
}
/** What owners report, good and bad. Every statement already passed the three-independent-sources rule at build time. */
export function Owners({ items }: { items?: Owner[] }) {
  if (!items?.length) return null;
  const group = (s: "good" | "bad", title: string) => { const l = items.filter(o => o.sentiment === s); return l.length ? <div><h3 className="mt-3 text-sm font-extrabold uppercase tracking-wide">{title}</h3><List>{l.map((c, i) => <Item key={i} c={c} />)}</List></div> : null; };
  return <section className="mt-6"><H>What owners report</H>{group("good", "The good")}{group("bad", "The bad")}</section>;
}
export function Recalls({ items, checked }: { items?: Recall[]; checked: string }) {
  if (!items?.length) return null;
  return (
    <section className="mt-6">
      <H>Recalls</H>
      <List>{items.map((c, i) => <Item key={i} c={c} extra={c.found === false ? <span className="mr-1 font-bold">None found (searched {day(checked)}):</span> : <span className="mr-1 font-bold">Recall:</span>} />)}</List>
    </section>
  );
}
export function WeekTest({ v }: { v: VerdictData }) {
  const t = v.week_test;
  if (!t) return null;
  const who = `${t.kids} ${t.kids === 1 ? "kid" : "kids"}, ${t.kids === 1 ? "age" : "ages"} ${t.ages.length > 1 ? t.ages.slice(0, -1).join(", ") + " and " + t.ages.at(-1) : t.ages[0]}, ${t.days} ${t.days === 1 ? "day" : "days"}`;
  return (
    <section className="mt-6 max-w-2xl">
      <H>Does it hold up with kids?</H>
      <p className="mt-1 text-sm font-semibold text-ink/70">Our test: {who}</p>
      <p className="mt-2">{t.result}</p>
      {t.note && <p className="mt-1 text-ink/80">{t.note}</p>}
    </section>
  );
}
/** How this verdict was made, and when. Researched ones say so plainly. */
export function Provenance({ v }: { v: VerdictData }) {
  return (
    <div className="mt-6 max-w-2xl space-y-1 border-l-4 border-ink pl-3 text-sm">
      {v.level === "researched" ? <p className="font-bold">{RESEARCHED_NOTE}</p> : <p className="font-bold">Tested with kids. Details above.</p>}
      <p className="text-ink/70">Last checked {day(v.checked_on)}.</p>
      {isStale(v) && <p className="font-bold">This check is more than six months old and may be out of date.</p>}
    </div>
  );
}
