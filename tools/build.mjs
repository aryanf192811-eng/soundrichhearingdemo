// Soundrich Hearing static site builder. Zero dependencies.
// src/pages/**.html (content fragments with a <!--meta {json} --> header)
//   + src/partials + src/styles + src/data  ->  repo root (plain static HTML, deployable as-is).
// The repo root IS the website: index.html, page folders, assets/, robots.txt, sitemap.xml, llms.txt.
// Only files listed in tools/generated-files.json are ever deleted/overwritten, so sources are safe.
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, cpSync, rmSync, existsSync, rmdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { legacyRedirects } from './redirects.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
// BUILD_OUT lets parallel workers build to a scratch folder without touching the live root
const OUT = process.env.BUILD_OUT || ROOT;
const MANIFEST = join(OUT, 'tools/generated-files.json');
// Top-level names pages may never use (they hold sources, tooling or assets)
const RESERVED = new Set(['src', 'tools', 'docs', 'research', 'design-system', 'assets', 'node_modules', 'reports', 'lp-src']);
const site = JSON.parse(readFileSync(join(SRC, 'data/site.json'), 'utf8'));
if (site.leadWebhook && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(site.leadWebhook)) throw new Error("site.json leadWebhook must be a Google Apps Script web app URL: https://script.google.com/macros/s/<id>/exec");
// Local testing only: SR_GTM_ID=GTM-TEST npm run build renders the consent banner without editing site.json
if (process.env.SR_GTM_ID) site.gtmId = process.env.SR_GTM_ID;
// the only inline script on the site; its hash is allowed in the Content-Security-Policy
// 'cv' turns on content-visibility for long pages; left off when the URL has a #fragment so jump links land correctly
const INLINE_JS = "document.documentElement.className=location.hash?'js':'js cv'";
const images = JSON.parse(readFileSync(join(SRC, 'data/images.json'), 'utf8'));
const SOURCES = JSON.parse(readFileSync(join(SRC, 'data/sources.json'), 'utf8'));
// A page's "sources" keys -> source objects (unknown keys warn)
const pageSources = (page) => (page.sources || []).map((k) => SOURCES[k] || (warnings.push(`unknown source "${k}" on ${page.path}`), null)).filter(Boolean);
function sourcesSection(page) {
  const list = pageSources(page);
  if (!list.length) return '';
  return `<section class="section section--tight sources" aria-labelledby="src-h"><div class="container container--narrow"><h2 id="src-h" class="sources-title">Sources</h2><p class="sources-note">This page is general information, checked against these references. It does not replace advice from your audiologist or ENT doctor.</p><ol class="sources-list">${list.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a> <span>${esc(x.publisher)}${x.year ? ', ' + esc(x.year) : ''}</span></li>`).join('')}</ol></div></section>`;
}
const PHONE = site.phone.display.replace(/ /g, ' '); // HTML: non-breaking spaces so the number never wraps (llms.txt keeps plain spaces)
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const warnings = [];

// ---------------------------------------------------------------- navigation
const NAV = [
  { label: 'Hearing Aids', href: '/hearing-aids/', children: [
    ['Types of hearing aids', '/hearing-aids/'],
    ['Hearing aid brands', '/hearing-aids/brands/'],
    ['Signia', '/hearing-aids/brands/signia/'],
    ['Phonak', '/hearing-aids/brands/phonak/'],
    ['Oticon', '/hearing-aids/brands/oticon/'],
    ['ReSound', '/hearing-aids/brands/resound/'],
    ['Widex', '/hearing-aids/brands/widex/'],
    ['Starkey', '/hearing-aids/brands/starkey/'],
    ['Invisible hearing aids', '/hearing-aids/invisible/'],
    ['Rechargeable and Bluetooth', '/hearing-aids/rechargeable-bluetooth/'],
    ['Hearing aids for seniors', '/hearing-aids/seniors/'],
    ['Phonak vs Signia', '/hearing-aids/brands/phonak-vs-signia/'],
    ['Signia vs Oticon', '/hearing-aids/brands/signia-vs-oticon/'],
    ['Oticon vs Phonak', '/hearing-aids/brands/oticon-vs-phonak/'],
  ] },
  { label: 'Hearing Loss', href: '/hearing-loss/', children: [
    ['Hearing loss guide', '/hearing-loss/'],
    ['Signs and symptoms', '/hearing-loss/symptoms/'],
    ['Sudden hearing loss', '/hearing-loss/sudden-hearing-loss/'],
    ['Hearing loss in children', '/hearing-loss/children/'],
    ['Noise-induced hearing loss', '/hearing-loss/noise-induced/'],
    ['Tinnitus', '/tinnitus/'],
    ['Online hearing self-check', '/hearing-test-online/'],
  ] },
  { label: 'Services', href: '/services/', children: [
    ['All services', '/services/'],
    ['Hearing test', '/services/hearing-test/'],
    ['Online hearing self-check', '/hearing-test-online/'],
    ['Hearing aid trial', '/services/hearing-aid-trial/'],
    ['Hearing aid fitting', '/services/hearing-aid-fitting/'],
    ['Home visit', '/services/home-visit/'],
    ['Hearing aid repair', '/services/hearing-aid-repair/'],
    ['Second opinion', '/services/hearing-aid-second-opinion/'],
    ['PTA test', '/services/pta-test/'],
    ['Tympanometry', '/services/tympanometry/'],
    ['BERA test', '/services/bera-test/'],
    ['OAE newborn screening', '/services/oae-test/'],
  ] },
  { label: 'Price', href: '/hearing-aid-price/', children: [
    ['Hearing aid price list', '/hearing-aid-price/'],
    ['Hearing aids on EMI', '/hearing-aid-price/emi/'],
    ['कीमत हिंदी में', '/hi/hearing-aid-price/'],
  ] },
  { label: 'Govt. Schemes', href: '/government-schemes/', children: [
    ['Government Scheme Assistance', '/government-schemes/'],
    ['CGHS Hearing Aid Assistance', '/cghs-hearing-aid/'],
    ['DGEHS Hearing Aid Assistance', '/dgehs-hearing-aid/'],
    ['NDMC Hearing Aid Assistance', '/ndmc-hearing-aid/'],
  ] },
  { label: 'Centres', href: '/clinics/', children: [
    ['All centres', '/clinics/'],
    ['Dwarka', '/clinics/dwarka/'],
    ['Uttam Nagar', '/clinics/uttam-nagar/'],
    ['Noida', '/clinics/noida/'],
    ['Varanasi', '/clinics/varanasi/'],
    ['Ahmedabad', '/clinics/ahmedabad/'],
    ['Patna', '/clinics/patna/'],
    ['Areas we serve', '/areas/'],
  ] },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/', children: [
    ['About us', '/about/'],
    ['FAQs', '/faq/'],
    ['Contact', '/contact/'],
    ['Book appointment', '/book-appointment/'],
  ] },
];
const FOOTER_COLS = [
  ['Hearing Aids', [['Types of hearing aids', '/hearing-aids/'], ['Hearing aid price', '/hearing-aid-price/'], ['Hearing aid brands', '/hearing-aids/brands/'], ['Signia', '/hearing-aids/brands/signia/'], ['Phonak', '/hearing-aids/brands/phonak/'], ['Oticon', '/hearing-aids/brands/oticon/']]],
  ['Services', [['Hearing test', '/services/hearing-test/'], ['Hearing aid trial', '/services/hearing-aid-trial/'], ['Hearing aid fitting', '/services/hearing-aid-fitting/'], ['Home visit', '/services/home-visit/'], ['Hearing aid repair', '/services/hearing-aid-repair/'], ['Second opinion', '/services/hearing-aid-second-opinion/'], ['BERA test', '/services/bera-test/'], ['OAE newborn screening', '/services/oae-test/'], ['All services', '/services/', ['Government schemes', '/government-schemes/'], ['CGHS', '/cghs-hearing-aid/'], ['DGEHS', '/dgehs-hearing-aid/'], ['NDMC', '/ndmc-hearing-aid/']]]],
  ['Hearing Loss', [['Hearing loss guide', '/hearing-loss/'], ['Symptoms', '/hearing-loss/symptoms/'], ['Sudden hearing loss', '/hearing-loss/sudden-hearing-loss/'], ['Children', '/hearing-loss/children/'], ['Tinnitus', '/tinnitus/'], ['Online self-check', '/hearing-test-online/']]],
  ['Centres', [['All centres', '/clinics/'], ['Dwarka', '/clinics/dwarka/'], ['Uttam Nagar', '/clinics/uttam-nagar/'], ['Noida', '/clinics/noida/'], ['Varanasi', '/clinics/varanasi/'], ['Patna', '/clinics/patna/'], ['Ahmedabad', '/clinics/ahmedabad/'], ['Areas we serve', '/areas/']]],
  ['Company', [['About us', '/about/'], ['FAQs', '/faq/'], ['Blog', '/blog/'], ['Contact', '/contact/'], ['Book appointment', '/book-appointment/'], ['Privacy policy', '/privacy-policy/'], ['Terms of use', '/terms/']]],
];

// --------------------------------------------------------------------- icons
const ICONS = {
  alert: '<path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>',
  battery: '<path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4zM11 20v-5.5H9L13 7v5.5h2L11 20z"/>',
  bluetooth: '<path d="M17.71 7.71 12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29 4.3-4.29zM13 5.83l1.88 1.88L13 9.59V5.83zm1.88 10.46L13 18.17v-3.76l1.88 1.88z"/>',
  child: '<path d="M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-.29.02-.58.05-.86 2.36-1.05 4.23-2.98 5.21-5.37C11.07 8.33 14.05 10 17.42 10c.78 0 1.53-.09 2.25-.26.21.71.33 1.47.33 2.26 0 4.41-3.59 8-8 8z"/>',
  medical: '<path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>',
  tv: '<path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>',
  chat: '<path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/>',
  noise: '<path d="M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V6h-2v12zm4-8v4h2v-4h-2z"/>',
  wrench: '<path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>',
  globe: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>',
  phone: '<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/>',
  whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/>',
  mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
  clock: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>',
  check: '<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
  arrow: '<path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>',
  star: '<path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
  menu: '<path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/>',
  close: '<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',
  calendar: '<path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1h-2zm3 18H5V8h14v11z"/>',
  shield: '<path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>',
  home: '<path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>',
  ear: '<path d="M17 20c-.29 0-.56-.06-.76-.15-.71-.37-1.21-.88-1.71-2.38-.51-1.56-1.47-2.29-2.39-3-.79-.61-1.61-1.24-2.32-2.53C9.29 10.98 9 9.93 9 9c0-2.8 2.2-5 5-5s5 2.2 5 5h2c0-3.93-3.07-7-7-7S7 5.07 7 9c0 1.26.38 2.65 1.07 3.9.91 1.65 1.98 2.48 2.85 3.15.81.62 1.39 1.07 1.71 2.05.6 1.82 1.37 2.84 2.73 3.55A3.999 3.999 0 0 0 21 18h-2c0 1.1-.9 2-2 2zM7.64 2.64 6.22 1.22A10.96 10.96 0 0 0 3 9c0 3.04 1.23 5.79 3.22 7.78l1.41-1.41A8.95 8.95 0 0 1 5 9c0-2.49 1.01-4.74 2.64-6.36zM11.5 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-5 0z"/>',
  chevron: '<path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/>',
  wallet: '<path d="M21 18v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1h-9a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h9zm-9-2h10V8H12v8zm4-2.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',
};
const icon = (name, cls = 'i') => ICONS[name]
  ? `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`
  : (warnings.push(`unknown icon "${name}"`), '');

// ------------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => site.url + p;
const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

function picture(key, alt, opts = '') {
  const m = images[key];
  if (!m) { warnings.push(`missing image "${key}"`); return ''; }
  const o = Object.fromEntries(opts.split(/,(?=\s*[a-z]+(?:=|,|$))/).filter(Boolean).map((x) => { const i = x.indexOf('='); return i < 0 ? [x.trim(), true] : [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }));
  const sizes = o.sizes || '(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw';
  const srcset = (fmt) => m.widths.map((w) => `/assets/img/${key}-${w}.${fmt} ${w}w`).join(', ');
  // eager: load at normal priority (hero photos on phones sit below the fold); lcp: also fetchpriority=high
  const eager = o.eager === true || o.eager === 'true' || !!o.lcp;
  const cls = o.class ? ` class="${o.class}"` : '';
  return `<picture><source type="image/avif" srcset="${srcset('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${srcset('webp')}" sizes="${sizes}"><img src="/assets/img/${key}-${m.widths[m.widths.length - 1]}.webp" alt="${esc(alt)}" width="${m.width}" height="${m.height}"${cls} ${o.lcp ? 'fetchpriority="high"' : eager ? 'loading="eager"' : 'loading="lazy"'} decoding="async"></picture>`;
}

// Clinic cards (demo .clinic-card design), generated from site.json so addresses never drift.
// Photos are decorative placeholders (alt="") until the owner supplies real centre photos.
function clinicCards(ids) {
  const want = ids ? ids.split(',').map((x) => x.trim()) : null;
  const card = (c, i, main) => `<li class="clinic-card reveal${i % 3 ? ' reveal-d' + (i % 3) : ''}"><div class="cc-img-wrap">${picture(c.image, '', 'sizes=(min-width: 992px) 360px, 92vw')}<div class="cc-badge${main ? '' : ' cc-badge--tieup'}">${main ? 'Main Centre' : 'Tie-up Centre'}</div></div><div class="cc-body"><h3 class="cc-title">${c.name}</h3><p class="cc-region">${main ? 'Delhi NCR' : c.region}</p><p class="cc-addr">${c.address}</p><a class="cc-cta" href="${c.mapsUrl}" target="_blank" rel="noopener">Get Directions<span class="sr-only"> to ${c.name} (opens Google Maps)</span> →</a></div></li>`;
  if (want) for (const id of want) if (![...site.contactClinics, ...site.tieUpCentres].some((c) => c.id === id)) warnings.push(`unknown centre id "${id}"`);
  if (want) { const all = [...site.contactClinics.map((c) => [c, true]), ...site.tieUpCentres.map((c) => [c, false])]; return `<ul class="locations-grid">${want.map((id) => all.find(([c]) => c.id === id)).filter(Boolean).map(([c, main], i) => card(c, i, main)).join('')}</ul>`; }
  return `<ul class="locations-grid">${site.contactClinics.map((c, i) => card(c, i, true)).join('')}${site.tieUpCentres.map((c, i) => card(c, i + 2, false)).join('')}</ul>`;
}

function renderFaq(faq) {
  if (!faq?.length) return '';
  return `<div class="faq-list">${faq.map((f) => `<details class="faq-item"><summary><h3 class="faq-q">${f.q}</h3>${icon('chevron', 'faq-chev')}</summary><div class="faq-a">${f.a.startsWith('<') ? f.a : `<p>${f.a}</p>`}</div></details>`).join('')}</div>`;
}

const stripTags = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// Token expansion inside page content and partials.
let formCounter = 0;
function expand(html, page) {
  let prev;
  // partial includes (may nest)
  do {
    prev = html;
    html = html.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => {
      const id = 'f' + (++formCounter); // one id per include, shared by all its fields
      return readFileSync(join(SRC, 'partials', n + '.html'), 'utf8').replace(/\{\{formId\}\}/g, id);
    });
  } while (html !== prev);
  return html
    // {{if-leads}}…{{else}}…{{/if-leads}}: wording that depends on whether form leads are saved to the clinic's sheet
    .replace(/\{\{if-leads\}\}([\s\S]*?)\{\{else\}\}([\s\S]*?)\{\{\/if-leads\}\}/g, (_, on, off) => (site.leadWebhook ? on : off))
    .replace(/\{\{img\s+([\w-]+)\|([^|}]*)(?:\|([^}]*))?\}\}/g, (_, k, alt, o) => picture(k, alt, o || ''))
    .replace(/\{\{icon\s+([\w-]+)(?:\s+([\w-]+))?\}\}/g, (_, n, c) => icon(n, c || 'i'))
    .replace(/\{\{wa(?::([^}]+))?\}\}/g, (_, t) => esc(waLink(t || `Hello Soundrich Hearing, I'd like to book a free hearing test. (Page: ${page.title})`)))
    .replace(/\{\{tel\}\}/g, `tel:${site.phone.e164}`)
    .replace(/\{\{phone\}\}/g, PHONE)
    .replace(/\{\{email\}\}/g, site.email)
    .replace(/\{\{hours\}\}/g, site.hours.display)
    .replace(/\{\{test-duration\}\}/g, site.testDuration)
    .replace(/\{\{clinic-cards(?:\s+([\w,-]+))?\}\}/g, (_, ids) => clinicCards(ids))
    .replace(/\{\{blog-cards(?:\s+(\d+))?\}\}/g, (_, n) => blogCards(n ? +n : Infinity))
    .replace(/\{\{blog-featured\}\}/g, () => blogFeatured())
    .replace(/\{\{blog-topics\}\}/g, () => blogTopics())
    .replace(/\{\{year\}\}/g, String(new Date().getFullYear()))
    // {{faq}} renders every question; {{faq 0-5}} renders a slice, for pages that group questions under several headings
    .replace(/\{\{faq(?:\s+(\d+)-(\d+))?\}\}/g, (_, a, b) => { page._faqPlaced = true; return renderFaq(a ? page.faq.slice(+a, +b) : page.faq); })
    .replace(/\{\{updated\}\}/g, () => {
      const r = site.reviewer; page._reviewed = !!r;
      const who = r ? `<a href="/about/#team">${esc(r.prefix + ' ' + r.name)}</a>` : '';
      return page.lang === 'hi-IN'
        ? `<p class="byline">${icon('calendar')} अपडेट: <time datetime="${page.updated}">${new Date(page.updated + 'T00:00:00').toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · ${r ? `समीक्षा: ${who}, ऑडियोलॉजिस्ट (RCI रजि. ${esc(r.rci)})` : 'Soundrich Hearing क्लिनिकल टीम की जानकारी'}</p>`
        : `<p class="byline">${icon('calendar')} Updated <time datetime="${page.updated}">${fmtDate(page.updated)}</time> · ${r ? `Reviewed by ${who}, Audiologist (RCI Reg. ${esc(r.rci)})` : 'Information from the Soundrich Hearing clinical team'}</p>`;
    })
    .replace(/\{\{site\.([\w.]+)\}\}/g, (_, p) => { const v = get(site, p); if (v == null) warnings.push(`${page.path}: unknown {{site.${p}}}`); return esc(Array.isArray(v) ? v.slice(0, -1).join(', ') + ' and ' + v.at(-1) : v ?? ''); });
}
// Blog: every page with meta "article": true is a post (meta "icon", "section", "cardText", "published").
// {{blog-cards N}} = newest N posts; {{blog-featured}} = the post with meta "featured": true (else the newest) as a wide card;
// {{blog-topics}} = topic chips plus one section of cards per "section", in TOPIC_ORDER.
const TOPIC_ORDER = ['Hearing aids', 'Buying a hearing aid', 'Living with hearing aids', 'Hearing aid care', 'Hearing loss', 'Hearing tests', 'Family and carers'];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const blogPosts = () => pages.filter((p) => p.article).sort((a, b) => (b.published || b.updated).localeCompare(a.published || a.updated) || a.path.localeCompare(b.path));
const readMins = (p) => Math.max(2, Math.round(((p._src || '') + ' ' + (p.faq || []).map((f) => f.q + ' ' + f.a).join(' ')).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>|\{\{[^}]*\}\}/g, ' ').split(/\s+/).filter(Boolean).length / 200));
const postMeta = (p) => `<p class="post-meta">${icon('calendar', 'i')}<time datetime="${p.published || p.updated}">${fmtDate(p.published || p.updated)}</time> · ${readMins(p)} min read</p>`;
const postCard = (p, cls = '') => `<li${cls ? ` class="${cls}"` : ''}><a class="card card--hover post-card" href="${p.path}"><span class="icon-chip">${icon(p.icon || 'ear', 'i')}</span><p class="card-tag">${esc(p.section || 'Guide')}</p><h3>${esc(p.crumb)}</h3><p>${esc(p.cardText || p.description)}</p>${postMeta(p)}<span class="link-arrow">Read the guide ${icon('arrow', 'i')}</span></a></li>`;
function blogCards(limit = Infinity) {
  return `<ul class="grid-3">${blogPosts().slice(0, limit).map((p) => postCard(p)).join('')}</ul>`;
}
function blogFeatured() {
  const posts = blogPosts(); const p = posts.find((x) => x.featured) || posts[0];
  return p ? `<ul class="post-featured">${postCard(p, 'is-featured')}</ul>` : '';
}
function blogTopics() {
  const posts = blogPosts();
  const topics = [...new Set(posts.map((p) => p.section || 'Guide'))].sort((a, b) => ((TOPIC_ORDER.indexOf(a) + 1) || 99) - ((TOPIC_ORDER.indexOf(b) + 1) || 99));
  const chips = `<nav class="topic-chips" aria-label="Blog topics"><ul>${topics.map((t) => `<li><a href="#topic-${slug(t)}">${esc(t)} <span>${posts.filter((p) => (p.section || 'Guide') === t).length}</span></a></li>`).join('')}</ul></nav>`;
  const sections = topics.map((t) => `<div class="topic-block" id="topic-${slug(t)}"><h3 class="topic-title">${esc(t)}</h3><ul class="grid-3">${posts.filter((p) => (p.section || 'Guide') === t).map((p) => postCard(p)).join('')}</ul></div>`).join('');
  return chips + sections;
}
// Key-facts strip: meta "facts": [[icon, value, label], ...] renders as glass tiles at the bottom
// of the page hero (inside its first </section>), so every page shows them in the same place.
function withFacts(page) {
  const src = page._src;
  if (!page.facts?.length) return src;
  const strip = `<div class="container"><ul class="fact-strip">${page.facts.map(([ic, v, l]) =>
    `<li><span class="fact-ico">{{icon ${ic}}}</span><span><strong>${v}</strong><span class="fact-label">${l}</span></span></li>`).join('')}</ul></div>\n`;
  const i = src.indexOf('</section>');
  if (!/class="page-hero/.test(src.slice(0, i))) { warnings.push(`${page.path}: "facts" needs a page-hero section first`); return src; }
  return src.slice(0, i) + strip + src.slice(i);
}
const fmtDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// -------------------------------------------------------------------- schema
const ORG_ID = abs('/#organization');
// The audiologist who reviews page content (site.reviewer). Pages that print the {{updated}} byline name them and
// carry reviewedBy in schema; only name, role, qualification and RCI registration are published.
const REVIEWER_ID = abs('/about/#reviewer');
const reviewerNode = () => {
  const r = site.reviewer;
  return {
    '@type': 'Person', '@id': REVIEWER_ID, name: r.name, honorificPrefix: r.prefix, jobTitle: r.jobTitle,
    worksFor: { '@id': ORG_ID }, url: abs('/about/#team'), knowsAbout: ['Audiology', 'Hearing aids', 'Hearing tests', 'Speech-language pathology'],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: r.qualification, credentialCategory: 'degree' },
      { '@type': 'EducationalOccupationalCredential', name: `RCI registration, ${r.rciCategory}`, credentialCategory: 'license',
        identifier: r.rci, recognizedBy: { '@type': 'GovernmentOrganization', name: 'Rehabilitation Council of India', url: 'https://www.rehabcouncil.nic.in/' } },
    ],
  };
};
const clinicId = (c) => abs(`/clinics/${c.id}/#clinic`);
const orgNode = () => ({
  '@type': 'MedicalOrganization', '@id': ORG_ID, name: site.name, legalName: site.legalName, url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/assets/img/logo-600.png'), width: 600, height: 241 },
  image: abs('/assets/img/og-default.jpg'), email: site.email, telephone: site.phone.e164, sameAs: [...site.sameAs, ...site.contactClinics.map((c) => c.gbpUrl).filter(Boolean)],
  medicalSpecialty: 'Otolaryngologic',
  contactPoint: [{ '@type': 'ContactPoint', telephone: site.phone.e164, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['en', 'hi'] }],
  brand: site.brands.map((b) => ({ '@type': 'Brand', name: b })),
  department: site.contactClinics.map((c) => ({ '@id': clinicId(c) })),
  areaServed: ['Delhi NCR', 'Noida', 'Varanasi', 'Ahmedabad', 'Patna'].map((n) => ({ '@type': 'Place', name: n })),
});
// One MedicalClinic per main centre (tie-up centres are partners, shown on the page but not claimed as ours)
const clinicNodes = () => site.contactClinics.map((c) => ({
  '@type': 'MedicalClinic', '@id': clinicId(c), name: `${site.name} – ${c.name}`, url: abs(`/clinics/${c.id}/`),
  parentOrganization: { '@id': ORG_ID }, image: abs('/assets/img/og-default.jpg'), telephone: site.phone.e164, email: site.email,
  priceRange: '₹₹', currenciesAccepted: 'INR', paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, EMI',
  address: { '@type': 'PostalAddress', streetAddress: c.street, addressLocality: c.locality === c.city ? c.city : `${c.locality}, ${c.city}`, addressRegion: c.region, postalCode: c.postalCode, addressCountry: 'IN' },
  geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lng },
  hasMap: c.mapsUrl, ...(c.gbpUrl ? { sameAs: [c.gbpUrl] } : {}),
  openingHoursSpecification: site.hours.spec.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  medicalSpecialty: 'Otolaryngologic',
  availableService: ['Pure Tone Audiometry', 'Tympanometry', 'Otoacoustic Emissions test', 'BERA test', 'ASSR test', 'Hearing aid trial', 'Hearing aid fitting', 'Home visit'].map((n) => ({ '@type': 'MedicalProcedure', name: n })),
}));

