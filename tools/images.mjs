// Optimises source images into AVIF + WebP at several widths and writes
// src/data/images.json (dimensions per key) for the build's {{img}} helper.
// Usage: node tools/images.mjs   (skips outputs that already exist; --force to redo)
import sharp from 'sharp';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets/img');
const FORCE = process.argv.includes('--force');
const P = 'src/images-source/live-site/'; // photos from the live site
const D = 'src/images-source/demo/'; // photos and brand logos from the approved demo

// key: [source, widths[], optional crop {width,height} ratio as w/h]
// Photos marked (placeholder) are demo/stock images the owner will replace.
const IMAGES = {
  'clinic-reception': [D + 'office-1.png', [480, 800, 1200]],
  'clinic-reception-2': [D + 'office3.png', [480, 800, 1100]],
  'clinic-waiting': [D + 'office4.png', [480, 800, 1100]],
  'clinic-desk': [D + 'office5.png', [480, 800, 1100]],
  'audiometry-room': [D + 'office-2.png', [480, 800, 1200]],
  'consultation': [P + '1.webp', [480, 800, 1200]],
  'hearing-aid-fitting': [P + '2.webp', [480, 800, 1200]],
  'ear-examination': [P + 'audiologist.webp', [480, 800, 1200]],
  'hearing-aid-trial': [P + 'Hearing-Aid-Trials.webp', [400, 500]],
  'ric-hearing-aid': [P + 'intro-banner-top-more-750h-noshadow-1.webp', [800, 1400]],
  'hearing-aid-styles': [P + '2020_TH19-LandingPage-Lineup.webp', [570, 1140]],
  'tympanometry': [P + 'Tympanometry-Impedance-Audiometry.webp', [400, 612]],
  'oae-test': [P + 'Oto-Acoustic-Emissions-OAE.webp', [400, 600]],
  'bera-test': [P + 'Brain-Evoked-Response-Audiometry-BERA.webp', [373]],
  'cic-hearing-aid': [P + 'CIC-Hearing-Aid-.jpeg', [432, 865]],
  'starkey-evolv': [P + 'starkey-evolv-ai-1000-ric-hearing-aid.jpg', [480, 800]],
  'brand-signia': [D + 'signia.png', [244]],
  'brand-phonak': [D + 'phonak.png', [341]],
  'brand-oticon': [D + 'oticon.png', [180]],
  'brand-resound': [D + 'resound.png', [360]],
  'brand-widex': [D + 'widex.png', [315]],
  'brand-starkey': [D + 'starkey.png', [300]],
};

mkdirSync(OUT, { recursive: true });
const manifest = {};

for (const [key, [src, widths]] of Object.entries(IMAGES)) {
  const input = join(ROOT, src);
  const meta = await sharp(input).metadata();
  const usable = widths.filter((w) => w <= meta.width);
  if (!usable.length) usable.push(meta.width);
  const ratio = meta.height / meta.width;
  for (const w of usable) {
    for (const fmt of ['avif', 'webp']) {
      const file = join(OUT, `${key}-${w}.${fmt}`);
      if (existsSync(file) && !FORCE) continue;
      const img = sharp(input).resize({ width: w });
      await (fmt === 'avif' ? img.avif({ quality: 50, effort: 6 }) : img.webp({ quality: 74 })).toFile(file);
    }
  }
  const max = usable[usable.length - 1];
  manifest[key] = { widths: usable, width: max, height: Math.round(max * ratio) };
}

// Logo (PNG kept for crispness; WebP for size) and icons
const LOGO = join(ROOT, 'src/images-source/logo.png');
await sharp(LOGO).resize({ width: 200 }).webp({ quality: 88 }).toFile(join(OUT, 'logo-200.webp')); // header/footer (~100px wide, 2x)
await sharp(LOGO).resize({ width: 400 }).webp({ quality: 90 }).toFile(join(OUT, 'logo-400.webp'));
await sharp(LOGO).resize({ width: 400 }).png({ compressionLevel: 9, palette: true }).toFile(join(OUT, 'logo-400.png'));
await sharp(LOGO).resize({ width: 600 }).png({ compressionLevel: 9 }).toFile(join(OUT, 'logo-600.png'));
manifest.logo = { widths: [400], width: 400, height: Math.round(400 * 321 / 799) };

// Square icon: the ear + "S" mark is the left ~33% of the logo
const mark = await sharp(LOGO).extract({ left: 0, top: 0, width: 265, height: 321 }).toBuffer();
async function icon(size, pad, file) {
  const inner = await sharp(mark).resize({ height: size - pad * 2, width: size - pad * 2, fit: 'contain', background: '#ffffff' }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: inner, left: pad, top: pad }]).png().toFile(join(ROOT, 'assets/icons', file));
}
await icon(32, 1, 'favicon-32.png');
await icon(180, 18, 'apple-touch-icon.png');
await icon(192, 16, 'icon-192.png');
await icon(512, 48, 'icon-512.png');

// Social share image 1200x630: clinic photo with logo bar
const og = await sharp(join(ROOT, D + 'office-1.png')).resize(1200, 630, { fit: 'cover' }).toBuffer();
await sharp(og).jpeg({ quality: 78 }).toFile(join(OUT, 'og-default.jpg'));

writeFileSync(join(ROOT, 'src/data/images.json'), JSON.stringify(manifest, null, 2));
console.log(`images: ${Object.keys(manifest).length} keys written`);
