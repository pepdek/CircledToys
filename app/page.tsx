import Link from "next/link";
import { AgePicker } from "@/components/AgePicker";
import { AisleSign } from "@/components/AisleSign";
import { Disclosure } from "@/components/Disclosure";
import { Card } from "@/components/Grid";
import { GRID } from "@/components/Card";
import { jsonLd } from "@/components/Listing";
import { CATS, DECADES, SITE, YEARS, bySlug, inCat, light, toys, topTags, type Toy } from "@/lib/catalog";
import { CAT_COPY, DECADE_COPY } from "@/lib/copy";
// Hand-picked opener. Slugs that leave the catalog are skipped.
const START = ["bop-it", "operation", "clue", "lite-brite"];
const PER_AISLE = 4;
const h2 = "mb-3 text-2xl font-black";
export default function Home() {
  const start = START.map(bySlug).filter((t): t is Toy => !!t);
  const names = topTags(12).map(({ tag }) => [tag, tag.replace(/-/g, " ")] as [string, string]);
  // Four per aisle from the toys filed under that aisle first (so no toy repeats across aisles), best-scored first, skipping the Start here picks.
  const aisles = CATS.map((c, i) => ({ c, n: i + 1, items: toys.filter(t => t.cats[0] === c && !START.includes(t.slug)).slice(0, PER_AISLE), count: inCat(c).length }));
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "Circled Toys", url: SITE, potentialAction: { "@type": "SearchAction", target: `${SITE}/search?q={q}`, "query-input": "required name=q" } })}
      <section aria-labelledby="age" className="bg-sun px-6 py-12">
        <h1 className="max-w-4xl text-4xl font-black leading-none tracking-tight sm:text-6xl">The toys you circled. For the kid you&apos;ve got now.</h1>
        <p className="mt-4 max-w-2xl text-lg">{toys.length} toys and games from 1986–2006, sorted by how old your kid is.</p>
        <h2 id="age" className="mt-6 text-2xl font-black">How old is your kid?</h2>
        <AgePicker className="mt-3" />
      </section>
      <p className="my-6 font-marker text-2xl text-brand">Circle what you want. Then send the list to Grandma.</p>
      {start.length > 0 && (
        <section aria-labelledby="start" className="mb-10">
          <h2 id="start" className={h2}>Start here</h2>
          <div className="mb-3"><Disclosure short /></div>
          <ul className={GRID}>{light(start).map(t => <Card key={t.slug} t={t} />)}</ul>
        </section>
      )}
      <section aria-labelledby="aisles" className="mb-10">
        <h2 id="aisles" className={h2}>Walk the aisles</h2>
        {aisles.map(a => (
          <div key={a.c} data-aisle={a.c}>
            <AisleSign n={a.n} name={CAT_COPY[a.c].label} count={a.count} href={`/categories/${a.c}`} />
            <ul className={GRID}>{light(a.items).map(t => <Card key={t.slug} t={t} as="h4" />)}</ul>
          </div>
        ))}
      </section>
      <section aria-labelledby="names" className="mb-10">
        <h2 id="names" className={h2}>Names you know</h2>
        <ul className="flex flex-wrap gap-2">{names.map(([t, l]) => <li key={t}><Link href={`/search?q=${t}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-ink/20 px-4 font-semibold capitalize">{l}</Link></li>)}</ul>
      </section>
      <section aria-labelledby="era" className="mb-8">
        <h2 id="era" className={h2}>By era</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {DECADES.map(d => (
            <li key={d} className="border-2 border-ink bg-white p-4">
              <Link href={`/decades/${d}`} className="text-xl font-black underline">{DECADE_COPY[d].label}</Link>
              <p className="mt-1 text-ink/80">{DECADE_COPY[d].intro}</p>
            </li>
          ))}
        </ul>
        <ul aria-label="Jump to a year" className="mt-4 flex flex-wrap gap-2">{YEARS.map(y => <li key={y}><Link href={`/years/${y}`} className="inline-flex min-h-11 min-w-16 items-center justify-center rounded-full bg-white px-3 font-bold underline">{y}</Link></li>)}</ul>
      </section>
    </>
  );
}