function schemaFor(page) {
  const url = abs(page.path);
  const crumbs = [['Home', '/'], ...(page.breadcrumb || []), ...(page.path === '/' ? [] : [[page.crumb, page.path]])];
  const graph = [
    orgNode(),
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, inLanguage: site.lang, publisher: { '@id': ORG_ID } },
    {
      '@type': page.type || 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.description,
      isPartOf: { '@id': abs('/#website') }, about: { '@id': ORG_ID }, inLanguage: page.lang || site.lang,
      dateModified: page.updated, ...(page.published ? { datePublished: page.published } : {}),
      primaryImageOfPage: { '@type': 'ImageObject', url: abs('/assets/img/' + (page.ogImage || 'og-default.jpg')) },
      ...(crumbs.length > 1 ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
      ...(pageSources(page).length ? { citation: pageSources(page).map((x) => ({ '@type': 'CreativeWork', name: x.name, url: x.url, publisher: { '@type': 'Organization', name: x.publisher }, ...(x.year ? { datePublished: x.year } : {}) })) } : {}),
      ...(page.type === 'MedicalWebPage' ? { lastReviewed: page.updated, audience: { '@type': 'PeopleAudience', audienceType: 'Patients' } } : {}),
      ...(page._reviewed && site.reviewer ? { reviewedBy: { '@id': REVIEWER_ID } } : {}),
    },
  ];
  if (page._reviewed && site.reviewer) graph.push(reviewerNode());
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) });
  if (page.clinic === true) graph.push(...clinicNodes());
  else if (page.clinic) graph.push(...clinicNodes().filter((n) => n['@id'] === abs(`/clinics/${page.clinic}/#clinic`)));
  if (page.faq?.length) graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: stripTags(f.q), acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })) });
  if (page.article) graph.push({
    '@type': 'BlogPosting', '@id': url + '#article', headline: page.ogTitle || page.title, description: page.description,
    datePublished: page.published || page.updated, dateModified: page.updated, inLanguage: site.lang,
    author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, mainEntityOfPage: { '@id': url + '#webpage' },
    image: abs('/assets/img/' + (page.ogImage || 'og-default.jpg')), ...(page.section ? { articleSection: page.section } : {}),
  });
  for (const s of page.schema || []) graph.push(s);
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// -------------------------------------------------------------------- layout
// Header, footer and layout reproduce the demo's markup (research/design-reference/soundrichhearingdemo-ORIGINAL-DEMO/index.html)
// so 01-demo.css styles them exactly as designed.
const SOCIAL = JSON.parse(readFileSync(join(SRC, 'data/social-icons.json'), 'utf8'));
const svgRaw = (d, cls = '') => `<svg viewBox="0 0 24 24"${cls ? ` class="${cls}"` : ''} aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const waDefault = (page) => waLink(`Hello Soundrich Hearing, I'd like to book a free hearing test. (Page: ${page.title})`);

