import type { Metadata } from "next";
import { SITE } from "./catalog";
export const OG = { url: "/og-circled.png", width: 1200, height: 630, alt: "The toys you circled. For the kid you've got now." };
const SUFFIX = " | Circled Toys"; // the layout title template adds the same to <title>
export const meta = (title: string, description: string, path: string, index = true): Metadata => ({
  title, description, alternates: { canonical: path },
  ...(index ? {} : { robots: { index: false, follow: true } }),
  openGraph: { title: title + SUFFIX, description, url: SITE + path, type: "website", siteName: "Circled Toys", images: [OG] },
  twitter: { card: "summary_large_image", title: title + SUFFIX, description, images: [OG.url] },
});
/** Home: title used as written (no suffix) and, as before, no canonical. */
export const homeMeta = (title: string, description: string): Metadata => ({
  title: { absolute: title }, description,
  openGraph: { title, description, type: "website", siteName: "Circled Toys", images: [OG] },
  twitter: { card: "summary_large_image", title, description, images: [OG.url] },
});
