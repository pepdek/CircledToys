import type { Metadata } from "next";
import { SITE } from "./catalog";
export const OG = { url: "/og-circled.png", width: 1200, height: 630, alt: "The toys you circled. For the kid you've got now." };
export const meta = (title: string, description: string, path: string, index = true): Metadata => ({
  title, description, alternates: { canonical: path },
  ...(index ? {} : { robots: { index: false, follow: true } }),
  openGraph: { title, description, url: SITE + path, type: "website", siteName: "Circled Toys", images: [OG] },
  twitter: { card: "summary_large_image", images: [OG.url] },
});
