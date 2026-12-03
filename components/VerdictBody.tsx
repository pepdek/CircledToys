import type { Claim, Source, VerdictData } from "@/lib/verdicts";
const day = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
function Src({ s }: { s: Source }) {
  return <span className="text-sm text-ink/70"> Source: {s.type === "url" ? <a href={s.url} target="_blank" rel="nofollow noopener" className="underline">{new URL(s.url).hostname.replace(/^www\./, "")}</a> : `our own inspection, ${day(s.on)}`}</span>;
}
export function Claims({ title, items }: { title: string; items?: Claim[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-6">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <ul className="mt-2 max-w-2xl list-disc space-y-2 pl-5">{items.map((c, i) => <li key={i}>{c.text}<Src s={c.source} /></li>)}</ul>
    </section>
  );
}
export function ThenNow({ v, year }: { v: VerdictData; year: string }) {
  const box = "border-2 border-ink p-4";
  return (
    <section aria-label="Then and now" className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
      <div className={`${box} bg-white`}><h2 className="text-sm font-extrabold uppercase tracking-wide">Then · {year}</h2><p className="mt-1">{v.then}</p></div>
      <div className={`${box} bg-tint`}><h2 className="text-sm font-extrabold uppercase tracking-wide">Now{v.edition ? ` · ${v.edition}` : ""}</h2><p className="mt-1">{v.now}</p></div>
    </section>
  );
}
export function WeekTest({ v }: { v: VerdictData }) {
  const t = v.week_test;
  if (!t) return null;
  const who = `${t.kids} ${t.kids === 1 ? "kid" : "kids"}, ${t.kids === 1 ? "age" : "ages"} ${t.ages.length > 1 ? t.ages.slice(0, -1).join(", ") + " and " + t.ages.at(-1) : t.ages[0]}, ${t.days} ${t.days === 1 ? "day" : "days"}`;
  return (
    <section className="mt-6 max-w-2xl">
      <h2 className="text-xl font-extrabold">Does it hold up with kids?</h2>
      <p className="mt-1 text-sm font-semibold text-ink/70">Our test: {who}</p>
      <p className="mt-2">{t.result}</p>
      {t.note && <p className="mt-1 text-ink/80">{t.note}</p>}
    </section>
  );
}
export const checkedOn = (v: VerdictData) => <p className="mt-6 text-sm text-ink/70">Last checked {day(v.checked_on)}.</p>;
