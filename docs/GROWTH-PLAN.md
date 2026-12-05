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

---

## Sources (research, Dec 2026)
- BrightEdge, healthcare AI Overviews over three years: https://www.brightedge.com/resources/weekly-ai-search-insights/healthcare-ai-evolution-google-2023-2025
- Search Engine Journal, AI Overviews and local search: https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-your-business-cited/
- Auditdata, audiology website tips: https://www.auditdata.com/insights/blog/10-tips-to-improve-and-optimize-your-hearing-clinics-website/
- Webcitz, best audiology websites 2026: https://www.webcitz.com/blog/best-audiologist-websites/
- Hearing Health Matters, lead generation for clinics: https://hearinghealthmatters.org/hear-in-private-practice/2019/lead-gen-audiology-practices/
- Our own competitor audit: `research/competitor-seo-analysis.md`

Most of the industry advice comes from agencies with a commercial interest, and there is no independent 2026 benchmark for conversion rates. Treat it as direction and judge every change by our own booking data.
