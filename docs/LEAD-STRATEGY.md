# Lead strategy: winning hearing-aid leads in Delhi NCR and beyond

Written 2026-12-05 for the Soundrich team and owner. Builds on `GOOGLE-ADS-PLAYBOOK.md` (the policy rules). This file answers the client's questions:
- How do we stay within Google's rules and avoid being throttled?
- How do we beat hear.com?
- How do we stop outside companies taking local leads (the Model Town case)?
- How do we reach people who travel to Delhi?
- How do we get premium buyers first?

## 1. How hear.com wins today (and where it is weak)

hear.com (owned by WS Audiology, which makes Signia and Widex) runs India as a **lead aggregator**:
1. Heavy Google and Meta ads lead to a short quiz or form that asks for a phone number.
2. A call-centre expert phones back fast, with reminders on WhatsApp and SMS.
3. The lead is handed to a partner clinic. They claim 1,000+ clinics in 450+ cities, and take a share of the sale.

Their public site also shows a large tracking and lead-scoring setup (`sessionLayer`, a `Lead` model, UTM/gclid handling). Lead capture, speed and measurement are their product.

**Their strengths:** budget, brand, a national call centre, speed of callback, and data on which leads buy.
**Their weaknesses:**
- They don't own the clinic, so the customer meets a stranger at a partner shop.
- Their pages are generic, not local.
- They have no named local audiologist.
- They have no presence in neighbourhood Google Maps results for each locality.
- Ad copy has to stay national.

**That's exactly the "Noida company takes my Model Town leads" problem:** an aggregator bids on everyone's area searches and calls back first. We beat it locally on four things: Maps presence, relevance, speed, and trust.

## 2. Don't get suppressed: what the algorithm rewards

| Lever | What Google rewards | Action |
|---|---|---|
| **Limited Ad Serving** (Aug 2026) | Verified advertisers with clean history and a mature account serve without impression caps | Advertiser verification on day 1. Zero disapprovals: use the copy bank in the playbook. One account, never several, and no cloaking. |
| **Quality Score / Ad Rank** | Keyword ↔ ad ↔ landing page match; fast pages; expected CTR | One tight ad group per intent (price, near-me, test, home visit, brands, each area). Landing pages already load in about 1 second and score 100 on Lighthouse. Area keyword → area page. |
| **Conversion data** | Smart Bidding needs about 30+ conversions a month per campaign to learn | Track calls (60 s+), WhatsApp clicks and form leads (live). Add **sale values** (§5) so Google learns which clicks buy. |
| **Local relevance** | Verified Google Business Profile, consistent name/address/phone, reviews | Every real centre gets its own verified profile (§3). Location assets in Ads. Review requests after every fitting. |
| **Stability** | Leave the learning period alone (about 2 weeks) | Change bids and budgets weekly, not daily. |

## 3. The Model Town problem: own every locality before an aggregator does

Someone in Model Town searching "hearing aid near me" sees three things:
1. the **Maps pack** (Google Business Profiles near them)
2. **ads** (whoever bids for Model Town)
3. **organic results**

An outsider can only buy #2. We should win all three.

