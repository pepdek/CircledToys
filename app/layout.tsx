import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Disclosure } from "@/components/Disclosure";
import { SITE } from "@/lib/catalog";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "AnalogToys: Screen-Free Toys from 1986–2006", template: "%s | AnalogToys" },
  description: "Curated analog toys and games from 1986–2006, all pre-iPhone. Browse by age, year and category.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-2">Skip to content</a>
        <header className="border-b border-ink/10 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/" className="text-2xl font-black text-brand">AnalogToys</Link>
            <nav aria-label="Main" className="flex flex-wrap gap-4 text-sm font-semibold">
              <Link href="/browse">Browse</Link><Link href="/childhood">My childhood</Link><Link href="/how-we-choose">How we choose</Link>
            </nav>
            <form action="/search" role="search" className="ml-auto"><label className="sr-only" htmlFor="hq">Search toys</label><input id="hq" name="q" type="search" placeholder="Search toys…" className="rounded-lg border border-ink/30 px-3 py-1.5 text-sm" /></form>
          </div>
        </header>
        <main id="main" className="mx-auto max-w-7xl px-4 py-6">{children}</main>
        <footer className="mt-12 border-t border-ink/10 bg-white px-4 py-8 text-sm">
          <div className="mx-auto max-w-7xl space-y-2">
            <Disclosure />
            <p>Toys from 1986–2006 only. Nothing popularised after the iPhone era. <Link href="/how-we-choose" className="underline">How we choose</Link> · <Link href="/browse" className="underline">All pages</Link></p>
            <p className="text-ink/60">Amazon and the Amazon logo are trademarks of Amazon.com, Inc. All product names are trademarks of their owners; AnalogToys is not affiliated with them.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
