import Link from "next/link";
import { AGES, CATS, DECADES, YEARS, guideSlug, guides } from "@/lib/catalog";
import { AGE_COPY, BAND_COPY, CAT_COPY, DECADE_COPY } from "@/lib/copy";
import { meta } from "@/lib/meta";
export const metadata = meta("Shop by Age", "Find toys by your kid's age, then by type or year.", "/browse", false);
const Sec = ({ h, l }: { h: string; l: [string, string][] }) => (<section className="mt-6"><h2 className="text-xl font-bold">{h}</h2><ul className="mt-2 flex flex-wrap gap-2">{l.map(([n, p]) => <li key={p}><Link href={p} className="inline-block rounded-full bg-white px-3 py-1 text-sm underline">{n}</Link></li>)}</ul></section>);
export default function Browse() {
  return (<><h1 className="text-3xl font-extrabold">Shop by age</h1>
    <Sec h="By age" l={AGES.map(a => [`Toys for ${AGE_COPY[a].label}`, `/ages/${a}`])} />
    <Sec h="By category" l={CATS.map(c => [CAT_COPY[c].label, `/categories/${c}`])} />
    <Sec h="By decade" l={DECADES.map(d => [DECADE_COPY[d].label, `/decades/${d}`])} />
    <Sec h="By year" l={YEARS.map(y => [String(y), `/years/${y}`])} />
    <Sec h="Year and age lists" l={guides.map(g => [`${g.y} · ${BAND_COPY[g.a].label}`, `/guides/${guideSlug(g.y, g.a)}`])} /></>);
}
