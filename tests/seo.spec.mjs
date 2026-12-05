// Static SEO / AEO checks on the generated HTML (no browser needed).
import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const generated = JSON.parse(readFileSync(join(ROOT, 'tools/generated-files.json'), 'utf8'));
const files = (Array.isArray(generated) ? generated : generated.files || []).filter((f) => f.endsWith('index.html') || f === '404.html');
const pages = files.map((f) => {
  const html = readFileSync(join(ROOT, f), 'utf8');
  const path = '/' + f.replace(/index\.html$/, '').replace(/\\/g, '/');
  return { f, path, html };
});
const sitemap = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
const get = (html, re) => (html.match(re) || [])[1];

test.describe.configure({ mode: 'parallel' });

test('every page: title, description, canonical, h1, schema', () => {
  const titles = new Map(), descs = new Map(), problems = [];
  for (const { f, path, html } of pages) {
    if (f === '404.html') continue;
    const title = get(html, /<title>([^<]*)<\/title>/);
    const desc = get(html, /<meta name="description" content="([^"]*)"/);
    const canonical = get(html, /<link rel="canonical" href="([^"]*)"/);
    const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
    const decode = (s) => (s || '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');
    if (!title || [...decode(title)].length > 60) problems.push(`${path}: title length ${[...decode(title)].length}`);
    if (!desc || [...decode(desc)].length > 155) problems.push(`${path}: description length ${[...decode(desc)].length}`);
    if (!noindex) {
      if (titles.has(title)) problems.push(`${path}: duplicate title with ${titles.get(title)}`); titles.set(title, path);
      if (descs.has(desc)) problems.push(`${path}: duplicate description with ${descs.get(desc)}`); descs.set(desc, path);
      if (canonical !== 'https://soundrichhearing.com' + path) problems.push(`${path}: canonical ${canonical}`);
      if (!sitemap.includes(`<loc>https://soundrichhearing.com${path}</loc>`)) problems.push(`${path}: missing from sitemap`);
    } else if (sitemap.includes(`<loc>https://soundrichhearing.com${path}</loc>`)) problems.push(`${path}: noindex page in sitemap`);
    for (const m of html.matchAll(/<meta property="og:(url|image)" content="([^"]*)"/g)) if (!m[2].startsWith('https://')) problems.push(`${path}: og:${m[1]} not absolute`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) problems.push(`${path}: ${h1} h1`);
    // heading levels never skip downwards inside main (h2 -> h4)
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    let prev = 1; for (const m of main.matchAll(/<h([1-6])[\s>]/g)) { const l = +m[1]; if (l > prev + 1) { problems.push(`${path}: heading jumps h${prev} to h${l}`); break; } prev = l; }
    // JSON-LD parses, has a breadcrumb (except home), FAQPage only with a visible FAQ of the same size
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    let graph = []; try { for (const b of blocks) { const j = JSON.parse(b); graph.push(...(j['@graph'] || [j])); } } catch (e) { problems.push(`${path}: invalid JSON-LD ${e.message}`); }
    const types = graph.flatMap((n) => [].concat(n['@type']));
    if (path !== '/' && !types.includes('BreadcrumbList')) problems.push(`${path}: no BreadcrumbList`);
    const faqNode = graph.find((n) => [].concat(n['@type']).includes('FAQPage'));
    const visibleQs = (main.match(/class="faq-item/g) || []).length;
    if (faqNode && faqNode.mainEntity.length !== visibleQs) problems.push(`${path}: FAQPage has ${faqNode.mainEntity.length} questions, page shows ${visibleQs}`);
    if (!faqNode && visibleQs) problems.push(`${path}: visible FAQ without FAQPage schema`);
    if (!noindex && !/dateModified/.test(blocks.join(''))) problems.push(`${path}: no dateModified`);
  }
  expect(problems).toEqual([]);
});

test('hreflang links are reciprocal', () => {
  const problems = [];
  for (const { path, html } of pages) {
    for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/soundrichhearing\.com([^"]*)"/g)) {
      const other = pages.find((p) => p.path === m[2]);
      if (!other) { problems.push(`${path}: hreflang ${m[1]} to missing ${m[2]}`); continue; }
      if (!other.html.includes(`href="https://soundrichhearing.com${path}"`)) problems.push(`${path} -> ${m[2]} not reciprocal`);
    }
  }
  expect(problems).toEqual([]);
});

test('robots, llms.txt and sitemap are consistent', () => {
  const robots = readFileSync(join(ROOT, 'robots.txt'), 'utf8');
  for (const bot of ['OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot']) expect(robots).toContain(bot);
  expect(robots).toContain('Sitemap: https://soundrichhearing.com/sitemap.xml');
  expect(existsSync(join(ROOT, 'llms.txt'))).toBe(true);
  expect((sitemap.match(/<lastmod>/g) || []).length).toBe((sitemap.match(/<loc>/g) || []).length);
});
