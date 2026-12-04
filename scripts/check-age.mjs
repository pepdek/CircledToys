// Run: node scripts/check-age.mjs  (Node 22+ strips the TypeScript types). Fails on any wrong bucket.
import { byAge, onTarget, alsoWorks, targetAges, ageList, firstPicks } from '../lib/age.ts';
import fs from 'node:fs';
const t = (minAge, maxAge) => ({ minAge, maxAge });
const eq = (a, b, m) => { if (a !== b) { console.error(`${m}: got ${a}, want ${b}`); process.exit(1); } };
// age 6: target is minAge 4..6 with maxAge >= 6
eq(onTarget(t(4, 10), 6), true, '4-10 at 6');
eq(onTarget(t(3, 10), 6), false, '3-10 at 6 is aimed younger');
eq(alsoWorks(t(3, 10), 6), true, '3-10 at 6 also works');
eq(onTarget(t(6, 12), 6), true, 'minAge equal to age');
eq(onTarget(t(7, 12), 6), false, 'too advanced');
eq(alsoWorks(t(7, 12), 6), false, 'too advanced is not "also"');
eq(onTarget(t(4, 5), 6), false, 'outgrown');
eq(alsoWorks(t(4, 5), 6), false, 'outgrown is not "also"');
eq(onTarget(t(4, 6), 6), true, 'maxAge equal to age');
eq(onTarget(t(2, 99), 13), false, 'adult toy aimed far younger at 13 is also, not target');
eq(alsoWorks(t(2, 99), 13), true, '2-99 at 13');
eq(JSON.stringify(targetAges(t(4, 10))), '[4,5,6]', 'targetAges 4-10');
eq(JSON.stringify(targetAges(t(12, 99))), '[12,13]', 'targetAges 12-99');
// real catalog: no toy in both buckets, and every toy that fits is in exactly one
const toys = JSON.parse(fs.readFileSync('data/catalog.json', 'utf8'));
for (const a of ageList) {
  const { target, also } = byAge(toys, a);
  const ts = new Set(target.map(x => x.slug));
  eq(also.some(x => ts.has(x.slug)), false, `overlap at ${a}`);
  eq(target.length + also.length, toys.filter(x => x.minAge <= a && a <= x.maxAge).length, `coverage at ${a}`);
}
// firstPicks: Amazon first, at most 3 per main category, at most 12, order kept
const mk = (cat, source, n) => ({ cats: [cat], source, n });
const sample = [mk('a', 'eBay', 1), mk('a', 'Amazon', 2), mk('a', 'Amazon', 3), mk('a', 'Amazon', 4), mk('a', 'Amazon', 5), mk('b', 'eBay', 6)];
eq(firstPicks(sample).map(x => x.n).join(), '2,3,4,6', 'amazon first, cap 3 per category');
eq(firstPicks(sample, 2).length, 2, 'n limit');
for (const a of ageList) {
  const f = firstPicks(byAge(toys, a).target.map(x => ({ ...x, source: x.link === 'ebay' ? 'eBay' : 'Amazon' })));
  const per = {}; f.forEach(x => per[x.cats[0]] = (per[x.cats[0]] || 0) + 1);
  eq(Math.max(0, ...Object.values(per)) <= 3 && f.length <= 12, true, `firstPicks at ${a}`);
}
console.log('age ok');
