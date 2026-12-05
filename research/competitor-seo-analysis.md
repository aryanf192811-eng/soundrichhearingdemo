# Soundrich Hearing: Competitive SEO Analysis and Rebuild Blueprint

Prepared: 5 Dec 2026. Scope: Google India rankings for commercial, local, brand/price and informational hearing-aid queries for clinics in Delhi NCR (Dwarka, Uttam Nagar, South Ex, Noida), Varanasi, Ahmedabad and Patna.

---

## 0. Method and limits (read first)

- **SERP data:** I used the WebSearch tool (standard mode), which is **US-based, not Google India**. It returns no rank positions, no local pack and no personalisation. The "who ranks" notes below say which domains came up repeatedly for each query. Treat them as signals of visibility, **not verified Google.co.in top-5 positions**. Before you commit budget, check positions with a real India SERP tool (Semrush/Ahrefs India DB, or a manual incognito check from a Delhi IP).
- **On-page data:** I downloaded the raw HTML of about 60 competitor pages with curl and parsed it with a script for title, meta description, canonical, robots, hreflang, H1/H2, JSON-LD `@type`s, approximate visible word count (including nav and footer), script count and stack. I crawled the XML sitemaps of 7 sites to get their URL structure. Every number below comes from those fetches on 5 Dec 2026.
- **Performance:** The PageSpeed Insights API returned 404 to anonymous calls, so **I have no Core Web Vitals or CrUX field data**. The only performance evidence is server TTFB and HTML payload, measured 3 times with curl from one location. These are rough proxies, not CWV.
- **Not found:** I found no web presence for "Earzone", "Sanjeevani hearing" or "AudioCare Delhi" (searched by name and with "Delhi"). They are probably small single-clinic businesses that live mainly on GBP and Justdial. I analysed the actual visible competitors instead.

---

## 1. Competitor-by-competitor findings

### SERP visibility snapshot (US-index proxy, not verified for Google India)

| Query | Domains that came up repeatedly in results |
|---|---|
| hearing aid price in India | amplifon.com/in (prices page and magazine), hear.com/in, bajajfinserv.in, earsolutions.in (several URLs), hearcure.in (price-list guide), hearinghope.in blog, Moolchand blog; marketplace noise (tradeindia, indiamart) |
| best hearing aid clinic in Delhi | earsolutions.in (4+ URLs), amplifon.com/in Delhi locator, signia.net/en-in dealer-locator pages for individual clinics, practo, lyfboat, BLK-Max |
| hearing test Delhi | hearinghope.in/services/hearing-test-delhi, hearcure.in (city test pages), maxhealthcare.in, apollospectra.com, practo, amplifon |
| Signia hearing aid price India | hearcure.in (6+ programmatic URLs), earsolutions.in (5+ URLs), bajajfinserv.in, vrhearingclinic.com, hearinghope.in |
| Phonak hearing aid price India | earsolutions.in (5+), hearcure.in (6+), indiamart/tradeindia, Moolchand blog |
| hearing aid Dwarka | amplifon (Dwarka store), hearcure.in, earsolutions.in, practo (Hearing Plus Dwarka), widex.com/en-in and signia.net dealer pages, clinicspots.com (Dwarka sector pages) |
| hearing aids near me Noida | earsolutions.in, hearcure.in (/noida/clinic), indiacentres.amplifon.com, widex dealer pages, softhear |
| hearing aid Varanasi / Patna / Ahmedabad | earsolutions.in, hearcure.in, hearzap.com store pages, amplifon (Ahmedabad), Signia/Widex dealer-locator pages, threebestrated.in, indiamart |
| types of hearing aids | International authority sites only: FDA, Cleveland Clinic, RNID, Which?, Stanford. No Indian clinic in this US index |
| tinnitus | amplifon.com/web/in (tinnitus hub), hear.com/in, earsolutions.in, hearcure.in, journals |

**Pattern:** For commercial, price and local queries, two Indian dealer networks dominate: **Ear Solutions** and **HearCure**. Both use aggressive programmatic page sets. Amplifon is present on price and locator queries. Brand dealer locators (Signia, Widex) and directories (Practo, Justdial, clinicspots, threebestrated) take the local and long-tail slots. Soundrich itself did not come up for any head term, apart from its Signia dealer-locator listing.

---

### 1.1 Ear Solutions (earsolutions.in): strongest direct competitor

- **Scale and stack:** WordPress + Elementor + Rank Math-style `@graph`. The sitemap has **1,122 URLs**: 348 `/product/` pages (one per model), 19 `/product-category/` pages (brand and series), 18 patient stories, and about 737 flat root-level pages and posts.
- **URL pattern:** Flat slugs at root. Examples:
  - Location pages: `/hearing-aid-centre-dwarka-new-delhi/`, `/hearing-aid-clinic-in-ahmedabad/`
  - City hubs: `/hearing-aids-delhi/`
  - Price pages: `/hearing-aid-prices/`, `/phonak-hearing-aid/`
  - Audiologist pages: `/audiologist-in-delhi/`
  - Blog-style comparisons at root: `/phonak-vs-signia-hearing-aids-which-is-better-in-india-2026-guide/`
  
  They have city-level and clinic-level pages for 30+ cities, plus near-duplicate blog-style location posts.
- **Titles and meta:** Strong, keyword-first, with a price anchor and CTA:
  - "Phonak Hearing Aids in India: Models & Price from ₹29,750"
  - "Hearing Aid Centre in Dwarka, Sector 7, New Delhi | Ear Solutions"
  - "Hearing Aid Prices in India 2026 | Top Models at Ear Solutions"
  
  Meta descriptions include price, "Free hearing test & trial", "0% EMI" and a star rating claim.
- **H1s:** Match the main keyword: "Best Digital Hearing Aid centre in Delhi", "Ear Solutions Hearing Aid Centre Dwarka, New Delhi", "Hearing Aid Prices in India 2026: Compare Hearing Aid Brands & Models". The homepage has a duplicated H1.
- **Clinic page template** (`/hearing-aid-centre-dwarka-new-delhi/`, about 1,200 words): Brands stocked, online booking, directions and parking, "before your visit", monthly offers, local reviews, "areas we serve", and an FAQ (address, free test, local price, repairs).
- **Price page** (`/hearing-aid-prices/`, about 3,300 words): Covers price by tier, price by type (BTE/RIC/ITE/CIC), a brand comparison table, what the price includes, EMI, and GST/government schemes/insurance. This is the most complete price hub I saw.
- **Schema:** Every page carries the same boilerplate:
  - WebPage, BreadcrumbList, WebSite and Organization (Noida HQ address).
  - Two **Product** blocks where the "product" is *Ear Solutions itself*, with AggregateRating 4.8 / 1,998 and 4.9 / 5,000, plus Review and AggregateOffer ₹25,000–₹8,50,000.
  - FAQPage.
  
  **There is no MedicalClinic or LocalBusiness on the clinic pages.** Marking up the company as a Product to get review stars is a self-serving-review pattern that Google's guidelines say is ineligible for review rich results. It is a risk for them, not a model to copy.
- **Hreflang:** Declares hi/kn/ml/mr/ta/te alternates, but the Hindi alternate URL **redirects back to the English page**. The implementation is broken (and x-default is declared twice). They tried multilingual and did not finish it.
- **Indexing anomalies:** `/signia-hearing-aids/` returns `noindex, nofollow` and has no canonical. They seem to have shifted Signia equity to other URLs. Many of their URLs show up in results as `?p=` IDs, which points to messy canonicalisation.
- **E-E-A-T:** Claims "100+ audiologists" and "75+ clinics". The price page has a "reviewed by" mention, but I found no RCI registration numbers on the clinic pages I sampled.
- **Lead generation:** WhatsApp (api.whatsapp), callback forms, "Get your best price in under 2 minutes" quiz, downloadable price list, free home hearing test, 0% EMI, risk-free trial.
- **Performance proxy:** HTML is 400–577 KB uncompressed (about 90 KB compressed), 126–141 `<script>` tags per page, TTFB 0.9–1.3 s. The pages are heavy, typical of Elementor.

### 1.2 HearCure (hearcure.in): programmatic-SEO giant

