# URL matrix

| Pattern | Count | Notes |
|---|---|---|
| `/` | 1 | Hero, aisles, filterable grid |
| `/toys/[slug]` | 600 | One per SKU, Product + Breadcrumb JSON-LD |
| `/years/[year]` | 21 (1986–2006) | Hand-written year intro + data paragraph |
| `/ages/[age]` | 4 (`0-3`, `4-7`, `8-12`, `13-plus`) | |
| `/categories/[category]` | 12 | action-figures, dolls, building, board-games, outdoor, electronics, vehicles, plush, collectibles, creative, puzzles, preschool |
| `/decades/[decade]` | 3 (`late-80s`, `90s`, `early-2000s`) | |
| `/guides/[year]-toys-for-[age]` | ~65 | Only where year × age has ≥ 6 toys |
| `/circled` | 1 | Circled list and shared view (noindex) |
| `/search` | 1 | `noindex`, disallowed in robots |
| `/browse`, `/how-we-choose` | 2 | Hub + about |

Keyword shapes: `{year} toys`, `{year} toys for {age}`, `{decade} toys`, `{category} from the 90s`, `{franchise} toys`.
Internal links: toy → year / decade / age / category / franchise / guide / related toys; guides ↔ year, age and sibling guides; `/browse` links every page.
