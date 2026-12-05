# Google Ads playbook: hearing care in India (Soundrich Hearing)

Researched 2026-12-05 from Google's own policy pages (linked at the end) plus Indian advertising law. Re-check Google's pages before each new campaign type: health rules change several times a year.

## 1. The short answer to "Google only allows some words in health"

That's half true, and the half that's wrong costs leads if you believe it.

- **Keywords are not the problem.** On **Search**, you can bid on `hearing aid price`, `hearing test near me`, `hearing aid clinic Dwarka`, `Phonak hearing aid price`, `kaan ki machine` and so on. None of Google's pages restricts hearing-aid or audiology keywords in India. The India-specific health rules cover only online pharmacies, prescription drugs, OTC medicines and pre-natal sex determination.
- **What is restricted:**
  1. **Who you target.** Health is a "sensitive interest category", so you cannot use your own audience lists: remarketing, Customer Match, lookalikes and audience expansion.
  2. **How you word ads.** Copy must not suggest Google knows the viewer has hearing loss.
  3. **What you claim.** Indian law bans "cure deafness" style claims and unsubstantiated superlatives.
- The warning label clients see is **"Eligible (limited) – Health in personalised advertising"**. It is **not a disapproval**. The ad still runs on Search. It only means those audience lists can't be used, and we weren't going to use them anyway.

So the winning approach is: **Search-first, high-intent keywords, local targeting, call and WhatsApp conversions, and clean copy.**

## 2. The rules, and what each means for us

| # | Rule (source) | What it means | Our setup |
|---|---|---|---|
| 1 | **Health is a sensitive category** (Google: *Health in personalised advertising*). Covers "chronic health conditions", "medical devices" and "disabilities, even when content is oriented toward the user's primary caretaker". | Google doesn't name hearing loss, but it fits all three, so treat every Soundrich campaign as health-sensitive. Ads aimed at a son or daughter booking for a parent are covered too. | Assume "limited" on every campaign; that's normal. |
| 2 | **No advertiser-curated audiences** (Google: *Restricted targeting in Personalised advertising*): no Customer Match, no "Your data segments" (remarketing), no lookalikes, no audience expansion. | Never upload a patient or lead list. Never build "visited hearing-loss page" remarketing lists. Don't use negative remarketing lists to steer targeting. | Site already sends `ad_personalization: denied` permanently (Consent Mode). Keep it. |
| 3 | **Google's own audiences are allowed**: in-market, affinity, demographics, life events, location. Custom segments built on health landing pages serve **only on Display**. | On Search, use in-market "Hearing aids" / "Health services" as **observation** (bid adjust), not targeting. | Add as observation after 2–4 weeks of data. |
| 4 | **Ad copy must not imply knowledge of a condition.** (Agency reports and the policy's intent agree on this. Google's page has no word-for-word example.) | ✗ "Are you losing your hearing?" ✗ "Struggling to hear your family?" ✗ "Your hearing loss can be fixed." ✓ "Free hearing test in Dwarka" ✓ "Hearing aids from ₹20,990" ✓ "Book a test for your parents". | Copy bank in §4 follows this. |
| 5 | **Drugs and Magic Remedies Act, 1954**: deafness is in the Schedule of diseases whose "cures" may not be advertised. | Never say: cure, ilaj guarantee, "get your natural hearing back", "reverse hearing loss", "permanent solution", "tinnitus cure". A hearing aid *helps you hear*; it does not cure. | Site copy already says "help", "improve" and "manage". |
| 6 | **ASCI code + Consumer Protection Act 2019 / misleading-ads guidelines 2022.** ASCI has upheld complaints against hearing brands for "World's best", "World's largest…" and unsupported stats. | No "best", "No. 1", "cheapest", "lowest price in Delhi" in ads unless we can prove it. "10,000+ clients" and "99.9% satisfaction" are owner-confirmed; keep the written confirmation on file. | "Call Now for Best Price" on the home hero is fine as a button but **not** ad copy. |
| 7 | **Healthcare & medicines policy**: no speculative or experimental treatments, no unapproved products claimed safe or effective. | Don't advertise stem-cell, ayurvedic "hearing restore", ear drops or supplements. Hearing aids are CDSCO-regulated medical devices (reported Class B); we sell branded, imported devices, which is fine. | Only advertise tests, hearing aids, fitting, repair and home visits. |
| 8 | **Misrepresentation and destination rules**: prices and offers in ads must match the landing page. "Free" must be truly free. | "From ₹20,990", "Free hearing test" and "Free home visit in Delhi NCR" are all on the LPs and owner-confirmed. BERA/ASSR are paid, so never call them free. | `/lp/*` pages carry the same facts from `site.json`. |
| 9 | **Trademarks**: bidding on brand or competitor **keywords** is allowed. Brand names in **ad text** can be restricted if the owner complains; authorised resellers usually qualify for an exception. | Phonak, Signia and the other brands we sell: OK as keywords, and in ad text while the LP shows those products. Competitor names (Amplifon, hear.com, HearingSol…): keywords only, **never** in ad text. | Brand ad group points to `/lp/hearing-aids/`. |
| 10 | **Limited Ad Serving (posted 5 Aug 2026, rolling out to 2028)**: new or "unqualified" advertisers get impression limits. Factors include verification status, account maturity and policy history. | A brand-new account starts throttled. Complete **advertiser verification** on day 1 (business documents in exactly the name on GST/PAN, payment profile = Business). Avoid disapprovals early: every one hurts "policy history". | Owner action, see §6. |
| 11 | **Phone numbers / WhatsApp in ad text** aren't allowed as plain text. | Use **call assets** (+91 98112 24051, scheduled for open hours) and a **WhatsApp/message asset** where available. | |
| 12 | **Under-18s** never get personalised ads. | Irrelevant for parent-led children's hearing searches on Search, which are keyword-based. | |