- **Scale:** The sitemap index splits into blog, clinics, core, locations-a, locations-brand, locations-series, locations-type and products, for a total of **26,979 URLs**. Most are single-segment programmatic pages:
  - `/{service}-in-{locality}/`, for example `/affordable-hearing-aids-in-dwarka/`, `/affordable-hearing-aids-in-uttam-nagar/`, `/affordable-hearing-aids-in-south-extension/`, `/hearing-aid-price-in-dwarka/`, `/bte-hearing-aids-in-{locality}/`, `/bluetooth-hearing-aids-in-{locality}/`
  - `/{brand}-{series}-dealer-in-{city}/`, for example `/phonak-terra-dealer-in-patna/`, `/signia-run-dealer-in-kollam/`
  - Brand trees: `/signia/`, `/signia/hearing-aid-price/`, `/signia/series/active-ix/...` (Widex 258, Signia 208, Bernafon 158, ReSound 154, Oticon 143, Phonak 96 URLs)
  - City service pages: `/delhi/clinic/`, `/delhi/hearing-test/`, `/delhi/hearing-aid-trial/`, `/delhi/hearing-aid-repair/` (about 30 cities)
  - Guides: `/type/...` (256 URLs), `/guides/best-ric-hearing-aids-under-30000/`
- **URL churn:** Several URLs that the search index still shows now return 404, for example `/hearing-aid-dealers-in-dwarka/`, `/hearing-test-in-new-delhi/` and a tinnitus article. The site restructures often and loses equity.
- **Titles:** Price-anchored and templated:
  - "Affordable Hearing Aids in Dwarka — From ₹15,990 | HearCure"
  - "Hearing Aid Price in Dwarka | ₹25K–₹4.25L | Free Fitting"
  - "Signia Hearing Aid Price in India 2026 | From ₹10,990"
  - "Phonak Terra Hearing Aid Price in Patna 2026"
  
  The H1 equals the keyword.
- **Content depth:**
  - Locality pages: 2,600–4,000 words, mostly templated (model cards, price tiers, EMI, "guaranteed lowest price", COD, FAQ).
  - `/signia/hearing-aid-price/`: **about 11,000 words** and a 1.2 MB page listing 92 models.
  - Price-list guide: about 3,800 words with data on 796 models.
- **Schema (the richest of any competitor):**
  - Sitewide: MedicalBusiness with Geo, OpeningHours and OfferCatalog/Service.
  - Clinic pages: CollectionPage, MedicalClinic and MedicalProcedure.
  - Price and dealer pages: Product + Brand + AggregateOffer, ItemList, HowTo, SpeakableSpecification and FAQPage.
  - Guides: BlogPosting with a Person author ("Dr. Sudheer Pandey, Senior Audiologist", linked author page).
- **E-E-A-T:** Named audiologist author pages, "RCI-certified audiologists" repeated in the copy, "Meet the HearCure Team in Dwarka" sections.
- **Lead generation:** Free test, 60-day home trial, 0% EMI from ₹999/month, COD, price-match guarantee, wa.me WhatsApp.
- **Performance proxy:** Fast and lean. TTFB about 0.3 s, only 3–4 scripts per page, about 21 KB compressed homepage. It looks like a custom SSR/static stack.
- **Weakness:** About 25,000 near-duplicate doorway pages, many for localities where it has no clinic. This is the "scaled content abuse" / doorway profile that Google's spam policies target. It works today, but it is fragile, and the 404 churn suggests they are already pruning.

### 1.3 Amplifon India (amplifon.com/in): authority brand, thin pages

- **Structure:** Only **86 URLs** in the /in/ sitemap, cleanly nested:
  - `/in/hearing-aids/` → `/hearing-aids-types/{bte|ric|ite}`, `/benefits/{bluetooth|rechargeable|invisible}`, `/prices-and-costs`, `/financing`
  - `/in/diseases-and-symptoms/` (27 URLs, for example `/tinnitus/tinnitus-causes|symptoms|treatments`, `/meniere-disease/...`, `/otitis/...`)
  - `/in/recognising-hearing-loss/` (12 URLs: types/conductive/sensorineural/noise-induced, signs, children)
  - `/in/living-with-hearing-aids/`, `/in/maintenance/`, `/in/amplifon-services-offers/free-hearing-test/...`
  - `/in/online-hearing-test`, `/in/store-locator`
  - A legacy `/web/in/` tinnitus hub also still ranks
  - Store pages: `/in/store-locator/hearing-aids-delhi/amplifon-delhi-dr-hans-ent-p31` plus a separate Yext-style `indiacentres.amplifon.com` subdomain
- **Indexing:** The Delhi city locator page `/in/store-locator/hearing-aids-delhi` is **`noindex, nofollow`**, yet it still appeared in results. Individual store pages are indexable.
- **Titles:** Short and brand-suffixed: "Explore price of hearing aids | Amplifon IN", "Tinnitus: Cause and Treatments | Amplifon India". **They are not optimised for "price in India".**
- **H1s:** Every page has 2–3 H1s because the "Amplifon is close to you: there are more than 220 clinics in India" banner is an H1.
- **Content depth:** Thin. The prices page is about 1,100 words including chrome, the RIC page about 800, the tinnitus page about 900. The pages **do not publish actual prices**.
- **Schema:**
  - Store pages: **MedicalBusiness** with PostalAddress, Geo, OpeningHours, ReserveAction (booking), AggregateRating and BreadcrumbList.
  - Content pages: BreadcrumbList only. No FAQPage, Article or MedicalWebPage.
  - Hreflang: en-in plus other markets.
- **E-E-A-T:** Corporate (70+ years, 220+ clinics, "our audiologists" page). No per-article reviewer.
- **Lead generation:** Excellent online hearing test ("Hearing Number"), free test booking with slot picker, callback, free trial, offers page.
- **Performance proxy:** AEM stack, TTFB 1.4–2.0 s, about 15 KB compressed HTML.
- **Takeaway:** Amplifon ranks on domain authority, not page quality. Deeper, India-specific pages with real prices can beat it.

### 1.4 hear.com India (hear.com/in): lead-gen funnel, weak technical SEO

- **Structure:** WordPress-like subfolder `/in/`, not in hear.com's main sitemap (I found no India sitemap). Sections:
  - `/in/hearing-aids/` (with BTE, ITE, rechargeable, batteries, bluetooth, tinnitus masker, CROS/BiCROS, earmolds, technology, `/prices/`)
  - `/in/hearing-aids/signia/` (single manufacturer)
  - `/in/hearing-loss/{tinnitus|otitis-media|...}`
  - Understanding-hearing articles, `/in/news/...`, `/in/customer-stories/`
- **Technical problems I observed:**
  - **No meta description, no canonical and no `<html lang>`** on any /in/ page I checked.
  - Every page has a duplicate first H1 (the brand tagline), for example the prices page H1 "hear.com – India's leading destination…" plus "What is the average price…".
  - JSON-LD is limited to WebSite, WebPage and Breadcrumb.
  - Search results show many `?p=` URLs.
- **Content:** Prices page about 600 words (high-end about ₹3 lakh, mid-range about ₹70k per ear, no model-level prices). Tinnitus page about 1,200 words. Signia page about 400 words.
- **Lead generation:** The best-in-class funnel. "Born before 1975? You're eligible for a trial" qualifier, state-selector questionnaire, callback, a single phone number, home visits in 200+ cities. The partner network claims are inconsistent across pages (1,000+ / 750+ / 500+ clinics). Footer: "Powered by Soundrise Hearing Solutions pvt ltd".
- **E-E-A-T:** Generic "1,500+ certified audiologists". No named professionals.
- **Performance proxy:** Fast (TTFB about 0.2 s, about 21 KB compressed).

### 1.5 Hearing Hope (hearinghope.in): modern Delhi NCR challenger

- **Structure:** Next.js. 170 sitemap URLs:
  - 137 product/model pages under `/hearing-aids/...` (some at root, for example `/widex-moment-mbb2-330-bte-hearing-aid-ear`)
  - 11 `/services/...` pages (for example `/services/hearing-test-delhi`, `/services/hearing-aid-center-delhi`)
  - `/pricing` (MRP list, about 6,300 words), `/clinics`, and a 13-post `/blog/`
- **Critical bugs:**
  - `/pricing` and `/clinics` have a **canonical pointing to the homepage**.
  - `/services/hearing-test-delhi` is **`noindex`**, has no H1, and also canonicalises to the homepage, yet it surfaced in results for "hearing test Delhi" (probably from an older index state).
  - The site is also mirrored at `hearing-hope.vercel.app`, which creates duplicate content.
