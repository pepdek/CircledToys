import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleButton, CircleMark } from "@/components/CircleButton";
import { Disclosure } from "@/components/Disclosure";
import { Grid } from "@/components/Grid";
import { Crumbs, crumbsLd, jsonLd } from "@/components/Listing";
import { SITE, ageLabel, amazonUrl, bySlug, decadeOf, ebayUrl, guideSlug, guides, light, related, toys, yearLabel } from "@/lib/catalog";
import { BAND_COPY, CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { ageName, targetAges } from "@/lib/age";
import { meta } from "@/lib/meta";
import { toyIndexable } from "@/lib/seo";
export const dynamicParams = false;
export const generateStaticParams = () => toys.map(t => ({ slug: t.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  return t ? meta(`${t.name} (${yearLabel(t)})`, `${t.blurb} From ${yearLabel(t)}, ages ${ageLabel(t)}.`, `/toys/${t.slug}`, toyIndexable(t.slug)) : {};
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
      <Crumbs c={crumbs} />
      <h1 className="text-3xl font-extrabold"><span className="relative inline-block px-1 py-1">{t.name}<CircleMark slug={t.slug} /></span></h1>
      <p className="mt-2 text-ink/70">Ages {ageLabel(t)} · From {yearLabel(t)}</p>
      <p className="mt-4 max-w-2xl text-lg">{t.blurb}</p>
      <dl className="mt-4 grid max-w-xl grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="font-semibold">Year</dt><dd><Link className="underline" href={`/years/${t.year}`}>{t.year}</Link> · <Link className="underline" href={`/decades/${decadeOf(t.year)}`}>{DECADE_COPY[decadeOf(t.year)].label}</Link></dd>
        <dt className="font-semibold">Ages</dt><dd>{ageLabel(t)}{targetAges(t).length > 0 && <> · right on target at {targetAges(t).map(a => <Link key={a} className="mr-2 underline" href={`/ages/${a}`}>{ageName(a)}</Link>)}</>}</dd>
        <dt className="font-semibold">Categories</dt><dd>{t.cats.map(c => <Link key={c} className="mr-2 underline" href={`/categories/${c}`}>{CAT_COPY[c].label}</Link>)}</dd>
        <dt className="font-semibold">Brand / line</dt><dd>{t.tags.map(x => <Link key={x} className="mr-2 underline" href={`/search?q=${x}`}>{x.replace(/-/g, " ")}</Link>)}</dd>
      </dl>
      <div className="mt-6"><CircleButton slug={t.slug} name={t.name} /></div>
      <>
          <p className="mt-4 flex flex-wrap gap-3">
            <a href={amazon ? amazonUrl(t) : ebayUrl(t)} data-toy={t.slug} data-place="toy-primary" target="_blank" rel="sponsored nofollow noopener" className="rounded-lg bg-brand px-5 py-3 font-bold text-white">{amazon ? "Check price on Amazon" : "Find a used one on eBay"}</a>
            <a href={amazon ? ebayUrl(t) : amazonUrl(t)} data-toy={t.slug} data-place="toy-secondary" target="_blank" rel="sponsored nofollow noopener" className="rounded-lg border-2 border-ink px-5 py-3 font-bold">{amazon ? "Search used on eBay" : "Look for new editions on Amazon"}</a>
          </p>
          <p className="mt-3 max-w-2xl text-sm">Buying used? <Link className="underline" href="/how-we-choose">Check these things first.</Link></p>
      </>
      <div className="mt-3"><Disclosure /></div>
      {g && <p className="mt-6"><Link className="underline" href={`/guides/${guideSlug(g.y, g.a)}`}>See all {g.y} toys for {BAND_COPY[g.a].label.toLowerCase()} →</Link></p>}
      <h2 className="mt-10 mb-3 text-xl font-bold">You might also circle</h2>
      <Grid items={light(related(t))} />
    </article>
  );
}