## 3. Keywords that win leads (Search, India)

All of these are allowed. Start with **phrase and exact match**. Add broad match only after 30+ conversions, with Smart Bidding.

**Highest intent (biggest share of budget)**
- `hearing aid price`, `hearing aid price in delhi`, `hearing aid cost`, `hearing machine price`, `kaan ki machine price`, `sunne ki machine`
- `hearing aid near me`, `hearing aid clinic near me`, `hearing aid centre dwarka` / `uttam nagar` / `janakpuri` / `najafgarh` / `gurgaon` / `noida` / `faridabad` / `ghaziabad`
- `hearing test near me`, `free hearing test delhi`, `audiometry test near me`, `ear test near me`, `audiologist near me`
- `invisible hearing aid price`, `rechargeable hearing aid price`, `digital hearing aid price`, `hearing aid for old age`
- `hearing aid home visit`, `hearing test at home delhi`

**Brand (authorised dealer)**: `phonak hearing aid price`, `signia hearing aid price`, `oticon / resound / widex / starkey hearing aid delhi`

**Repair / servicing**: `hearing aid repair near me`, `hearing aid service centre delhi` (we service aids bought anywhere)

**Competitor (small, test only)**: competitor brand names as exact match, generic ad text, no names in copy.

**Negative keywords (add on day 1)**: `free hearing aid government`, `adip`, `scheme`, `job`, `jobs`, `vacancy`, `course`, `baslp`, `admission`, `salary`, `pdf`, `ppt`, `wikipedia`, `meaning`, `diagram`, `amazon`, `flipkart`, `app`, `mobile app`, `toy`, `₹500`, `500 rs`, `cheap chinese`, `wholesale`, `distributor`, `dealership`, `franchise`, `ear wax removal` (unless offered), `cochlear implant surgery` (unless offered), `ayurvedic`, `home remedy`, `gharelu upay`.

Indian searchers often say "hearing **machine**" and Hindi "kaan ki machine / sunne ki machine". Competitors that only bid on "hearing aid" miss this traffic. Hindi LPs exist (`/hi/…`) for matching Hindi ads.

## 4. Copy bank (policy-safe)

Headlines (≤30 chars):
- Free Hearing Test in Dwarka
- Hearing Aids From ₹20,990
- Free Home Visit, All Delhi NCR
- Phonak, Signia, Oticon & More
- Book a Hearing Test Today
- Hearing Test for Your Parents
- RCI-Registered Audiologist
- 10,000+ Clients Served
- Try Before You Buy*  ← only if the 7-day home trial is confirmed for the campaign period
- Open Mon–Sat, 10 AM–6 PM

