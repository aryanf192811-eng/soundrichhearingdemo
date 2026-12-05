// Generates tools/gtm-container.json: the GTM container (GA4 + lead events) to import via
// GTM Admin > Import Container (merge). Re-run after changing events: node tools/gtm-container.mjs
import { writeFileSync } from 'node:fs';
const GA4 = 'G-Z4EGN154RW';
const T = (key, value) => ({ type: 'TEMPLATE', key, value });
const dlv = (id, name) => ({ variableId: String(id), name: 'DLV - ' + name, type: 'v', parameter: [{ type: 'INTEGER', key: 'dataLayerVersion', value: '2' }, { type: 'BOOLEAN', key: 'setDefaultValue', value: 'false' }, T('name', name)] });
const params = ['page_path', 'link_location', 'lead_type', 'centre', 'lead_tier', 'value', 'currency'];
const variable = params.map((p, i) => dlv(10 + i, p));
const events = [
  ['call_click', ['page_path', 'link_location']],
  ['whatsapp_click', ['page_path', 'link_location']],
  ['generate_lead', ['page_path', 'lead_type', 'centre', 'lead_tier', 'value', 'currency']],
  ['email_click', ['page_path']],
  ['quiz_complete', ['page_path']],
];
const trigger = events.map(([e], i) => ({
  triggerId: String(100 + i), name: 'CE - ' + e, type: 'CUSTOM_EVENT',
  customEventFilter: [{ type: 'EQUALS', parameter: [T('arg0', '{{_event}}'), T('arg1', e)] }],
}));
const tag = [
  { tagId: '1', name: 'GA4 - Google tag', type: 'googtag', parameter: [T('tagId', GA4)], firingTriggerId: ['2147479553'], tagFiringOption: 'ONCE_PER_EVENT' },
  ...events.map(([e, ps], i) => ({
    tagId: String(2 + i), name: 'GA4 event - ' + e, type: 'gaawe', tagFiringOption: 'ONCE_PER_EVENT', firingTriggerId: [String(100 + i)],
    parameter: [T('eventName', e), T('measurementIdOverride', GA4), { type: 'BOOLEAN', key: 'sendEcommerceData', value: 'false' },
      { type: 'LIST', key: 'eventSettingsTable', list: ps.map((p) => ({ type: 'MAP', map: [T('parameter', p), T('parameterValue', `{{DLV - ${p}}}`)] })) }],
  })),
];
const out = { exportFormatVersion: 2, exportTime: new Date().toISOString().slice(0, 19).replace('T', ' '), containerVersion: { container: { name: 'soundrichhearing.com', usageContext: ['WEB'] }, tag, trigger, variable } };
writeFileSync(new URL('./gtm-container.json', import.meta.url), JSON.stringify(out, null, 2));
console.log(`tags ${tag.length}, triggers ${trigger.length}, variables ${variable.length}`);