- **Schema:**
  - Homepage: MedicalBusiness + LocalBusiness, AggregateRating, FAQPage, ItemList of Products, and MedicalClinic + Geo for each clinic.
  - Product pages: Product.
- **E-E-A-T (the best I saw):** Product pages carry **"Medically reviewed by [named reviewer], [date]"**, a "short answer" box, a "who this is for" section, and **"Sources and further reading"**. This is the right YMYL pattern.
- **Lead generation:** Free test for senior citizens, home trials, WhatsApp, transparent MRP list.
- **Performance proxy:** TTFB about 0.3 s, but the homepage is **2 MB HTML / 169 KB compressed with 582 images**, which is heavy.

### 1.6 HearZap (hearzap.com): retail chain with clean store architecture

- **Structure:** Next.js. 816 sitemap URLs:
  - `/hearing-aids/{bte|ric|ite|iic}-hearing-aids`, `/hearing-aids/price/{basic|essential|standard|classic|advanced|premium|elite}` (price-tier pages)
  - `/hearing-aids/compare`, `/hearing-aid-finder`, `/rapid-hearing-test`, `/download-pricing`
  - `/store-finder/by-state/...` (13) and `/store-finder/by-city/...` (94)
  - `/stores/{locality}`, for example `/stores/dr-colony` in Patna
  - `/blogs/{slug}` (large ENT and condition library: pulsatile tinnitus, mastoiditis, vertigo and more)
- **Titles:** "Hearzap Dr. Colony, Patna: Best Hearing Aid Store in Dr. Colony, Patna". The homepage has no H1.
- **Schema:**
  - Store pages: MedicalBusiness + PostalAddress + Geo + Breadcrumb.
  - Blogs: BlogPosting + FAQPage, but the author is "Team Hearzap" (weak E-E-A-T).
- **Content:** Price-tier pages are thin (about 350 words). Blogs run about 1,600 words.
- **Lead generation:** Rapid online hearing test, hearing-aid finder quiz, compare tool, WhatsApp, book appointment, e-shop.
- **Performance proxy:** TTFB about 0.3 s.

### 1.7 HearingSol (hearingsol.com): Delhi NCR content farm

- **Structure:** WordPress 6.0 (outdated). 763 URLs: **421 `/faq/` pages**, 182 `/articles/` and 141 `/help/` pages, plus a few `/consult/` and about pages.
- **SEO quality:**
  - The homepage title "HearingSol: Hearing, Audiology & Speech Clinic in Delhi NCR India" is fine.
  - The FAQ archive has the title "FAQs Archive - HearingSol" and no H1. The articles hub has no H1.
  - `/consult/` is about 160 words.
  - Schema is minimal: Organization, WebSite, Breadcrumb, CollectionPage. No MedicalClinic and no FAQPage on the FAQ pages.
- **Takeaway:** It wins long-tail informational queries through sheer volume of Q&A pages. The pages are weak individually. Its relevance: one-question-per-page FAQs can rank for long tail, but a better-structured hub would beat them.

### 1.8 Hearing Plus (hearingplus.in): eastern India chain (Kolkata HQ)

- Positions itself as "Hearing Aid Clinic in Kolkata & Eastern India" with 20+ clinics. The homepage has **no H1**, about 3,500 words, and sections on cost in India, brands, types, signs of hearing loss and home visits.
- Schema is Yoast boilerplate (Organization, WebPage, Breadcrumb). The sitemap was not discoverable at standard paths.
- Delhi branches (Dwarka/Palam Extension, Model Town, Janakpuri, Karol Bagh, Laxmi Nagar, Saket) are visible mainly through **Practo and Policybazaar listings**, not their own city pages. Practo returned 403 to my fetcher, so I could not inspect those listings.
- Relevance to Patna: Practo lists Hearing Plus Rajapur Mainpura, Patna, and threebestrated.in features it.

### 1.9 Manufacturer sites: Signia India (signia.net/en-in) and Phonak India (phonak.com/en-in)

- **Signia:** The `/en-in/` homepage is about 300 words with 4 H1s. The `/en-in/hearing-aids/` page has 3 H1s and no JSON-LD. The **store locator creates one page per dealer** (`/en-in/store-locator/shop-details/in/{pin}/{city}/{dealer}/{uuid}`). These pages rank for "[city] hearing aid" long tail even though they are about 80 words with no schema. **Soundrich already has one:** "Soundrich Hearing Pvt Ltd", E-9 Om Vihar Extn, Uttam Nagar 110059.
- **Phonak:** `/en-in` is product-led (Infinio Ultra) with Corporation and WebSite schema and a "find a provider" locator. `/en-in/hearing-test` returned 404 (the online test lives elsewhere). Neither manufacturer publishes **prices**, which is why dealers and aggregators own the "[brand] price India" queries.
- **Widex** (widex.com/en-in/shop-finder) has the same per-dealer pages and is visible for Dwarka, Noida, Varanasi, Patna and Ahmedabad.
- **Implication:** Make sure Soundrich is listed (with correct NAP and a link to the matching clinic page) in the Signia, Phonak, Widex, Oticon, ReSound and Starkey locators for **every** clinic. These are high-trust local citations that rank.

### 1.10 Aggregators and finance (non-clinic SERP competitors)

- **Bajaj Finserv:** Two pages that rank for price queries:
  - `/signia-hearing-aid-price-guide`: about 2,850 words, Article + FAQPage + Breadcrumb.
  - `/insights/hearing-aid-ear-machine-price`: targets the "**ear machine price**" Hinglish term in both title and H1.
- **Directories:** Practo (`/delhi/audiologist`, clinic profiles), clinicspots (pages for each Dwarka sector), Justdial, threebestrated.in (including a Hindi-language page, "पटना में 3 सर्वश्रेष्ठ श्रवण विशेषज्ञ"), IndiaMART. All of these take local slots that Soundrich should appear *inside*.
- **Hospitals** (Max, Apollo Spectra, BLK-Max, Paras Patna) hold "audiometry/hearing test [city]" with procedure pages.

### 1.11 Soundrich today (baseline, soundrichhearing.com)

- **Stack:** WordPress 7.1.5 + Elementor. TTFB **2.6–3.5 s**, the slowest of everything I measured. About 62 scripts on the homepage.
- **Sitemap:** 532 URLs, of which **196 are `/tag/` archives and 21 `/category/`** (thin and indexable), plus `/header/` and `/footer/` template URLs leaking into the sitemap, and duplicate `/privacy-policy/` and `/privacy-policy-for-soundrich-hearing/` and `/disclaimer/` pages.
- **Cannibalisation (severe):** Everything is a flat root-level post. Examples:
  - About 15 Dwarka-targeting URLs, such as `/audiologist-in-dwarka/`, `/best-hearing-aid-clinic-in-dwarka/`, `/hearing-test-in-dwarka/`, `/top-hearing-aid-in-dwarka-delhi-by-soundrich-hearing/` and `/why-soundrich-hearing-is-a-trusted-choice-for-hearing-aids-in-dwarka/`
  - At least 6 Signia price URLs
  - 3 copies of "how do hearing aids work", plus `-2` duplicate slugs
  - City posts for places with **no Soundrich clinic** (Mumbai, Chandigarh, Meerut, Gurugram, Faridabad), which are doorway risks
- **On-page problems:**
  - The homepage H1 is a sentence ("Looking for a hearing centre near you?…").
  - The title stuffs "Best Hearing Aids Delhi | Top Hearing Aid Dealers… | Best Hearing Aid Centre in Delhi".
  - The meta description starts with a phone number.
  - The Signia page's meta description literally begins with `content="` (a broken template).
  - Blog posts use **17 H1s** (every section heading is an H1).
  - `lang="en-US"`.
- **Schema:** A single LocalBusiness on the homepage with Dwarka Sector 11 address, hours of 7 days 10:00–18:00, and an empty `@id`. There is no per-clinic markup. **The NAP conflicts with the Signia locator**, which lists the Uttam Nagar address.
- **E-E-A-T:** The blog author archive is `/author/thebrandme/`, an agency account, not an audiologist. "RCI" appears once.
- **Strengths to keep:** "Hearing Aid Price in India 2026" section, brand pages (`/signia-hearing-aid/`, `/phonak-hearing-aid/`, `/oticon-hearing-aid/`, `/widex-hearing-aid/`, `/resound-hearing-aid/`), real patient stories (for example the 76-year-old Mrs Prasad with Styletto, Dwarka), `/services/` diagnostic test list (PTA, tympanometry, OAE, BERA, ASSR), and the PTA test price guide.

