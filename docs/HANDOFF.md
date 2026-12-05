# Handoff (updated 2026-12-05)

## Where things are
- **GitHub:** https://github.com/aryanf192811-eng/soundrichhearingdemo, branch `main`. The new site is committed on top of the demo's history, and the approved demo is tagged `demo-approved` (commit 17ba79d).
- **Live preview:** https://soundrichhearingdemo.vercel.app. Vercel redeploys automatically on every push to `main`. `.vercelignore` keeps `src/`, `tools/`, `docs/` and `research/` out of the deployment.
- **Hosting (owner, 2026-12-05):** Vercel only; WordPress is discontinued. The company domain gets connected in Vercel once we have access (steps in `README.md`). The build generates `vercel.json`: security headers, one-year caching of `?v=`-hashed assets, `www` to bare domain, and 301s for all 536 old WordPress URLs.
- **Local:** `npm run build`, then `npm run serve`, then open http://localhost:8080. Open pages through the server: links use root paths, so opening the HTML files directly breaks them.
- **The repo root is the website.** The generated pages sit at the root, sources are in `src/`, and the full layout is in `CLAUDE.md`. 

## Built
- **21 pages:**
  - home
  - hearing aids: the types page, the brands hub and Signia, Phonak, Oticon, ReSound, Widex and Starkey
  - hearing-aid price
  - services: the hub, hearing test, trial, fitting and home visit
  - about, contact, book appointment, privacy and terms
  - 404
- **Design:** the demo CSS is used verbatim (`src/styles/01-demo.css`), with fixes and new components layered on top. Home-page sections match the demo's markup.
  - **Consistency pass (2026-12-05):** one 880px content measure, one box style (28px radius, liquid border, premium shadow), headings centred above grids, and labelled card-style tables on phones. Emoji icons are replaced with SVG icon chips. The rules are in `docs/AUTHORING.md` under "Layout and box rules".
  - **Visual QA:** `node tools/screenshots.mjs 1366 reports/shots about/ contact/` (also run it at 390) writes tiled screenshots.
- **SEO and AEO:**
  - JSON-LD: MedicalOrganization, a MedicalClinic for each main centre, WebSite, WebPage, BreadcrumbList, and FAQPage only where the FAQ is visible. Price and brand pages add Product/Offer schema; service pages add Service schema.
  - Question H2s with 40–60-word answers, and fact tables.
  - `sitemap.xml` with lastmod, a `robots.txt` that welcomes the AI crawlers, and `llms.txt`.
- **Leads:**
  - Call and WhatsApp in the header, hero, CTA band and mobile action bar.
  - The booking form opens WhatsApp with the details prefilled.
  - `dataLayer` events: `call_click`, `whatsapp_click`, `generate_lead` and `booking_open`.
  - UTM/gclid values are kept in WhatsApp messages.
  - GTM loads only after the first interaction (`gtmId` is empty until we have one).
- **Performance:**
  - Each page inlines only the CSS it uses.
  - Fonts are subset with `tools/subset-fonts.mjs` (47 KB), use `font-display: optional` and are preloaded.
  - Images are AVIF/WebP with `srcset` and explicit dimensions.
  - Below-the-fold sections use `content-visibility`.
- **Checks:**
  - `npm run validate:html` is clean.
  - The build warns about long titles and descriptions, the h1 count, missing pages or assets, and unknown tokens.

## Scores (Lighthouse mobile, local)
This laptop's CPU benchmark is about 700, and OneDrive syncing adds noise. Local runs therefore use `--throttling.cpuSlowdownMultiplier=2`, which approximates Lighthouse's reference phone.
- Home: 100 / 100 / 100 / 100.
- **Desktop accessibility:** 100 on every page checked (was 96 because of the top-bar hours contrast; fixed).
- Hearing test: 99 / 100 / 100 / 100.
- Price: 93 / 96 / 100 / 100.
  - The remaining accessibility flag is axe testing an eyebrow heading while the fixed mobile action bar covers it.
  - The price page's blocking time still needs work.
- **To verify:** run PageSpeed Insights on https://soundrichhearingdemo.vercel.app (the keyless API quota ran out on 2026-12-05).

## Confirmed by the owner (2026-12-05)
- Dwarka and Uttam Nagar are the **main centres**. Noida, Varanasi, Ahmedabad and Patna are **tie-up centres**.
- Hours are **Mon–Sat 10:00–18:00, closed Sunday**, the same at every centre.
- **+91 98112 24051** is the one number for both calls and WhatsApp.
- A hearing test takes **20–30 minutes**.
- The basic hearing test is **free**. **BERA and ASSR are charged.** **Home visits are free.**
- Soundrich **sells Starkey** (page at `/hearing-aids/brands/starkey/`).
- **Leads go through WhatsApp only for now.** The form and email setup comes later.
- Earlier decisions: plain HTML/CSS/JS; keep the reviews; the owner replaces photos later.

## Still open (ask the owner)
- **BERA and ASSR fees:** the pages say "charged; fee confirmed when you book". Should we publish the price?
- **Claims:** confirm 10,000+ clients, 99.9% satisfaction and 10+ locations (taken from the live site).
- **Audiologist credentials** (owner will provide later): names, qualifications and RCI numbers, for the "Reviewed by" line and E-E-A-T.
- **Tympanogram table:** an audiologist should review it. It's on the hearing-test page, and its source lists a non-standard "Cs" type.
- **Tie-up centres:** do they have their own phone numbers, or do bookings go through the main number?
- **GTM and Google Ads IDs.**

## Next steps
1. Bring every page to Performance 100 with the calibrated runs. Start with the price page; check every page type.
2. **Clinic pages:** `/clinics/dwarka/` and `/clinics/uttam-nagar/` with full MedicalClinic schema, plus a centres hub that lists the tie-up centres.
3. Pages from the competitor plan (`research/competitor-seo-analysis.md` §3):
   - hearing loss and tinnitus hubs
   - service pages: PTA, BERA, OAE, tympanometry, speech therapy and cochlear implants
   - the FAQ page
   - blog migration: consolidate the 274 scraped posts and don't duplicate them
4. **`vercel.json`:** clean URLs, trailing slashes, security and cache headers, the 404 page, and 301 redirects from the old WordPress URLs (the map is in the competitor analysis).
5. **Ads:**
   - `/lp/` landing pages
   - a consent banner and Consent Mode v2 before `gtmId` is set
   - IndexNow key, and Search Console and Bing verification
6. A Playwright and axe test suite (`npm test` currently has no tests).
7. An off-site checklist for the owner: a Google Business Profile for each main centre, Bing Places, Apple Business Connect, and a review-request flow.
