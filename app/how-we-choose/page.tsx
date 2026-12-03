import { toys } from "@/lib/catalog";
import { meta } from "@/lib/meta";
export const metadata = meta("How We Pick", "How Circled Toys picks toys, what we leave out and what to check before buying used.", "/how-we-choose");
export default function About() {
  return (
    <article className="max-w-2xl space-y-4 text-[17px] leading-relaxed">
      <h1 className="text-4xl font-black">How we pick</h1>
      <p>Circled Toys is a list of {toys.length} toys and games from 1986 to 2006, the ones many of today&apos;s parents grew up with, sorted so you can shop for the kid in front of you.</p>
      <h2 className="text-2xl font-black">What gets in</h2>
      <p>Toys that mattered at the time, including the supporting cast and not only the most famous item in a line.</p>
      <h2 className="text-2xl font-black">What stays out</h2>
      <p>Anything from outside 1986–2006. We also leave out video game consoles and games, handheld screen games and virtual pets. Some toys here still take batteries, talk or beep.</p>
      <h2 className="text-2xl font-black">Ages</h2>
      <p>Our age ranges are a starting point. The label on the actual product wins, especially for small parts and children under three.</p>
      <h2 className="text-2xl font-black">Buying used</h2>
      <p>Many of these are out of production, so we link to a used search on eBay. Old toys were made to older safety rules. Before a child plays with one, search the <a className="text-accent underline" href="https://www.cpsc.gov/Recalls">CPSC recall list</a>, look for loose or missing parts, cracked plastic, peeling paint and corroded batteries, and skip anything doubtful.</p>
      <h2 className="text-2xl font-black">Prices and links</h2>
      <p>We don&apos;t show prices. Links open a search or listing where you can see the current one. A search may turn up a newer edition or nothing close, so read the listing before you buy.</p>
      <h2 className="text-2xl font-black">Privacy</h2>
      <p>No accounts, and we never ask for a child&apos;s name or birthday. Your circled list is saved in your browser. If you make a short link, we store the toys on that list and which ones have been claimed, tied to random codes and not to anyone&apos;s name. Anyone with the link can open it.</p>
      <h2 className="text-2xl font-black">How we make money</h2>
      <p>Circled Toys is a participant in the Amazon Services LLC Associates Program. As an Amazon Associate we earn from qualifying purchases, at no extra cost to you.</p>
    </article>
  );
}