function lpHeader() {
  return `<header class="site-header lp-header">
<nav class="navbar" aria-label="Main">
<div class="nav-inner">
<a href="/" class="logo"><img src="/assets/img/logo-200.webp" alt="${site.name} home" class="logo-img" width="200" height="80"></a>
<a href="tel:${site.phone.e164}" class="nav-btn lp-call" data-track="call">${icon('phone', '')}<span>Call ${PHONE}</span></a>
</div>
</nav>
</header>`;
}

const cookieLink = () => (site.gtmId ? '<button type="button" class="link-btn" data-consent-open>Cookie settings</button>' : '');

function consentBanner() {
  if (!site.gtmId) return '';
  return `<section class="consent" id="consent" aria-label="Cookie choices" hidden>
<p>We use cookies to measure calls, WhatsApp chats and bookings from our ads, so we can improve this website. No cookies are set for this unless you agree. <a href="/privacy-policy/#cookies">Privacy policy</a></p>
<div class="consent-btns"><button type="button" class="btn btn--sm consent-no" data-consent="essential">Only essential</button><button type="button" class="btn btn--sm" data-consent="all">Accept</button></div>
</section>`;
}

function header(page) {
  if (page.layout === 'lp') return lpHeader();
  const cur = (href) => (page.path === href ? ' aria-current="page"' : '');
  const items = NAV.map((n) => n.children
    ? `<li class="has-drop"><a href="${n.href}"${cur(n.href)}>${n.label}</a><div class="dropdown">${n.children.map(([l, h]) => `<a href="${h}"${cur(h)}>${l}</a>`).join('')}</div></li>`
    : `<li><a href="${n.href}"${cur(n.href)}>${n.label}</a></li>`).join('');
  return `<header class="site-header">
<div class="topbar">
<div class="topbar-inner">
<div class="topbar-contacts">
<a href="mailto:${site.email}">${icon('mail', '')}${site.email}</a>
<a href="tel:${site.phone.e164}" data-track="call">${icon('phone', '')}${PHONE}</a>
</div>
<div class="topbar-right">
<div class="topbar-hours">${icon('clock', '')}${site.hours.display}</div>
<a href="/clinics/" class="topbar-cta">Find a Clinic</a>
</div>
</div>
</div>
<nav class="navbar" aria-label="Main">
<div class="nav-inner">
<a href="/" class="logo"${page.path === '/' ? ' aria-current="page"' : ''}><img src="/assets/img/logo-200.webp" alt="${site.name} home" class="logo-img" width="200" height="80"></a>
<ul class="nav-links">
<li><a href="/"${cur('/')}>Home</a></li>
${items}
</ul>
<a href="/book-appointment/" class="nav-btn" data-book>Book Appointment</a>
<button class="hamburger" id="hamburgerBtn" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menu"><span></span><span></span><span></span></button>
</div>
</nav>
</header>
<div class="mobile-menu" id="mobileMenu">
<div class="mm-section-title">Menu</div>
<a href="/">Home</a>
<a href="/hearing-aids/">Hearing Aids</a>
<a href="/hearing-aids/brands/">Hearing Aid Brands</a>
<a href="/hearing-aid-price/">Hearing Aid Price</a>
<a href="/services/">Our Services</a>
<a href="/government-schemes/">Govt. Schemes</a>
<a href="/services/hearing-test/">Hearing Test</a>
<a href="/blog/">Hearing Care Blog</a>
<a href="/about/">About Soundrich</a>
<a href="/contact/">Contact &amp; Clinics</a>
<a href="/book-appointment/" class="mm-cta" data-book>Book Free Consultation</a>
<div class="mm-contact">
<div class="mm-section-title">Contact Support</div>
<a href="tel:${site.phone.e164}" data-track="call">${PHONE}</a>
<a href="${esc(waDefault(page))}" target="_blank" rel="noopener">WhatsApp us</a>
<a href="mailto:${site.email}">${site.email}</a>
</div>
</div>`;
}

