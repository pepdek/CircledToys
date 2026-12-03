# Circled Toys

Toys from 1986–2006 for parents buying today, Next.js App Router + TypeScript + Tailwind. Fully static.

## Setup
```bash
npm install
cp .env.example .env.local      # set AMAZON_ASSOCIATES_TAG (and NEXT_PUBLIC_SITE_URL)
npm run dev
npm run build && npm start
```
`AMAZON_ASSOCIATES_TAG` is read at **build time** (pages are static), so set it in Vercel project env vars and redeploy to change it.

## Catalog
- Video games, screen handhelds and virtual pets are excluded at build time (`SCREEN` in `scripts/build-catalog.mjs`).
- Source: `data/src/*.txt`, one toy per line: `name|year or range|minAge-maxAge|cats|tags|score 1-10|blurb|link a/e (optional)|ASIN (optional)`
- `npm run validate` (also runs before every build) enforces 1986–2006, known categories, unique slugs, 400–600 items, and writes `data/catalog.json`.
- The 600-item cap keeps the highest scores; raise `MAX` in `scripts/build-catalog.mjs` to grow toward ~1,600.
- Add an ASIN in field 9 to link a specific Amazon listing instead of a search.

See `docs/niche-research.md` and `docs/url-matrix.md`.

## Shared lists
`netlify/functions/lists.mts` stores short links and claims in Netlify Blobs. Deploy through Git or `netlify deploy --build`; dragging the `out` folder into Netlify leaves the function behind. Short links only work on Netlify, not under `next dev`.