1. **Verified Google Business Profiles for Dwarka and Uttam Nagar**, fully filled in: categories, hours, photos, services, the website link with UTM tags (so profile leads are counted), the booking link and weekly posts. Only real premises qualify, and a fake or virtual address gets the profile suspended. **Tie-up centres get no profile of their own** (owner's decision, 2026-12-06). Their leads come in through our website, ads and phone number, and the owner passes each one on personally. That keeps every lead, and the commission, with Soundrich.
2. **A campaign per centre with a radius around it** (for example 6–8 km), plus a +20–40% bid adjustment on the inner 3 km. Keywords: `hearing aid <area>`, `hearing aid near <area>`, `hearing test <area>`, plus the generic near-me terms. The ad text names the area and the centre ("Hearing aid centre near Model Town").
3. **Location assets** linked to each centre's profile, so the ad shows the address and distance. An aggregator can't show a local address.
4. **An area page per locality we serve**, with real local facts: nearest centre, home-visit coverage, directions. We have six; add more only where we serve with a centre or home visits. Thin copy-paste "doorway" pages get demoted, so each must have unique, useful content.
5. **Speed to lead.** Most clinic leads are won by whoever calls first. Target: **callback within 5 minutes** during open hours, a WhatsApp auto-reply outside them, and missed calls returned the same hour. This is hear.com's real advantage; match it.
6. **Route the lead to the nearest centre.** The booking form asks for **area or pincode**. The lead sheet suggests the region from it (Delhi, Noida, Gurugram, Ghaziabad, Faridabad, the tie-up cities, or "outside NCR"). The owner then picks "Centre assigned", including a tie-up centre, and hands the lead over the same hour.

## 4. People who come to Delhi from other states

Many patients from UP, Bihar, Uttarakhand, Haryana, Punjab, Rajasthan, J&K and MP travel to Delhi for hearing care. They search **before** travelling, from home: "hearing aid clinic in delhi", "best hearing aid centre delhi", "delhi hearing aid price".

- **"Coming to Delhi" campaign:**
  - Target India minus Delhi NCR, with location option *Presence or interest*.
  - Use only keywords that **contain "delhi"** (or Dwarka/Uttam Nagar), so we pay only for people planning a Delhi visit.
  - Ad text: "Visiting Delhi? Plan your hearing test and fitting in one trip". **Needs owner confirmation** that a test, trial and fitting can be done in one visit or on consecutive days.
- **Landing page `/lp/visit-delhi/`:** how to reach us (Dwarka is next to IGI Airport and on the Blue Line metro), what happens in one visit, what to bring, WhatsApp to plan the date. Build it once the owner confirms the one-visit process.
- **Tie-up cities (Varanasi, Patna, Ahmedabad, Noida):** catch these leads **at home** with small local campaigns. They use our number, website and landing pages; there are no separate profiles. The owner passes each lead to the tie-up centre. Use Hindi ads and Hindi landing pages for UP and Bihar.

## 5. Premium customers first: the value-based system

Lead volume alone makes Google find cheap leads. To find **premium buyers** (₹3 lakh+ pairs), Google must learn which clicks turn into big sales:

```
Ad click (gclid) → website form (Lead ID + gclid saved to the clinic's Google Sheet)
   → staff mark "Sale value" when the patient buys
   → weekly upload: gclid + time + value (no name, phone or health details)
   → Google Ads bids on "Maximise conversion value" and learns which searches, areas, times and devices buy premium
```

### The lead engine (built)

**On the website (`assets/js/main.js`):**
- **Booking form:** asks for area or pincode and a budget band (Basic / Mid-range / Premium, from our published prices). The full lead is saved to the clinic sheet **before** WhatsApp opens, so it is never lost. A **Lead ID** goes in both the WhatsApp message and the sheet row.
- **WhatsApp and call taps from ad visitors:** a row is saved with a Lead ID, the time and the ad click ID only (no number, no health details). The WhatsApp message carries the same Lead ID, so when that chat leads to a sale, the sale can be credited to the exact ad click. Most leads come by WhatsApp and phone, not the form, so this covers the biggest channel. Organic visitors' taps are not logged.
- **Analytics:** `generate_lead` carries `lead_tier` plus a starting **value** per band: Basic ₹1,000, Not sure ₹1,500, Mid ₹2,500, Premium ₹6,000. Google Ads can then bid for premium leads from day 1, before any sale is uploaded. These are bidding weights, not prices; tune them in `main.js` once the sheet shows real results.

**In the lead sheet (`tools/lead-sheet.gs`):**

| Step | What happens |
|---|---|
| Score | Budget (Premium 40, Mid 25, Not sure 15, Basic 10), plus need (trial, fitting or price 20; test 10), plus form 20 or tap 10, plus home visit 5, plus came from an ad 5 |
| Priority | **HOT** (70+), **WARM** (45+) or **NORMAL**, colour-coded. Newest lead on top. |
| Region | Suggested from the pincode or place name: Delhi, Noida, Gurugram, Ghaziabad, Faridabad, Varanasi, Patna, Ahmedabad, or "outside NCR (travelling?)" |
| Duplicates | The same mobile within 7 days is marked Duplicate, pointing to the first Lead ID |
| Alert | An email for each form lead, with "HOT lead" in the subject when it is HOT |
| Speed check | Every 10 minutes (Mon–Sat 10–6): any form lead still "New" after 10 minutes triggers a reminder email |
| Timings | Changing Status stamps "First contact" and "Minutes to contact". Booked, Visited or Sold stamps "Booked at". Entering a sale value stamps "Sale date" and sets Sold. |
| Google Ads | Every Monday at 9 the "Ads upload" tab is rebuilt. "Appointment booked (offline)" comes from Booked at, and "Hearing aid sale (offline)" from the sale value. Upload it in Google Ads → Goals → Uploads. |
| Protection | Only accepts the website's own format, 120 rows per 10 minutes at most, formula-safe text |

**The staff routine (this is what beats hear.com):**
1. Phone open, email alerts on. **Call HOT leads first, within 5 minutes.**
2. After every call, set **Status**. The sheet times your speed.
3. For tie-up areas, pick **Centre assigned** and pass the lead on the same hour.
4. When someone buys, type the **Sale value**.
5. Monday: download the "Ads upload" tab as CSV and upload it to Google Ads (5 minutes).

**Setup:** the sheet is created in the clinic's Google account; Claude does this in the browser with the owner signed in. Paste the script, run `setup()`, deploy as a web app (execute as *Me*, access *Anyone*), then put the `/exec` URL in `src/data/site.json` → `leadWebhook`, build and push. The security policy and the privacy-policy wording switch on automatically.
- **Policy notes:**
  - Use **gclid-only offline import**. Google's customer-data rules list purchases of medical devices as sensitive, so **don't** use Enhanced Conversions with hashed phone or email for these sales, and never use Customer Match.
  - Keep health details (the "Need" column) inside the clinic's sheet only.
- **More premium levers:**
  - Premium-intent keywords: invisible, rechargeable, Bluetooth, brand models.
  - **Household income** bid adjustments (Google lists India among supported countries). Use it for observation and bid adjustment, not exclusion.
  - Higher bids in affluent localities (location bid adjustments).
  - Premium landing pages (`/hearing-aids/invisible/`, `/hearing-aids/rechargeable-bluetooth/`).

## 6. Rollout order

| Week | Do | Owner needs to |
|---|---|---|
| 0 | Advertiser verification; GA4 ↔ Ads link; import `call_click` / `whatsapp_click` / `generate_lead`; re-import the updated GTM container (adds `lead_tier`) | ★ billing, GST/PAN documents, Google Business Profile manager access, lead sheet |
| 1–2 | Search: centre radius campaigns (Dwarka, Uttam Nagar) + Delhi NCR generic + brand ad groups; call assets; 5-minute callback rule | ★ assign a person to answer leads during open hours |
| 3–4 | Area ad groups and pages for the top 5 localities by search-terms data; "Coming to Delhi" campaign | ★ confirm the one-visit process for travellers |
| 5–8 | First sale-value uploads → switch to Maximise conversion value; household-income and location bid adjustments | ★ staff fill "Sale value" for every sale |
| 8+ | Tie-up city campaigns (leads come to us and are passed on); Performance Max with Google audience signals only (no customer lists) | ★ hand tie-up leads over the same hour |

## 7. What we will not do (protects the account)
- No ad text implying a condition ("Are you…", "Can't hear?"), no cure or guarantee claims, no "best / No. 1" without proof.
- No competitor names (hear.com, Amplifon…) in ad text. Bidding on their names as keywords is allowed but low value; test small.
- No patient lists uploaded, no remarketing on health pages, no fake Google Business Profile addresses, no duplicate accounts.

Sources: see `GOOGLE-ADS-PLAYBOOK.md` plus [hear.com India](https://www.hear.com/in/), [Google: advanced location options](https://support.google.com/google-ads/answer/1722038), [Google: demographic targeting (household income countries)](https://support.google.com/google-ads/answer/2580383), [Google: offline conversion import](https://support.google.com/google-ads/answer/15479791).
