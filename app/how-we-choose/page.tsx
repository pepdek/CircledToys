import { meta } from "@/lib/meta";
export const metadata = meta("How We Pick", "How Circled Toys picks toys, what we leave out and what to check before buying used.", "/how-we-choose");
export default function About() {
  return (
    <article className="max-w-2xl space-y-4 text-[17px] leading-relaxed">
      <h1 className="text-4xl font-black">How we pick</h1>
      <p>We pick toys and games from 1986 to 2006 that mattered at the time: the headliners and the supporting cast. We leave out video games, handheld screen games and virtual pets. Our age ranges are a starting point, and the label on the actual product wins.</p>
      <h2 className="text-2xl font-black">Buying used</h2>
      <p>Many of these are out of production, so we link to a used search on eBay. Those are affiliate links through the eBay Partner Network, at no extra cost to you. Old toys were made to older safety rules. Before a child plays with one, search the <a className="text-accent underline" href="https://www.cpsc.gov/Recalls">CPSC recall list</a>, look for loose or missing parts, cracked plastic, peeling paint and corroded batteries, and skip anything doubtful.</p>
      <h2 className="text-2xl font-black">Prices and links</h2>
      <p>We don&apos;t show prices. Links open a search or listing where you can see the current one. A search may turn up a newer edition or nothing close, so read the listing before you buy.</p>
      <h2 className="text-2xl font-black">Privacy</h2>
      <p>No accounts, and we never ask for a child&apos;s name or birthday. Your circled list is saved in your browser. If you make a short link, we store the toys on that list and which ones have been claimed, tied to random codes and not to anyone&apos;s name. Anyone with the link can open it.</p>
      <p>When you click an Amazon or eBay link, that site (and, for eBay, the eBay Partner Network) may set cookies to credit us for the visit. We don&apos;t pass them anything about you. Their privacy policies cover what they do with it.</p>
      <p>We use Google Analytics to count page views, product clicks, and when lists are made, opened or claimed. It uses cookies. We keep its advertising storage off and never send it your list&apos;s link.</p>
      <h2 className="text-2xl font-black">How we make money</h2>
      <p>Circled Toys is a participant in the Amazon Services LLC Associates Program. As an Amazon Associate we earn from qualifying purchases, at no extra cost to you. We are also an eBay Partner Network affiliate, so we earn a commission when you buy on eBay through our links, also at no extra cost to you.</p>
    </article>
  );
}
