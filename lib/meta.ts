import type { Metadata } from "next";
import { SITE } from "./catalog";
export const meta = (title: string, description: string, path: string): Metadata => ({ title, description, alternates: { canonical: path }, openGraph: { title, description, url: SITE + path, type: "website", siteName: "Circled Toys" } });
