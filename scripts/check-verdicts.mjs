// Run: node scripts/check-verdicts.mjs. Feeds the validator one good verdict and many broken ones; each must fail for the right reason.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const u = (h, p = '/x') => ({ type: 'url', url: `https://${h}${p}` });
const good = () => ({
  status: 'published', level: 'researched', verdict: 'used', one_line: 'Buy the used original; the reissue differs.',
  then: 'The original shipped with metal parts.', now: 'A current version is sold by the same maker.', now_sources: [u('maker.example.com')],
  changed: [{ text: 'The reissue swaps the metal for plastic.', edition: 'current reissue', sources: [u('news.example.org')] }],
  owners_say: [{ sentiment: 'bad', text: 'Owners of the reissue report the plastic cracking.', edition: 'current reissue', sources: [u('a.example.com'), u('b.example.org'), u('c.example.net')] }],
  recalls: [{ found: false, text: 'No recall found for either edition.', edition: 'all', sources: [u('www.cpsc.gov', '/Recalls')] }],
  used_checks: [{ text: 'Check the trailer and the small parts are present.', edition: 'original', sources: [u('collectors.example.com')] }],
  instead: [], checked_on: new Date().toISOString().slice(0, 10),
});
const run = (v, file = 'clue.json') => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdicts-'));
  fs.writeFileSync(path.join(dir, file), JSON.stringify(v));
  const r = spawnSync('node', ['scripts/build-verdicts.mjs', '--check', dir], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true });
  return { code: r.status, out: r.stdout + r.stderr };
};
const set = (f) => { const v = good(); f(v); return v; };
let failed = 0;
const expect = (name, r, code, needle) => {
  const ok = r.code === code && (!needle || r.out.includes(needle));
  if (!ok) { failed++; console.error(`FAIL ${name}: exit ${r.code}, want ${code}${needle ? ` with "${needle}"` : ''}\n${r.out}`); }
};
expect('valid researched passes', run(good()), 0);
expect('two owner sources', run(set(v => v.owners_say[0].sources.pop())), 1, '3 independent');
expect('three sources, one site', run(set(v => v.owners_say[0].sources = [u('a.example.com', '/1'), u('www.a.example.com', '/2'), u('a.example.com', '/3')])), 1, '3 independent');
expect('amazon as owner source', run(set(v => v.owners_say[0].sources[0] = u('www.amazon.com', '/product-reviews/x'))), 1, 'Amazon');
expect('claim without edition', run(set(v => delete v.changed[0].edition)), 1, 'needs edition');
expect('claim without sources', run(set(v => delete v.changed[0].sources)), 1, 'needs sources');
expect('claim with empty sources', run(set(v => v.breaks = [{ text: 'It breaks.', edition: 'all', sources: [] }])), 1, 'needs sources');
expect('bad url source', run(set(v => v.changed[0].sources = [{ type: 'url', url: 'not a url' }])), 1, 'not a valid source');
expect('inspection source on researched', run(set(v => v.changed[0].sources = [{ type: 'inspection', on: '2026-12-01' }])), 1, 'tested verdicts only');
expect('week_test on researched', run(set(v => v.week_test = { kids: 1, ages: [6], days: 7, result: 'Fine.' })), 1, 'cannot have week_test');
expect('tested without week_test', run(set(v => v.level = 'tested')), 1, 'need week_test');
expect('researched without now_sources', run(set(v => delete v.now_sources)), 1, 'now_sources');
expect('unknown slug', run(good(), 'no-such-toy.json'), 1, 'no toy with slug');
expect('unknown instead', run(set(v => v.instead = ['no-such-toy'])), 1, 'instead');
expect('skip without instead', run(set(v => v.verdict = 'skip')), 1, 'needs at least one instead');
expect('bad verdict', run(set(v => v.verdict = 'maybe')), 1, 'verdict must be');
expect('bad level', run(set(v => v.level = 'guessed')), 1, 'level must be');
expect('first person', run(set(v => v.changed[0].text = 'We found the plastic is thinner.')), 1, 'first person');
expect('star rating', run(set(v => v.owners_say[0].text = 'Owners give it 4 stars for durability.')), 1, 'ratings');
expect('test claim', run(set(v => v.changed[0].text = 'After a week the plastic held up.')), 1, 'cannot claim testing');
expect('quoted text', run(set(v => v.owners_say[0].text = 'One owner said "it snapped in two days".')), 1, 'no quoted text');
expect('invented parent', run(set(v => v.owners_say[0].text = 'A mom reports the plastic cracking.')), 1, 'invented');
expect('future date', run(set(v => v.checked_on = '2999-01-01')), 1, 'checked_on');
const old = run(set(v => v.checked_on = '2020-01-01'));
expect('stale date warns but passes', old, 0, 'older than 6 months');
expect('draft status accepted in check mode', run(set(v => v.status = 'draft')), 0);
if (failed) { console.error(`${failed} check(s) failed`); process.exit(1); }
console.log('verdict checks ok');
