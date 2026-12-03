import { toys } from "@/lib/catalog";
import { meta } from "@/lib/meta";
export const metadata = meta("How We Choose", "Why AnalogToys only covers 1986–2006, and how every toy is picked.", "/how-we-choose");
export default function About() {
  return (
    <article className="prose max-w-2xl space-y-4">
      <h1 className="text-3xl font-extrabold">How we choose</h1>
      <p>AnalogToys is a hand-curated catalog of {toys.length} toys and games from 1986 to 2006. That is the stretch between the Nintendo Entertainment System taking over living rooms and the iPhone arriving in 2007.</p>
      <h2 className="text-xl font-bold">The hard cutoff</h2>
      <p>If a toy was born or became popular after 2006, it is out. No fidget spinners, no Hatchimals, no tablets-for-toddlers. Every entry carries a peak year, and our build script rejects anything outside 1986–2006.</p>
      <h2 className="text-xl font-bold">What earns a spot</h2>
      <p>Cultural impact, sales, and franchise depth. When a line mattered, we cover its supporting cast, not only the single most famous item, so you can browse the whole shelf: all the Turtles, a full wall of LEGO themes, a bin of Beanie Babies.</p>
      <h2 className="text-xl font-bold">Prices, availability and links</h2>
      <p>We never display prices. Every button says &ldquo;See current price on Amazon&rdquo; and takes you to a search or listing where the live price appears. Many 80s and 90s toys are out of production, so those link to an eBay search for originals. Availability changes constantly, so check the listing before you count on it.</p>
      <h2 className="text-xl font-bold">Affiliate disclosure</h2>
      <p>AnalogToys is a participant in the Amazon Services LLC Associates Program. As an Amazon Associate we earn from qualifying purchases, at no extra cost to you. It is how this site pays for itself, and it never changes which toys we include.</p>
    </article>
  );
}
