import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { AGES, CATS, SITE, toys } from "@/lib/catalog";
import { ageIndexable, toyIndexable } from "@/lib/seo";
import { verdicts } from "@/lib/verdicts";
// Only indexable pages. Keep in step with lib/seo.ts and the `index` argument of meta().
export default function sitemap(): MetadataRoute.Sitemap {
  const p = ["", "/how-we-choose", "/our-story", "/toys-to-skip", ...(verdicts.length ? ["/verdicts"] : []), ...AGES.filter(a => ageIndexable(+a)).map(a => `/ages/${a}`), ...CATS.map(c => `/categories/${c}`), ...toys.filter(t => toyIndexable(t.slug)).map(t => `/toys/${t.slug}`)];
  return p.map(u => ({ url: SITE + u }));
}
