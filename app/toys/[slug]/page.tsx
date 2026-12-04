import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleButton } from "@/components/CircleButton";
import { Disclosure } from "@/components/Disclosure";
import { Grid } from "@/components/Grid";
import { Crumbs, crumbsLd, jsonLd } from "@/components/Listing";
import { SITE, ageLabel, amazonUrl, bySlug, decadeOf, ebayUrl, guideSlug, guides, light, related, toys, yearLabel } from "@/lib/catalog";
import { BAND_COPY, CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { ageName, targetAges } from "@/lib/age";
import { meta } from "@/lib/meta";
import { VerdictLabel } from "@/components/Verdict";
import { Claims, Owners, Provenance, Recalls, ThenNow, WeekTest } from "@/components/VerdictBody";
import { toyIndexable } from "@/lib/seo";
import { VERDICT_LABEL, verdictOf, type VerdictData } from "@/lib/verdicts";
// Product markup only on tested verdicts: an editorial review with pros and cons, and no rating, because we don't score toys. Researched verdicts get none.
const notes = (c?: { text: string }[]) => c?.length ? { "@type": "ItemList", itemListElement: c.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.text })) } : undefined;
const reviewLd = (t: NonNullable<ReturnType<typeof bySlug>>, v: VerdictData) => ({
  "@context": "https://schema.org", "@type": "Product", name: t.name, description: t.blurb, category: CAT_COPY[t.cats[0]].label, url: `${SITE}/toys/${t.slug}`,
  review: { "@type": "Review", name: `${VERDICT_LABEL[v.verdict]}: ${t.name}`, author: { "@type": "Organization", name: "Circled Toys", url: SITE }, datePublished: v.checked_on, reviewBody: v.one_line, positiveNotes: notes(v.works), negativeNotes: notes(v.breaks) },
});
export const dynamicParams = false;
export const generateStaticParams = () => toys.map(t => ({ slug: t.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  const v = t && verdictOf(t.slug);
  return t ? meta(`${t.name} (${yearLabel(t)})`, v ? `${VERDICT_LABEL[v.verdict]}: ${v.one_line}` : `${t.blurb} From ${yearLabel(t)}, ages ${ageLabel(t)}.`, `/toys/${t.slug}`, toyIndexable(t.slug)) : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const crumbs: [string, string][] = [["Home", "/"], [CAT_COPY[t.cats[0]].label, `/categories/${t.cats[0]}`], [t.name, `/toys/${t.slug}`]];
  const g = t.ageGroups.map(a => guides.find(x => x.y === t.year && x.a === a)).filter(Boolean)[0];
  const v = verdictOf(t.slug);
  // A verdict decides which retailer leads; without one the catalog's own routing applies.
  const amazon = v ? v.verdict === "new" : t.link === "amazon";
  const skip = v?.verdict === "skip";
  const instead = (v?.instead ?? []).map(bySlug).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <article>
      {jsonLd(crumbsLd(crumbs))}
      {v?.level === "tested" && jsonLd(reviewLd(t, v))}
      <Crumbs c={crumbs} />
      {v && <div className="mb-5 mt-3"><VerdictLabel v={v.verdict} /></div>}
      <h1 className="text-3xl font-extrabold">{t.name}</h1>
      {v && <p className="mt-2 max-w-2xl text-xl font-bold">{v.one_line}</p>}
      <p className="mt-2 text-ink/70">Ages {ageLabel(t)} · From {yearLabel(t)}</p>
      <p className="mt-4 max-w-2xl text-lg">{t.blurb}</p>
      <dl className="mt-4 grid max-w-xl grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="font-semibold">Year</dt><dd><Link className="underline" href={`/years/${t.year}`}>{t.year}</Link> · <Link className="underline" href={`/decades/${decadeOf(t.year)}`}>{DECADE_COPY[decadeOf(t.year)].label}</Link></dd>
        <dt className="font-semibold">Ages</dt><dd>{ageLabel(t)}{targetAges(t).length > 0 && <> · right on target at {targetAges(t).map(a => <Link key={a} className="mr-2 underline" href={`/ages/${a}`}>{ageName(a)}</Link>)}</>}</dd>
        <dt className="font-semibold">Categories</dt><dd>{t.cats.map(c => <Link key={c} className="mr-2 underline" href={`/categories/${c}`}>{CAT_COPY[c].label}</Link>)}</dd>
        <dt className="font-semibold">Brand / line</dt><dd>{t.tags.map(x => <Link key={x} className="mr-2 underline" href={`/search?q=${x}`}>{x.replace(/-/g, " ")}</Link>)}</dd>
      </dl>
      <div className="mt-6"><CircleButton slug={t.slug} name={t.name} /></div>
      {v && <><ThenNow v={v} year={yearLabel(t)} /><Claims title="What works" items={v.works} /><Claims title="What changed" items={v.changed} /><Claims title="What breaks" items={v.breaks} /><Owners items={v.owners_say} /><Recalls items={v.recalls} checked={v.checked_on} /><WeekTest v={v} /><Provenance v={v} /></>}
      {skip ? (
        <>
          <h2 className="mt-8 mb-3 text-xl font-extrabold">Get this instead</h2>
          <Grid items={light(instead)} />
          <p className="mt-4 text-sm"><a href={t.link === "ebay" ? ebayUrl(t) : amazonUrl(t)} data-toy={t.slug} data-place="skip-link" target="_blank" rel="sponsored nofollow noopener" className="underline">Still want it? Look for one on {t.link === "ebay" ? "eBay" : "Amazon"}.</a></p>
        </>
      ) : (
        <>
          {v?.verdict === "used" && <Claims title="What to check on a used one" items={v.used_checks} />}
          <p className="mt-4 flex flex-wrap gap-3">
            <a href={amazon ? amazonUrl(t) : ebayUrl(t)} data-toy={t.slug} data-place="toy-primary" target="_blank" rel="sponsored nofollow noopener" className="rounded-lg bg-brand px-5 py-3 font-bold text-white">{amazon ? "Check price on Amazon" : "Find a used one on eBay"}</a>
            <a href={amazon ? ebayUrl(t) : amazonUrl(t)} data-toy={t.slug} data-place="toy-secondary" target="_blank" rel="sponsored nofollow noopener" className="rounded-lg border-2 border-ink px-5 py-3 font-bold">{amazon ? "Search used on eBay" : "Look for new editions on Amazon"}</a>
          </p>
          <p className="mt-3 max-w-2xl text-sm">Buying used? <Link className="underline" href="/how-we-choose">Check these things first.</Link></p>
        </>
      )}
      <div className="mt-3"><Disclosure /></div>
      {g && <p className="mt-6"><Link className="underline" href={`/guides/${guideSlug(g.y, g.a)}`}>See all {g.y} toys for {BAND_COPY[g.a].label.toLowerCase()} →</Link></p>}
      <h2 className="mt-10 mb-3 text-xl font-bold">You might also circle</h2>
      <Grid items={light(related(t))} />
    </article>
  );
}
