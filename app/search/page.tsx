import { Browser } from "@/components/Browser";
import { CATS, light, toys } from "@/lib/catalog";
import { CAT_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
export const metadata = meta("Search toys", "Search by toy name, brand, year or type.", "/search", false);
export default function Search() {
  return (<><h1 className="text-3xl font-extrabold">All {toys.length} toys</h1><p className="mb-4">Narrow it by age, type or year. Circle anything that makes you say &quot;oh, THAT.&quot;</p><Browser items={light(toys)} cats={CATS.map(c => [c, CAT_COPY[c].label])} aisles={[["lego", "LEGO"], ["barbie", "Barbie"], ["pokemon", "Pokémon"], ["tmnt", "Ninja Turtles"], ["fisher-price", "Fisher-Price"]]} /></>);
}
