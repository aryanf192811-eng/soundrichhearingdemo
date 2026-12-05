// Design consistency audit at phone width. Run with the local server up:
//   node tools/audit-design.mjs [width]
// Reports clipped text, tiny text, small tap targets, content left edges, and the
// distinct card styles in use, so inconsistencies show up as data, not opinions.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const width = +(process.argv[2] || 390);
const xml = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const paths = [...xml.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]).concat(['/lp/hearing-aids/', '/lp/free-hearing-test/', '/lp/home-visit/']);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width, height: 840 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const styles = new Map(); const edges = new Map(); const issues = [];

for (const path of paths) {
  await p.goto('http://localhost:8080' + path);
  const r = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth, out = { issues: [], styles: [], edges: [] };
    const inScroller = (e) => { let q = e.parentElement; while (q) { const o = getComputedStyle(q).overflowX; if ((o === 'auto' || o === 'scroll') && q.scrollWidth > q.clientWidth) return true; q = q.parentElement; } return false; };
    const visible = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !e.closest('[hidden], dialog:not([open]), .mobile-menu:not(.open), details:not([open]) > :not(summary)'); };
    // 1. clipped text inside boxes
    for (const e of document.querySelectorAll('main *, footer *')) {
      if (!visible(e) || inScroller(e)) continue;
      const cs = getComputedStyle(e);
      if ((cs.overflowX === 'hidden' || cs.overflow === 'hidden' || cs.textOverflow === 'ellipsis') && e.scrollWidth > e.clientWidth + 2 && e.textContent.trim() && !e.matches('.brand-ticker, .brand-ticker *, picture, img, .hero-rings, .hero-rings *'))
        out.issues.push(`clipped: ${e.tagName.toLowerCase()}.${[...e.classList].join('.')} (${e.scrollWidth}>${e.clientWidth})`);
      // 2. tiny text
      if (e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(cs.fontSize) < 12)
        out.issues.push(`tiny text ${cs.fontSize}: ${e.tagName.toLowerCase()}.${[...e.classList].join('.')} "${e.textContent.trim().slice(0, 30)}"`);
      // 3. text running past the screen
      const rc = e.getBoundingClientRect();
      if (rc.right > vw + 1 && e.textContent.trim()) out.issues.push(`past right edge: ${e.tagName.toLowerCase()}.${[...e.classList].join('.')}`);
    }
    // 4. tap targets (standalone links and buttons)
    for (const e of document.querySelectorAll('main a, main button, main summary, .action-bar a, footer summary')) {
      if (!visible(e) || inScroller(e)) continue;
      if (e.closest('p, li > span, td, .answer, .checklist, .note, .breadcrumbs, .byline') && !e.matches('.btn, [class*="btn"]')) continue;
      const rc = e.getBoundingClientRect();
      if (rc.height < 40 && rc.width < 300) out.issues.push(`small tap target ${Math.round(rc.width)}x${Math.round(rc.height)}: ${e.tagName.toLowerCase()}.${[...e.classList].join('.')} "${e.textContent.trim().slice(0, 24)}"`);
    }
    // 5. card styles
    for (const e of document.querySelectorAll('.card, .clinic-card, .pcv2, .test-card, .svc-card, .faq-item, .answer, .table-wrap, .brand-box, .step, .inline-cta, .alert, .consult-form')) {
      if (!visible(e)) continue; const cs = getComputedStyle(e);
      out.styles.push(`${[...e.classList].filter((c) => !/^reveal/.test(c)).join('.')} | r ${cs.borderTopLeftRadius} | pad ${cs.paddingTop} ${cs.paddingLeft} | border ${cs.borderTopWidth} ${cs.borderTopColor} | shadow ${cs.boxShadow.slice(0, 40)}`);
    }
    // 6. content left edges of section heads and first boxes
    for (const e of document.querySelectorAll('main .section-head, main .section-header, main h2, main .answer')) {
      if (!visible(e)) continue; out.edges.push(Math.round(e.getBoundingClientRect().left));
    }
    return out;
  });
  for (const i of new Set(r.issues)) issues.push(`${path}  ${i}`);
  for (const s of r.styles) styles.set(s, (styles.get(s) || 0) + 1);
  for (const x of r.edges) edges.set(x, (edges.get(x) || []).concat(path));
}
await b.close();
console.log(`\n=== ISSUES (${issues.length}) at ${width}px`); const grouped = new Map();
for (const i of issues) { const k = i.split('  ')[1].replace(/\d+x\d+/, 'WxH').replace(/\(\d+>\d+\)/, ''); grouped.set(k, (grouped.get(k) || []).concat(i.split('  ')[0])); }
for (const [k, v] of [...grouped].sort((a, b) => b[1].length - a[1].length)) console.log(`${v.length}x  ${k}   e.g. ${[...new Set(v)].slice(0, 3).join(' ')}`);
console.log('\n=== CONTENT LEFT EDGES (px: count)'); for (const [x, v] of [...edges].sort((a, b) => a[0] - b[0])) console.log(`${x}: ${v.length}  e.g. ${[...new Set(v)].slice(0, 3).join(' ')}`);
console.log('\n=== CARD STYLES (count)'); for (const [s, n] of [...styles].sort((a, b) => b[1] - a[1])) console.log(`${n}\t${s}`);