function breadcrumbs(page) {
  if (page.path === '/' || page.hideCrumbs) return '';
  const crumbs = [['Home', '/'], ...(page.breadcrumb || [])];
  return `<nav class="crumbs container" aria-label="Breadcrumb"><ol>${crumbs.map(([n, p]) => `<li><a href="${p}">${n}</a></li>`).join('')}<li aria-current="page">${page.crumb}</li></ol></nav>`;
}

function footer(page) {
  if (page.layout === 'lp') return `<footer class="lp-footer">
<div class="footer-bottom">
<p>${site.name} · ${site.mainClinic.street}, ${site.mainClinic.locality}, ${site.mainClinic.city} – ${site.mainClinic.postalCode} · <a href="tel:${site.phone.e164}" data-track="call">${PHONE}</a> · ${site.hours.display}</p>
<div class="footer-legal"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a>${cookieLink()}</div>
</div>
</footer>`;
  const soc = [['Facebook', site.sameAs.find((u) => u.includes('facebook')), SOCIAL.facebook], ['Instagram', site.sameAs.find((u) => u.includes('instagram')), SOCIAL.instagram], ['LinkedIn', site.sameAs.find((u) => u.includes('linkedin')), SOCIAL.linkedin], ['Google Maps', site.googleMapsProfile, ICONS.pin.match(/d="([^"]+)"/)[1]]];
  return `<footer>
<div class="footer-grid">
<div class="footer-col footer-brand">
<a href="/" class="footer-logo"><img src="/assets/img/logo-200.webp" alt="${site.name}" class="footer-logo-img" width="200" height="80" loading="lazy"></a>
<p>${site.name} provides hearing tests, hearing aid trials and fittings, home visits and lifelong after-sales support, with hearing aids from ${site.brands.join(', ')}.</p>
<div class="footer-social">${soc.map(([n, u, d]) => `<a href="${u}" class="soc-btn" target="_blank" rel="noopener" aria-label="${n}">${svgRaw(d)}</a>`).join('')}</div>
</div>
${FOOTER_COLS.map(([h, links]) => `<details class="footer-col footer-acc" open><summary><h2 class="footer-h">${h}</h2></summary><ul>${links.map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ul></details>`).join('')}
<div class="footer-col footer-contact-col">
<h2 class="footer-h">Contact</h2>
<div class="footer-contact-items">
<div class="fci"><div class="fci-icon">${icon('pin', '')}</div><div class="fci-body"><span class="fci-val">${site.mainClinic.street}, ${site.mainClinic.locality}, ${site.mainClinic.city} – ${site.mainClinic.postalCode}</span></div></div>
<div class="fci"><div class="fci-icon">${icon('phone', '')}</div><div class="fci-body"><span class="fci-val"><a href="tel:${site.phone.e164}" data-track="call">${PHONE}</a></span></div></div>
<div class="fci"><div class="fci-icon">${icon('clock', '')}</div><div class="fci-body"><span class="fci-val">${site.hours.display}</span></div></div>
<div class="fci"><a href="/clinics/" class="btn-ghost-white footer-clinics-btn">View All Clinics</a></div>
</div>
</div>
</div>
<div class="footer-bottom">
<p>&copy; ${new Date().getFullYear()} ${site.legalName}. All rights reserved.</p>
<div class="footer-legal"><a href="/terms/">Terms &amp; Conditions</a><a href="/privacy-policy/">Privacy Policy</a>${cookieLink()}</div>
</div>
</footer>`;
}

function floatAndBar(page) {
  return `<aside aria-label="WhatsApp chat"><a href="${esc(waDefault(page))}" class="wa-float" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">${icon('whatsapp', '')}</a></aside>
<nav class="action-bar" aria-label="Quick contact">
<a href="tel:${site.phone.e164}" data-track="call">${icon('phone', '')}<span>Call</span></a>
<a href="${esc(waDefault(page))}" target="_blank" rel="noopener">${icon('whatsapp', '')}<span>WhatsApp</span></a>
<a href="/book-appointment/" data-book>${icon('calendar', '')}<span>Book</span></a>
</nav>`;
}

// Language versions: a page lists "alternates": {"en-IN": "/path/"}; the build adds the reverse link
// to the other page, and every page in a set links to all versions plus x-default (the English page).
function hreflangLinks(page) {
  if (!page.alternates) return '';
  const set = { [page.lang || site.lang]: page.path, ...page.alternates };
  const xDefault = set[site.lang] || page.path;
  return Object.entries(set).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}">
`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(xDefault)}">
`;
}

function layout(page, body) {
  const url = abs(page.path);
  const ogImg = abs('/assets/img/' + (page.ogImage || 'og-default.jpg'));
  return `<!DOCTYPE html>
<html lang="${page.lang || site.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${hreflangLinks(page)}${page.path === '/' && site.verification?.google ? `<meta name="google-site-verification" content="${esc(site.verification.google)}">
` : ''}${page.path === '/' && site.verification?.bing ? `<meta name="msvalidate.01" content="${esc(site.verification.bing)}">
` : ''}<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
<meta name="theme-color" content="#064e5a">
<meta property="og:type" content="${page.path === '/' ? 'website' : 'article'}">
<meta property="og:locale" content="${(page.lang || site.lang) === 'hi-IN' ? 'hi_IN' : 'en_IN'}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImg}">
<link rel="icon" href="/assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/dm-sans-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/dm-serif-display.woff2" as="font" type="font/woff2" crossorigin>
${/<h1[^>]*>(?:(?!<\/h1>)[\s\S])*<em>/.test(body) ? '<link rel="preload" href="/assets/fonts/dm-serif-display-italic.woff2" as="font" type="font/woff2" crossorigin>\n' : ''}<!--INLINE_CSS-->
<script>${INLINE_JS}</script>
<script type="application/ld+json">${schemaFor(page)}</script>
<script src="/assets/js/main.js" defer></script>
</head>
<body data-wa="${site.whatsapp}"${page.bodyClass ? ` class="${page.bodyClass}"` : ''}${site.gtmId ? ` data-gtm="${site.gtmId}"` : ''}${site.leadWebhook ? ` data-lead="${site.leadWebhook}"` : ''}>
<a class="skip-link" href="#main">Skip to main content</a>
${header(page)}
<main id="main" tabindex="-1">
${breadcrumbs(page)}
${body}
${page.faq?.length && !page._faqPlaced ? `<section class="faq" aria-labelledby="faq-h"><div class="container container--narrow"><h2 id="faq-h" class="section-title">Frequently Asked Questions</h2>${renderFaq(page.faq)}</div></section>` : ''}
${sourcesSection(page)}
${page.ctaBand === false ? '' : expand('{{> cta-band}}', page)}
</main>
${footer(page)}
${floatAndBar(page)}
${expand('{{> booking-dialog}}', page)}
${consentBanner()}
</body>
</html>
`;
}

function preloadTag(key) {
  const m = images[key];
  if (!m) return '';
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${m.widths.map((w) => `/assets/img/${key}-${w}.avif ${w}w`).join(', ')}" imagesizes="(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw" fetchpriority="high">`;
}

// --------------------------------------------------------------------- build
function walk(dir) {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
}

// Remove only what the previous build generated (pages that were renamed/deleted disappear too)
const generated = [];
function emit(rel, content) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  generated.push(rel.split(sep).join('/'));
}
if (existsSync(MANIFEST)) {
  for (const rel of JSON.parse(readFileSync(MANIFEST, 'utf8'))) {
    if (RESERVED.has(rel.split('/')[0])) continue; // never touch sources
    rmSync(join(OUT, rel), { force: true });
    // prune now-empty page folders
    let dir = dirname(join(OUT, rel));
    while (dir.startsWith(OUT) && dir !== OUT) { try { rmdirSync(dir); } catch { break; } dir = dirname(dir); }
  }
}
mkdirSync(OUT, { recursive: true });
if (OUT !== ROOT) cpSync(join(ROOT, 'assets'), join(OUT, 'assets'), { recursive: true });

// CSS: demo design (01) + invisible fixes (02) + inner-page components (03), minified
const css = readdirSync(join(SRC, 'styles')).filter((f) => /^\d\d-.*\.css$/.test(f)).sort()
  .map((f) => readFileSync(join(SRC, 'styles', f), 'utf8')).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}')
  .replace(/(\d)\s*(and|or)\s*\(/g, '$1 $2 (').replace(/\)and\(/g, ') and (').trim();

// Per-page CSS: keep only rules whose classes/ids occur in that page, then inline it.
// No render-blocking request, and far less style work on low-end phones.
// Classes added at runtime by main.js / the inline <head> script must be listed here.
const DYNAMIC_CLASSES = ['js', 'no-js', 'open', 'revealed', 'scrolled', 'anim'];
function splitTop(str, sep) { // split on sep at paren depth 0
  const out = []; let depth = 0, start = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '(') depth++; else if (c === ')') depth--;
    else if (c === sep && depth === 0) { out.push(str.slice(start, i)); start = i + 1; }
  }
  out.push(str.slice(start));
  return out;
}
function parseBlocks(src) { // -> [{prelude, body}] at one nesting level
  const blocks = []; let i = 0;
  while (i < src.length) {
    const open = src.indexOf('{', i);
    if (open < 0) break;
    let depth = 1, j = open + 1;
    while (j < src.length && depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
    blocks.push({ prelude: src.slice(i, open).trim(), body: src.slice(open + 1, j - 1) });
    i = j;
  }
  return blocks;
}
function purgeCss(src, used) {
  const keepSel = (sel) => {
    const s = sel.replace(/::?[\w-]+(\((?:[^()]|\([^()]*\))*\))?/g, ''); // drop pseudo-classes/elements and their arguments
    for (const [, c] of s.matchAll(/\.([\w-]+)/g)) if (!used.classes.has(c)) return false;
    for (const [, id] of s.matchAll(/#([\w-]+)/g)) if (!used.ids.has(id)) return false;
    return true;
  };
  let out = '';
  for (const { prelude, body } of parseBlocks(src)) {
    if (prelude.startsWith('@media') || prelude.startsWith('@supports')) {
      const inner = purgeCss(body, used);
      if (inner) out += `${prelude}{${inner}}`;
    } else if (prelude.startsWith('@')) {
      out += `${prelude}{${body}}`; // @font-face, @keyframes, etc.
    } else {
      const sels = splitTop(prelude, ',').filter(keepSel);
      if (sels.length) out += `${sels.join(',')}{${body}}`;
    }
  }
  return out;
}
function usedTokens(html) {
  const classes = new Set(DYNAMIC_CLASSES), ids = new Set();
  for (const [, v] of html.matchAll(/\sclass="([^"]*)"/g)) v.split(/\s+/).forEach((c) => c && classes.add(c));
  for (const [, v] of html.matchAll(/\sid="([^"]*)"/g)) ids.add(v);
  return { classes, ids };
}
let cssBytes = 0;

const pages = [];
for (const file of walk(join(SRC, 'pages'))) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!m) { warnings.push(`${file}: missing <!--meta --> header`); continue; }
  let meta;
  try { meta = JSON.parse(m[1]); } catch (e) { throw new Error(`${file}: bad meta JSON: ${e.message}`); }
  const rel = relative(join(SRC, 'pages'), file).split(sep).join('/');
  const path = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? '/' + rel.slice(0, -'index.html'.length) : '/' + rel;
  const page = { updated: BUILD_DATE, ...meta, path, crumb: meta.crumb || meta.title, _src: raw.slice(m[0].length), _file: rel };
  // campaign landing pages: always noindex, minimal chrome, one goal
  if (path.startsWith('/lp/')) Object.assign(page, { noindex: true, layout: 'lp', hideCrumbs: true });
  if (page.faq) page.faq = page.faq.map((f) => ({ q: expand(f.q, page), a: expand(f.a, page) }));
  if (page.title.length > 60) warnings.push(`${path}: title ${page.title.length} chars (>60)`);
  if (page.description.length > 160) warnings.push(`${path}: description ${page.description.length} chars (>160)`);
  pages.push(page);
}

// Responsive tables: give every body cell a data-label from its column header, so that on
// phones CSS can show each row as a labelled card instead of a clipped horizontal scroller.
function labelTables(html) {
  return html.replace(/<table class="table[^"]*">[\s\S]*?<\/table>/g, (table) => {
    const head = table.match(/<thead>([\s\S]*?)<\/thead>/);
    if (!head) return table;
    const labels = [...head[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim());
    return table.replace(/<tbody>([\s\S]*?)<\/tbody>/, (tb) => tb.replace(/<tr>([\s\S]*?)<\/tr>/g, (row) => {
      let col = 0;
      return row.replace(/<(td|th)((?:\s[^>]*)?)>/g, (m, tag, attrs) => {
        const label = labels[col] || '';
        col += +((attrs.match(/colspan="(\d+)"/) || [])[1] || 1);
        return /data-label=/.test(attrs) ? m : `<${tag}${attrs} data-label="${label}">`;
      });
    }));
  });
}
// Cache-busting: every /assets/ URL gets ?v=<first 8 hex chars of the file's SHA-1>
const assetHash = new Map();
function versionAssets(html) {
  return html.replace(/(["'(\s,])(\/assets\/[^"'\s?#),]+)/g, (m, pre, url) => {
    const file = join(ROOT, url);
    if (!existsSync(file)) return m;
    if (!assetHash.has(url)) assetHash.set(url, createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8));
    return `${pre}${url}?v=${assetHash.get(url)}`;
  });
}

