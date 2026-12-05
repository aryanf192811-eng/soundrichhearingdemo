// Subsets the web fonts to the characters the site actually uses (smaller files = faster first paint).
// Sources come from the @fontsource npm packages; output goes to assets/fonts/.
// Needs Python with fonttools + brotli:  python -m pip install --user fonttools brotli
// Run after content changes that add new characters:  node tools/subset-fonts.mjs
import { readFileSync, writeFileSync, mkdtempSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FONTS = [
  ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', 'dm-sans-var.woff2'],
  ['@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2', 'dm-serif-display.woff2'],
  ['@fontsource/dm-serif-display/files/dm-serif-display-latin-400-italic.woff2', 'dm-serif-display-italic.woff2'],
];

// Every character in the generated pages, plus all of printable ASCII so new copy rarely needs a re-run
const chars = new Set();
for (let c = 0x20; c <= 0x7e; c++) chars.add(c);
for (const c of '–—‘’“”…·•→←×₹™®©°½') chars.add(c.codePointAt(0));
const pages = JSON.parse(readFileSync(join(ROOT, 'tools/generated-files.json'), 'utf8')).filter((f) => f.endsWith('.html'));
for (const p of pages) {
  const text = readFileSync(join(ROOT, p), 'utf8')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
  for (const ch of text) { const cp = ch.codePointAt(0); if (cp >= 0x20 && cp < 0x3000) chars.add(cp); }
}
const unicodes = [...chars].sort((a, b) => a - b).map((c) => 'U+' + c.toString(16).toUpperCase().padStart(4, '0')).join(',');
const work = mkdtempSync(join(tmpdir(), 'fonts-'));
const listFile = join(work, 'unicodes.txt');
writeFileSync(listFile, unicodes);

for (const [src, out] of FONTS) {
  const input = join(ROOT, 'node_modules', src);
  const output = join(ROOT, 'assets/fonts', out);
  const r = spawnSync('python', ['-m', 'fontTools.subset', input, `--unicodes-file=${listFile}`, '--flavor=woff2',
    `--output-file=${output}`, '--layout-features=kern,liga,calt,ccmp,locl,mark,mkmk', '--no-hinting', '--desubroutinize'],
  { cwd: work, stdio: 'inherit' });
  if (r.status !== 0) { console.error(`subset failed for ${src}`); process.exit(1); }
  console.log(`${out}: ${(statSync(input).size / 1024).toFixed(1)} KB -> ${(statSync(output).size / 1024).toFixed(1)} KB`);
}
console.log(`${chars.size} characters kept`);
