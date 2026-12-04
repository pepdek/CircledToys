import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { YEARS, decadeOf, guideSlug, guides, inYear } from "@/lib/catalog";
import { BAND_COPY, DECADE_COPY, YEAR_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
import { yearCopy } from "@/lib/seo-copy";
import { describe } from "@/lib/stats";
export const generateStaticParams = () => YEARS.map(y => ({ year: String(y) }));
export async function generateMetadata({ params }: { params: Promise<{ year: string }> }) {
  const y = +(await params).year;
  const { title, description } = yearCopy(y, inYear(y).length);
  return meta(title, description, `/years/${y}`, false);
}
export default async function Page({ params }: { params: Promise<{ year: string }> }) {
  const y = +(await params).year;
  if (!YEARS.includes(y)) notFound();
  const items = inYear(y), d = decadeOf(y);
  const links: [string, string][] = [...guides.filter(g => g.y === y).map(g => [`${y} toys for ${BAND_COPY[g.a].label.toLowerCase()}`, `/guides/${guideSlug(y, g.a)}`] as [string, string]),
    ...[y - 1, y + 1].filter(n => YEARS.includes(n)).map(n => [`Toys of ${n}`, `/years/${n}`] as [string, string]), [DECADE_COPY[d].label, `/decades/${d}`]];
  return <Listing h1={`Toys from ${y}`} intro={[YEAR_COPY[y], `${items.length} picks from ${y}. ${describe(items)}`]} items={items} crumbs={[["Home", "/"], ["Years", "/browse"], [String(y), `/years/${y}`]]} links={links} />;
}
