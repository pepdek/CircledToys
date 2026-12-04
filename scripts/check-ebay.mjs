// Lists every eBay link in the built site (out/) that has no EPN campid. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let total = 0, bare = 0;
for (const f of walk("out").filter(f => /\.(html|js|txt)$/.test(f))) {
  for (const m of readFileSync(f, "utf8").replaceAll("&amp;", "&").replaceAll("\\u0026", "&").matchAll(/https:\/\/www\.ebay\.com\/[^"\\<\s]*/g)) {
    total++;
    if (!/[?&]campid=\d+/.test(m[0]) || !m[0].includes("mkrid=711-53200-19255-0")) { bare++; if (bare <= 10) console.log("untracked:", f, m[0].slice(0, 90)); }
  }
}
console.log(`${total} eBay links, ${bare} without tracking`);
process.exit(bare ? 1 : 0);
