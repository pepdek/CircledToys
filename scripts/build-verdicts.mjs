// Validates data/verdicts/<slug>.json and writes data/verdicts.json (published only, keyed by slug). Exit 1 on any error.
// Drafts are checked loosely and never written out, so they cannot ship.
import fs from 'node:fs';
import path from 'node:path';
const DIR = process.env.VERDICTS_DIR || 'data/verdicts';
const slugs = new Set(JSON.parse(fs.readFileSync('data/catalog.json', 'utf8')).map(t => t.slug));
const asins = new Map(JSON.parse(fs.readFileSync('data/catalog.json', 'utf8')).map(t => [t.slug, t.asin]));
const errors = [], warns = [], out = {};
const str = (v, max = 400) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const date = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) && Date.parse(v) <= Date.now() + 864e5;
const url = v => { try { return ['http:', 'https:'].includes(new URL(v).protocol); } catch { return false; } };
const isSource = s => s && ((s.type === 'inspection' && date(s.on)) || (s.type === 'url' && url(s.url)));
const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.json')) : [];
for (const f of files) {
  const slug = f.slice(0, -5), w = f;
  let v;
  try { v = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { errors.push(`${w}: invalid JSON`); continue; }
  const e = m => errors.push(`${w}: ${m}`);
  if (!slugs.has(slug)) e(`no toy with slug "${slug}"`);
  if (!['draft', 'published'].includes(v.status)) e('status must be draft or published');
  if (!['new', 'used', 'skip'].includes(v.verdict)) e('verdict must be new, used or skip');
  if (v.status !== 'published') continue; // drafts: loose check only
  if (!str(v.one_line, 160)) e('one_line required, max 160 chars');
  if (!str(v.then)) e('then required');
  if (!str(v.now)) e('now required');
  if (!date(v.checked_on)) e('checked_on must be YYYY-MM-DD, not in the future');
  if (v.edition !== undefined && !str(v.edition, 120)) e('edition must be a short string');
  for (const k of ['changed', 'breaks', 'check_used', 'works']) {
    if (v[k] === undefined) continue;
    if (!Array.isArray(v[k])) { e(`${k} must be an array`); continue; }
    v[k].forEach((c, i) => {
      if (!str(c?.text)) e(`${k}[${i}] needs text`);
      if (!isSource(c?.source)) e(`${k}[${i}] needs a source: {type:"inspection",on:"YYYY-MM-DD"} or {type:"url",url:"https://..."}`);
    });
  }
  if (v.week_test !== undefined) {
    const t = v.week_test;
    if (!(Number.isInteger(t?.kids) && t.kids >= 1)) e('week_test.kids must be a whole number');
    if (!(Array.isArray(t?.ages) && t.ages.length === t.kids && t.ages.every(a => Number.isInteger(a) && a >= 0 && a < 19))) e('week_test.ages must list one age per kid');
    if (!(Number.isInteger(t?.days) && t.days >= 1)) e('week_test.days must be a whole number');
    if (!str(t?.result, 200)) e('week_test.result required');
    if (t?.note !== undefined && !str(t.note, 280)) e('week_test.note max 280 chars');
  }
  const inst = v.instead ?? [];
  if (!Array.isArray(inst) || !inst.every(s => slugs.has(s) && s !== slug)) e('instead must list other known toy slugs');
  if (v.verdict === 'skip' && !inst.length) e('a skip needs at least one instead');
  if (v.verdict === 'new' && !asins.get(slug)) warns.push(`${w}: BUY NEW but ${slug} has no ASIN, so the Amazon button is a search`);
  const { status, ...rest } = v;
  out[slug] = rest;
}
if (errors.length) { console.error('verdicts: ' + errors.length + ' error(s)\n' + errors.join('\n')); process.exit(1); }
warns.forEach(m => console.warn('verdicts warning: ' + m));
fs.writeFileSync('data/verdicts.json', JSON.stringify(out, null, 1) + '\n');
console.log(`verdicts: ${Object.keys(out).length} published, ${files.length - Object.keys(out).length} draft`);
