/**
 * Soundrich Hearing: lead sheet (Google Apps Script). Lives in Extensions → Apps Script of the clinic's Google Sheet.
 * Setup and daily use: docs/LEAD-STRATEGY.md §5. After pasting, run setup() once from the editor.
 *
 * What it does
 *  - doPost: every website lead lands here as a row before WhatsApp opens: booking-form leads (full details) and,
 *    for visitors who came from an ad, WhatsApp/call taps (Lead ID + time + ad click ID only).
 *  - Scores each lead (budget band, what they need, lead type), marks HOT / WARM / NORMAL, suggests the region
 *    from the pincode or area, and flags repeat enquiries from the same mobile.
 *  - Emails the clinic for each form lead (HOT in the subject) and again if a form lead is still "New" after 10 minutes
 *    in opening hours: speed to call is what wins the lead.
 *  - Stamps "First contact" and "Booked at" when staff change Status, and "Sale date" when they enter a sale value.
 *  - exportAdsConversions (weekly): builds the Google Ads offline-conversion upload (ad click ID, time, value only:
 *    no name, phone or health details leave this sheet).
 */
const NOTIFY = ''; // email for lead alerts. Empty = the sheet owner's Google account. 'off' = no emails.
function to_() { return NOTIFY === 'off' ? '' : NOTIFY || Session.getEffectiveUser().getEmail(); }
const REMIND_AFTER_MIN = 10; // remind if a form lead is still "New" after this many minutes (opening hours only)
const TZ = 'Asia/Calcutta';
const LEADS = 'Leads', UPLOAD = 'Ads upload', QUAR = 'Quarantine';
const BURST_LIMIT = 120;   // leads per 10 minutes before everything new is parked in Quarantine
const QUAR_MAX_ROWS = 300; // Quarantine keeps the first 300 rows of an attack, then only counts
const MAIL_DAILY_CAP = 40; // alert emails per day; a free Google account may only send 100, keep headroom for real alerts
const HEAD = ['Lead ID', 'Received', 'Priority', 'Score', 'Type', 'Region (suggested)', 'Name', 'Mobile', 'Area / pincode', 'Visit',
  'Best time', 'Need', 'Budget', 'Note', 'Page', 'From', 'Status', 'Centre assigned', 'First contact', 'Minutes to contact',
  'Booked at', 'Sale value (INR)', 'Sale date', 'Staff notes',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'Reminded'];
const STATUSES = ['New', 'Tapped WhatsApp/Call', 'Called - no answer', 'Contacted', 'Booked', 'Visited', 'Sold', 'Not interested', 'Wrong number', 'Duplicate', 'Spam'];
const C = Object.fromEntries(HEAD.map((h, i) => [h, i + 1])); // column numbers

/* ---------------- Receive a lead from the website ---------------- */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_('bad'); }
  // only accept what the website sends: protects the sheet from junk posted to the public URL
  if (!/^SR-[A-Z0-9]{7}$/.test(String(d.id)) || ['form', 'whatsapp', 'call'].indexOf(d.type) < 0) return out_('bad');
  if (d.type === 'form' && !/^[6-9]\d{9}$/.test(String(d.phone))) return out_('bad');
  const cache = CacheService.getScriptCache();
  if (cache.get(d.id)) return out_('ok'); // the same lead sent twice
  cache.put(d.id, '1', 3600);
  // Suspicious or flooding traffic is never refused (that would let an attacker switch the log off for real patients).
  // It is parked in the "Quarantine" tab instead, with no alert emails, and the Leads tab stays clean.
  const n = Number(cache.get('rate') || 0);
  cache.put('rate', String(n + 1), 600);
  let why = suspect_(d);
  if (!why && d.phone) { const k = 'ph' + d.phone, c = Number(cache.get(k) || 0); cache.put(k, String(c + 1), 3600); if (c >= 3) why = 'same mobile 4+ times in an hour'; }
  if (!why && n >= BURST_LIMIT) why = 'burst: over ' + BURST_LIMIT + ' leads in 10 minutes';
  if (why) return quarantine_(d, why, cache);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_(), now = new Date();
    const s = score_(d), region = region_(d.area), dup = d.type === 'form' ? findRecent_(sh, d.phone) : '';
    const from = d.gclid || d.gbraid || d.wbraid ? 'Google Ads' : d.fbclid ? 'Meta Ads' : d.utm_source ? cl_(d.utm_source, 40) : 'Website';
    const status = dup ? 'Duplicate' : d.type === 'form' ? 'New' : 'Tapped WhatsApp/Call';
    const row = HEAD.map(() => '');
    const set = (h, v) => { row[C[h] - 1] = v; };
    set('Lead ID', cl_(d.id, 12)); set('Received', now); set('Priority', s.label); set('Score', s.score);
    set('Type', d.type === 'form' ? 'Booking form' : d.type === 'whatsapp' ? 'WhatsApp tap' : 'Call tap');
    set('Region (suggested)', region); set('Name', cl_(d.name, 60)); set('Mobile', d.phone ? "'" + cl_(d.phone, 10) : '');
    set('Area / pincode', cl_(d.area, 60)); set('Visit', cl_(d.visit, 40)); set('Best time', cl_(d.when, 40));
    set('Need', cl_(d.need, 60)); set('Budget', cl_(d.budget, 10)); set('Note', cl_(d.note, 300)); set('Page', cl_(d.page || d.where, 120));
    set('From', from); set('Status', status); set('Staff notes', dup ? 'Same mobile as ' + dup : '');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'].forEach((k) => set(k, cl_(d[k], 200)));
    sh.insertRowAfter(1); // newest lead on top
    sh.getRange(2, 1, 1, HEAD.length).setValues([row]);
    styleRows_(sh, 2, 1); // a row inserted under the header copies the header's style, so give it the body style
    if (to_() && d.type === 'form' && !dup) {
      mail_((s.label === 'HOT' ? 'HOT lead ' : 'New lead ') + d.id + ': call within 5 minutes',
        ['Priority: ' + s.label + ' (' + s.score + ')', 'Name: ' + d.name, 'Mobile: ' + d.phone, 'Area: ' + (d.area || '-') + (region ? ' (' + region + ')' : ''),
          'Visit: ' + d.visit, 'Need: ' + d.need, 'Budget: ' + (d.budget || '-'), 'Best time: ' + (d.when || '-'), 'Note: ' + (d.note || '-'), 'From: ' + from,
          '', SpreadsheetApp.getActive().getUrl()].join('\n'));
    }
  } finally { lock.releaseLock(); }
  return out_('ok');
}

