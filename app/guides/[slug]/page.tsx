import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { guideSlug, guides } from "@/lib/catalog";
import { AGE_COPY, YEAR_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
import { describe } from "@/lib/stats";
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(g => ({ slug: guideSlug(g.y, g.a) }));
const find = (s: string) => guides.find(g => guideSlug(g.y, g.a) === s);
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) return {};
  const l = AGE_COPY[g.a].label;
  return meta(`${g.y} Toys for ${l}: ${g.items.length} Screen-Free Picks`, `${g.items.length} toys from ${g.y} for ${l.toLowerCase()}, led by ${g.items.slice(0, 2).map(t => t.name).join(" and ")}.`, `/guides/${guideSlug(g.y, g.a)}`);
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) notFound();
  const l = AGE_COPY[g.a].label;
  const links: [string, string][] = [[`All ${g.y} toys`, `/years/${g.y}`], [`All toys for ${l.toLowerCase()}`, `/ages/${g.a}`], ...guides.filter(x => x.y === g.y && x.a !== g.a).map(x => [`${g.y} toys for ${AGE_COPY[x.a].label.toLowerCase()}`, `/guides/${guideSlug(x.y, x.a)}`] as [string, string])];
  return <Listing h1={`${g.y} Toys for ${l}`} intro={[`${YEAR_COPY[g.y]} ${AGE_COPY[g.a].intro}`, `${g.items.length} ${g.y} picks suit ${l.toLowerCase()}. ${describe(g.items)}`]} items={g.items} crumbs={[["Home", "/"], [String(g.y), `/years/${g.y}`], [l, `/guides/${guideSlug(g.y, g.a)}`]]} links={links} />;
}
