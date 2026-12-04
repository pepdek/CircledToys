import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { AgeBrowser } from "@/components/AgeBrowser";
import { AGES, CATS, light, toys } from "@/lib/catalog";
import { AGE_COPY, CAT_COPY } from "@/lib/copy";
import { byAge } from "@/lib/age";
import { meta } from "@/lib/meta";
import { ageIndexable } from "@/lib/seo";
export const dynamicParams = false;
export const generateStaticParams = () => AGES.map(age => ({ age }));
export async function generateMetadata({ params }: { params: Promise<{ age: string }> }) {
  const a = (await params).age;
  if (!AGE_COPY[a]) return {};
  const { target, also } = byAge(toys, +a);
  return meta(`Toys for ${AGE_COPY[a].label}`, `${target.length} toys right on target for ${AGE_COPY[a].label}, plus ${also.length} more that work. ${AGE_COPY[a].intro.split(". ")[0]}.`, `/ages/${a}`, ageIndexable(+a));
}
export default async function Page({ params }: { params: Promise<{ age: string }> }) {
  const a = (await params).age;
  if (!AGE_COPY[a]) notFound();
  const { target, also } = byAge(toys, +a);
  const cats = CATS.filter(c => [...target, ...also].some(t => t.cats.includes(c))).map(c => [c, CAT_COPY[c].label] as [string, string]);
  return <Listing h1={`Toys for ${AGE_COPY[a].label}`} intro={[AGE_COPY[a].intro]} items={target} age={+a} body={<AgeBrowser target={light(target)} also={light(also)} cats={cats} />}
    crumbs={[["Home", "/"], ["Ages", "/browse"], [AGE_COPY[a].label, `/ages/${a}`]]} links={AGES.filter(x => x !== a).map(x => [`Toys for ${AGE_COPY[x].label}`, `/ages/${x}`] as [string, string])} />;
}