### 1.12 Cross-competitor matrix

| | Ear Solutions | HearCure | Amplifon | hear.com/in | Hearing Hope | HearZap | HearingSol | Soundrich now |
|---|---|---|---|---|---|---|---|---|
| Indexed-URL scale | ~1.1k | ~27k | 86 | small (no sitemap) | 170 | 816 | 763 | 532 (mostly tags) |
| Per-clinic page | Yes | Yes (+programmatic localities) | Yes | No | Yes (/clinics) | Yes (/stores/) | No | No (blog posts) |
| Public prices | Yes, model-level | Yes, model-level | No | Tier only | Yes, MRP list | Tier pages | No | Partial |
| Clinic schema | none (Org + fake Product) | MedicalBusiness / MedicalClinic | MedicalBusiness + ReserveAction | none | MedicalClinic | MedicalBusiness | none | 1 LocalBusiness |
| Product schema | self-referential | Product + AggregateOffer | – | – | Product | – | – | – |
| Named medical reviewer | weak | Yes (author pages) | No | No | Yes ("Medically reviewed by", sources) | No | No | No |
| Online hearing test | link | – | Yes (best) | Questionnaire | – | Yes | – | No |
| WhatsApp | Yes | Yes | – | – | Yes | Yes | Yes | Yes |
| TTFB (s) | ~1.0 | ~0.3 | ~1.6 | ~0.2 | ~0.3 | ~0.3 | ~0.9 | ~2.9 |

---

## 2. Keyword map

Intent: **T** = transactional, **C** = commercial investigation, **L** = local, **I** = informational. Search volumes are **not verified**; validate them in Google Keyword Planner (location: India, plus Delhi/UP/Bihar/Gujarat).

### 2.1 Commercial head terms

| Keyword cluster (incl. variants) | Intent | Owner page |
|---|---|---|
| hearing aids, hearing aid, digital hearing aids, hearing machine, **ear machine**, **kaan ki machine**, **sunne ki machine** | C/T | `/hearing-aids/` (hub) |
| hearing aid price in India, hearing aid cost, hearing machine price, **ear machine price**, **hearing aid ki keemat / kaan ki machine ka price / kaan ki machine kitne ki aati hai** | C | `/hearing-aid-price/` (price hub, with a Hinglish FAQ block) |
| best hearing aid in India, best hearing aid for old age / senior citizens, **budhape ke liye kaan ki machine** | C | `/hearing-aids/best-hearing-aids-india/` (editorial, audiologist-reviewed) |
| invisible hearing aid (price), smallest hearing aid, CIC/IIC hearing aid | C | `/hearing-aids/types/invisible-iic-cic/` |
| rechargeable hearing aids (price) | C | `/hearing-aids/features/rechargeable/` |
| bluetooth hearing aids (price) | C | `/hearing-aids/features/bluetooth/` |
| hearing aid on EMI, no-cost EMI hearing aid | T | `/hearing-aid-price/emi/` (or a section on the price hub) |
| hearing aid for children / kids | C | `/hearing-aids/children/` |
| hearing aid trial, free hearing aid trial | T | `/services/hearing-aid-trial/` |
| hearing aid repair, service centre, Signia service centre near me | T/L | `/services/hearing-aid-repair/` (+ brand anchors) |
| hearing aid batteries / accessories / domes | T | `/hearing-aids/accessories/` |

### 2.2 Brand and price cluster

| Keyword cluster | Intent | Owner page |
|---|---|---|
| Signia hearing aid, Signia hearing aid price (in India), Signia price list 2026 | C | `/hearing-aids/brands/signia/` (brand hub with price table) |
| Signia Styletto / Pure C&G / Silk / Insio / Motion / Active Pro price | C/T | `/hearing-aids/brands/signia/{model}/` (one per **series**, not per SKU) |
| Phonak hearing aid price India, Phonak Audeo Infinio / Sphere / Lumity / Terra / Naida / Virto price | C | `/hearing-aids/brands/phonak/` + `/phonak/{series}/` |
| Oticon (Intent, Real, Own, Zircon), Widex (Moment, SmartRIC, Allure), ReSound (Nexia, Omnia, Key), Starkey (Genesis/Edge AI) price | C | `/hearing-aids/brands/{brand}/` + series pages |
| Signia vs Phonak, Phonak vs Oticon, best hearing aid brand in India | C | `/hearing-aids/compare/{a}-vs-{b}/` + `/hearing-aids/brands/` hub |
| Signia dealer Delhi, Phonak dealer Delhi, authorised Signia centre Noida/Patna | L/T | Brand hub "Where to buy" block linking to clinic pages. **No separate dealer-in-{city} pages** |

### 2.3 Local cluster

| Keyword cluster | Intent | Owner page |
|---|---|---|
| hearing aid near me, hearing aid centre near me, audiologist near me, hearing test near me | L | `/clinics/` (locator) + GBP. "near me" is decided by GBP proximity and relevance; the site supports it |
| best hearing aid clinic in Delhi, hearing aid centre Delhi, hearing aid shop Delhi, audiologist Delhi | L/C | `/clinics/delhi-ncr/` (city hub) |
| hearing test Delhi, audiometry test Delhi, PTA test Delhi (price) | L/T | `/services/hearing-test/` + Delhi section; localised H2s on each clinic page |
| hearing aid Dwarka / Dwarka Sector 11 / Palam / Dwarka Mor | L | `/clinics/delhi-ncr/dwarka/` |
| hearing aid Uttam Nagar / Janakpuri / Vikaspuri / Om Vihar | L | `/clinics/delhi-ncr/uttam-nagar/` |
| hearing aid South Ex / South Delhi / Lajpat Nagar / Defence Colony / GK | L | `/clinics/delhi-ncr/south-extension/` |
| hearing aid Noida / Sector 18 / Greater Noida / Noida Extension | L | `/clinics/delhi-ncr/noida/` |
| hearing aid Varanasi / Banaras / BHU / Lanka / Sigra | L | `/clinics/varanasi/` |
| hearing aid Ahmedabad / Satellite / Navrangpura / Maninagar | L | `/clinics/ahmedabad/` |
| hearing aid Patna / Boring Road / Kankarbagh / Bailey Road | L | `/clinics/patna/` |
| hearing aid price in Delhi / Patna / Varanasi | L/C | Price section on each clinic/city page. **No separate pages** |
| **कान की मशीन वाराणसी / पटना** (Devanagari) | L | Hindi versions of the Varanasi and Patna clinic pages (phase 2) |

### 2.4 Informational cluster (topical authority / YMYL)

| Keyword cluster | Intent | Owner page |
|---|---|---|
| types of hearing aids, BTE/RIC/ITE/CIC/IIC meaning, **hearing aid kitne prakar ke hote hain** | I | `/hearing-aids/types/` hub + type pages |
| hearing loss symptoms, signs of hearing loss, **kam sunai dena / kaan se kam sunai dena** | I | `/hearing-loss/symptoms/` |
| types of hearing loss (sensorineural, conductive, mixed), degrees (mild–profound), audiogram explained | I | `/hearing-loss/types/`, `/hearing-loss/degrees/`, `/hearing-test/audiogram-explained/` |
| tinnitus, ringing in ears, tinnitus treatment, **kaan mein seeti bajna / kaan mein awaaz aana / kaan bajna ka ilaj** | I/C | `/tinnitus/` hub + `/tinnitus/causes/`, `/tinnitus/treatment/`, `/services/tinnitus-management/` |
| sudden hearing loss (emergency), ear wax, otitis media, vertigo, noise-induced hearing loss, earphones damage | I | `/hearing-loss/{condition}/` (selective. Do not try to outdo hospitals on pure ENT disease topics) |
| PTA test price, BERA test price, OAE test newborn, tympanometry | I/C | `/services/hearing-test/{pta|bera|oae|tympanometry}/` (with prices) |
| how hearing aids work, how long hearing aids last, getting used to hearing aids, cleaning hearing aids | I | `/blog/` (guides) + `/hearing-aids/` FAQ |
| hearing aid under government scheme / ADIP / CGHS / ECHS / insurance / GST on hearing aids | I/C | `/hearing-aid-price/schemes-insurance/` (high value; competitors only touch it briefly) |
| online hearing test, free hearing test | T | `/hearing-test-online/` (tool) + `/services/hearing-test/` |

**Hindi/Hinglish guidance:**

