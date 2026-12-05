import { chromium } from 'playwright';
import sharp from 'sharp';
// Visual QA: full-page screenshots tiled into columns. Usage: node tools/screenshots.mjs <width> <outDir> services/hearing-test/ about/ ...
const [,, width, out, ...paths] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +width, height: 900 } });
for (const path of paths) {
  await p.goto('http://localhost:8080/' + path.replace(/^\//, ''), { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    document.querySelectorAll('.reveal').forEach((e) => e.classList.add('revealed'));
    document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; });
    document.querySelectorAll('main > section, footer').forEach((s) => { s.style.contentVisibility = 'visible'; });
    for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800));
  });
  const name = path.replace(/\//g, '_') || 'home';
  const buf = await p.screenshot({ fullPage: true, type: 'jpeg', quality: 70 });
  const m = await sharp(buf).metadata(); const h = 1800;
  const n = Math.ceil(m.height / h); const cols = Math.min(n, +width > 800 ? 3 : 6);
  for (let s = 0; s * cols < n; s++) {
    const comps = [];
    for (let k = 0; k < cols && s * cols + k < n; k++) { const i = s * cols + k; comps.push({ input: await sharp(buf).extract({ left: 0, top: i * h, width: m.width, height: Math.min(h, m.height - i * h) }).toBuffer(), left: k * (m.width + 12), top: 0 }); }
    await sharp({ create: { width: cols * (m.width + 12), height: h, channels: 3, background: '#777' } }).composite(comps).jpeg({ quality: 62 }).toFile(`${out}/${name}-${width}-${s}.jpg`);
  }
  console.log(path, m.height);
}
await b.close();