/* Why a lead looks fake (empty = looks real). Cheap checks only: no spreadsheet access. */
function suspect_(d) {
  const phone = String(d.phone || '');
  if (String(d.hp || '').trim()) return 'hidden field filled (bot)';
  if (d.type !== 'form') return '';
  if (/^(\d)\1{9}$/.test(phone) || ['9876543210', '9123456789', '9012345678', '8123456789', '7123456789', '6123456789'].indexOf(phone) >= 0) return 'made-up mobile number';
  const name = String(d.name || '');
  if (!/\p{L}{2}/u.test(name)) return 'name has no letters';
  if (/https?:|www\.|@|\.(com|in|ru|xyz|top)\b/i.test(name + ' ' + String(d.area || '') + ' ' + String(d.note || ''))) return 'link or email in the text';
  return '';
}

/* Park a suspect lead in the Quarantine tab (capped), warn the owner at most once an hour, tell the sender nothing. */
function quarantine_(d, why, cache) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActive();
    const q = ss.getSheetByName(QUAR) || ss.insertSheet(QUAR);
    if (q.getLastRow() === 0) { q.getRange(1, 1, 1, 8).setValues([['Received', 'Why parked', 'Lead ID', 'Type', 'Name', 'Mobile', 'Need', 'Page']]).setFontWeight('bold'); q.setFrozenRows(1); }
    if (q.getLastRow() < QUAR_MAX_ROWS) q.appendRow([new Date(), why, cl_(d.id, 12), cl_(d.type, 12), cl_(d.name, 60), "'" + cl_(d.phone, 10), cl_(d.need, 60), cl_(d.page, 80)]);
    if (!cache.get('qalert')) { cache.put('qalert', '1', 3600); mail_('Suspicious leads parked in Quarantine', 'Reason: ' + why + '\nReal leads stay in the Leads tab. A real person parked by mistake still reaches you on WhatsApp.\n' + ss.getUrl(), true); }
  } finally { lock.releaseLock(); }
  return out_('ok');
}

/* Alert emails with a daily cap, so a flood can never use up the quota the real "call this lead" alerts need. */
function mail_(subject, body, warning) {
  const to = to_(); if (!to) return;
  const props = PropertiesService.getScriptProperties(), key = 'mail' + Utilities.formatDate(new Date(), TZ, 'yyyyMMdd');
  const used = Number(props.getProperty(key) || 0);
  if (used >= MAIL_DAILY_CAP + (warning ? 5 : 0) || MailApp.getRemainingDailyQuota() < (warning ? 1 : 5)) return; // 5 extra emails are kept for attack warnings
  props.setProperty(key, String(used + 1));
  MailApp.sendEmail(to, subject, body);
}

function out_(t) { return ContentService.createTextOutput(t); }
// plain text only, length-capped, and never a spreadsheet formula
function cl_(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().replace(/^[=+\-@]/, "'$&").slice(0, n || 200); }