- Hinglish queries in Latin script ("kaan ki machine price", "ear machine", "hearing machine") are best served on the English pages. Put the terms in titles, H2s, FAQ questions and image alt text where natural. Bajaj Finserv ranks with "ear machine price" in its H1.
- Devanagari queries ("कान की मशीन", "कान में सीटी बजना", "बहरापन का इलाज") need real Hindi pages (section 4.3).

---

## 3. Recommended site architecture

**Principles:**

1. One URL per intent. Merge Soundrich's ~330 posts into about 90 strong pages and 301 the rest.
2. Nest the URLs so that the folders reflect the hubs.
3. Only create location pages where a real clinic or GBP exists.
4. Every money page gets prices, a named reviewing audiologist, and a CTA.
5. Trailing slash, lowercase, hyphens, no dates in slugs.

### 3.1 Page list

**Core and conversion**

| URL | Targets / purpose |
|---|---|
| `/` | Brand + "hearing aid clinic Delhi NCR" + "hearing aids India". Links to all hubs and all 7 clinics |
| `/book-appointment/` | Booking (clinic + slot + home-visit toggle), ReserveAction target |
| `/hearing-test-online/` | Online hearing screener (lead magnet; results by WhatsApp) |
| `/contact/` | Central NAP list and WhatsApp |
| `/about/` and `/about/our-audiologists/` | E-E-A-T: company history, RCI registrations |
| `/about/our-audiologists/{name}/` | Person profile (RCI CRR no., qualifications, clinics, articles reviewed) |
| `/reviews/` | Patient reviews (embedded GBP + video testimonials; no self-serving stars markup) |
| `/patient-stories/` and `/patient-stories/{slug}/` | Existing case stories (consented) |
| `/offers/` | Seasonal offers (replaces "dhamaka" posts) |
| `/privacy-policy/`, `/terms/`, `/medical-disclaimer/`, `/editorial-policy/` | Trust pages. **Editorial policy is required for YMYL** |

**Hearing aids hub**

| URL | Targets |
|---|---|
| `/hearing-aids/` | hearing aids, digital hearing aid, hearing machine, ear machine |
| `/hearing-aids/types/` | types of hearing aids |
| `/hearing-aids/types/bte/` | BTE hearing aid (price) |
| `/hearing-aids/types/ric/` | RIC / RITE hearing aid (price) |
| `/hearing-aids/types/ite-itc/` | ITE / ITC |
| `/hearing-aids/types/invisible-iic-cic/` | invisible / CIC / IIC (price) |
| `/hearing-aids/types/cros-bicros/` | single-sided deafness |
| `/hearing-aids/features/rechargeable/` | rechargeable hearing aids |
| `/hearing-aids/features/bluetooth/` | bluetooth hearing aids |
| `/hearing-aids/features/ai-hearing-aids/` | AI hearing aids |
| `/hearing-aids/best-hearing-aids-india/` | best hearing aid in India / for seniors (updated quarterly, reviewed) |
| `/hearing-aids/children/` | paediatric hearing aids |
| `/hearing-aids/seniors/` | hearing aid for old age |
| `/hearing-aids/accessories/` | batteries, chargers, streamers, domes |
| `/hearing-aids/compare/` and `/hearing-aids/compare/signia-vs-phonak/` (+3–5 more pairs) | brand-vs-brand queries |

**Brands (brand to series, never SKU-level at launch)**

| URL | Targets |
|---|---|
| `/hearing-aids/brands/` | best hearing aid brand in India |
| `/hearing-aids/brands/signia/` | Signia hearing aid (price India / Delhi), price table of all series |
| `/hearing-aids/brands/signia/styletto/`, `/pure-charge-go/`, `/silk/`, `/insio/`, `/motion/`, `/active-pro/` | Signia series price queries |
| `/hearing-aids/brands/phonak/` + `/audeo-infinio-sphere/`, `/audeo-lumity/`, `/terra/`, `/naida/`, `/virto/` | Phonak price queries |
| `/hearing-aids/brands/oticon/` + `/intent/`, `/real/`, `/own/`, `/zircon/` | Oticon |
| `/hearing-aids/brands/widex/` + `/moment/`, `/smartric/`, `/allure/` | Widex |
| `/hearing-aids/brands/resound/` + `/nexia/`, `/omnia/`, `/key/` | ReSound |
| `/hearing-aids/brands/starkey/` (only if Soundrich is authorised) | Starkey |

**Price hub (the main revenue keyword)**

| URL | Targets |
|---|---|
| `/hearing-aid-price/` | hearing aid price in India 2026, ear machine price, kaan ki machine price. Tier table, type table, brand table, model table, "what's included", FAQ. Dated "Last updated / reviewed by" |
| `/hearing-aid-price/emi/` | hearing aid on EMI / no-cost EMI |
| `/hearing-aid-price/schemes-insurance/` | ADIP scheme, CGHS/ECHS reimbursement, insurance, GST on hearing aids |
| `/hearing-aid-price/price-list-download/` | gated PDF (lead capture). Optional, can be a modal |

**Services**

| URL | Targets |
|---|---|
| `/services/` | hub |
| `/services/hearing-test/` | hearing test (Delhi), audiometry, free hearing test. Price + what happens + booking |
| `/services/hearing-test/pta-test/` | PTA test price |
| `/services/hearing-test/bera-test/` | BERA test price |
| `/services/hearing-test/oae-newborn-hearing-screening/` | OAE / newborn screening |
| `/services/hearing-test/tympanometry/` | impedance audiometry |
| `/services/hearing-test/audiogram-explained/` | how to read an audiogram (also an informational magnet) |
| `/services/hearing-aid-fitting/` | fitting, REM (real-ear measurement) |
| `/services/hearing-aid-trial/` | free trial |
| `/services/hearing-aid-repair/` | repair / service centre (all brands) |
| `/services/home-visit/` | home hearing test / home trial (Delhi NCR) |
| `/services/tinnitus-management/` | tinnitus treatment clinic |
| `/services/speech-therapy/` | only if offered |
| `/services/ear-wax-removal/` | only if offered by qualified staff; otherwise skip |

**Clinics (one per real location; each matches one GBP)**

| URL | Targets |
|---|---|
| `/clinics/` | hearing aid near me, locator with map |
| `/clinics/delhi-ncr/` | hearing aid clinic Delhi / best hearing aid clinic in Delhi (city hub, lists the 4 NCR clinics) |
| `/clinics/delhi-ncr/dwarka/` | hearing aid Dwarka, audiologist Dwarka, hearing test Dwarka (replaces ~15 posts) |
| `/clinics/delhi-ncr/uttam-nagar/` | Uttam Nagar, Janakpuri, Vikaspuri, Om Vihar |
| `/clinics/delhi-ncr/south-extension/` | South Ex, South Delhi, Lajpat Nagar, Defence Colony |
| `/clinics/delhi-ncr/noida/` | Noida, Sector 18, Greater Noida, Noida Extension |
| `/clinics/varanasi/` | hearing aid Varanasi / Banaras |
| `/clinics/ahmedabad/` | hearing aid Ahmedabad |
| `/clinics/patna/` | hearing aid Patna |

If one city gets a second clinic, use `/clinics/{city}/` as the hub and `/clinics/{city}/{locality}/` for each clinic. **Do not** create pages for Mumbai, Gurugram, Faridabad, Chandigarh, Meerut, Rohini, Model Town or Connaught Place unless a clinic opens there. 301 the existing posts to the nearest real clinic page or the city hub. "Areas we serve" lists on the clinic page (Janakpuri, Palam, Vikaspuri and so on) cover nearby-locality intent without doorway pages.

**Hearing loss and tinnitus (informational hubs)**

| URL | Targets |
|---|---|
| `/hearing-loss/` | hub |
| `/hearing-loss/symptoms/` | hearing loss symptoms / signs, kam sunai dena |
| `/hearing-loss/types/` | sensorineural / conductive / mixed |
| `/hearing-loss/degrees/` | mild / moderate / severe / profound + "what level needs a hearing aid" |
| `/hearing-loss/causes/` | causes in adults, age-related (presbycusis) |
| `/hearing-loss/sudden-hearing-loss/` | medical-urgency page (refer to ENT within 72 h) |
| `/hearing-loss/noise-induced/` | earphones, NIHL |
| `/hearing-loss/one-ear/` | unilateral hearing loss |
| `/hearing-loss/children/` | speech delay, newborn screening |
| `/hearing-loss/dementia-link/` | cognitive health |
| `/tinnitus/` | tinnitus, ringing in ears, kaan mein seeti |
| `/tinnitus/causes/`, `/tinnitus/treatment/`, `/tinnitus/hearing-aids-for-tinnitus/`, `/tinnitus/pulsatile-tinnitus/` | spokes |

