import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { SITE } from "@/lib/catalog";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: "/search" }, sitemap: `${SITE}/sitemap.xml` }; }
