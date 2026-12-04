// Validates data/verdicts/<slug>.json and writes data/verdicts.json (published only, keyed by slug). Exit 1 on any error.
//   node scripts/build-verdicts.mjs                  build step
//   node scripts/build-verdicts.mjs --check <dir>    validate a folder as if published, write nothing (used for drafts/ and tests)
// Drafts never ship: they must live in drafts/verdicts/ (gitignored), and a draft inside data/verdicts/ fails the build.
import fs from 'node:fs';
import path from 'node:path';
const args = process.argv.slice(2), check = args[0] === '--check';
const DIR = check ? args[1] : 'data/verdicts';
const catalog = JSON.parse(fs.readFileSync('data/catalog.json', 'utf8'));
const slugs = new Set(catalog.map(t => t.slug));
const asins = new Map(catalog.map(t => [t.slug, t.asin]));
const errors = [], warns = [], out = {};
const SIX_MONTHS = 183 * 864e5;

const str = (v, max = 400) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const date = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) && Date.parse(v) <= Date.now() + 864e5;
const parsed = v => { try { const u = new URL(v); return ['http:', 'https:'].includes(u.protocol) ? u : null; } catch { return null; } };
// registrable-ish domain: last two labels (three for co.uk style), enough to count "independent" sources
const domain = u => { const h = u.hostname.replace(/^www\./, '').split('.'); return /^(co|com|org|net)$/.test(h.at(-2)) && h.length > 2 ? h.slice(-3).join('.') : h.slice(-2).join('.'); };
const isSource = (s, level) => s && ((s.type === 'inspection' && level === 'tested' && date(s.on)) || (s.type === 'url' && parsed(s.url)));
// researched copy is in our words and third person: no first person, ratings, quotes or test claims
const FIRST = /\b(i|i'm|i've|we|we're|we've|our|ours|my|mine|me)\b/i; // "us" omitted on purpose: it would flag "US"
const RATING = /\bstars?\b|\b\d(\.\d)?\s*(\/|out of)\s*5\b|\b\d(\.\d)?\s*stars?\b|\brated?\b|\brating\b/i;
const TESTED = /\b(we tested|tested by|hands-on|week[- ]test|after a week|our test)\b/i;
const QUOTES = /["“”]/;
const INVENTED = /\b(one|a|this) (mom|mother|dad|father|parent|customer|reviewer|buyer)\b/i;

for (const f of fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.json')) : []) {
  const slug = f.slice(0, -5), w = f;
  let v;
  try { v = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch { errors.push(`${w}: invalid JSON`); continue; }
  const e = m => errors.push(`${w}: ${m}`);
  if (!slugs.has(slug)) e(`no toy with slug "${slug}"`);
  if (!['draft', 'published'].includes(v.status)) e('status must be draft or published');
  if (!['researched', 'tested'].includes(v.level)) e('level must be researched or tested');
  if (!['new', 'used', 'skip'].includes(v.verdict)) e('verdict must be new, used or skip');
  if (!check && v.status === 'draft') { e('drafts do not belong in data/verdicts: move this file to drafts/verdicts/ (gitignored)'); continue; }
  const level = v.level;

  if (!str(v.one_line, 160)) e('one_line required, max 160 chars');
  if (!str(v.then)) e('then required');
  if (!str(v.now)) e('now required');
  if (!date(v.checked_on)) e('checked_on must be YYYY-MM-DD, not in the future');
  else if (Date.now() - Date.parse(v.checked_on) > SIX_MONTHS) warns.push(`${w}: checked_on ${v.checked_on} is older than 6 months, recheck it`);
  if (v.edition !== undefined && !str(v.edition, 120)) e('edition must be a short string');

  const srcList = (list, where) => {
    if (!Array.isArray(list) || !list.length) return e(`${where} needs sources: [{type:"url",url:"https://..."}]`);
    list.forEach((s, i) => { if (!isSource(s, level)) e(`${where}[${i}] is not a valid source (url; "inspection" is for tested verdicts only)`); });
  };
  const text = (c, where) => {
    if (!str(c?.text, 400)) e(`${where} needs text`);
    if (!str(c?.edition, 120)) e(`${where} needs edition (which version this applies to, e.g. "original 1986" or "current reissue")`);
    if (level === 'researched' && typeof c?.text === 'string') {
      if (FIRST.test(c.text)) e(`${where}: first person in researched copy`);
      if (RATING.test(c.text)) e(`${where}: ratings or stars are not allowed`);
      if (TESTED.test(c.text)) e(`${where}: researched copy cannot claim testing`);
      if (QUOTES.test(c.text)) e(`${where}: no quoted text, paraphrase in our own words`);
      if (INVENTED.test(c.text)) e(`${where}: no invented individual parents or reviewers`);
    }
  };
  for (const k of ['changed', 'breaks', 'used_checks', 'works', 'recalls']) {
    if (v[k] === undefined) continue;
    if (!Array.isArray(v[k])) { e(`${k} must be an array`); continue; }
    v[k].forEach((c, i) => {
      text(c, `${k}[${i}]`); srcList(c?.sources, `${k}[${i}].sources`);
      if (k === 'recalls') {
        if (c?.found !== undefined && typeof c.found !== 'boolean') e(`${k}[${i}].found must be true or false`);
        if ((c?.sources ?? []).some(s => s?.url && !/(^|\.)cpsc\.gov$|(^|\.)saferproducts\.gov$|(^|\.)recalls\.gov$/.test(parsed(s.url)?.hostname ?? ''))) warns.push(`${w}: recalls[${i}] cites a source that is not cpsc.gov`);
      }
    });
  }
  if (v.owners_say !== undefined) {
    if (!Array.isArray(v.owners_say)) e('owners_say must be an array');
    else v.owners_say.forEach((c, i) => {
      const at = `owners_say[${i}]`;
      text(c, at);
      if (!['good', 'bad'].includes(c?.sentiment)) e(`${at}.sentiment must be good or bad`);
      srcList(c?.sources, `${at}.sources`);
      const us = (c?.sources ?? []).map(s => s?.url && parsed(s.url)).filter(Boolean);
      if (us.some(u => /(^|\.)amazon\./.test(u.hostname))) e(`${at}: Amazon reviews and ratings are not a source`);
      if (new Set(us.map(domain)).size < 3) e(`${at} needs 3 independent sources (3 different sites); with fewer, leave the claim out`);
    });
  }
  if (level === 'researched') {
    srcList(v.now_sources, 'now_sources');
    for (const k of ['then', 'now', 'one_line']) if (typeof v[k] === 'string') {
      if (FIRST.test(v[k])) e(`${k}: first person in researched copy`);
      if (TESTED.test(v[k]) || RATING.test(v[k])) e(`${k}: no ratings or test claims in researched copy`);
    }
    if (v.week_test !== undefined) e('researched verdicts cannot have week_test (no test happened)');
  } else if (level === 'tested') {
    if (v.week_test === undefined) e('tested verdicts need week_test');
    if (v.now_sources !== undefined) srcList(v.now_sources, 'now_sources');
  }
  if (v.then_sources !== undefined) srcList(v.then_sources, 'then_sources');
  if (v.week_test !== undefined && level === 'tested') {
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
warns.forEach(m => console.warn('verdicts warning: ' + m));
if (errors.length) { console.error('verdicts: ' + errors.length + ' error(s)\n' + errors.join('\n')); process.exit(1); }
if (check) { console.log(`verdicts: ${Object.keys(out).length} file(s) in ${DIR} pass`); process.exit(0); }
fs.writeFileSync('data/verdicts.json', JSON.stringify(out, null, 1) + '\n');
console.log(`verdicts: ${Object.keys(out).length} published`);