**Blog / guides (supporting long tail only, not location or price targets)**

- `/blog/` with category folders: `/blog/guides/`, `/blog/living-with-hearing-aids/`, `/blog/technology/`, `/blog/news/`.
- Slugs are short, for example `/blog/how-long-do-hearing-aids-last/`, `/blog/hearing-aids-and-glasses/`, `/blog/travel-with-hearing-aids/`, `/blog/hearing-aids-monsoon-care/`.
- Remove `/tag/` archives (noindex or delete) and keep categories minimal.

**Hindi (phase 2, see 4.3)**

- `/hi/` mirrors only: home, `/hi/hearing-aids/`, `/hi/hearing-aid-price/`, `/hi/tinnitus/`, `/hi/hearing-loss/symptoms/`, `/hi/services/hearing-test/`, `/hi/clinics/varanasi/`, `/hi/clinics/patna/` (and optionally the Delhi hub).

Total at launch: about 95–110 indexable URLs, compared with 532 today.

### 3.2 Internal linking model (hub and spoke)

```
Home
 ├─ /hearing-aids/ (hub) ── types/* ── features/* ── brands/ ── brands/{brand}/ ── {series}/
 │        └──────────────── /hearing-aid-price/ (price hub) ◄── every type/brand/series page links here
 ├─ /services/ ── hearing-test/* , fitting, trial, repair, home-visit, tinnitus-management
 ├─ /clinics/ ── delhi-ncr/ ── dwarka | uttam-nagar | south-extension | noida
 │            └─ varanasi | ahmedabad | patna
 ├─ /hearing-loss/ (hub) ── spokes          /tinnitus/ (hub) ── spokes
 └─ /blog/ ── guides (each links UP to one hub + ACROSS to one money page)
```

**Rules:**

1. **Spoke to hub:** Every spoke links to its hub in a breadcrumb and in the body copy. Hubs link to all their spokes.
2. **Informational to commercial:** Each symptom, tinnitus or blog page has one contextual link to the relevant money page, for example symptoms → `/services/hearing-test/`, tinnitus treatment → `/services/tinnitus-management/`, "best hearing aids" → brand pages and the price hub. Each also has a "Book a test at your nearest clinic" module linking to `/clinics/`.
3. **Commercial to local:** Brand, series and price pages carry a "Buy {brand} at our clinics in Dwarka · Uttam Nagar · South Ex · Noida · Varanasi · Ahmedabad · Patna" block linking to every clinic page. This replaces "{brand}-dealer-in-{city}" doorway pages.
4. **Local to commercial:**
   - Each clinic page links to the price hub, the top 3 brands stocked, the hearing-test service, and the 2–3 sister clinics in the same metro.
   - Each clinic page links to its **audiologist profile**.
5. **E-E-A-T loop:** Every medical page has a byline ("Written by / Medically reviewed by {audiologist}"). Each byline links to the profile, and each profile lists the pages that person reviewed.
6. **Anchor text:** Descriptive and varied ("Signia hearing aid prices", "hearing test in Dwarka"). Avoid exact-match repetition sitewide.
7. **Navigation:**
   - Mega-menu with Hearing Aids (types, brands, price), Services, Clinics (all 7), Hearing Loss & Tinnitus, and Book Test.
   - Footer with all 7 clinic NAP blocks, each linking to its page.
8. **Depth:** No money page should be more than 3 clicks from home.

---

## 4. Technical SEO checklist

### 4.1 Platform and performance

- [ ] **Fix TTFB first.** Soundrich currently takes about 2.6–3.5 s, compared with about 0.2–0.3 s for HearCure, hear.com and HearZap. Use a static or SSR build (Next.js/Astro) or a well-cached WordPress (no Elementor, full-page cache, CDN with India PoPs such as Cloudflare or Bunny with a Mumbai/Delhi edge).
- [ ] **CWV targets** (mobile, field data at p75): LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
  - Self-host one font.
  - Serve AVIF/WebP with width/height set, and lazy-load below the fold.
  - Defer GTM. Load the WhatsApp/chat widgets on interaction.
  - Keep pages under about 30 scripts.
  - Measure with PSI/CrUX after launch. **I could not get competitor CWV data.**
- [ ] HTTPS, a single host (pick `https://soundrichhearing.com/` without www, or with, and 301 the other), trailing-slash consistency, `lang="en-IN"`.
- [ ] **Migration:** Write a full 301 map for all 532 existing URLs to the new structure.
  - 196 `/tag/` URLs → 410 (or 301 to `/blog/`).
  - `/header/` and `/footer/` → 410.
  - Duplicate privacy/disclaimer pages → 301.
  - The ~15 Dwarka posts → `/clinics/delhi-ncr/dwarka/`.
  - Signia price posts → `/hearing-aids/brands/signia/`.
  - Out-of-area city posts → `/clinics/` (or 410).
  
  Preserve the posts that have backlinks (check GSC → Links). Keep GSC annotations and compare clicks by page type for 8 weeks after the move.

### 4.2 Indexing, sitemap and metadata

- [ ] XML sitemap index split by type: `sitemap-pages.xml`, `sitemap-clinics.xml`, `sitemap-brands.xml`, `sitemap-hearing-loss.xml`, `sitemap-blog.xml` (and `sitemap-hi.xml` later). Include only canonical, indexable, 200 URLs, each with a real `lastmod`. Reference the sitemap in robots.txt and submit it in GSC.
- [ ] Self-referencing canonicals on every page. Hearing Hope's homepage-canonical bug and Ear Solutions' missing canonicals are what to avoid.
- [ ] Exactly one H1 per page, matching the main keyword. Section headings start at H2. Fix the blog template, which currently emits 17 H1s.
- [ ] **Title patterns:**
  - Price hub: `Hearing Aid Price in India 2026 – From ₹X | Soundrich Hearing`
  - Brand: `Signia Hearing Aid Price in India 2026 – All Models | Soundrich`
  - Clinic: `Hearing Aid Clinic in Dwarka, Delhi – Free Hearing Test | Soundrich`
  - Service: `Hearing Test in Delhi – PTA, BERA, OAE | Price & Booking | Soundrich`
  - Info: `Tinnitus (Ringing in Ears): Causes & Treatment | Soundrich`
- [ ] Meta descriptions (≤155 characters) carry price, free test, trial, EMI and the clinic count. No phone number at the start, and no broken templates such as the current `content="` bug.
- [ ] Noindex: thank-you pages, internal search, booking steps, and tag/author archives (unless the author is a real audiologist profile).
- [ ] Image file names and alt text describe the content (for example "Signia Styletto IX hearing aid in charger").

### 4.3 Hreflang and language

- [ ] Phase 1: English only. Set `<html lang="en-IN">`. A single-language site does not need hreflang; if you add it, use a self-referential `en-IN` plus `x-default`.
- [ ] **Is a Hindi version worth it? Yes, but limited.**
  - **For:** Varanasi and Patna (Hindi belt), and an older audience that often searches by voice in Hindi. No major competitor has working Hindi pages: Ear Solutions' `hi` alternates redirect back to English, and HearCure, Amplifon and hear.com have none. Devanagari SERPs for "कान की मशीन की कीमत" are likely much less competitive (not verified).
  - **Requirements:** Human-written Hindi (not machine-translated), reviewed by a Hindi-speaking audiologist. Use the `/hi/` subfolder with reciprocal hreflang (`en-IN` ↔ `hi-IN`, plus `x-default` → English). Each Hindi page canonicalises to itself.
  - **Start with the 8 pages listed in 3.1.** Gujarati for Ahmedabad (`/gu/clinics/ahmedabad/`) is a phase-3 option.
- [ ] Hinglish terms go inside English pages (FAQ questions, H2s), not on separate URLs.

### 4.4 Structured data (JSON-LD, one `@graph` per page)

