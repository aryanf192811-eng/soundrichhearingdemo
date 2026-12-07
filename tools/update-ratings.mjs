// Monthly: copy each Business Profile's rating and review count into site.json (shown on the home page).
//   npm run ratings -- --dwarka 4.9,190 --uttam 4.9,48      (add --dry-run to preview, --force to accept a big drop)
// Then: npm run build, commit, push. Deliberately manual: no Google API key or script ever touches the live site.
// The rating is shown as text only (no AggregateRating schema).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../src/data/site.json', import.meta.url));
const raw = readFileSync(file, 'utf8');
const site = JSON.parse(raw);
const g = site.googleRating;
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf('--' + n); return i < 0 ? null : args[i + 1]; };
const dry = args.includes('--dry-run'), force = args.includes('--force');

const found = {};
for (const name of ['dwarka', 'uttamNagar']) {
  const manual = flag(name === 'dwarka' ? 'dwarka' : 'uttam');
  if (!manual) { console.error('Usage: npm run ratings -- --dwarka 4.9,184 --uttam 4.9,45   (rating,count from each Business Profile)'); process.exit(1); }
  const [r, c] = manual.split(',').map(Number); found[name] = { rating: r, count: c };
}

const total = found.dwarka.count + found.uttamNagar.count;
const avg = (found.dwarka.rating * found.dwarka.count + found.uttamNagar.rating * found.uttamNagar.count) / total;
// show one decimal, rounded down so the site never overstates (4.96 -> 4.9)
const value = (Math.floor(avg * 10 + 1e-9) / 10).toFixed(1);
const prev = +g.count;
for (const n of ['dwarka', 'uttamNagar']) if (!(found[n].rating >= 1 && found[n].rating <= 5 && found[n].count > 0)) throw new Error('implausible numbers for ' + n);
if (!force && (total < prev * 0.9 || +value < 4.0)) throw new Error(`refusing: ${total} reviews / ${value} vs ${prev} stored (use --force if this is real)`);

const asOf = new Date().toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
console.log(`Dwarka ${found.dwarka.rating} (${found.dwarka.count}), Uttam Nagar ${found.uttamNagar.rating} (${found.uttamNagar.count}) -> site shows ${value} from ${total} reviews, ${asOf}`);
if (dry) process.exit(0);

// targeted text edits keep the rest of site.json (and its line endings) byte-identical
let out = raw;
const set = (re, val) => { if (!re.test(out)) throw new Error('site.json googleRating layout changed: ' + re); out = out.replace(re, `$1${val}$2`); };
set(/("googleRating"[\s\S]*?"value": ")[^"]*(")/, value);
set(/("googleRating"[\s\S]*?"count": ")[^"]*(")/, total);
set(/("googleRating"[\s\S]*?"asOf": ")[^"]*(")/, asOf);
set(/("dwarka": \{ "count": ")[^"]*(")/, found.dwarka.count);
set(/("uttamNagar": \{ "count": ")[^"]*(")/, found.uttamNagar.count);
writeFileSync(file, out);
console.log('site.json updated. Next: npm run build, commit, push.');
