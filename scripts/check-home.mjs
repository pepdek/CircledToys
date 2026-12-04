// Run after a build: node scripts/check-home.mjs. Checks the home page outline and weight.
import fs from 'node:fs';
import zlib from 'node:zlib';
const html = fs.readFileSync('out/index.html', 'utf8');
const bad = m => { console.error('home: ' + m); process.exit(1); };
const text = s => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").trim();
const tags = t => [...html.matchAll(new RegExp(`<${t}[ >][^]*?</${t}>`, 'g'))].map(m => text(m[0]));
if (tags('h1').length !== 1) bad(`${tags('h1').length} h1`);
const h2s = tags('h2'), want = ['How old is yours?', 'Start here', 'Some toys wait. We like those.', 'Walk the aisles', 'Names you know', 'By era'];
if (JSON.stringify(h2s) !== JSON.stringify(want)) bad('h2s are ' + JSON.stringify(h2s));
const aisles = [...html.matchAll(/data-aisle="([^"]+)"([^]*?)<\/ul>/g)];
if (aisles.length !== 12) bad(`${aisles.length} aisles`);
for (const [, c, body] of aisles) { const n = (body.match(/<h4[ >]/g) || []).length; if (n !== 4) bad(`${c} has ${n} toys`); }
if (tags('h3').length !== 4 + 12 && tags('h3').length !== 12 + 4) bad(`${tags('h3').length} h3 (12 aisles + 4 Start here toys)`);
const kb = Buffer.byteLength(html) / 1024;
const gz = zlib.gzipSync(html, { level: 9 }).length / 1024; // what a visitor downloads
if (gz > 30) bad(`html is ${gz.toFixed(0)} KB compressed, budget 30`);
const toysOnPage = new Set([...html.matchAll(/href="\/toys\/([^"]+)"/g)].map(m => m[1])).size;
console.log(`home ok: 1 h1, ${h2s.length} h2, 12 aisles x 4, ${toysOnPage} toys linked, ${kb.toFixed(0)} KB raw, ${gz.toFixed(0)} KB compressed (was 357 KB raw before the redesign)`);