Descriptions (≤90 chars):
- Get a 20–30 minute hearing test by an RCI-registered audiologist. Book on call or WhatsApp.
- Compare top brands side by side, fitted and fine-tuned at our Dwarka and Uttam Nagar centres.
- We service hearing aids of all major brands, even if bought elsewhere. Visit or book a home visit.

Never: "Are you…", "Your hearing loss…", "Can't hear?", cure, guarantee, best, No.1, cheapest, "restore natural hearing".

## 5. Campaign structure to beat competitors

1. **Search – Delhi NCR (core)**: radius around Dwarka and Uttam Nagar plus Delhi NCR cities; location option *Presence* (people in or regularly in the area). Ad groups: Price · Near me / clinic · Hearing test · Home visit · Brands · Repair. Final URLs: `/lp/hearing-aids/`, `/lp/free-hearing-test/`, `/lp/home-visit/`.
2. **Ad schedule**: full bids Mon–Sat 10:00–18:00 when calls are answered; lower bids (or WhatsApp-led ads) outside hours and Sunday.
3. **Assets**: call (scheduled), location (needs Google Business Profile manager access), sitelinks to price/test/home visit/brands, callouts ("Free home visit", "All major brands", "RCI-registered audiologist"), structured snippet (Brands), price assets (from ₹20,990).
4. **Bidding**: Maximise clicks with a CPC cap for 2–3 weeks → Maximise conversions → tCPA once ≥30 conversions/month.
5. **Performance Max**: only after Search has conversion history. Give it Google audience signals (in-market), **never** customer lists. Exclude brand terms.
6. **Tie-up cities (Varanasi, Ahmedabad, Patna, Noida)**: separate small campaigns, ad text names the city, only after the phone routing is confirmed.
7. **Measure what matters**: `call_click`, `whatsapp_click` and `generate_lead` are already GA4 key events. Import them to Ads after linking GA4 ↔ Ads; add Google forwarding-number call tracking (calls ≥60 s) as the primary conversion. Feed back "visited clinic / bought" offline later if the clinic logs gclid (no health data in uploads).

## 6. Day-1 checklist (owner actions marked ★)

- ★ Billing + budget; payment profile type **Business**, name exactly as on GST/PAN.
- ★ Advertiser verification documents (registration certificate/GST + authorised person's ID).
- ★ Google Business Profile manager access for both main clinics (for location assets and local reach).
- Link GA4 ↔ Ads, import key events, set call conversion.
- Build Search campaign per §5 with §3 keywords/negatives and §4 copy.
- Review every ad's policy status on the first day. Fix any disapproval immediately (policy history affects Limited Ad Serving).
- Weekly: search-terms report → add negatives; check calls answered within open hours.

## 7. How sure is each point

- **Verified on Google's own pages** (Dec 2026): rules 1, 2, 3, 7, 10; India country specifics; April 2026 pharmacy update.
- **Indian law, primary text referenced**: rule 5 (DMR Act Schedule lists deafness). ASCI hearing-aid rulings are from 2016–2020 press releases.
- **Industry practice, not quoted from Google**: rule 4 wording examples, rule 9 reseller exception, rule 11. Treat as strong guidance; if Google flags an ad, use the in-account policy detail and appeal.
- **Unknown until Keyword Planner is run on the live account**: Delhi CPCs and volumes. No reliable public India figures exist.

## Sources
- Google – Restricted targeting in personalised advertising: https://support.google.com/adspolicy/answer/143465
- Google – Health in personalised advertising: https://support.google.com/adspolicy/answer/16701855
- Google – Healthcare and medicines: https://support.google.com/adspolicy/answer/176031
- Google – Healthcare and medicines update, April 2026: https://support.google.com/adspolicy/answer/16990310
- Google – Limited Ad Serving update, August 2026: https://support.google.com/adspolicy/answer/17344822
- Google – Advertiser verification: https://support.google.com/adspolicy/answer/9703665 and documents: https://support.google.com/adspolicy/answer/9872280
- Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954: https://www.indiacode.nic.in/handle/123456789/1412
- ASCI complaint rulings incl. hearing-aid ads: https://www.ascionline.in/wp-content/uploads/2022/09/asci-nov-ccc.pdf (and other CCC releases)
- CMS guide, advertising medical devices in India: https://cms.law/en/int/expert-guides/cms-expert-guide-to-advertising-of-medicines-and-medical-devices/india
- Industry: ads.expert on "Eligible (limited)"; curvecompliance.com audiology guide
