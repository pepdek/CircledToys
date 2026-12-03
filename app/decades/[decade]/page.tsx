import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { DECADES, YEARS, inDecade } from "@/lib/catalog";
import { DECADE_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
import { describe } from "@/lib/stats";
export const generateStaticParams = () => DECADES.map(decade => ({ decade }));
export async function generateMetadata({ params }: { params: Promise<{ decade: string }> }) {
  const d = (await params).decade, x = DECADE_COPY[d];
  return meta(`${x?.label} Toys: ${inDecade(d).length} to Circle`, `${x?.intro.split(". ")[0]}. Browse ${inDecade(d).length} toys, sorted for parents shopping today.`, `/decades/${d}`, false);
}
export default async function Page({ params }: { params: Promise<{ decade: string }> }) {
  const d = (await params).decade, x = DECADE_COPY[d];
  if (!x) notFound();
  const items = inDecade(d);
  const links = YEARS.filter(y => y >= x.from && y <= x.to).map(y => [`Toys of ${y}`, `/years/${y}`] as [string, string]);
  return <Listing h1={`${x.label} Toys`} intro={[x.intro, `${items.length} picks. ${describe(items)}`]} items={items} crumbs={[["Home", "/"], ["Decades", "/browse"], [x.label, `/decades/${d}`]]} links={links} />;
}
