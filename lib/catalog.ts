import raw from "@/data/catalog.json";
import { AGE_COPY, BAND_COPY, CAT_COPY, DECADE_COPY } from "./copy";
export type Toy = { slug: string; name: string; year: number; yearEnd: number; minAge: number; maxAge: number; ageGroups: string[]; cats: string[]; tags: string[]; score: number; blurb: string; link: "amazon" | "ebay"; asin?: string };
export const toys = raw as Toy[]; // sorted by curation score
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://circledtoys.com";
export const YEARS = Array.from({ length: 21 }, (_, i) => 1986 + i);
export const AGES = Object.keys(AGE_COPY), BANDS = Object.keys(BAND_COPY), CATS = Object.keys(CAT_COPY), DECADES = Object.keys(DECADE_COPY);
export const bySlug = (s: string) => toys.find(t => t.slug === s);
export const inYear = (y: number) => toys.filter(t => t.year <= y && t.yearEnd >= y);
export const inCat = (c: string) => toys.filter(t => t.cats.includes(c));
export const inDecade = (d: string) => toys.filter(t => t.year >= DECADE_COPY[d].from && t.year <= DECADE_COPY[d].to);
export const decadeOf = (y: number) => DECADES.find(d => y >= DECADE_COPY[d].from && y <= DECADE_COPY[d].to)!;
export const ageLabel = (t: Toy) => (t.maxAge >= 99 ? `${t.minAge}+` : t.minAge === t.maxAge ? `${t.minAge}` : `${t.minAge}–${t.maxAge}`);
export const yearLabel = (t: Toy) => (t.yearEnd > t.year ? `${t.year}–${t.yearEnd}` : `${t.year}`);
// year x age guides exist only above a quality floor
export const GUIDE_MIN = 6;
export const guideSlug = (y: number, a: string) => `${y}-toys-for-${a}`;
export const guides = YEARS.flatMap(y => BANDS.map(a => ({ y, a, items: inYear(y).filter(t => t.ageGroups.includes(a)) }))).filter(g => g.items.length >= GUIDE_MIN);
export const topTags = (n: number) => {
  const m: Record<string, number> = {};
  toys.forEach(t => { const k = t.tags[0]; m[k] = (m[k] || 0) + 1; });
  return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n).map(([tag, count]) => ({ tag, count }));
};
export const related = (t: Toy, n = 8) => {
  const same = toys.filter(x => x.slug !== t.slug && x.tags[0] === t.tags[0]);
  const near = toys.filter(x => x.slug !== t.slug && x.tags[0] !== t.tags[0] && x.cats[0] === t.cats[0] && Math.abs(x.year - t.year) <= 2);
  return [...same, ...near].slice(0, n);
};

// Affiliate links: tag comes from env, never hardcoded. No prices stored anywhere.
const tag = () => process.env.AMAZON_ASSOCIATES_TAG;
const q = (s: string) => encodeURIComponent(s);
export const amazonUrl = (t: Toy) => {
  const base = t.asin ? `https://www.amazon.com/dp/${t.asin}` : `https://www.amazon.com/s?k=${q(t.name)}`;
  return tag() ? `${base}${base.includes("?") ? "&" : "?"}tag=${tag()}` : base;
};
// eBay Partner Network (US): https://developer.ebay.com/api-docs/buy/static/ref-epn-link.html. No campaign ID set: plain link.
const epn = () => process.env.EBAY_CAMPAIGN_ID;
export const ebayUrl = (t: Toy) => {
  const base = `https://www.ebay.com/sch/i.html?_nkw=${q(t.name)}`;
  return epn() ? `${base}&mkevt=1&mkcid=1&mkrid=711-53200-19255-0&campid=${epn()}&toolid=10001` : base;
};
export const toyHref = (t: Toy) => (t.link === "ebay" ? ebayUrl(t) : amazonUrl(t));
export const source = (t: Toy) => (t.link === "ebay" ? "eBay" : "Amazon");
export type Light = { slug: string; name: string; year: number; ages: string; minAge: number; maxAge: number; cats: string[]; blurb: string; href: string; source: string; q: string; decade: string };
export const light = (list: Toy[]): Light[] => list.map(t => ({ slug: t.slug, name: t.name, year: t.year, ages: ageLabel(t), minAge: t.minAge, maxAge: t.maxAge, cats: t.cats, blurb: t.blurb, href: toyHref(t), source: source(t), q: `${t.name} ${t.tags.join(" ")} ${t.year}`.toLowerCase(), decade: decadeOf(t.year) }));
