// Offline check of the lead sheet's spam defences: node tools/lead-sheet.test.mjs
// Loads lead-sheet.gs in a sandbox with fake Google services and replays a flood.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const src = readFileSync(new URL('./lead-sheet.gs', import.meta.url), 'utf8');
const store = new Map(), mails = [], quarantined = [], logged = [];
const props = new Map();
const ctx = {
  console,
  CacheService: { getScriptCache: () => ({ get: (k) => store.get(k) ?? null, put: (k, v) => store.set(k, v) }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  ContentService: { createTextOutput: (t) => t },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props.get(k) ?? null, setProperty: (k, v) => props.set(k, v) }) },
  Utilities: { formatDate: () => '20261208' },
  MailApp: { sendEmail: (to, s) => mails.push(s), getRemainingDailyQuota: () => 100 },
  Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
  SpreadsheetApp: { getActive: () => ({ getUrl: () => 'sheet-url', getSheetByName: () => ({ getLastRow: () => quarantined.length + 1, getRange: () => ({ setValues() {}, setFontWeight() {} }), setFrozenRows() {}, appendRow: (r) => quarantined.push(r) }) }) },
};
vm.createContext(ctx);
vm.runInContext(src, ctx);
// fake the main sheet (the real one is Google's)
vm.runInContext(`sheet_ = () => ({ insertRowAfter() {}, getRange: () => ({ setValues: (v) => __logged.push(v[0]) }), getLastRow: () => 1 });
  styleRows_ = () => {}; findRecent_ = () => '';`, Object.assign(ctx, { __logged: logged }));

let seq = 0;
const lead = (o = {}) => ({ id: 'SR-' + String(1000000 + ++seq), type: 'form', name: 'Asha Verma', phone: '9811' + String(100000 + seq).slice(-6), need: 'Hearing test', budget: 'mid', ...o });
const post = (d) => ctx.doPost({ postData: { contents: JSON.stringify(d) } });
const reason = (d) => ctx.suspect_(d);

// 1. fake-looking leads are caught, real ones are not
assert.equal(reason(lead()), '');
assert.match(reason(lead({ phone: '9999999999' })), /made-up/);
assert.match(reason(lead({ phone: '9876543210' })), /made-up/);
assert.match(reason(lead({ name: '12345' })), /no letters/);
assert.match(reason(lead({ note: 'visit www.spam.com' })), /link/);
assert.match(reason(lead({ hp: 'http://x' })), /bot/);
assert.equal(reason(lead({ name: 'आशा वर्मा' })), '', 'Hindi names must pass');
assert.equal(reason({ id: 'SR-1234567', type: 'whatsapp' }), '', 'ad taps carry no personal fields');

// 2. a flood is parked, never refused, and real leads keep flowing into the Leads tab afterwards
let refused = 0;
for (let i = 0; i < 400; i++) { const r = post(lead()); if (r !== 'ok') refused++; }
assert.equal(refused, 0, 'nothing is refused during a flood');
assert.ok(quarantined.length >= 250 && quarantined.length <= 300, 'quarantine is filled but capped at 300 rows: ' + quarantined.length);
assert.equal(logged.length, 120, 'only the first 120 per 10 minutes reach the Leads tab');
store.delete('rate'); // a new 10-minute window
const before = logged.length;
assert.equal(post(lead()), 'ok');
assert.equal(logged.length, before + 1, 'a real lead after the flood lands in the Leads tab');

// 3. alert emails are capped and the flood sends one warning, not hundreds
assert.ok(mails.length <= 45, 'emails stay under the daily cap (40 + 5 reserved for warnings): ' + mails.length);
assert.equal(mails.filter((s) => /Quarantine/.test(s)).length, 1, 'one quarantine warning per hour');

// 4. malformed posts and repeats are harmless
assert.equal(post({ id: 'bad', type: 'form' }), 'bad');
const dup = lead(); post(dup); const n = logged.length; post(dup);
assert.equal(logged.length, n, 'the same lead ID twice is stored once');
console.log('lead sheet defences: all checks passed');
