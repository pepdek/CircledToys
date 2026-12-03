# AnalogToys: niche framing

**Brand:** AnalogToys · **Cutoff:** peak popularity 1986–2006 only (enforced by `scripts/build-catalog.mjs`).

## Shoppers
- **Parents** wanting screen-free play: search by age first (0–3, 4–7, 8–12), then category.
- **Nostalgic adults / teens:** search by year or decade, franchise (TMNT, Pokémon, Beanie Babies), or the "My childhood" mapper (birth year → toys from ages 5–12).

## Why it can rank
- Long-tail intent is year/franchise/age shaped ("1994 toys for kids", "90s action figures", "toys from the 80s").
- Each year, age, decade and category page has hand-written intro copy plus data-driven copy (top picks, strongest categories, franchises) so pages differ.
- Year × age guides are only generated with ≥ 6 items (quality floor).

## Brand voice
Warm, specific, a little wry. Name the real product and the real memory. No hype words, no price claims, no fake urgency.

## Compliance
- Amazon tag from `AMAZON_ASSOCIATES_TAG`, never hardcoded; read at build time.
- No prices stored or shown; CTA reads "See current price on Amazon".
- No review text or ratings stored.
- Disclosure in the footer and next to every grid of outbound links; links use `rel="sponsored nofollow noopener"`.

## Known limits
- Budget tiers ($15/25/50/100) are not implemented: they would need price data we deliberately do not store.
- ASINs are not yet curated. Amazon links are search links until the optional 9th source field (`asin`) is filled in.
- Availability (Amazon vs eBay) is a category heuristic, overridable per item.