| Page type | Schema |
|---|---|
| Sitewide | `Organization` (or `MedicalOrganization`) with logo, `sameAs` (GBP/Maps, Facebook, Instagram, YouTube, LinkedIn, Practo, Justdial), `contactPoint`, and `department` → each clinic `@id`. Plus `WebSite` |
| Home | `WebPage` + Organization reference + `ItemList` of clinics |
| Clinic page | `MedicalClinic` (subtype of MedicalBusiness/LocalBusiness) with a unique `@id`, NAP identical to GBP, `geo`, `openingHoursSpecification`, `hasMap` (GBP CID URL), `availableService` (`MedicalTest`/`MedicalTherapy`), `employee` → audiologist `Person`, `potentialAction` `ReserveAction`, `parentOrganization`, plus `BreadcrumbList` and `FAQPage` |
| City hub | `CollectionPage` + `ItemList` of the `MedicalClinic` `@id`s |
| Brand / series page | `Product` (or `ProductGroup` for a series with variants) with `brand`, `category`, `offers` as `AggregateOffer` (INR lowPrice/highPrice/offerCount, `seller` → Organization). `aggregateRating` **only** if it comes from genuine on-page reviews *of that product*. Plus `BreadcrumbList`, `FAQPage` |
| Price hub | `MedicalWebPage` / `WebPage` + `ItemList` of `Product` with `AggregateOffer`, `FAQPage`, `BreadcrumbList`, `dateModified`, `reviewedBy` |
| Service page | `MedicalWebPage` + `Service` (or `MedicalTest` for PTA/BERA/OAE) with `provider` → Organization, `areaServed`, `offers` (price) |
| Hearing-loss / tinnitus | `MedicalWebPage` with `about` → `MedicalCondition` (name, `signOrSymptom`, `possibleTreatment`), `reviewedBy` (Person), `lastReviewed`, `author`, `citation` |
| Blog | `BlogPosting` / `Article` with `author` and `reviewedBy` (Person with URL), `datePublished`, `dateModified` |
| Audiologist profile | `ProfilePage` + `Person` with `jobTitle` "Audiologist", `hasCredential` (`EducationalOccupationalCredential`: e.g. BASLP/MASLP, RCI CRR No.), `worksFor`, `alumniOf`, `knowsAbout`. **Do not use `Physician`** for audiologists. Reserve it for MBBS/MS ENT doctors, if any are on staff |
| Online hearing test | `WebApplication` (optional) + `FAQPage` |

**Rich-result caveats:**

- Google shows FAQ rich results mainly for authoritative government/health sites now, but FAQPage still helps with machine understanding.
- Review stars for `LocalBusiness`/`Organization` that the business marks up about itself are **not eligible** (self-serving review policy). Do not copy Ear Solutions' "Product = company" trick.

**Example: MedicalClinic location page (`/clinics/delhi-ncr/dwarka/`).** Address, phone, geo and hours are placeholders. Copy them from the verified GBP.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": "https://soundrichhearing.com/clinics/delhi-ncr/dwarka/#clinic",
      "name": "Soundrich Hearing – Hearing Aid Clinic, Dwarka",
      "url": "https://soundrichhearing.com/clinics/delhi-ncr/dwarka/",
      "image": "https://soundrichhearing.com/images/clinics/dwarka-front.jpg",
      "telephone": "+91-98112-24051",
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Flat No. 63, Ground Floor, Sunview Apartment, Pocket 4, Sector 11",
        "addressLocality": "Dwarka, New Delhi",
        "addressRegion": "DL",
        "postalCode": "110075",
        "addressCountry": "IN"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 28.0000, "longitude": 77.0000 },
      "hasMap": "https://maps.google.com/?cid=REPLACE_WITH_GBP_CID",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
          "opens": "10:00",
          "closes": "19:00"
        }
      ],
      "areaServed": ["Dwarka", "Palam", "Uttam Nagar", "Janakpuri", "Najafgarh"],
      "availableService": [
        { "@type": "MedicalTest", "name": "Pure Tone Audiometry (PTA)" },
        { "@type": "MedicalTest", "name": "Tympanometry" },
        { "@type": "MedicalTest", "name": "Otoacoustic Emissions (OAE)" },
        { "@type": "MedicalTherapy", "name": "Hearing aid fitting and programming" },
        { "@type": "MedicalTherapy", "name": "Tinnitus management" }
      ],
      "employee": { "@id": "https://soundrichhearing.com/about/our-audiologists/AUDIOLOGIST-SLUG/#person" },
      "parentOrganization": { "@id": "https://soundrichhearing.com/#organization" },
      "potentialAction": {
        "@type": "ReserveAction",
        "target": "https://soundrichhearing.com/book-appointment/?clinic=dwarka",
        "result": { "@type": "Reservation", "name": "Hearing test appointment" }
      },
      "sameAs": ["https://www.practo.com/REPLACE", "https://www.justdial.com/REPLACE"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://soundrichhearing.com/" },
        { "@type": "ListItem", "position": 2, "name": "Clinics", "item": "https://soundrichhearing.com/clinics/" },
        { "@type": "ListItem", "position": 3, "name": "Delhi NCR", "item": "https://soundrichhearing.com/clinics/delhi-ncr/" },
        { "@type": "ListItem", "position": 4, "name": "Dwarka" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is the hearing test at Soundrich Dwarka free?",
          "acceptedAnswer": { "@type": "Answer", "text": "REPLACE with the actual policy and price." }
        }
      ]
    }
  ]
}
```

The street address above is copied from the current homepage schema. The Signia dealer locator lists a **different** address (E-9, Om Vihar Extn, Uttam Nagar 110059). Confirm which clinic each address belongs to before you publish. Hours shown are placeholders: the current site says 7 days 10:00–18:00.

**Example: brand/series page (`/hearing-aids/brands/signia/styletto/`).**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProductGroup",
      "@id": "https://soundrichhearing.com/hearing-aids/brands/signia/styletto/#product",
      "name": "Signia Styletto IX Hearing Aid",
      "url": "https://soundrichhearing.com/hearing-aids/brands/signia/styletto/",
      "brand": { "@type": "Brand", "name": "Signia" },
      "manufacturer": { "@type": "Organization", "name": "WS Audiology (Sivantos India)" },
      "category": "Hearing aid > Receiver-in-canal (RIC) > Rechargeable",
      "image": "https://soundrichhearing.com/images/products/signia-styletto-ix.webp",
      "description": "Slim rechargeable RIC hearing aid with Bluetooth streaming, available in technology levels 1IX/3IX/5IX/7IX.",
      "variesBy": ["https://schema.org/model"],
      "hasVariant": [
        {
          "@type": "Product",
          "name": "Signia Styletto 7IX",
          "sku": "STYLETTO-7IX",
          "offers": {
            "@type": "Offer",
            "price": "REPLACE",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "seller": { "@id": "https://soundrichhearing.com/#organization" }
          }
        }
      ],
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "INR",
        "lowPrice": "REPLACE",
        "highPrice": "REPLACE",
        "offerCount": "4",
        "seller": { "@id": "https://soundrichhearing.com/#organization" }
      }
    },
    {
      "@type": "MedicalWebPage",
      "@id": "https://soundrichhearing.com/hearing-aids/brands/signia/styletto/#webpage",
      "url": "https://soundrichhearing.com/hearing-aids/brands/signia/styletto/",
      "mainEntity": { "@id": "https://soundrichhearing.com/hearing-aids/brands/signia/styletto/#product" },
      "reviewedBy": { "@id": "https://soundrichhearing.com/about/our-audiologists/AUDIOLOGIST-SLUG/#person" },
      "lastReviewed": "2026-12-01",
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Hearing Aids", "item": "https://soundrichhearing.com/hearing-aids/" },
        { "@type": "ListItem", "position": 2, "name": "Brands", "item": "https://soundrichhearing.com/hearing-aids/brands/" },
        { "@type": "ListItem", "position": 3, "name": "Signia", "item": "https://soundrichhearing.com/hearing-aids/brands/signia/" },
        { "@type": "ListItem", "position": 4, "name": "Styletto" }
      ]
    }
  ]
}
```

Publish prices only if Soundrich is willing to show them on the page. The structured-data price must match the visible price. Use MRP or "starting from" consistently and say whether it is per ear or per pair. Competitors mix the two.

### 4.5 Google Business Profile, NAP and citations

