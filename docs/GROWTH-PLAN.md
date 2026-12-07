# Soundrich Hearing: growth plan to lead the hearing-care market (Dec 2026)

**Goal:** more booked hearing tests per month from Call, WhatsApp and the booking form, at a lower cost per lead than competitors.

**One number to manage:** booked hearing tests per week, split by source: Google Maps, Google search, ads, AI assistants, referrals and walk-ins.

---

## 1. Where we stand

**Done and strong (better than every competitor we audited):**
- 59 fast pages scoring Lighthouse 100, with schema on every page and question-first (AEO) content.
- Price transparency and brand comparisons: Phonak vs Signia, Oticon vs Phonak, Signia vs Oticon.
- An online self-check, pathways for parents and children, and campaign landing pages.
- Consent Mode v2, IndexNow, and every old URL redirected.
- The first Hindi page. No competitor has working Hindi pages.

**What still limits growth is mostly off the website:**

| Gap | Why it matters | Who |
|---|---|---|
| Google Business Profiles and reviews | For "hearing aid near me" and "hearing test Dwarka", Google shows the Maps local pack, not AI answers. One industry tracker (BrightEdge) saw AI Overviews on local healthcare searches fall to near zero by Dec 2025. The Maps pack is where local patients choose. | Owner |
| Measurement | Without the GTM, GA4 and Ads IDs, we cannot see which pages and ads produce bookings. | Owner sends the IDs; we set them up |
| Named audiologists (E-E-A-T) | Google treats health content as "Your Money or Your Life" and trusts named, qualified reviewers. We have no names or RCI numbers yet. | Owner |
| Domain not live | Rankings, Search Console and IndexNow all wait for soundrichhearing.com to point at the new site. | Owner (DNS) |
| Lead handling | Leads cool quickly; replying within minutes during clinic hours wins the patient. | Clinic team |

---

## 2. Priorities, ranked by impact and effort

### P0: this month (largest impact)
1. **Go live on the domain.** Then:
   - set up Search Console and Bing Webmaster
   - submit the sitemap and run IndexNow
   - watch the redirects report weekly
2. **Google Business Profile for Dwarka and Uttam Nagar.** Fill in:
   - categories, services, prices, photos, booking links
   - weekly posts, and answers to questions
   
   The steps are in `docs/OFF-SITE-CHECKLIST.md`.
3. **Collect reviews regularly.** Send a WhatsApp message after each visit and put a QR card at the desk. Aim for 4–8 new Google reviews per centre per month. How often new reviews arrive and what they say both affect local ranking.
4. **Tracking.** GTM, then GA4 and Ads conversions on the events the site already sends:
   - `call_click`
   - `whatsapp_click`
   - `generate_lead`
   - `quiz_complete`
5. **Respond fast.** Use WhatsApp Business:
   - a greeting and away messages
   - quick replies for price, test booking and home visits
   - one owner per shift
   - a "reply within 10 minutes" rule during clinic hours

### P1: next 30–60 days
6. **Audiologist credentials on the site:**
   - a "Reviewed by [name], [qualification], RCI no. …" line on every medical page
   - Person schema (`reviewedBy`)
   - an About-page team section with real photos
7. **Hindi cluster.** Expand from the price page to 6–8 Hindi pages:
   - kaan ki machine for seniors
   - hearing test
   - tinnitus (kaan mein seeti)
   - children's hearing
   - Varanasi and Patna centre pages
   
   Check search volumes in Search Console first.
8. **Clinic pages:** directions from the nearest metro, parking, real interior photos, embedded reviews for that centre, and the audiologist on duty.
9. **Model-series pages** where search demand exists, such as "Signia Styletto price" and "Phonak Infinio price". One strong page per series, not one per product variant.
10. **More tools that bring repeat visits and links:**
    - an EMI calculator, once the owner confirms the finance terms
    - a "which hearing aid suits me" quiz
    - an audiogram explainer

### P2: 60–90 days
11. **Brand mentions and PR.** One vendor analysis reports that brand mentions correlate more strongly with AI citations than backlinks do; treat this as directional. Actions:
    - free hearing camps at RWAs, senior clubs and corporates in Dwarka, Uttam Nagar, Noida and Varanasi
    - local news coverage
    - Practo and Justdial listings
    - collaborations with doctors and ENT specialists
12. **YouTube Shorts and Instagram Reels:**
    - "what a hearing test looks like"
    - "Signia vs Phonak in 60 seconds"
    - patient stories, with consent
    
    Embed them on the matching pages.
13. **Testing and optimisation.** Test variants of the hero headline, the CTA wording ("Book free test" vs "Check my hearing") and the price-card order. Measure on bookings, not clicks.
14. **Refresh content every quarter.** Update prices and the "Updated" dates, add the new questions patients ask on WhatsApp to the FAQ hub, and retire posts that don't perform.

---

