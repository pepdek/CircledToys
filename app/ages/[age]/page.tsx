import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { AGES, guideSlug, guides, inAge } from "@/lib/catalog";
import { AGE_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
import { describe } from "@/lib/stats";
export const generateStaticParams = () => AGES.map(age => ({ age }));
export async function generateMetadata({ params }: { params: Promise<{ age: string }> }) {
  const a = (await params).age;
  return meta(`Retro Toys for ${AGE_COPY[a]?.label} (1986–2006)`, `${inAge(a).length} screen-free toys from 1986–2006 for ${AGE_COPY[a]?.label.toLowerCase()}. ${AGE_COPY[a]?.intro.split(". ")[0]}.`, `/ages/${a}`);
}
export default async function Page({ params }: { params: Promise<{ age: string }> }) {
  const a = (await params).age;
  if (!AGE_COPY[a]) notFound();
  const items = inAge(a);
  const links = guides.filter(g => g.a === a).map(g => [`${g.y} toys for ${AGE_COPY[a].label.toLowerCase()}`, `/guides/${guideSlug(g.y, a)}`] as [string, string]);
  return <Listing h1={`Analog Toys for ${AGE_COPY[a].label}`} intro={[AGE_COPY[a].intro, `${items.length} picks. ${describe(items)}`]} items={items} crumbs={[["Home", "/"], ["Ages", "/browse"], [AGE_COPY[a].label, `/ages/${a}`]]} links={links} />;
}
