import { notFound } from "next/navigation";
import { Listing } from "@/components/Listing";
import { AGES, toys } from "@/lib/catalog";
import { AGE_COPY } from "@/lib/copy";
import { byAge } from "@/lib/age";
import { meta } from "@/lib/meta";
import { ageIndexable } from "@/lib/seo";
import { describe } from "@/lib/stats";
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
  return <Listing h1={`Toys for ${AGE_COPY[a].label}`} intro={[AGE_COPY[a].intro, `${target.length} picks right on target. ${describe(target)}`]} items={target} also={also} age={+a}
    crumbs={[["Home", "/"], ["Ages", "/browse"], [AGE_COPY[a].label, `/ages/${a}`]]} links={AGES.filter(x => x !== a).map(x => [`Toys for ${AGE_COPY[x].label}`, `/ages/${x}`] as [string, string])} />;
}