## 3. Home page structure (implemented Dec 2026)

The order follows how a worried family decides:
1. **Hero:** an offer-led promise (free test, 7-day trial, from ₹20,990, EMI), Call and WhatsApp, and the self-check.
2. **Brand trust strip:** six world brands.
3. **"Who are you looking for help for?":** myself, my parent, my child, or I already wear one. This sends each visitor to the page written for them.
4. **Signs:** "Are you facing these hearing problems?", then the CTA and the self-check.
5. **How it works:** four risk-free steps.
6. **Price ranges:** transparent, which competitors mostly avoid.
7. **Patient reviews,** with a link to the Google reviews.
8. **Why choose us,** then **services** (named the way patients say them), **brands** and **centres**.
9. **Latest guides,** which feed internal links and AI citations.
10. **FAQ,** then the CTA band.

**Rules behind it:**
- Every section answers one question.
- Every screen has a next step.
- The same numbers are not repeated.
- Visuals (cards, steps, tables) carry the message, not paragraphs.

---

## 4. What we will measure every month
- **Booked tests** by source and centre, from GA4 events plus a "how did you hear about us" question at reception.
- **Google Business Profile:** calls, direction requests, website clicks, and the review count and rating for each centre.
- **Search Console:** clicks and impressions for the head terms below.
  - hearing aid price
  - hearing test Delhi
  - hearing aid Dwarka
  - Signia, Phonak and Oticon price
  - kaan ki machine
- **AI visibility:** ask ChatGPT, Gemini and Perplexity ten fixed questions each month, such as "best hearing aid clinic in Dwarka" and "hearing aid price in Delhi", and record whether Soundrich is mentioned or cited.
- **Speed:** PageSpeed Insights on the five key pages after each release, to keep them at 100.

## 5. Competitive playbook: winning more leads than hear.com, Hearzap–Amplifon and the dealer networks (Dec 2026)

### 5.1 What the competitors do, and where they are weak
| Competitor | How they get leads | Weak spot we can use |
|---|---|---|
| **hear.com (India)** | Ads, then a form and an expert callback, then a partner clinic and a trial. They are a middleman. | They have no centres of their own, and some public reviews complain about follow-up after purchase. Our audiologists answer directly on WhatsApp and the patient stays with one centre. |
| **Hearzap + Amplifon India** (deal completed Aug 2026, about 420 centres; integration runs about 12 months) | Brand reach and store locators. | Amplifon patients face a rebrand and changing staff, and Amplifon's pages are thin (audit §1.3). We can be the steady, local option, and service hearing aids bought anywhere. |
| **Ear Solutions, HearCure** | Thousands of programmatic local pages. | The pages are thin and repetitive. A few genuinely useful local pages can beat them, and their speed and schema are weaker than ours. |

### 5.2 The levers, ranked by leads gained per rupee
1. **Reply speed on WhatsApp (largest lever, costs almost nothing).**
   - Vendor-published clinic case studies report lead-to-appointment conversion rising from about 31% to 54% when the first reply fell from 6 hours to 5 minutes.
   - Rule: **first reply within 5 minutes** during clinic hours, plus an instant auto-reply after hours that offers the next free slot.
   - Use quick replies for price, test booking, home visits and EMI.
   - Track response time weekly.
2. **Google Business Profile and reviews** for Dwarka and Uttam Nagar (see §2 P0). Aim for 4–8 new reviews per centre per month. Reply to every review.
3. **Paid search plus Click-to-WhatsApp ads.**
   - Google Search with call assets for high intent: "hearing aid price", "hearing test near me".
   - Meta Click-to-WhatsApp ads aimed at families (35–55-year-olds whose parents need help). The site already passes the campaign label into WhatsApp.
   - Benchmarks (directional): hearing-care search ads convert about 5.6% (LocaliQ). Vendors quote Indian healthcare Click-to-WhatsApp leads at roughly ₹50–200; check this against our own numbers.
4. **Offers that answer the main objection, price.** We already show the free test, the 7-day trial, EMI from 6 to 24 months and prices from ₹20,990. **Owner to decide:**
   - exchange credit for an old hearing aid
   - a senior citizen or ex-defence discount
   - free batteries or maintenance for the first year
   - festival offers (Diwali and Holi)
   
   Each offer gets a landing page under `/lp/` and one line on the price page.
5. **Trust that chains can't copy:**
   - named audiologists with RCI numbers on every medical page (competitors sign as "Team")
   - the confirmed **10,000+ clients and 99.9% satisfaction**
   - real clinic and team photos
   - 30–60 second audiologist videos
6. **Local reach without doorway pages:** 6–8 service-area pages around the main centres. Candidates: Janakpuri, Vikaspuri, Najafgarh, Palam, Rajouri Garden, Dwarka sectors and Bindapur. Each page carries:
   - the nearest centre and directions
   - home-visit coverage for that area
   - parking and metro access
   - a local review or patient story
   
   **Owner to confirm the home-visit areas first.**
