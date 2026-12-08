// Adds a small (R) trademark mark to the wordmark. Reads the untouched original, writes src/images-source/logo.png.
// Run: node tools/add-registered-mark.mjs  then  npm run images
import sharp from 'sharp';
const [cx, cy, d, color] = [766, 104, 36, '#008FC4']; // centre, diameter, the "oundrich" blue
const r = d / 2 - 1.8;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="799" height="321">
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="3.2"/>
<text x="${cx}" y="${cy + 8.6}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="23" fill="${color}">R</text></svg>`;
await sharp('src/images-source/logo-original-no-mark.png').composite([{ input: Buffer.from(svg) }]).png().toFile('src/images-source/logo.png');
console.log('logo.png updated');