const paths = new Set(pages.map((p) => p.path));
for (const page of pages) {
  for (const [l, target] of Object.entries(page.alternates || {})) {
    const other = pages.find((p) => p.path === target);
    if (!other) { warnings.push(`${page.path}: alternate ${l} -> ${target} is not a page`); continue; }
    other.alternates = { ...(other.alternates || {}), [page.lang || site.lang]: page.path };
  }
}
for (const page of pages) {
  const body = labelTables(expand(withFacts(page), page));
  let html = layout(page, body);
  const pageCss = purgeCss(css, usedTokens(html));
  cssBytes = Math.max(cssBytes, pageCss.length);
  html = html.replace('<!--INLINE_CSS-->', `<style>${pageCss}</style>`);
  // checks: one h1, internal links resolve
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) warnings.push(`${page.path}: ${h1s} <h1> elements`);
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (/\.(css|js|png|webp|avif|jpg|woff2|webmanifest|xml|txt)$/.test(href)) continue;
    if (!paths.has(href)) warnings.push(`${page.path}: link to missing page ${href}`);
  }
  for (const [, t] of html.matchAll(/\{\{([^}]*)\}\}/g)) warnings.push(`${page.path}: unexpanded token {{${t}}}`);
  // every local asset referenced (src, srcset, preload imagesrcset, href) must exist
  for (const [, v] of html.matchAll(/(?:src|srcset|imagesrcset|href)="([^"]+)"/g)) {
    for (const u of v.split(',').map((x) => x.trim().split(' ')[0])) {
      if (!u.startsWith('/assets/')) continue;
      if (!existsSync(join(ROOT, u.split(/[?#]/)[0]))) warnings.push(`${page.path}: missing asset ${u}`);
    }
  }
  html = versionAssets(html);
  if (RESERVED.has(page.path.split('/')[1])) { warnings.push(`${page.path}: path collides with a reserved root folder`); continue; }
  emit(page.path.endsWith('/') ? page.path.slice(1) + 'index.html' : page.path.slice(1), html);
}

// vercel.json: production config (the site is served by Vercel on the company domain)
const legacy = JSON.parse(readFileSync(join(SRC, 'data/legacy-urls.json'), 'utf8'));
const redirects = legacyRedirects(legacy, paths);
const sec = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Content-Security-Policy', value: csp() },
];
// Content-Security-Policy: scripts only from this site plus the one inline line that sets the "js" class
// (allowed by hash). Google tag domains are added only when a GTM container is configured.
function csp() {
  const inline = `'sha256-${createHash('sha256').update(INLINE_JS).digest('base64')}'`;
  const g = site.gtmId ? {
    script: ' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com https://connect.facebook.net',
    connect: ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://pagead2.googlesyndication.com https://www.facebook.com',
    img: ' https:',
    frame: " frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com;",
  } : { script: '', connect: '', img: '', frame: " frame-src 'none';" };
  // the clinic's lead sheet (Google Apps Script web app) is allowed only when site.leadWebhook is set
  const lead = site.leadWebhook ? ' https://script.google.com https://script.googleusercontent.com' : '';
  return `default-src 'self'; script-src 'self' ${inline}${g.script}; style-src 'self' 'unsafe-inline'; img-src 'self' data:${g.img}; font-src 'self'; connect-src 'self'${g.connect}${lead};${g.frame} object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests`;
}
emit('vercel.json', JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json',
  trailingSlash: true,
  headers: [
    { source: '/(.*)', headers: sec },
    // No noindex on the vercel.app host (owner, 2026-12-07): clients audit the preview, so it must score SEO 100.
    // Every page's canonical points at the real domain, so search engines consolidate there.
    // asset URLs carry ?v=<content hash> (see versionAssets), so they can be cached for a year
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(robots.txt|sitemap.xml|llms.txt|site.webmanifest)', headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }] },
  ],
  redirects: [
    { source: '/:path*', has: [{ type: 'host', value: `www.${new URL(site.url).host}` }], destination: `${site.url}/:path*`, statusCode: 301 },
    ...redirects,
  ],
}, null, 2) + '\n');
for (const r of redirects) if (!paths.has(r.destination)) warnings.push(`redirect ${r.source} -> missing page ${r.destination}`);
if (redirects.length > 1900) warnings.push(`${redirects.length} redirects: close to Vercel's 2,048-route limit`);

