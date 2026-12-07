// Refreshes the Google rating shown on the home page (site.json -> googleRating) from the two Business Profiles.
//   GOOGLE_PLACES_API_KEY=... node tools/update-ratings.mjs          read both profiles from the Places API
//   node tools/update-ratings.mjs --dwarka 4.9,190 --uttam 4.9,48    type the numbers from Business Profile (no key needed)
//   add --dry-run to preview. Then: npm run build, commit, push (the GitHub Action in tools/ratings-workflow.yml does all of this monthly).
// The site stays static: numbers are written into site.json at build time, so there is no tracker, no API key in the
// browser and no effect on Lighthouse. The rating is shown as text only (no AggregateRating schema).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../src/data/site.json', import.meta.url));
const raw = readFileSync(file, 'utf8');
const site = JSON.parse(raw);
const g = site.googleRating;
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf('--' + n); return i < 0 ? null : args[i + 1]; };
const dry = args.includes('--dry-run'), force = args.includes('--force');
const clinics = { dwarka: site.contactClinics.find((c) => c.id === 'dwarka'), uttamNagar: site.contactClinics.find((c) => c.id === 'uttam-nagar') };
const cidOf = (c) => /cid=(\d+)/.exec(c.gbpUrl)?.[1];

async function fromApi(key, name) {
  const key2 = process.env.GOOGLE_PLACES_API_KEY;
  const api = (path, opt, mask) => fetch('https://places.googleapis.com/v1/' + path, { ...opt, headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key2, 'X-Goog-FieldMask': mask } }).then(async (r) => { if (!r.ok) throw new Error(`${path}: HTTP ${r.status} ${await r.text()}`); return r.json(); });
  let id = g[name].placeId;
  if (!id) { // find the profile once, matching the Maps cid we already keep in site.json
    const q = `${site.name} ${clinics[name].locality} ${clinics[name].city}`;
    const r = await api('places:searchText', { method: 'POST', body: JSON.stringify({ textQuery: q, regionCode: 'IN' }) }, 'places.id,places.googleMapsUri,places.displayName');
    const hit = (r.places || []).find((p) => p.googleMapsUri?.includes('cid=' + cidOf(clinics[name])));
    if (!hit) throw new Error(`no Places result matches the ${name} profile (cid ${cidOf(clinics[name])})`);
    id = hit.id;
  }
  const p = await api('places/' + id, { method: 'GET' }, 'rating,userRatingCount');
  return { id, rating: p.rating, count: p.userRatingCount };
}

const found = {};
for (const name of ['dwarka', 'uttamNagar']) {
  const manual = flag(name === 'dwarka' ? 'dwarka' : 'uttam');
  if (manual) { const [r, c] = manual.split(',').map(Number); found[name] = { rating: r, count: c }; }
  else if (process.env.GOOGLE_PLACES_API_KEY) found[name] = await fromApi(null, name);
  else { console.error('Set GOOGLE_PLACES_API_KEY, or pass --dwarka 4.9,184 --uttam 4.9,45'); process.exit(1); }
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