/* Priority: who to call first. Budget says how much the sale may be worth; need says how close they are to buying. */
function score_(d) {
  let s = { premium: 40, mid: 25, unsure: 15, basic: 10 }[d.budget] || 0;
  const need = String(d.need || '');
  s += /trial|fitting/i.test(need) ? 20 : /price|quote/i.test(need) ? 20 : /hearing test/i.test(need) ? 10 : /child/i.test(need) ? 10 : /service/i.test(need) ? 0 : 5;
  s += d.type === 'form' ? 20 : 10;
  if (/home visit/i.test(d.visit || '')) s += 5; // usually an older parent: family decides, often higher budgets
  if (d.gclid || d.gbraid || d.wbraid || d.fbclid) s += 5;
  return { score: s, label: s >= 70 ? 'HOT' : s >= 45 ? 'WARM' : 'NORMAL' };
}

/* Region from the pincode (or place name) the visitor typed. A suggestion only: staff choose the centre. */
function region_(area) {
  const a = String(area || ''), pin = (a.match(/\b(\d{6})\b/) || [])[1];
  if (pin) {
    const p3 = pin.slice(0, 3), p4 = pin.slice(0, 4);
    if (p3 === '110') return 'Delhi';
    if (p4 === '1220' || p4 === '1221') return 'Gurugram';
    if (p4 === '2013') return 'Noida / Greater Noida';
    if (p4 === '2010' || p4 === '2011') return 'Ghaziabad';
    if (p4 === '1210' || p4 === '1211') return 'Faridabad';
    if (p3 === '221') return 'Varanasi';
    if (p3 === '800' || p3 === '801') return 'Patna';
    if (p3 === '380' || p3 === '382') return 'Ahmedabad';
    return 'Outside NCR (travelling?)';
  }
  const names = [[/dwarka|uttam nagar|janakpuri|palam|najafgarh|vikaspuri|delhi/i, 'Delhi'], [/gurgaon|gurugram/i, 'Gurugram'],
    [/noida/i, 'Noida / Greater Noida'], [/ghaziabad|indirapuram/i, 'Ghaziabad'], [/faridabad/i, 'Faridabad'],
    [/varanasi|banaras/i, 'Varanasi'], [/patna/i, 'Patna'], [/ahmedabad/i, 'Ahmedabad']];
  for (const [re, name] of names) if (re.test(a)) return name;
  return a ? '?' : '';
}

/* Same mobile in the last 7 days → the Lead ID of that row */
function findRecent_(sh, phone) {
  const last = Math.min(sh.getLastRow(), 500);
  if (last < 2) return '';
  const rows = sh.getRange(2, 1, last - 1, C['Mobile']).getValues(), week = Date.now() - 7 * 864e5;
  for (const r of rows) if (String(r[C['Mobile'] - 1]).replace(/\D/g, '').slice(-10) === phone && new Date(r[C['Received'] - 1]).getTime() > week) return r[0];
  return '';
}

/* ---------------- Staff edits: stamp times automatically ---------------- */
function onEdit(e) {
  const r = e.range, sh = r.getSheet();
  if (sh.getName() !== LEADS || r.getRow() < 2 || r.getNumRows() > 1) return;
  const row = r.getRow(), get = (h) => sh.getRange(row, C[h]), now = new Date();
  if (r.getColumn() === C['Status']) {
    const v = String(e.value || '');
    if (v && v !== 'New' && v !== 'Tapped WhatsApp/Call' && !get('First contact').getValue()) {
      get('First contact').setValue(now);
      const mins = Math.round((now - new Date(get('Received').getValue())) / 60000);
      get('Minutes to contact').setValue(mins);
    }
    if (/Booked|Visited|Sold/.test(v) && !get('Booked at').getValue()) get('Booked at').setValue(now);
  }
  if (r.getColumn() === C['Sale value (INR)'] && Number(e.value) > 0) {
    if (!get('Sale date').getValue()) get('Sale date').setValue(now);
    if (get('Status').getValue() !== 'Sold') get('Status').setValue('Sold');
    if (!get('Booked at').getValue()) get('Booked at').setValue(now);
  }
}