7. **"Bought elsewhere" service page:** cleaning, tuning and repair for hearing aids bought from any brand or store, plus a free check of the current fitting. This catches patients unsettled by chain changes, and every serviced patient is a future upgrade.
8. **Hindi cluster** (§2 P1 item 7), then **model-series price pages** once the owner confirms the prices.

### 5.3 What we build next on the website (no extra cost)
| # | Build | Needs from the owner |
|---|---|---|
| 1 | "Best time to call" choice in the booking form and on WhatsApp, so calls happen when the family is free | Nothing |
| 2 | "Bought elsewhere? We service all brands" page, linked from repair, the brand pages and the home page | Confirm all-brand servicing and any fee |
| 3 | 6–8 service-area pages | The home-visit areas |
| 4 | Offer landing pages | The offers and their terms |
| 5 | Google rating and review count shown on the site (static, updated monthly, no third-party script) | The Google Business Profile link |
| 6 | Audiologist profiles, "Reviewed by" lines and Person schema | Names, qualifications, RCI numbers and photos |
| 7 | More Hindi pages | Nothing (Search Console data helps) |

### 5.4 Analytics without health data (why nothing is lost)
- **The clinic still gets everything:** each WhatsApp message carries the name, number, need, centre and campaign.
- **Google Analytics and Ads still count and attribute every lead:** `call_click`, `whatsapp_click`, `generate_lead` (with the chosen centre) and `quiz_complete`, by page, campaign and keyword.
- **What is withheld:** only the person's health details (quiz score, stated need) and personal data.
  - GA4's terms forbid sending personal data.
  - Google Ads' healthcare policy forbids audiences built on health conditions.
  - India's DPDP Act treats this as personal data that needs consent.
  
  Sending it would risk the ad account, not improve it.

### 5.5 Sources (Dec 2026 research)
- hear.com India consultation page: https://www.hear.com/in/hearing-aids-consultation/request
- hear.com process: https://www.hear.com/about-us/how-it-works/
- hear.com India reviews (Trustpilot): https://uk.trustpilot.com/review/in.hear.com
- Hearzap acquires Amplifon India: https://www.tribuneindia.com/news/business/hearzap-acquires-amplifon-india-what-the-deal-means-for-hearing-care
- Amplifon India offers: https://www.amplifon.com/in/amplifon-services-offers/amplifon-offers
- LocaliQ healthcare search benchmarks: https://localiq.com/blog/healthcare-search-advertising-benchmarks/
- Clinic WhatsApp response-time case study (vendor): https://www.quickreply.ai/case-study/aayna-clinic-customer-communication
- Click-to-WhatsApp ads in India (vendor guide): https://codingclave.com/blog/click-to-whatsapp-ads-india-2026

---

## 6. Home page credibility and content plan (session 2, Dec 2026)
**Principle:** every visitor type (self, parent, child, existing wearer) sees proof, a free first step and a next click within one screen. Keep the current design and components; add nothing new unless a page needs it.

| Done | Next |
|---|---|
| Google 4.9 / 229 reviews proof band and hero pill | Refresh the rating monthly; once reviews pass 250 update `site.googleRating` |
| PTA and tympanometry pages | Tinnitus relief tips, ear wax follow-up, hearing aid accessories (TV streamers), PTA price in India (needs owner fee decision) |
| Blog: rechargeable vs battery, battery sizes, ear wax, children at school | Hearing aids for seniors in Hindi, Varanasi and Patna centre pages in Hindi, model-series pages (Phonak Infinio, Signia Styletto) once prices are confirmed |
| | Owner: real clinic and team photos, audiologist video (30-60 s), more Google reviews with the QR card, confirm which tests are free |

**Rules:** only confirmed claims; the rating shown must match the Business Profiles; every new page links to `/hearing-aid-price/` and `/book-appointment/`, has a Hinglish FAQ and passes `npm test`.

## Sources (research, Dec 2026)
- BrightEdge, healthcare AI Overviews over three years: https://www.brightedge.com/resources/weekly-ai-search-insights/healthcare-ai-evolution-google-2023-2025
- Search Engine Journal, AI Overviews and local search: https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-your-business-cited/
- Auditdata, audiology website tips: https://www.auditdata.com/insights/blog/10-tips-to-improve-and-optimize-your-hearing-clinics-website/
- Webcitz, best audiology websites 2026: https://www.webcitz.com/blog/best-audiologist-websites/
- Hearing Health Matters, lead generation for clinics: https://hearinghealthmatters.org/hear-in-private-practice/2019/lead-gen-audiology-practices/
- Our own competitor audit: `research/competitor-seo-analysis.md`

Most of the industry advice comes from agencies with a commercial interest, and there is no independent 2026 benchmark for conversion rates. Treat it as direction and judge every change by our own booking data.
