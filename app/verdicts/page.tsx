import { notFound } from "next/navigation";
import { VerdictsBrowser } from "./VerdictsBrowser";
import { bySlug, ageLabel } from "@/lib/catalog";
import { meta } from "@/lib/meta";
import { verdicts } from "@/lib/verdicts";
export const metadata = meta("Then vs. now: buy new, buy used or skip", "Toys we tested against the ones you remember. Each gets a verdict: buy new, buy used or skip.", "/verdicts");
export default function Page() {
  if (!verdicts.length) notFound(); // no verdicts, no page
  const items = verdicts.flatMap(v => { const t = bySlug(v.slug); return t ? [{ slug: t.slug, name: t.name, year: t.year, ages: ageLabel(t), minAge: t.minAge, maxAge: t.maxAge, v: v.verdict, level: v.level, line: v.one_line, checked: v.checked_on }] : []; });
  return (
    <>
      <h1 className="text-3xl font-extrabold">Then vs. now</h1>
      <p className="mt-2 max-w-2xl text-lg">You remember it one way. Here&apos;s what you can buy today: what changed, what breaks, and whether to buy new, buy used or skip.</p>
      <div className="mt-6"><VerdictsBrowser items={items} /></div>
    </>
  );
}
