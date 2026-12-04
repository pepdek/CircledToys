import Link from "next/link";
import { Disclosure } from "./Disclosure";
import { Grid } from "./Grid";
import { SITE, light, toys, type Toy } from "@/lib/catalog";
export type Crumb = [string, string];
export function jsonLd(data: object) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />; }
export function crumbsLd(c: Crumb[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: c.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + p })) };
}
export function Crumbs({ c }: { c: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 text-sm">
      <ol className="flex flex-wrap gap-1">{c.map(([n, p], i) => <li key={p}>{i > 0 && " / "}{i < c.length - 1 ? <Link href={p} className="underline">{n}</Link> : <span aria-current="page">{n}</span>}</li>)}</ol>
    </nav>
  );
}
export function Listing({ h1, intro, items, crumbs, links = [], also, age, body }: { h1: string; intro: string[]; items: Toy[]; crumbs: Crumb[]; links?: Crumb[]; also?: Toy[]; age?: number; body?: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "ItemList", name: h1, numberOfItems: items.length, itemListElement: items.slice(0, 50).map((t, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/toys/${t.slug}`, name: t.name })) };
  return (
    <>
      {jsonLd(crumbsLd(crumbs))}{jsonLd(ld)}
      <Crumbs c={crumbs} />
      <h1 className="text-3xl font-extrabold">{h1}</h1>
      {intro.map((p, i) => <p key={i} className="mt-3 max-w-3xl">{p}</p>)}
      <div className="my-4"><Disclosure short /></div>
      {body ?? (<>
      {age !== undefined && <h2 className="mt-6 mb-3 text-2xl font-black">Right on target</h2>}
      <Grid items={light(items)} />
      {also && also.length > 0 && (
        <details className="group mt-10 border-2 border-ink bg-white">
          <summary className="cursor-pointer list-none p-4 text-xl font-black marker:hidden">Also works ({also.length})<span className="ml-2 text-base font-semibold text-ink/70 group-open:hidden">Aimed a little younger, still fits.</span></summary>
          <div className="p-4 pt-0"><Grid items={light(also)} /></div>
        </details>
      )}
      </>)}
      {links.length > 0 && <nav aria-label="Related pages" className="mt-10"><h2 className="text-xl font-bold">Keep looking</h2><ul className="mt-2 flex flex-wrap gap-2">{links.map(([n, p]) => <li key={p}><Link href={p} className="inline-block rounded-full bg-white px-3 py-1 text-sm underline">{n}</Link></li>)}</ul></nav>}
    </>
  );
}
export const topNames = (items: Toy[], n = 3) => items.slice(0, n).map(t => t.name).join(", ");
export const total = toys.length;
