import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ageLabel, type Toy } from "./catalog";
import { AGE_COPY, YEAR_COPY } from "./copy";
import { meta } from "./meta";
// docs/seo-copy.md is the source: markdown tables, one per page type. Server-only (read at build time).
const doc = readFileSync(join(process.cwd(), "docs/seo-copy.md"), "utf8");
const section = (h: string) => doc.split(/^## /m).find(s => s.startsWith(h)) ?? "";
const rows = (h: string) => section(h).split("\n").filter(l => l.startsWith("|") && !/^\|\s*(-|Path|Age|Category|Page)/.test(l)).map(l => l.split("|").slice(1, -1).map(c => c.trim()));
const byKey = (h: string) => new Map(rows(h).map(([k, ...v]) => [k, v] as [string, string[]]));
const main = byKey("Main pages"), agesDesc = byKey("Age pages"), cats = byKey("Category pages"), spans = byKey("Decade and year pages");
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
const firstSentence = (s: string) => s.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s;

export const mainCopy = (path: string) => { const [title, description] = main.get(path)!; return { title, description }; };
/** meta() for a main page; Home is handled separately (no suffix, no canonical). */
export const pageMeta = (path: string, index = true) => { const { title, description } = mainCopy(path); return meta(title, description, path, index); };

const agePattern = section("Age pages").match(/Title pattern: (.+)/)![1];
export const ageCopy = (a: string) => ({
  title: section("Age pages").match(new RegExp(`^For ${a}: (.+)$`, "m"))?.[1] ?? fill(agePattern, { label: AGE_COPY[a].label }),
  description: agesDesc.get(a)![0],
});
export const catCopy = (c: string, n: number) => { const [title, d] = cats.get(c)!; return { title, description: fill(d, { n }) }; };
export const decadeCopy = (d: string, n: number) => { const [title, desc] = spans.get(d)!; return { title, description: fill(desc, { n }) }; };
export const yearCopy = (y: number, n: number) => { const [title, desc] = spans.get("any year")!; return { title: fill(title, { year: y }), description: fill(desc, { year: y, n }).replace("{first sentence of that year's intro}", firstSentence(YEAR_COPY[y])) }; };

const TAIL = "Circle it for the kid you've got now.";
export const toyCopy = (t: Toy, story?: string) => {
  let description: string;
  if (story) {
    description = "";
    for (const s of story.split(/(?<=[.!?])\s+/)) { const next = description ? `${description} ${s}` : s; if (next.length > 155 && description) break; description = next; }
  } else description = `${t.blurb} ${TAIL}`.length < 160 ? `${t.blurb} ${TAIL}` : t.blurb;
  return { title: `${t.name}, Ages ${ageLabel(t)}`, description };
};