/* ---------------- Every 10 minutes: chase form leads nobody has called ---------------- */
function remindUncalled() {
  if (!to_()) return;
  const now = new Date(), day = Number(Utilities.formatDate(now, TZ, 'u')), hr = Number(Utilities.formatDate(now, TZ, 'H'));
  if (day === 7 || hr < 10 || hr >= 18) return; // Mon–Sat 10:00–18:00 IST
  const sh = sheet_(), last = Math.min(sh.getLastRow(), 300);
  if (last < 2) return;
  const rows = sh.getRange(2, 1, last - 1, HEAD.length).getValues(), late = [];
  rows.forEach((r, i) => {
    const age = (now - new Date(r[C['Received'] - 1])) / 60000;
    if (r[C['Status'] - 1] === 'New' && !r[C['Reminded'] - 1] && age >= REMIND_AFTER_MIN && age < 24 * 60) {
      late.push(r[C['Priority'] - 1] + ' ' + r[0] + ': ' + r[C['Name'] - 1] + ' ' + String(r[C['Mobile'] - 1]).replace(/^'/, '') + ' (' + Math.round(age) + ' min waiting)');
      sh.getRange(i + 2, C['Reminded']).setValue(now);
    }
  });
  if (late.length) mail_(late.length + ' lead(s) not called yet', late.slice(0, 25).join('\n') + (late.length > 25 ? '\n...and ' + (late.length - 25) + ' more' : '') + '\n\nSet Status after calling.\n' + SpreadsheetApp.getActive().getUrl());
}

/* ---------------- Weekly: Google Ads offline conversions ---------------- */
// In Google Ads create two "Import → Other data sources or CRMs → Track conversions from clicks" actions named exactly
// "Appointment booked (offline)" and "Hearing aid sale (offline)". Download the "Ads upload" tab as CSV and upload it in
// Goals → Uploads (or schedule it from this sheet). Google accepts clicks up to 90 days old.
function exportAdsConversions() {
  const sh = sheet_(), last = sh.getLastRow();
  const out = [['Parameters:TimeZone=' + TZ, '', '', '', ''], ['Google Click ID', 'Conversion Name', 'Conversion Time', 'Conversion Value', 'Conversion Currency']];
  if (last >= 2) sh.getRange(2, 1, last - 1, HEAD.length).getValues().forEach((r) => {
    const gclid = r[C['gclid'] - 1];
    if (!gclid) return;
    const fmt = (t) => Utilities.formatDate(new Date(t), TZ, 'yyyy-MM-dd HH:mm:ss');
    if (r[C['Booked at'] - 1]) out.push([gclid, 'Appointment booked (offline)', fmt(r[C['Booked at'] - 1]), '', 'INR']);
    const value = Number(r[C['Sale value (INR)'] - 1]);
    if (value > 0) out.push([gclid, 'Hearing aid sale (offline)', fmt(r[C['Sale date'] - 1] || r[C['Received'] - 1]), value, 'INR']);
  });
  const ss = SpreadsheetApp.getActive(), tab = ss.getSheetByName(UPLOAD) || ss.insertSheet(UPLOAD);
  tab.clear();
  tab.getRange(1, 1, out.length, 5).setNumberFormat('@').setValues(out);
}

/* ---------------- One-time setup: run from the editor ---------------- */
function setup() {
  const sh = sheet_();
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#0f5257').setFontColor('#ffffff');
  sh.setFrozenRows(1); sh.setFrozenColumns(3);
  // remove setup test rows (Lead IDs starting SR-TEST) and the blank default tab
  for (let r = sh.getLastRow(); r >= 2; r--) if (/^SR-TEST/.test(sh.getRange(r, 1).getValue())) sh.deleteRow(r);
  const blank = SpreadsheetApp.getActive().getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0) SpreadsheetApp.getActive().deleteSheet(blank);
  styleRows_(sh, 2, sh.getMaxRows() - 1);
  const pr = sh.getRange('C:C'), rule = (t, bg) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(t).setBackground(bg).setRanges([pr]).build(); // whole column: survives rows inserted at the top
  sh.setConditionalFormatRules([rule('HOT', '#f8c9c4'), rule('WARM', '#fde9b8'), rule('NORMAL', '#e6f2f1')]);
  sh.hideColumns(C['utm_source'], 9); // click IDs and Reminded: needed by the script, not by staff
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('remindUncalled').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('exportAdsConversions').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(9).create();
}

/* Body style, dropdowns and date formats for n rows starting at row r */
function styleRows_(sh, r, n) {
  const col = (h) => sh.getRange(r, C[h], n, 1);
  sh.getRange(r, 1, n, HEAD.length).setFontWeight('normal').setBackground(null).setFontColor('#1f2933');
  col('Status').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  col('Centre assigned').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['Dwarka', 'Uttam Nagar', 'Home visit', 'Noida (tie-up)', 'Varanasi (tie-up)', 'Ahmedabad (tie-up)', 'Patna (tie-up)', 'Other'], true).build());
  col('Received').setNumberFormat('dd MMM yyyy, HH:mm'); col('First contact').setNumberFormat('dd MMM, HH:mm');
  col('Booked at').setNumberFormat('dd MMM, HH:mm'); col('Sale date').setNumberFormat('dd MMM yyyy'); col('Reminded').setNumberFormat('dd MMM, HH:mm');
  col('Sale value (INR)').setNumberFormat('₹#,##0');
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(LEADS);
  if (!sh) { sh = ss.insertSheet(LEADS, 0); sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]); sh.setFrozenRows(1); }
  return sh;
}
