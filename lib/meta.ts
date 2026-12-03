import type { Metadata } from "next";
import { SITE } from "./catalog";
const OG = { url: "/opengraph-image", width: 1200, height: 630, alt: "Circled Toys: toys from 1986–2006, picked by age. Circle what you want." }; // app/opengraph-image.tsx
export const meta = (title: string, description: string, path: string, index = true): Metadata => ({
  title, description, alternates: { canonical: path },
  ...(index ? {} : { robots: { index: false, follow: true } }),
  openGraph: { title, description, url: SITE + path, type: "website", siteName: "Circled Toys", images: [OG] },
  twitter: { card: "summary_large_image", images: [OG.url] },
});
