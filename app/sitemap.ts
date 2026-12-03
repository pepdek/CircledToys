import type { MetadataRoute } from "next";
import { AGES, CATS, DECADES, SITE, YEARS, guideSlug, guides, toys } from "@/lib/catalog";
export default function sitemap(): MetadataRoute.Sitemap {
  const p = ["", "/browse", "/childhood", "/how-we-choose", ...YEARS.map(y => `/years/${y}`), ...AGES.map(a => `/ages/${a}`), ...CATS.map(c => `/categories/${c}`), ...DECADES.map(d => `/decades/${d}`), ...guides.map(g => `/guides/${guideSlug(g.y, g.a)}`), ...toys.map(t => `/toys/${t.slug}`)];
  return p.map(u => ({ url: SITE + u }));
}
