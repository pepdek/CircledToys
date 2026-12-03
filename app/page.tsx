import Link from "next/link";
import { AgePicker } from "@/components/AgePicker";
import { Browser } from "@/components/Browser";
import { Disclosure } from "@/components/Disclosure";
import { Card, GRID } from "@/components/Grid";
import { CATS, SITE, bySlug, light, toys, topTags, type Toy } from "@/lib/catalog";
import { CAT_COPY } from "@/lib/copy";
import { jsonLd } from "@/components/Listing";
// Hand-picked opener. Slugs that leave the catalog are skipped.
const START = ["bop-it", "operation", "clue", "lite-brite"];
export default function Home() {
  const aisles = topTags(10).map(({ tag }) => [tag, tag.replace(/-/g, " ")] as [string, string]);
  const start = light(START.map(bySlug).filter((t): t is Toy => !!t));
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "Circled Toys", url: SITE, potentialAction: { "@type": "SearchAction", target: `${SITE}/search?q={q}`, "query-input": "required name=q" } })}
      <section className="bg-sun px-6 py-12">
        <h1 className="max-w-4xl text-4xl font-black leading-none tracking-tight sm:text-6xl">The toys you circled. For the kid you&apos;ve got now.</h1>
        <p className="mt-4 max-w-2xl text-lg">{toys.length} toys and games from 1986–2006. Start with your kid&apos;s age.</p>
        <p className="mt-5 text-lg font-extrabold">How old is your kid?</p>
        <AgePicker className="mt-2" />
      </section>
      <p className="my-6 font-marker text-2xl text-brand">Circle what you want. Then send the list to Grandma.</p>
      {start.length > 0 && (
        <section aria-labelledby="start" className="mb-10">
          <h2 id="start" className="mb-3 text-2xl font-black">Start here</h2>
          <ul className={GRID}>{start.map(t => <Card key={t.slug} t={t} />)}</ul>
        </section>
      )}
      <section aria-labelledby="aisles" className="mb-8">
        <h2 id="aisles" className="text-2xl font-black">Names you know</h2>
        <ul className="mt-3 flex flex-wrap gap-2">{aisles.map(([t, l]) => <li key={t}><Link href={`/search?q=${t}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-ink/20 px-4 font-semibold capitalize">{l}</Link></li>)}</ul>
      </section>
      <h2 className="mb-2 text-2xl font-black">Everything</h2>
      <div className="mb-4"><Disclosure short /></div>
      <Browser items={light(toys)} cats={CATS.map(c => [c, CAT_COPY[c].label])} aisles={aisles.slice(0, 6)} />
    </>
  );
}
