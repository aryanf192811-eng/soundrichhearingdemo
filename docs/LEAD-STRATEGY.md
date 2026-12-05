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

1. **A verified Google Business Profile for every real centre**, including tie-up centres, at their real staffed address with signage. Only real premises qualify: a fake or virtual address gets the profile suspended. This is the single biggest lever for "near me" in each area.
2. **A campaign per centre with a radius around it** (for example 6–8 km), plus a +20–40% bid adjustment on the inner 3 km. Keywords: `hearing aid <area>`, `hearing aid near <area>`, `hearing test <area>`, plus the generic near-me terms. The ad text names the area and the centre ("Hearing aid centre near Model Town").
3. **Location assets** linked to each centre's profile, so the ad shows the address and distance. An aggregator can't show a local address.
4. **An area page per locality we serve**, with real local facts: nearest centre, home-visit coverage, directions. We have six; add more only where we serve with a centre or home visits. Thin copy-paste "doorway" pages get demoted, so each must have unique, useful content.
5. **Speed to lead.** Most clinic leads are won by whoever calls first. Target: **callback within 5 minutes** during open hours, a WhatsApp auto-reply outside them, and missed calls returned the same hour. This is hear.com's real advantage; match it.
6. **Route the lead to the nearest centre.** The booking form now asks for **area or pincode** (built, below). Staff send the lead to the nearest centre or tie-up centre the same hour.

## 4. People who come to Delhi from other states

Many patients from UP, Bihar, Uttarakhand, Haryana, Punjab, Rajasthan, J&K and MP travel to Delhi for hearing care. They search **before** travelling, from home: "hearing aid clinic in delhi", "best hearing aid centre delhi", "delhi hearing aid price".

- **"Coming to Delhi" campaign:**
  - Target India minus Delhi NCR, with location option *Presence or interest*.
  - Use only keywords that **contain "delhi"** (or Dwarka/Uttam Nagar), so we pay only for people planning a Delhi visit.
  - Ad text: "Visiting Delhi? Plan your hearing test and fitting in one trip". **Needs owner confirmation** that a test, trial and fitting can be done in one visit or on consecutive days.
- **Landing page `/lp/visit-delhi/`:** how to reach us (Dwarka is next to IGI Airport and on the Blue Line metro), what happens in one visit, what to bring, WhatsApp to plan the date. Build it once the owner confirms the one-visit process.
- **Tie-up cities (Varanasi, Patna, Ahmedabad):** catch these leads **at home** with small local campaigns, once each centre has a verified profile and a confirmed phone route. Hindi ads and Hindi landing pages for UP and Bihar.

## 5. Premium customers first: the value-based system

Lead volume alone makes Google find cheap leads. To find **premium buyers** (₹3 lakh+ pairs), Google must learn which clicks turn into big sales:

```
Ad click (gclid) → website form (Lead ID + gclid saved to the clinic's Google Sheet)
   → staff mark "Sale value" when the patient buys
   → weekly upload: gclid + time + value (no name, phone or health details)
   → Google Ads bids on "Maximise conversion value" and learns which searches, areas, times and devices buy premium
```

**Built today (live on the site):**
- **New form fields:** "Your area or pincode" and "Hearing aid budget" (Basic / Mid-range / Premium, using our published price bands). Both are optional and appear in the WhatsApp message.
- **`lead_tier`** (budget band only) goes to GA4/GTM with `generate_lead`. No name, phone, area or health details are sent to analytics.
- **Lead sheet hook:**
  - When the owner connects a Google Sheet, every form lead is saved there **before** WhatsApp opens, so leads are never lost. Each row gets a **Lead ID**, also shown in the WhatsApp message so the chat and the row can be matched, plus the click IDs and UTM tags.
  - `tools/lead-sheet.gs` is the sheet script. It optionally emails the clinic for each lead (marking PREMIUM), and `exportAdsConversions()` builds the Google Ads offline-conversion upload.
- **Setup (owner's Google account, 10 minutes):**
  1. Create a Google Sheet.
  2. Go to Extensions → Apps Script, paste `tools/lead-sheet.gs` and set `NOTIFY` to the clinic email.
  3. Deploy → New deployment → Web app: execute as *Me*, access *Anyone*. Copy the `/exec` URL.
  4. Put the URL in `src/data/site.json` → `leadWebhook`, then build and push. The security policy and page attribute switch on automatically.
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
| 8+ | Tie-up centre profiles + local campaigns; Performance Max with Google audience signals only (no customer lists) | ★ tie-up centres' real addresses, phones, signage |

## 7. What we will not do (protects the account)
- No ad text implying a condition ("Are you…", "Can't hear?"), no cure or guarantee claims, no "best / No. 1" without proof.
- No competitor names (hear.com, Amplifon…) in ad text. Bidding on their names as keywords is allowed but low value; test small.
- No patient lists uploaded, no remarketing on health pages, no fake Google Business Profile addresses, no duplicate accounts.

Sources: see `GOOGLE-ADS-PLAYBOOK.md` plus [hear.com India](https://www.hear.com/in/), [Google: advanced location options](https://support.google.com/google-ads/answer/1722038), [Google: demographic targeting (household income countries)](https://support.google.com/google-ads/answer/2580383), [Google: offline conversion import](https://support.google.com/google-ads/answer/15479791).
