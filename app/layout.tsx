import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { Disclosure } from "@/components/Disclosure";
import { HeaderList } from "@/components/HeaderList";
import { NavMenu } from "@/components/NavMenu";
import { CircledBar } from "@/components/CircledBar";
import { Logo } from "@/components/Loop";
import { SITE } from "@/lib/catalog";
import { OG } from "@/lib/meta";
import { Analytics } from "@/components/Analytics";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Circled Toys: Toys You Remember, Picked by Age", template: "%s | Circled Toys" },
  description: "Toys and games from 1986–2006 for today's kids. No video games or screen toys. Pick an age, circle favorites, send the list to family.",
  openGraph: { siteName: "Circled Toys", type: "website", images: [OG] },
  twitter: { card: "summary_large_image", images: [OG.url] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" }; // cover: lets the bottom bar use the iPhone safe-area inset
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800;900&family=Permanent+Marker&display=swap" />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Analytics />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-2">Skip to content</a>
        <header className="border-b-[3px] border-ink bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:px-4 sm:py-3">
            <Link href="/" aria-label="Circled Toys home" className="flex min-h-11 flex-none items-center"><Logo /></Link>
            <nav aria-label="Main" className="hidden flex-wrap gap-4 font-extrabold sm:flex">
              <Link href="/browse">Shop by age</Link><Link href="/how-we-choose">How we pick</Link>
            </nav>
            <form action="/search" role="search" className="min-w-0 flex-1 sm:ml-auto sm:w-auto sm:flex-none"><label className="sr-only" htmlFor="hq">Search toys</label><input id="hq" name="q" type="search" placeholder="Search…" className="min-h-11 w-full min-w-0 rounded-md border-2 border-ink/30 px-3" /></form>
            <HeaderList />
            <NavMenu />
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
        <footer className="mt-12 bg-ink px-4 py-8 text-sm text-white [&_p[role=note]]:text-white">
          <div className="mx-auto max-w-7xl space-y-2">
            <Disclosure />
            <p>Made by a dad of three who&apos;d rather step on a LEGO than lose another afternoon to a screen. No accounts, no sign-ups. <Link href="/our-story" className="inline-flex min-h-11 items-center underline">Our story</Link> · <Link href="/how-we-choose" className="inline-flex min-h-11 items-center underline">How we pick</Link> · <Link href="/browse" className="inline-flex min-h-11 items-center underline">All pages</Link></p>
            <p className="text-white/70">Amazon and the Amazon logo are trademarks of Amazon.com, Inc. All product names are trademarks of their owners; Circled Toys is not affiliated with them.</p>
          </div>
        </footer>
        <CircledBar />
      </body>
    </html>
  );
}
