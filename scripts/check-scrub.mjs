// Run: node scripts/check-scrub.mjs. Fails if a shared-list id could reach analytics.
import fs from 'node:fs';
const src = fs.readFileSync('lib/track.ts', 'utf8').match(/export const scrub = (.*?)\n};/s)[1];
const scrub = eval('(' + src.replace(/: string/g, '') + '\n})');
const ok = [
  ['https://circledtoys.com/l/abc123XYZ', 'https://circledtoys.com/l'],
  ['https://circledtoys.com/l/abc123XYZ?x=1#y', 'https://circledtoys.com/l?x=1'],
  ['https://circledtoys.com/toys/clue', 'https://circledtoys.com/toys/clue'],
  ['', ''], ['nonsense', ''],
];
for (const [i, o] of ok) { const r = scrub(i); if (r !== o) { console.error(`scrub(${i}) = ${r}, want ${o}`); process.exit(1); } }
console.log('scrub ok');
