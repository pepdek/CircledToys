import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { CATS, DECADES, inCat } from "@/lib/catalog";
import { CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
import { describe } from "@/lib/stats";
export const generateStaticParams = () => CATS.map(category => ({ category }));
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const c = (await params).category, x = CAT_COPY[c];
  return meta(`${x?.label}: Retro Toys 1986–2006`, `${inCat(c).length} ${x?.label.toLowerCase()} from the pre-iPhone era. ${x?.intro.split(". ")[0]}.`, `/categories/${c}`);
}
export default async function Page({ params }: { params: Promise<{ category: string }> }) {
  const c = (await params).category;
  if (!CAT_COPY[c]) notFound();
  const items = inCat(c);
  const links: [string, string][] = [...DECADES.map(d => [DECADE_COPY[d].label, `/decades/${d}`] as [string, string]), ...CATS.filter(x => x !== c).map(x => [CAT_COPY[x].label, `/categories/${x}`] as [string, string])];
  return <Listing h1={`${CAT_COPY[c].label} from 1986–2006`} intro={[CAT_COPY[c].intro, `${items.length} picks. ${describe(items)}`]} items={items} crumbs={[["Home", "/"], ["Categories", "/browse"], [CAT_COPY[c].label, `/categories/${c}`]]} links={links} />;
}
