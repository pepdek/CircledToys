// Reads the built site (out/): path, title, description, lengths. Writes docs/seo-report.md and prints the flags.
// Flags: title > 60 (suffix included), description > 160, duplicates, "Circled Toys" twice, "screen-free", og/twitter mismatch.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const dec = s => s.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const get = (h, re) => { const m = h.match(re); return m ? dec(m[1]) : ""; };
const rows = [];
for (const f of walk("out").filter(f => f.endsWith(".html") && !/404|_not-found/.test(f))) {
  const h = readFileSync(f, "utf8");
  const path = "/" + f.slice(4).replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
  rows.push({ path, title: get(h, /<title>(.*?)<\/title>/), desc: get(h, /<meta name="description" content="(.*?)"\/>/),
    ogT: get(h, /<meta property="og:title" content="(.*?)"\/>/), ogD: get(h, /<meta property="og:description" content="(.*?)"\/>/),
    twT: get(h, /<meta name="twitter:title" content="(.*?)"\/>/), twD: get(h, /<meta name="twitter:description" content="(.*?)"\/>/) });
}
rows.sort((a, b) => a.path.localeCompare(b.path));
const count = (list, k) => list.reduce((m, r) => m.set(r[k], (m.get(r[k]) ?? 0) + 1), new Map());
const dT = count(rows, "title"), dD = count(rows, "desc");
const flags = r => [
  r.title.length > 60 && `title ${r.title.length}>60`, r.desc.length > 160 && `desc ${r.desc.length}>160`,
  dT.get(r.title) > 1 && "duplicate title", dD.get(r.desc) > 1 && "duplicate desc",
  (r.title.match(/Circled Toys/g) ?? []).length > 1 && "Circled Toys twice", /screen-free/i.test(r.title + r.desc) && "screen-free",
  (r.ogT !== r.twT || r.ogD !== r.desc || r.twD !== r.desc || (r.path !== "/" && r.ogT !== r.title)) && "og/twitter mismatch",
].filter(Boolean).join("; ");
const esc = s => s.replace(/\|/g, "\\|");
const out = ["# SEO report (from the built HTML)", "", `${rows.length} pages.`, "", "| Path | Title | Title len | Description | Desc len | Flags |", "| --- | --- | --- | --- | --- | --- |",
  ...rows.map(r => `| ${r.path} | ${esc(r.title)} | ${r.title.length} | ${esc(r.desc)} | ${r.desc.length} | ${flags(r)} |`)];
writeFileSync("docs/seo-report.md", out.join("\n") + "\n");
const flagged = rows.filter(flags);
const by = {}; for (const r of flagged) for (const k of flags(r).split("; ").map(x => x.replace(/ \d+>\d+/, ""))) by[k] = (by[k] ?? 0) + 1;
console.log(rows.length, "pages;", flagged.length, "flagged;", JSON.stringify(by));
