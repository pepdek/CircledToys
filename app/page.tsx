import Link from "next/link";
import { AgePicker } from "@/components/AgePicker";
import { AisleSign } from "@/components/AisleSign";
import { Disclosure } from "@/components/Disclosure";
import { Card } from "@/components/Grid";
import { SHELF, SHELF_BOX } from "@/components/Card";
import { jsonLd } from "@/components/Listing";
import { CATS, DECADES, SITE, YEARS, bySlug, inCat, light, toys, topTags, type Toy } from "@/lib/catalog";
import { CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { homeMeta } from "@/lib/meta";
import { mainCopy } from "@/lib/seo-copy";
// Hand-picked opener. Slugs that leave the catalog are skipped.
const START = ["bop-it", "operation", "clue", "lite-brite"];
const PER_AISLE = 4;
const h2 = "mb-3 text-2xl font-black";
// A sideways shelf on phones needs to be keyboard reachable: a focusable, labelled scroll region.
const Shelf = ({ label, children }: { label: string; children: React.ReactNode }) => <div role="region" aria-label={label} tabIndex={0} className={SHELF_BOX}><ul className={SHELF}>{children}</ul></div>;
export const metadata = homeMeta(mainCopy("/").title, mainCopy("/").description);
export default function Home() {
  const start = START.map(bySlug).filter((t): t is Toy => !!t);
  const names = topTags(12).map(({ tag }) => [tag, tag.replace(/-/g, " ")] as [string, string]);
  // Four per aisle from the toys filed under that aisle first (so no toy repeats across aisles), best-scored first, skipping the Start here picks.
  const aisles = CATS.map((c, i) => ({ c, n: i + 1, items: toys.filter(t => t.cats[0] === c && !START.includes(t.slug)).slice(0, PER_AISLE), count: inCat(c).length }));
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "Circled Toys", url: SITE, potentialAction: { "@type": "SearchAction", target: `${SITE}/search?q={q}`, "query-input": "required name=q" } })}
      <section aria-labelledby="age" className="-mx-4 bg-sun px-5 py-8 sm:mx-0 sm:px-6 sm:py-12">
        <h1 className="max-w-4xl text-4xl font-black leading-none tracking-tight sm:text-6xl">The toys you circled. For the kid you&apos;ve got now.</h1>
        <p className="mt-4 max-w-2xl text-lg">You got the floor, the box of bricks and the long afternoon. Your kid can have that too.</p>
        <p className="mt-2 max-w-2xl">{toys.length} toys and games from 1986 to 2006. No video games, no handheld screens, no virtual pets.</p>
        <h2 id="age" className="mt-6 text-2xl font-black">How old is yours?</h2>
        <AgePicker className="mt-3" />
      </section>
      <p className="my-6 font-marker text-2xl text-brand">Circle what you want. Then send the list to Grandma.</p>
      {start.length > 0 && (
        <section aria-labelledby="start" className="mb-6 sm:mb-10">
          <h2 id="start" className={h2}>Start here</h2>
          <p className="mb-3">Four that need no explaining. You&apos;ll remember the rules before you open the box.</p>
          <div className="mb-3"><Disclosure short /></div>
          <Shelf label="Start here, scrolls sideways">{light(start).map(t => <Card key={t.slug} t={t} shelf />)}</Shelf>
        </section>
      )}
      <section aria-labelledby="why" className="mb-6 sm:mb-10 max-w-2xl">
        <h2 id="why" className={h2}>Some toys wait. We like those.</h2>
        <p className="mb-3">A box of bricks doesn&apos;t buzz. A board game doesn&apos;t keep a streak. Lite-Brite has never once sent a reminder.</p>
        <p className="mb-4">You already know which side of childhood you want more of. The hard part is finding something good enough to compete. Start with what held your attention, then pick for the kid in front of you.</p>
        <Link href="/our-story" className="inline-flex min-h-12 items-center rounded-md bg-accent px-5 font-extrabold text-white">Read why a dad of three built this</Link>
      </section>
      <section aria-labelledby="aisles" className="mb-6 sm:mb-10">
        <h2 id="aisles" className={h2}>Walk the aisles</h2>
        {aisles.map(a => (
          <div key={a.c} data-aisle={a.c}>
            <AisleSign n={a.n} name={CAT_COPY[a.c].label} count={a.count} href={`/categories/${a.c}`} />
            <Shelf label={`${CAT_COPY[a.c].label}, scrolls sideways`}>{light(a.items).map(t => <Card key={t.slug} t={t} as="h4" shelf />)}</Shelf>
          </div>
        ))}
      </section>
      <section aria-labelledby="names" className="mb-6 sm:mb-10">
        <h2 id="names" className={h2}>Names you know</h2>
        <p className="mb-3">The logos you could spot from across the toy aisle.</p>
        <ul className="flex flex-wrap gap-2">{names.map(([t, l]) => <li key={t}><Link href={`/search?q=${t}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-ink/20 px-4 font-semibold capitalize">{l}</Link></li>)}</ul>
      </section>
      <section aria-labelledby="era" className="mb-8">
        <h2 id="era" className={h2}>By era</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {DECADES.map(d => (
            <li key={d} className="border-2 border-ink bg-white p-4">
              <Link href={`/decades/${d}`} className="inline-flex min-h-11 items-center text-xl font-black underline">{DECADE_COPY[d].label}</Link>
              <p className="mt-1 text-ink/80">{DECADE_COPY[d].intro}</p>
            </li>
          ))}
        </ul>
        <ul aria-label="Jump to a year" className="mt-4 flex flex-wrap gap-2">{YEARS.map(y => <li key={y}><Link href={`/years/${y}`} className="inline-flex min-h-11 min-w-16 items-center justify-center rounded-full bg-white px-3 font-bold underline">{y}</Link></li>)}</ul>
      </section>
    </>
  );
}