- [ ] **Exactly one verified GBP per physical clinic** (7). Use the category "Hearing aid store" or "Hearing aid repair service" as primary, and "Audiologist" as secondary. Choose based on what fits each location; check top-ranking local-pack competitors' categories with a GBP inspector tool.
- [ ] The GBP website link goes to the **matching clinic page** (with UTM `?utm_source=gbp&utm_medium=organic&utm_campaign={clinic}`), not to the homepage.
- [ ] Each clinic page shows NAP in plain HTML, character-for-character identical to the GBP (same phone format, same locality spelling). Embed the GBP map.
- [ ] **Fix the current NAP conflict:** the site schema says Sector 11 Dwarka (7 days 10–18), while the Signia locator says E-9 Om Vihar Extn, Uttam Nagar. Audit every listing.
- [ ] GBP content: weekly posts (offers, new models, camps), real clinic photos (exterior, signage, audiometry booth, staff), services with prices, Q&A seeded with real FAQs, products (top series), and booking link.
- [ ] **Citations (in priority order):**
  1. Manufacturer dealer locators: Signia, Phonak, Widex, Oticon, ReSound, Starkey. These pages rank for local queries themselves.
  2. Practo, Justdial, Sulekha, IndiaMART, Lybrate, clinicspots, threebestrated.in, magicpin.
  3. Apple Business Connect and Bing Places.
  4. Local listings: Noida/Patna/Varanasi/Ahmedabad city directories and RWA/senior-citizen association sites.
  
  Keep identical NAP everywhere. Delete or merge duplicates.
- [ ] Local links: tie-ups with ENT doctors and hospitals (referral-partner pages), senior-citizen clubs, free hearing camps (with press in local Hindi/Gujarati papers), and school newborn-screening drives.

### 4.6 Review strategy

- [ ] Ask for a Google review after the fitting follow-up (day 7–14), not at purchase. Use a per-clinic short link and QR code at the counter, and a WhatsApp template. Target 10+ new reviews per clinic per month.
- [ ] Do not gate reviews (asking only happy patients), do not incentivise them, and do not bulk-post them. This breaches Google policy.
- [ ] Reply to every review within 48 h. In replies, mention the service, and the locality only where natural.
- [ ] On the site, show GBP reviews per clinic with a widget or quotes, plus consented video testimonials and patient stories. **Do not add self-serving AggregateRating to the Organization or clinic schema.**
- [ ] Keep Practo/Justdial ratings healthy as well, since they rank in the same SERPs.

### 4.7 YMYL / medical E-E-A-T requirements

- [ ] Each audiologist has a profile page with photo, qualification (BASLP/MASLP/Audiology), **RCI Central Rehabilitation Register (CRR) number**, years of experience, clinics, languages, and articles reviewed. Link it from every page that person wrote or reviewed.
- [ ] Every health page shows "Written by" or "Medically reviewed by {name, credential}" and "Last reviewed {date}", plus a "Sources" section citing WHO, ICMR/MoHFW, NIDCD, ASHA and peer-reviewed papers. Hearing Hope already does this; Ear Solutions, HearCure blogs (partly), Amplifon, hear.com and HearZap mostly do not.
- [ ] Editorial policy page (who writes, the review process, update cadence, conflict-of-interest disclosure for brand partnerships) and a medical disclaimer.
- [ ] Clear red-flag guidance: sudden hearing loss is an emergency (see an ENT within 72 h), and ear pain, discharge or one-sided tinnitus need ENT referral. This builds trust and matches Google's quality rater guidelines for YMYL.
- [ ] Real, verifiable claims only. Replace "99.9% client satisfaction" and "10,000+ happy clients" with sourced figures, or remove them.
- [ ] About page: legal entity (Soundrich Hearing Pvt Ltd), year founded, founders, physical addresses, and brand authorisations (show the certificates).
- [ ] Remove the agency author account (`thebrandme`) from published content.

### 4.8 Lead-generation UX (conversion supports rankings through engagement and brand)

- Sticky mobile bar with Call · WhatsApp · Book test. Online hearing screener (like Amplifon/HearZap). "Find my hearing aid" quiz, which outputs a type and price band.
- Price calculator: tier × style × brand → indicative range plus EMI per month.
- Downloadable price list (lead gate).
- Home-visit booking for seniors (Delhi NCR).
- Callback within 15 minutes during clinic hours.
- Keep forms to 3 fields (name, phone, clinic) and add a consent checkbox. This also supports DPDP Act 2023 compliance (privacy notice + consent).

---

## 5. Gaps and opportunities where Soundrich can outrank competitors

1. **Clean local pages for 7 real clinics, compared with doorway sprawl.** HearCure (~25k programmatic locality pages, with 404 churn) and Ear Solutions (30+ city pages plus duplicate posts) are exposed to Google's scaled-content and doorway policies. Seven deep, unique clinic pages tied to seven well-optimised GBPs is the durable model. Each page should carry real photos, the named audiologist, directions from metro stations (Dwarka Sec-11, Uttam Nagar East/West, South Ex, Noida Sec-18), parking, local reviews, the services and prices at that clinic, and FAQs.
2. **Weak competitor local coverage:**
   - **Varanasi and Patna** have no strong local brand site. The results show Ear Solutions/HearCure templates, dealer-locator stubs and directories.
   - Amplifon's Delhi city page is **noindex**.
   - Hearing Hope has no Noida clinic yet ("coming soon").
   
   A real Soundrich clinic page plus GBP plus Hindi page in Varanasi and Patna is the quickest local win.
3. **Price transparency with medical credibility.** Only Ear Solutions, HearCure and Hearing Hope publish model-level prices. Amplifon, hear.com and the manufacturers do not. No one combines (a) a current price table, (b) "per ear vs pair, what's included (fitting, REM, follow-ups, warranty, batteries)", (c) **government schemes (ADIP), CGHS/ECHS reimbursement, GST and insurance** in depth, and (d) a named audiologist reviewer with a date. Build `/hearing-aid-price/` as that page.
4. **Brand-series pages instead of 300+ SKU pages.** Ear Solutions (348 products) and HearCure (thousands) split equity across SKUs. One strong page per series (Styletto, Pure C&G, Infinio Sphere, Lumity, Terra, Intent and so on), with all technology levels, prices, a fitting range and who it suits, can win "[series] price" queries. Signia is the existing strength; Soundrich is a listed Signia dealer.
5. **Medical E-E-A-T is underused.** Apart from Hearing Hope and partly HearCure, competitors use "Team" authors or none. RCI-registered audiologist bylines, reviewer boxes, sources and an editorial policy give Soundrich an edge on YMYL informational queries (symptoms, tinnitus, types).
6. **Hindi / Hinglish.** Ear Solutions' Hindi hreflang is broken (it redirects to English), and no competitor has working Devanagari pages. Hinglish ("kaan ki machine price", "ear machine price", "kaan mein seeti") is mostly captured incidentally, by Bajaj Finserv's "ear machine" page. Build deliberate Hinglish FAQ blocks plus 8 Hindi pages.
7. **Technical hygiene gap at the top.**
   - hear.com/in has no meta descriptions, canonicals or lang attribute.
   - Amplifon has multiple H1s on every page and thin content.
   - Hearing Hope canonicalises key pages to its homepage.
   - HearingSol's archive pages have no H1 and run outdated WordPress.
   - Ear Solutions has 130+ scripts per page.
   
   A fast (TTFB < 0.5 s), schema-complete, single-H1 site would be technically better than all of them.
8. **Tools as link and engagement magnets.** An online hearing screener and a price/EMI calculator: Amplifon and HearZap have screeners, but no Delhi independent has both. An audiogram reader is another candidate. Free hearing-camp pages for each city earn local press and links.
9. **Consolidation dividend.** Soundrich's existing ~330 posts, many with some age and links, compete with each other. Merging them (for example 15 Dwarka posts → 1, 6 Signia price posts → 1, 3 "how hearing aids work" → 1) concentrates signals. In practice this is often the single biggest ranking gain in rebuilds like this. **This is expected, not guaranteed.**
10. **Condition hub depth.** Amplifon (27 condition URLs) and HearZap (large ENT blog) own breadth. Soundrich should go deeper on the conditions that lead to purchases (hearing loss symptoms/types/degrees, tinnitus cluster, age-related loss, NIHL from earphones, children/speech delay) rather than compete on general ENT diseases.

### Not verified / to check before execution

- Real Google India positions and local-pack composition for each head term, checked from Delhi, Noida, Varanasi, Ahmedabad and Patna.
- Keyword volumes, especially for Hinglish and Devanagari variants.
- Competitor Core Web Vitals (the PSI API was unavailable; use CrUX or PSI manually).
- Backlink profiles and domain authority (no backlink tool was available).
- Soundrich's exact clinic addresses, GBP status and RCI numbers. The two addresses in the public data conflict.
