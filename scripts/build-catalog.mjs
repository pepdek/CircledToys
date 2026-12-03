// Parses data/src/*.txt -> data/catalog.json, validating the 1986-2006 rule. Exit 1 on any error.
import fs from 'node:fs';
import path from 'node:path';
const SRC = 'data/src', MIN = 400, MAX = 600;
const CATS = ['action-figures','dolls','building','board-games','outdoor','electronics','vehicles','plush','collectibles','creative','puzzles','preschool'];
const GROUPS = [['0-3',0,3],['4-7',4,7],['8-12',8,12],['13-plus',13,99]];
// ponytail: availability is a heuristic, not a live check; override per item with the 8th field (a|e) or set asin in field 9
const STILL_SOLD = new Set(['board-games','puzzles','creative','preschool','outdoor','building']);
// Circled Toys is for parents buying today: no video games, screen handhelds or virtual pets.
const SCREEN = /\b(game boy|nintendo|playstation|psone|sega|xbox|atari|neo geo|n64|snes|nes|gamecube|psp|3do|wonderswan|game ?& ?watch|tamagotchi|virtual pet|digital pet|digimon virtual|giga pets?|nano baby|lcd|leapster|video ?now|r-zone|laptop|whiz kid|cartridge|guitar hero|mindstorms|tiger electronics (hand|jurassic)|jurassic park tiger|pocket pedometer)\b/i;
let screens = 0;
const errors = [], rows = [], slugs = new Set();
for (const f of fs.readdirSync(SRC).filter(f => f.endsWith('.txt'))) {
  fs.readFileSync(path.join(SRC, f), 'utf8').split('\n').forEach((line, i) => {
    if (!line.trim() || line.startsWith('#')) return;
    const w = `${f}:${i + 1}`, p = line.split('|').map(s => s.trim());
    if (p.length < 7) return errors.push(`${w} needs >=7 fields`);
    const [name, yr, ages, cats, tags, score, blurb, link, asin] = p;
    const [y0, y1 = y0] = yr.split('-').map(Number), [a0, a1] = ages.split('-').map(Number);
    const c = cats.split(',').map(s => s.trim());
    if (SCREEN.test(`${name} ${tags.replace(/,/g, ' ')}`)) { screens++; return; }
    if (!(y0 >= 1986 && y1 <= 2006 && y0 <= y1)) errors.push(`${w} ${name}: year ${yr} outside 1986-2006`);
    if (!(a0 >= 0 && a1 >= a0)) errors.push(`${w} ${name}: bad ages`);
    if (!c.every(x => CATS.includes(x))) errors.push(`${w} ${name}: bad category ${cats}`);
    if (!(+score >= 1 && +score <= 10)) errors.push(`${w} ${name}: bad score`);
    if (blurb.length < 8) errors.push(`${w} ${name}: blurb too short`);
    if (asin && !/^[A-Z0-9]{10}$/.test(asin)) errors.push(`${w} ${name}: bad ASIN`);
    let slug = name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (slugs.has(slug)) { errors.push(`${w} duplicate slug ${slug}`); return; }
    slugs.add(slug);
    rows.push({ slug, name, year: y0, yearEnd: y1, minAge: a0, maxAge: a1,
      ageGroups: GROUPS.filter(([, lo, hi]) => a0 <= hi && a1 >= lo).map(g => g[0]),
      cats: c, tags: tags.split(',').map(s => s.trim().toLowerCase()).filter(Boolean), score: +score, blurb,
      link: link === 'a' ? 'amazon' : link === 'e' ? 'ebay' : c.some(x => STILL_SOLD.has(x)) ? 'amazon' : 'ebay',
      ...(asin ? { asin } : {}) });
  });
}
// ponytail: cap by score, tie-break on blurb length; raise MAX when the catalog should grow to ~1,600
rows.sort((a, b) => b.score - a.score || b.blurb.length - a.blurb.length);
const kept = rows.slice(0, MAX);
if (kept.length < MIN) errors.push(`only ${kept.length} items, need >= ${MIN}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
fs.writeFileSync('data/catalog.json', JSON.stringify(kept));
console.log(`catalog: ${kept.length} items (${rows.length - kept.length} cut by cap, ${screens} screen products excluded, ${kept.filter(r => r.blurb.length < 40).length} terse blurbs)`);
