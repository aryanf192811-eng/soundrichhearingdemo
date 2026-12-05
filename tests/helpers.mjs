import { readFileSync } from 'node:fs';

const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const allHeaders = vercel.headers.find((h) => h.source === '/(.*)' && !h.has).headers;
// upgrade-insecure-requests is dropped locally: the test server is plain http
export const CSP = allHeaders.find((h) => h.key === 'Content-Security-Policy').value.replace(/;\s*upgrade-insecure-requests/, '');
export const PHONE = '919811224051';

/** All indexable URLs from the sitemap, plus the campaign landing pages and a 404. */
export function sitePaths() {
  const xml = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
  const paths = [...xml.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  return [...paths, '/lp/hearing-aids/', '/lp/free-hearing-test/', '/lp/home-visit/'];
}

/**
 * Stub the clinic lead sheet, serve HTML with the production Content-Security-Policy, collect console errors,
 * page errors and CSP violations, and stub window.open to record WhatsApp URLs.
 */
const posted = new WeakMap();
/** Lead-sheet posts the page made (bodies). The real sheet is never called from tests. */
export const leadPosts = (page) => posted.get(page) || [];

export async function prepare(page) {
  const errors = [];
  const leads = [];
  posted.set(page, leads);
  await page.route('https://script.google.com/**', (route) => { leads.push(route.request().postData()); route.fulfill({ status: 200, body: 'ok' }); });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('http://localhost:8080/**', async (route) => {
    try {
      const res = await route.fetch();
      const type = res.headers()['content-type'] || '';
      if (!type.includes('text/html')) return await route.fulfill({ response: res });
      await route.fulfill({ response: res, headers: { ...res.headers(), 'content-security-policy': CSP } });
    } catch { /* page closed mid-request (e.g. a skipped test) */ }
  });
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => { window.__opened.push(String(url)); return { opener: 1 }; };
    document.addEventListener('securitypolicyviolation', (e) => console.error('CSP violation: ' + e.violatedDirective + ' ' + e.blockedURI));
  });
  return errors;
}
