// Lighthouse every page in sitemap.xml against a base URL (local server or a deployment).
// Usage: node tools/lighthouse-all.mjs [baseUrl] [mobile|desktop] [cpuSlowdown]
//   node tools/lighthouse-all.mjs https://soundrichhearingdemo.vercel.app mobile 2
// This laptop's CPU is slower than Lighthouse's reference device, so mobile runs default to
// cpuSlowdownMultiplier 2 (see docs/HANDOFF.md). Report: reports/lighthouse-all.json + a table on stdout.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const [base = 'http://localhost:8080', mode = 'mobile', cpu = mode === 'mobile' ? '2' : '1'] = process.argv.slice(2);
const site = JSON.parse(readFileSync(join(ROOT, 'src/data/site.json'), 'utf8')).url;
const paths = [...readFileSync(join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(site, ''));
mkdirSync(join(ROOT, 'reports'), { recursive: true });
const tmp = join(ROOT, 'reports', 'lh-tmp.json');
// Lighthouse 13 + the system Chrome sometimes fails to record traces (NO_NAVSTART); use Playwright's Chromium
const { chromium } = await import('playwright');
process.env.CHROME_PATH ||= chromium.executablePath();
const results = [];
for (const p of paths) {
  const args = ['lighthouse', base + p, '--quiet', '--output=json', `--output-path=${tmp}`, '--chrome-flags=--headless=new',
    `--throttling.cpuSlowdownMultiplier=${cpu}`];
  if (mode === 'desktop') args.push('--preset=desktop');
  spawnSync('npx', args, { cwd: ROOT, shell: true, stdio: 'ignore' });
  let r;
  try { r = JSON.parse(readFileSync(tmp, 'utf8')); } catch { results.push({ path: p, error: 'no report' }); continue; }
  if (r.runtimeError) { results.push({ path: p, error: r.runtimeError.code }); console.log(`${p.padEnd(42)} ERROR ${r.runtimeError.code}`); continue; }
  const s = Object.fromEntries(Object.values(r.categories).map((c) => [c.id, Math.round(c.score * 100)]));
  const fails = Object.values(r.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual' && a.scoreDisplayMode !== 'notApplicable').map((a) => a.id);
  const m = r.audits; const num = (id) => m[id]?.numericValue ?? NaN;
  results.push({ path: p, ...s, lcp: Math.round(num('largest-contentful-paint')), tbt: Math.round(num('total-blocking-time')), cls: +num('cumulative-layout-shift').toFixed(3), fails });
  const x = results.at(-1);
  console.log(`${p.padEnd(42)} P${x.performance} A${x.accessibility} BP${x['best-practices']} SEO${x.seo}  LCP ${x.lcp}ms TBT ${x.tbt}ms CLS ${x.cls}${fails.length ? '  ! ' + fails.join(',') : ''}`);
}
rmSync(tmp, { force: true });
writeFileSync(join(ROOT, 'reports', `lighthouse-all-${mode}.json`), JSON.stringify({ base, mode, cpu, date: new Date().toISOString(), results }, null, 2));
const bad = results.filter((x) => x.error || ['performance', 'accessibility', 'best-practices', 'seo'].some((k) => x[k] < 100));
console.log(`\n${results.length - bad.length}/${results.length} pages at 100/100/100/100`);
