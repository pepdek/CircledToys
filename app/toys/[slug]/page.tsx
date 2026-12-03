import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclosure } from "@/components/Disclosure";
import { Grid } from "@/components/Grid";
import { Crumbs, crumbsLd, jsonLd } from "@/components/Listing";
import { SITE, ageLabel, amazonUrl, bySlug, decadeOf, ebayUrl, guideSlug, guides, light, related, toys, yearLabel } from "@/lib/catalog";
import { AGE_COPY, CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
export const dynamicParams = false;
export const generateStaticParams = () => toys.map(t => ({ slug: t.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  return t ? meta(`${t.name} (${yearLabel(t)})`, `${t.blurb} Peak ${yearLabel(t)}, ages ${ageLabel(t)}.`, `/toys/${t.slug}`) : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const crumbs: [string, string][] = [["Home", "/"], [CAT_COPY[t.cats[0]].label, `/categories/${t.cats[0]}`], [t.name, `/toys/${t.slug}`]];
  const g = t.ageGroups.map(a => guides.find(x => x.y === t.year && x.a === a)).filter(Boolean)[0];
  const amazon = t.link === "amazon";
  return (
    <article>
      {jsonLd(crumbsLd(crumbs))}
      {jsonLd({ "@context": "https://schema.org", "@type": "Product", name: t.name, description: t.blurb, category: CAT_COPY[t.cats[0]].label, url: `${SITE}/toys/${t.slug}` })}
      <Crumbs c={crumbs} />
      <h1 className="text-3xl font-extrabold">{t.name}</h1>
      <p className="mt-2 text-ink/70">Peak {yearLabel(t)} · Ages {ageLabel(t)}</p>
      <p className="mt-4 max-w-2xl text-lg">{t.blurb}</p>
      <dl className="mt-4 grid max-w-xl grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="font-semibold">Era</dt><dd><Link className="underline" href={`/years/${t.year}`}>{t.year}</Link> · <Link className="underline" href={`/decades/${decadeOf(t.year)}`}>{DECADE_COPY[decadeOf(t.year)].label}</Link></dd>
        <dt className="font-semibold">Ages</dt><dd>{t.ageGroups.map(a => <Link key={a} className="mr-2 underline" href={`/ages/${a}`}>{AGE_COPY[a].label}</Link>)}</dd>
        <dt className="font-semibold">Categories</dt><dd>{t.cats.map(c => <Link key={c} className="mr-2 underline" href={`/categories/${c}`}>{CAT_COPY[c].label}</Link>)}</dd>
        <dt className="font-semibold">Franchise / type</dt><dd>{t.tags.map(x => <Link key={x} className="mr-2 underline" href={`/search?q=${x}`}>{x.replace(/-/g, " ")}</Link>)}</dd>
      </dl>
      <p className="mt-6 flex flex-wrap gap-3">
        <a href={amazon ? amazonUrl(t) : ebayUrl(t)} target="_blank" rel="sponsored nofollow noopener" className="rounded-lg bg-brand px-5 py-3 font-bold text-white">{amazon ? "See current price on Amazon" : "Find it on eBay"}</a>
        <a href={amazon ? ebayUrl(t) : amazonUrl(t)} target="_blank" rel="sponsored nofollow noopener" className="rounded-lg border-2 border-ink px-5 py-3 font-bold">{amazon ? "Or search eBay for originals" : "Check Amazon for new editions"}</a>
      </p>
      <div className="mt-3"><Disclosure /></div>
      {g && <p className="mt-6"><Link className="underline" href={`/guides/${guideSlug(g.y, g.a)}`}>See all {g.y} toys for {AGE_COPY[g.a].label.toLowerCase()} →</Link></p>}
      <h2 className="mt-10 mb-3 text-xl font-bold">More from the same aisle</h2>
      <Grid items={light(related(t))} />
    </article>
  );
}
