/**
 * Soundrich Hearing: lead sheet (Google Apps Script). Paste into Extensions → Apps Script of a Google Sheet
 * owned by the clinic. Setup steps: docs/LEAD-STRATEGY.md §5.
 *
 * Every booking-form submission on the website lands here as a row, even if the visitor never presses Send in WhatsApp.
 * Staff fill in Status / Centre assigned / Sale value. exportAdsConversions() then builds the
 * Google Ads offline-conversion sheet (click ID + time + value only: no name, phone or health details leave this file).
 */
const LEADS = 'Leads';
const NOTIFY = ''; // optional: clinic email that gets an alert for every lead, e.g. 'info@soundrichhearing.com'
const HEAD = ['Lead ID', 'Received', 'Name', 'Mobile', 'Area / pincode', 'Visit', 'Best time', 'Need', 'Budget', 'Note', 'Page',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid',
  'Status', 'Centre assigned', 'Sale value (INR)', 'Sale date'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = (v, n) => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, n || 200); // no spreadsheet formulas from the web
    const sh = sheet_();
    sh.appendRow([clean(d.id, 20), new Date(), clean(d.name, 60), clean(d.phone, 15), clean(d.area, 60), clean(d.visit), clean(d.when),
      clean(d.need), clean(d.budget, 10), clean(d.note, 300), clean(d.page), clean(d.utm_source), clean(d.utm_medium), clean(d.utm_campaign),
      clean(d.utm_term), clean(d.gclid), clean(d.gbraid), clean(d.wbraid), clean(d.fbclid), 'New', '', '', '']);
    if (NOTIFY) MailApp.sendEmail(NOTIFY, 'New website lead ' + clean(d.id, 20) + (d.budget === 'premium' ? ' (PREMIUM)' : ''),
      [d.name, d.phone, d.area, d.visit, d.need, 'Budget: ' + d.budget, d.note].filter(Boolean).join('\n'));
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(LEADS);
  if (!sh) { sh = ss.insertSheet(LEADS); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}

/** Run from the editor (or a weekly trigger): writes sales from Google Ads clicks to the "Ads upload" tab.
 *  Download that tab as CSV and upload in Google Ads → Goals → Conversions → Uploads. */
function exportAdsConversions() {
  const rows = sheet_().getDataRange().getValues();
  const h = rows.shift(), col = (n) => h.indexOf(n);
  const out = [['Parameters:TimeZone=Asia/Calcutta'], ['Google Click ID', 'Conversion Name', 'Conversion Time', 'Conversion Value', 'Conversion Currency']];
  rows.forEach((r) => {
    const gclid = r[col('gclid')], value = Number(r[col('Sale value (INR)')]), when = r[col('Sale date')] || r[col('Received')];
    if (!gclid || !(value > 0)) return;
    out.push([gclid, 'Hearing aid sale', Utilities.formatDate(new Date(when), 'Asia/Calcutta', 'yyyy-MM-dd HH:mm:ss'), value, 'INR']);
  });
  const ss = SpreadsheetApp.getActive();
  const tab = ss.getSheetByName('Ads upload') || ss.insertSheet('Ads upload');
  tab.clear();
  out.forEach((r) => tab.appendRow(r));
}
