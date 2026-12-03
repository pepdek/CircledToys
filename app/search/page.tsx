import { Browser } from "@/components/Browser";
import { CATS, light, toys } from "@/lib/catalog";
import { CAT_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
export const metadata = { ...meta("Search the catalog", "Search every AnalogToys pick by name, franchise, year or category.", "/search"), robots: { index: false, follow: true } };
export default function Search() {
  return (<><h1 className="mb-4 text-3xl font-extrabold">Search</h1><Browser items={light(toys)} cats={CATS.map(c => [c, CAT_COPY[c].label])} aisles={[["lego", "LEGO"], ["barbie", "Barbie"], ["pokemon", "Pokémon"], ["tmnt", "Ninja Turtles"], ["nintendo", "Nintendo"]]} /></>);
}