// sitemap.xml
const indexable = pages.filter((p) => !p.noindex && p.path !== '/404.html').sort((a, b) => a.path.localeCompare(b.path));
emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`);

// robots.txt: search engines and AI answer engines explicitly welcome
const bots = ['Googlebot', 'Bingbot', 'Google-Extended', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Applebot', 'Applebot-Extended', 'DuckDuckBot', 'Amazonbot', 'meta-externalagent'];
// IndexNow (Bing, Yandex, Seznam, Naver): the key file must sit at the site root; tools/indexnow.mjs pings the URLs
if (/^[a-f0-9]{32}$/.test(site.indexNowKey || '')) emit(`${site.indexNowKey}.txt`, site.indexNowKey);

emit('robots.txt', `${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /
Disallow: /lp/

Sitemap: ${abs('/sitemap.xml')}
`);

// llms.txt: concise, factual site summary for AI answer engines
const group = (prefix) => indexable.filter((p) => p.path.startsWith(prefix));
const line = (p) => `- [${p.crumb}](${abs(p.path)}): ${p.description}`;
emit('llms.txt', `# ${site.name}

> ${site.legalName} is a hearing care provider in Delhi NCR, India, offering a free basic hearing test, specialised tests (PTA, tympanometry, OAE, and charged BERA and ASSR tests), hearing aid trials and fittings, free home visits and lifelong after-sales support. Brands: ${site.brands.join(', ')}. Digital hearing aids start from ${site.priceFrom} per ear, with EMI options.

## Key facts
- Phone / WhatsApp: ${site.phone.display}
- Email: ${site.email}
- Main centres: ${site.contactClinics.map((c) => `${c.name}: ${c.address}`).join('; ')}
- Tie-up centres: ${site.tieUpCentres.map((c) => `${c.name}: ${c.address}`).join('; ')}
- Hours (all centres): ${site.hours.display}
- A hearing test takes ${site.testDuration}
- Free basic hearing test, free 7-day hearing aid trial, free home visits anywhere in Delhi NCR; BERA and ASSR tests are charged
- Hearing aids bought elsewhere (any major brand) are serviced too
${site.reviewer ? `- Health content reviewed by ${site.reviewer.prefix} ${site.reviewer.name}, ${site.reviewer.jobTitle}, ${site.reviewer.qualification}, RCI CRR No. ${site.reviewer.rci}` : ""}
- Book: ${abs('/book-appointment/')}

## Hearing aids
${[...group('/hearing-aids/'), ...group('/hearing-aid-price/')].map(line).join('\n')}

## Services
${[...group('/services/'), ...group('/hearing-test-online/')].map(line).join('\n')}

## Hearing loss and tinnitus
${[...group('/hearing-loss/'), ...group('/tinnitus/')].map(line).join('\n')}

## Guides
${group('/blog/').map(line).join('\n')}

## Centres
${group('/clinics/').map(line).join('\n')}

## About
${indexable.filter((p) => ['/', '/about/', '/contact/', '/book-appointment/'].includes(p.path)).map(line).join('\n')}
`);

// web manifest
emit('site.webmanifest', JSON.stringify({ name: site.name, short_name: 'Soundrich', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#0a6875', icons: [{ src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));

mkdirSync(dirname(MANIFEST), { recursive: true });
writeFileSync(MANIFEST, JSON.stringify(generated.sort(), null, 2) + '\n');
console.log(`built ${pages.length} pages -> ${OUT === ROOT ? 'repo root' : OUT} (full CSS ${(css.length / 1024).toFixed(0)} KB; largest inlined page CSS ${(cssBytes / 1024).toFixed(0)} KB)`);
if (warnings.length) { console.log(`\n${warnings.length} warning(s):`); for (const w of [...new Set(warnings)]) console.log('  - ' + w); process.exitCode = 1; }
