// What search engines may index. Everything else is noindex,follow and left out of the sitemap.
// ponytail: top 50 = first 50 in catalog order (by score); pin a list in data/ if reordering the catalog starts flipping pages.
import { byAge } from "./age";
import { toys } from "./catalog";
import { verdictOf } from "./verdicts";
const TOP = new Set(toys.slice(0, 50).map(t => t.slug));
export const toyIndexable = (slug: string) => TOP.has(slug) || !!verdictOf(slug);
// An age page needs enough on-target toys to be worth indexing (ages 1 and 11-13 are thin today).
export const ageIndexable = (age: number) => byAge(toys, age).target.length >= 30;
