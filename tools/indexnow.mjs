// IndexNow ping: tells Bing (and Yandex, Seznam, Naver) which URLs changed, so they recrawl within hours.
// Usage (after a deploy to the live domain):
//   node tools/indexnow.mjs                    all URLs in sitemap.xml
//   node tools/indexnow.mjs --since 2026-12-05 only URLs whose <lastmod> is on/after that date
//   node tools/indexnow.mjs --dry-run          print what would be sent
// Safety: it first checks that https://<site>/<key>.txt is live and matches, so it never pings for a
// domain that is not serving this site yet. Google does not use IndexNow: it reads sitemap.xml.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(readFileSync(join(ROOT, 'src/data/site.json'), 'utf8'));
const args = process.argv.slice(2);
const since = args.includes('--since') ? args[args.indexOf('--since') + 1] : '';
const dry = args.includes('--dry-run');
const key = site.indexNowKey;
if (!/^[a-f0-9]{32}$/.test(key || '')) throw new Error('site.json indexNowKey must be 32 hex characters');

const xml = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)]
  .filter(([, , mod]) => !since || mod >= since)
  .map(([, loc]) => loc);
if (!urls.length) { console.log('No URLs to submit.'); process.exit(0); }

const host = new URL(site.url).host;
const keyLocation = `${site.url}/${key}.txt`;
const body = { host, key, keyLocation, urlList: urls.slice(0, 10000) };
if (dry) { console.log(JSON.stringify(body, null, 2)); process.exit(0); }

const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : '')).catch(() => '');
if (live.trim() !== key) {
  console.error(`Key file not live at ${keyLocation}. Point the domain at Vercel and deploy first.`);
  process.exit(1);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log(`IndexNow: HTTP ${res.status} for ${body.urlList.length} URL(s)`);
if (res.status >= 300) process.exit(1);
