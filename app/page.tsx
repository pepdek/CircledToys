import Link from "next/link";
import { Browser } from "@/components/Browser";
import { Disclosure } from "@/components/Disclosure";
import { CATS, light, toys, topTags } from "@/lib/catalog";
import { CAT_COPY } from "@/lib/copy";
import { jsonLd } from "@/components/Listing";
import { SITE } from "@/lib/catalog";
export default function Home() {
  const aisles = topTags(10).map(({ tag }) => [tag, tag.replace(/-/g, " ")] as [string, string]);
  return (
    <>
      {jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: "AnalogToys", url: SITE, potentialAction: { "@type": "SearchAction", target: `${SITE}/search?q={q}`, "query-input": "required name=q" } })}
      <section className="rounded-2xl bg-ink px-6 py-10 text-white">
        <p className="font-semibold text-amber-300">1986–2006 · Pre-iPhone · Screen-free</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Walk the toy aisle like it&apos;s 1994.</h1>
        <p className="mt-3 max-w-2xl text-lg">{toys.length} hand-picked analog toys and games from the twenty years before the smartphone. For parents who want screen-free play, and adults who want their childhood back.</p>
        <p className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          {[["0-3", "Ages 0–3"], ["4-7", "Ages 4–7"], ["8-12", "Ages 8–12"], ["13-plus", "Ages 13+"]].map(([a, l]) => <Link key={a} href={`/ages/${a}`} className="rounded-full bg-white px-4 py-2 text-ink">{l}</Link>)}
          {[["late-80s", "Late 80s"], ["90s", "The 90s"], ["early-2000s", "Early 2000s"]].map(([a, l]) => <Link key={a} href={`/decades/${a}`} className="rounded-full bg-amber-300 px-4 py-2 text-ink">{l}</Link>)}
          <Link href="/childhood" className="rounded-full border border-white px-4 py-2">Match my childhood →</Link>
        </p>
      </section>
      <section aria-labelledby="aisles" className="my-8">
        <h2 id="aisles" className="text-xl font-bold">Iconic aisles</h2>
        <ul className="mt-2 flex flex-wrap gap-2">{aisles.map(([t, l]) => <li key={t}><Link href={`/search?q=${t}`} className="inline-block rounded-full border border-ink/20 bg-white px-3 py-1 text-sm font-semibold capitalize">{l}</Link></li>)}</ul>
      </section>
      <div className="mb-4"><Disclosure short /></div>
      <Browser items={light(toys)} cats={CATS.map(c => [c, CAT_COPY[c].label])} aisles={aisles.slice(0, 6)} />
    </>
  );
}
