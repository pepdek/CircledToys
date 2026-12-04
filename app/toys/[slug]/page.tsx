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
import { toyCopy } from "@/lib/seo-copy";
import { stories } from "@/lib/stories";
import { toyIndexable } from "@/lib/seo";
export const dynamicParams = false;
export const generateStaticParams = () => toys.map(t => ({ slug: t.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  if (!t) return {};
  const { title, description } = toyCopy(t, stories.get(t.slug));
  return meta(title, description, `/toys/${t.slug}`, toyIndexable(t.slug));
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const crumbs: [string, string][] = [["Home", "/"], [CAT_COPY[t.cats[0]].label, `/categories/${t.cats[0]}`], [t.name, `/toys/${t.slug}`]];
  const g = t.ageGroups.map(a => guides.find(x => x.y === t.year && x.a === a)).filter(Boolean)[0];
  const story = stories.get(t.slug);
  const amazon = t.link === "amazon";
  return (
    <article>
      {jsonLd(crumbsLd(crumbs))}
      <Crumbs c={crumbs} />
      <h1 className="text-3xl font-extrabold"><span className="relative inline-block">{t.name}<CircleMark slug={t.slug} /></span></h1>
      <p className="mt-2 text-ink/70">Ages {ageLabel(t)} · From {yearLabel(t)}</p>
      <p className="mt-4 max-w-2xl text-lg">{story ?? t.blurb}</p>
      <div className="mt-6"><CircleButton slug={t.slug} name={t.name} big /></div>
      {story && <><h2 className="mt-8 text-lg font-extrabold">Before you buy</h2><p className="mt-1 max-w-2xl">{t.blurb}</p></>}
      <p className="mt-6 flex flex-wrap gap-3">
        <a href={amazon ? amazonUrl(t) : ebayUrl(t)} data-toy={t.slug} data-place="toy-primary" target="_blank" rel="sponsored nofollow noopener" className="flex min-h-11 items-center rounded-md border-2 border-ink px-4 font-bold">{amazon ? "Check price on Amazon" : "Find a used one on eBay"}</a>
        <a href={amazon ? ebayUrl(t) : amazonUrl(t)} data-toy={t.slug} data-place="toy-secondary" target="_blank" rel="sponsored nofollow noopener" className="flex min-h-11 items-center rounded-md border-2 border-ink/30 px-4 font-semibold">{amazon ? "Search used on eBay" : "Look for new editions on Amazon"}</a>
      </p>
      <div className="mt-2"><Disclosure short /></div>
      <details className="mt-6 max-w-2xl border-t-2 border-ink/20 pt-3">
        <summary className="flex min-h-11 cursor-pointer items-center font-extrabold">Details and buying used</summary>
        <ul className="mt-2 space-y-2 text-[15px]">
          <li>Categories: {t.cats.map(c => <Link key={c} className="mr-2 inline-block py-1 underline" href={`/categories/${c}`}>{CAT_COPY[c].label}</Link>)}</li>
          <li>From <Link className="py-1 underline" href={`/years/${t.year}`}>{t.year}</Link> · <Link className="py-1 underline" href={`/decades/${decadeOf(t.year)}`}>{DECADE_COPY[decadeOf(t.year)].label}</Link></li>
          {targetAges(t).length > 0 && <li>Right on target at {targetAges(t).map(a => <Link key={a} className="mr-2 inline-block py-1 underline" href={`/ages/${a}`}>{ageName(a)}</Link>)}</li>}
          {g && <li><Link className="inline-block py-1 underline" href={`/guides/${guideSlug(g.y, g.a)}`}>See all {g.y} toys for {BAND_COPY[g.a].label.toLowerCase()} →</Link></li>}
          <li>Buying used? <Link className="inline-block py-1 underline" href="/how-we-choose">Check these things first.</Link></li>
        </ul>
      </details>
      <h2 className="mt-10 mb-3 text-xl font-bold">You might also circle</h2>
      <Grid items={light(related(t, 4))} />
    </article>
  );
}
