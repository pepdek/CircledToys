import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Disclosure } from "@/components/Disclosure";
import { HeaderList } from "@/components/HeaderList";
import { Logo } from "@/components/Loop";
import { SITE } from "@/lib/catalog";
import { OG } from "@/lib/meta";
import { verdicts } from "@/lib/verdicts";
import { Analytics } from "@/components/Analytics";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Circled Toys: Toys You Remember, Picked by Age", template: "%s | Circled Toys" },
  description: "Toys and games from 1986–2006 for today's kids. No video games or screen toys. Pick an age, circle favorites, send the list to family.",
  openGraph: { siteName: "Circled Toys", type: "website", images: [OG] },
  twitter: { card: "summary_large_image", images: [OG.url] },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800;900&family=Permanent+Marker&display=swap" />
      </head>
      <body>
        <Analytics />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-2">Skip to content</a>
        <header className="border-b-[3px] border-ink bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/" aria-label="Circled Toys home"><Logo /></Link>
            <nav aria-label="Main" className="flex flex-wrap gap-4 font-extrabold">
              <Link href="/browse">Shop by age</Link><Link href="/how-we-choose">How we pick</Link>{verdicts.length > 0 && <Link href="/verdicts">Then vs. now</Link>}
            </nav>
            <form action="/search" role="search" className="order-last w-full sm:order-none sm:ml-auto sm:w-auto"><label className="sr-only" htmlFor="hq">Search toys</label><input id="hq" name="q" type="search" placeholder="Search toys…" className="min-h-11 w-full rounded-md border-2 border-ink/30 px-3" /></form>
            <HeaderList />
          </div>
        </header>
        <main id="main" className="mx-auto max-w-7xl px-4 py-6">{children}</main>
        <footer className="mt-12 bg-ink px-4 py-8 text-sm text-white [&_p[role=note]]:text-white">
          <div className="mx-auto max-w-7xl space-y-2">
            <Disclosure />
            <p>Made by a dad of three who&apos;d rather step on a LEGO than lose another afternoon to a screen. No accounts, no sign-ups. <Link href="/our-story" className="underline">Our story</Link> · <Link href="/toys-to-skip" className="underline">Toys to skip</Link> · <Link href="/how-we-choose" className="underline">How we pick</Link> · <Link href="/browse" className="underline">All pages</Link></p>
            <p className="text-white/70">Amazon and the Amazon logo are trademarks of Amazon.com, Inc. All product names are trademarks of their owners; Circled Toys is not affiliated with them.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
