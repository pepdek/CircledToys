# Circled Toys

Toys from 1986–2006 for parents buying today, Next.js App Router + TypeScript + Tailwind. Fully static.

## Setup
```bash
npm install
cp .env.example .env.local      # set AMAZON_ASSOCIATES_TAG (and NEXT_PUBLIC_SITE_URL)
npm run dev
npm run build && npm start
```
`AMAZON_ASSOCIATES_TAG` and `EBAY_CAMPAIGN_ID` (eBay Partner Network; unset means plain eBay links) are read at **build time** (pages are static), so set it in Vercel project env vars and redeploy to change it.

## Catalog
- Video games, screen handhelds and virtual pets are excluded at build time (`SCREEN` in `scripts/build-catalog.mjs`).
- Source: `data/src/*.txt`, one toy per line: `name|year or range|minAge-maxAge|cats|tags|score 1-10|blurb|link a/e (optional)|ASIN (optional)`
- `npm run validate` (also runs before every build) enforces 1986–2006, known categories, unique slugs, 400–600 items, and writes `data/catalog.json`.
- The 600-item cap keeps the highest scores; raise `MAX` in `scripts/build-catalog.mjs` to grow toward ~1,600.
- Add an ASIN in field 9 to link a specific Amazon listing instead of a search.

See `docs/niche-research.md` and `docs/url-matrix.md`.

## Shared lists
`netlify/functions/lists.mts` stores short links and claims in Netlify Blobs. Deploy through Git or `netlify deploy --build`; dragging the `out` folder into Netlify leaves the function behind. Short links only work on Netlify, not under `next dev`.

## Indexing and analytics
- Indexable: home, `/how-we-choose`, `/ages/*`, `/categories/*`, the first 50 toys in the catalog. Everything else is `noindex,follow` and not in the sitemap. The rule lives in `lib/seo.ts`; pass `false` as the last argument of `meta()` to noindex a page, and keep `app/sitemap.ts` in step.
- GA4 (`NEXT_PUBLIC_GA_ID`, production builds only). Events: `page_view` (sent by us, with `/l/<id>` rewritten to `/l`), `outbound_click` (toy, merchant, placement), `list_created`, `list_opened`, `toy_claimed`, `circle_toy`. List IDs are never sent: `node scripts/check-scrub.mjs`. In GA4 Admin, switch off Enhanced measurement's "Page changes based on browser history events", or it will send URLs we scrub.
- Share image: `public/og-circled.png`, set in `lib/meta.ts` and the root layout.

## Age filter
`lib/age.ts` is the one place that decides which toys fit an age: "right on target" is `minAge` from age-2 to age with `age <= maxAge`; "also works" is any other toy whose range fits. Pages `/ages/1`–`/ages/13` (13 = 13+); ages with fewer than 30 on-target toys are noindex. Old band URLs 301 to single ages in `netlify.toml`. Check: `node --no-warnings scripts/check-age.mjs`.

## Home page
One H1, then five H2s: age picker, Start here, Walk the aisles (12 aisle signs, 4 toys each, "See all"), Names you know, By era. No full catalog grid. After a build: `node scripts/check-home.mjs` checks the outline, the 12×4 aisles and a 30 KB compressed budget.
