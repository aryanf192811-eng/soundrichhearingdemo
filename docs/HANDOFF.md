# Handoff (updated 2026-12-06)

## Start here next session (2026-12-07)
Current focus: **optimising the Dwarka and Uttam Nagar Google Business Profiles** (main account). Google Ads is **on hold** until the owner gives domain access.
1. **Browser:** the Playwright MCP browser is isolated, so the user signs in again to the main account (soundrichhearing@… — see memory, never the employee account).
2. **Dwarka description (not saved yet):** open `https://business.google.com/n/12559500738873576741/profile?fid=17893135222462277218&authuser=0` → Edit profile. The edit panel is an iframe whose URL contains `local/business/12559500738873576741/e`. Click "Edit Description", click the textbox, Ctrl+A, Delete, type the text with `keyboard.insertText` (`fill()` doesn't register), Save. If an earlier edit is still "pending", Google keeps the old text; wait and retry. Text to use (585 chars):
   > Soundrich Hearing, Dwarka (Sunview Apartment, Pocket-4, Sector-11) is our main hearing aid centre in South West Delhi. We offer free basic hearing tests (20–30 minutes), hearing aid trials, fitting, programming and servicing, including hearing aids bought elsewhere. Our audiologist, Mr. Mritunjay Kumar (BASLP, RCI CRR No. A14052), helps you choose the right device from Signia, Phonak, Oticon, ReSound, Widex and Starkey, with EMI options. BERA and ASSR tests are also available. For elderly parents we offer free home visits across Delhi NCR. Open Monday to Saturday, 10 AM to 6 PM.
3. **Check Dwarka website link went live:** `https://soundrichhearing.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_dwarka`.
4. **Review links:** in each profile click "Ask for reviews" and copy the `https://g.page/r/…/review` link (the automated scrape didn't capture it). Then make a printable QR card for each counter and add the links to `docs/OFF-SITE-CHECKLIST.md`.
5. **Ask the owner** the GBP questions under "Still open" below, then apply the answers.
6. Update this file and commit + push (no Co-Authored-By trailer).

## Where things are
- **GitHub:** https://github.com/aryanf192811-eng/soundrichhearingdemo, branch `main`. The approved demo is tagged `demo-approved` (commit 17ba79d).
- **Live preview:** https://soundrichhearingdemo.vercel.app. Vercel redeploys on every push to `main`. `.vercelignore` keeps `src/`, `tools/`, `docs/` and `research/` out of the deployment.
- **Hosting (owner, 2026-12-05):** Vercel only; WordPress is discontinued. The company domain gets connected in Vercel once we have access (steps in `README.md`). The build generates `vercel.json`: security headers, one-year caching of `?v=`-hashed assets, `www` to bare domain, and 301s for every old WordPress URL.
- **Local:** `npm run build`, then `npm run serve`, then http://localhost:8080.
- **The repo root is the website.** Generated pages sit at the root; sources are in `src/`. The layout is in `CLAUDE.md` and the page-writing rules are in `docs/AUTHORING.md`.

## Built: 70 pages (incl. 6 area pages + hub, second opinion, 4 Hindi pages)
- **Home**, about, contact, book appointment, privacy, terms, 404.
- **Hearing aids:**
  - types hub
  - invisible
  - rechargeable and Bluetooth
  - for seniors
  - the brands hub, six brand pages, and Phonak vs Signia and Oticon vs Phonak
- **Price:** the price list, EMI, and schemes and insurance.
- **Services:**
  - hub
  - hearing test
  - trial
  - fitting
  - home visit
  - repair
  - the online hearing self-check (10-question quiz that leads to WhatsApp)
- **Hearing loss:**
  - hub
  - symptoms
  - sudden hearing loss
  - children
  - noise-induced
  - tinnitus
- **Clinics:** hub, Dwarka, Uttam Nagar, and the tie-up centres.
- **Blog:** the hub (cards generated from pages with `"article": true`, plus BlogPosting schema) and eight guides that consolidate the old WordPress posts: care and cleaning, hearing aids vs cochlear implants, untreated hearing loss, getting used to hearing aids, hearing loss in one ear, how hearing aids work, online vs clinic, and mild hearing loss. Old posts 301 to the matching guide, or else to `/blog/`.
- **Added Dec 2026 (round 2):**
  - BERA test, OAE newborn screening, a FAQ hub (questions grouped with `{{faq 0-3}}` slices) and Signia vs Oticon.
  - The first Hindi page, `/hi/hearing-aid-price/`. Pages take `"lang": "hi-IN"` and `"alternates": {"en-IN": "/path/"}`; the build adds the reverse hreflang to the English page plus x-default.
- **Home page (restructured Dec 2026):** hero → brand ticker → "who is it for" pathways → signs + self-check → how it works → prices → reviews → why us → services → brands → centres → latest guides (`{{blog-cards 3}}`) → FAQ. The reasoning is in `docs/GROWTH-PLAN.md` §3.
- **Campaign landing pages (`/lp/`):** `hearing-aids`, `free-hearing-test`, `home-visit`.
  - Any page under `/lp/` automatically gets `noindex`, the minimal header (logo plus Call), no breadcrumbs and a slim footer.
  - They are left out of the sitemap and `llms.txt`, and `robots.txt` disallows `/lp/` (AdsBot ignores that rule).

## Components (see AUTHORING.md)
- Hero: `page-hero` and `page-hero-split`, the auto-injected `facts` strip, `.brand-hero-card`, and `.vs-card`.
- Content: `.answer` boxes, tile `.checklist`, icon cards, `.steps`, labelled tables, `.scale`, `.alert`, `.inline-cta` and the FAQ.
- Rule: pages stay visual. Every H2 is a question answered in 40–60 words, followed by cards, tables or steps rather than paragraphs.

## Tracking, consent and indexing
- **dataLayer events:**
  - `call_click`
  - `whatsapp_click`
  - `generate_lead` (booking form)
  - `booking_open`
  - `quiz_complete`
  - `consent_update`
- **UTM, gclid and fbclid** are kept for the session and added to every WhatsApp prefill as `[Ref: source/medium/campaign]`.
- **GTM:** set `gtmId` in `src/data/site.json`. That alone switches on:
  - Consent Mode v2: defaults denied, `ads_data_redaction` on.
  - **`ad_personalization` stays denied even after "Accept"**, because Google's healthcare policy doesn't allow remarketing on health conditions.
  - The cookie banner, which appears 1.2 s after load.
  - A "Cookie settings" link in the footer.
  - GTM loading on the first interaction, or about 8 s after load.
- **Testing the banner without a real ID:** `SR_GTM_ID=GTM-TEST123 npm run build`. Rebuild normally before committing.
- **IndexNow:**
  - The key is in `site.json`; the build writes `/<key>.txt`.
  - After a deploy to the real domain, run `npm run indexnow -- --since YYYY-MM-DD`. Add `--dry-run` to preview.
  - The script refuses to ping until the key file is live on soundrichhearing.com.
- **Search Console and Bing verification:** prefer DNS for Google and "import from GSC" for Bing. If meta tags are needed, set `verification.google` or `verification.bing` in `site.json`; they are rendered on the home page only.

## Quality and security (Dec 2026 audit fixes)
- **`npm test`:** 130 Playwright + axe + SEO tests (126 pass, 4 consent cases need a GTM build). Run `npm run build` first; the tests start the server themselves if it isn't running.
  - Every page returns 200 with no console errors or CSP violations. The production CSP from `vercel.json` is applied locally.
  - Call and WhatsApp links are well formed.
  - Booking-form validation and the WhatsApp message it builds.
  - Quiz scoring and the WhatsApp handoff.
  - Analytics events carry no personal or health data.
  - The mobile menu, FAQ keyboard access and the skip link.
  - axe checks on 18 templates.
  - Layout at phone width on every page: no sideways scroll, no box touching the screen edge.
  - `tests/seo.spec.mjs`: title ≤60 and description ≤155 characters (unique), canonical, sitemap coverage, one h1, no heading jumps, valid JSON-LD with BreadcrumbList, FAQPage count = visible FAQ, dateModified, reciprocal hreflang, AI bots in robots.txt.
- **Design audit:** `node tools/audit-design.mjs 360` (server running) lists clipped text, tiny text, small tap targets and card styles. Known false positives: page-hero/hero decorative clipping, stacked-table `thead`, `sr-only`, the price-card ribbon, inline links in sentences.
  - Consent: run `SR_GTM_ID=GTM-TEST123 npm run build && npx playwright test consent`, then rebuild normally.
- **Headers:**
  - a Content-Security-Policy with a hash-pinned inline script. GTM hosts are added only when `gtmId` is set.
  - `X-Robots-Tag: noindex` on `*.vercel.app`, so the preview never competes with the real domain.
  - HSTS, nosniff, frame and referrer policies, and Permissions-Policy.
- **Privacy:** `quiz_complete` and `generate_lead` send no score, answers, name, number or health need. UTM labels are sanitised before they go into WhatsApp messages.
- **Brand claims** match the live site: "authorised dealer" for Phonak, Widex, Signia, ReSound, Oticon; "certified Starkey dealer" (`research/content/latest-hearing-aids-models.md`).
- **Trust claims:** only verifiable facts are shown: 6 centres in 5 cities, 6 brands, free home visits and a 20–30 minute test. The owner confirmed 10,000+ clients and 99.9% satisfaction on 2026-12-05.

## Scores (Lighthouse mobile, local, `--throttling.cpuSlowdownMultiplier=2`)
- **All indexable pages checked:** 100 / 100 / 100 / 100. That covers the blog hub and articles, new keyword pages, brand pages and home.
- **`/lp/` pages:** Performance, Accessibility and Best Practices 100. SEO is 69 by design, because `noindex` fails Lighthouse's "is crawlable" audit.
- **Production (PSI):** `/hearing-loss/` scored 98 on mobile before the font and image priority fix in 268c83b. Re-check it on PSI; local mobile runs on this laptop are noisy.

## Confirmed by the owner (2026-12-05)
- Dwarka and Uttam Nagar are the **main centres**. Noida, Varanasi, Ahmedabad and Patna are **tie-up centres**.
- **Mon–Sat 10:00–18:00, closed Sunday**, at every centre.
- **+91 98112 24051** for calls and WhatsApp.
- A hearing test takes **20–30 min**.
- The basic test is **free**. **BERA and ASSR are charged.** **Home visits are free.**
- Soundrich **sells Starkey**.
- **Leads go through WhatsApp only for now.**
- **Free home visits cover the whole of Delhi NCR.**
- Hearing aids **bought elsewhere are serviced** (fee not confirmed, so none is published).
- **Testimonials may be published** (permission given).
- **Reviewer:** Mr. Mritunjay Kumar, Audiologist and Speech-Language Pathologist, BASLP (2008), RCI CRR No. A14052 (valid to 12-03-2029). Every `{{updated}}` byline names him and links to `/about/#team`; schema carries `reviewedBy` → Person with `hasCredential`. Publish only name, role, qualification and RCI number. Renewal is due by March 2029: update `site.reviewer` then.

## Tracking set up (2026-12-05)
- **GTM:** `GTM-TR8BGJ85` (account "Soundrich Hearing"), live in `site.gtmId`. The container is code: `node tools/gtm-container.mjs` writes `tools/gtm-container.json`; import it in GTM (Admin → Import Container → Merge) and publish.
- **GA4:** property "soundrichhearing.com", measurement ID `G-Z4EGN154RW`, India time and INR, data retention 14 months, data sharing with Google off.
- **Events sent to GA4:** `call_click`, `whatsapp_click`, `generate_lead`, `email_click`, `quiz_complete` (no names, numbers or health data).
- **Key events (done 2026-12-05, via the Admin API):** `whatsapp_click`, `call_click`, `generate_lead`, counted once per event. They show under Admin → Events → Key events once traffic arrives.
- **Tags load on first interaction only** (no idle fallback), so Lighthouse stays 100.
- **Google Ads:** the main account has an old **cancelled** account 491-554-4470 (2024 campaigns, about ₹32k spent, shows outstanding payments). The employee account has 577-371-6621, stuck in the signup wizard (no billing), which can't be transferred until setup finishes, so don't use it. Owner to decide: reactivate 491-554-4470 (keeps account history, but settle the dues first) or create a new account under the main mail. Then add Ads conversion tags (AW- ID + labels) to `tools/gtm-container.mjs` and link GA4 ↔ Ads.
- **Google Business Profiles (main account has access, 2026-12-06):** Dwarka (business ID 12559500738873576741, fid 17893135222462277218; 4.9★, 184 reviews, ~3,718 interactions) and Uttam Nagar (business ID 11724938020830317014, fid 10729790905550158102; 4.9★, 45 reviews, ~733 interactions). Both verified; name, address and phone match `site.json`; both have the WhatsApp chat link `wa.me/919811224051`. Site links them via `gbpUrl` (maps cid). Edits go "pending" for ~10 min and a new edit can't replace a pending one.
  - **Done 2026-12-06:** Uttam Nagar Sunday → Closed (live); Uttam Nagar website → `…/?utm_source=google&utm_medium=organic&utm_campaign=gbp_uttam_nagar` (live); Uttam Nagar description rewritten (live); Dwarka website → `…&utm_campaign=gbp_dwarka` (pending review).
  - **Not done:** Dwarka description (see "Start here"). Draft texts are also in `reports/gbp-desc.json` (gitignored).
  - **Later, once the domain points to Vercel:** switch each profile's website to its clinic page (`/clinics/dwarka/`, `/clinics/uttam-nagar/`, keep the UTM tags) and add a booking link.
  - Tie-up centres (Noida, Varanasi, Ahmedabad, Patna) get **no** profiles: the owner passes those leads on personally.

- **Google Ads plan and policy rules:** see `docs/GOOGLE-ADS-PLAYBOOK.md` (health-policy limits, safe keywords and copy, campaign structure, day-1 checklist).
- **Lead strategy (hear.com, local areas, outstation, premium):** `docs/LEAD-STRATEGY.md` (§5 is the lead engine and the staff routine).
- **Accounts (owner, 2026-12-06):** the clinic's **main Google account** owns everything. Done 2026-12-06: GTM account 6435396085 and GA4 account 418723492 (property 567468216) were transferred to the main account (same IDs) and the employee account removed from both. It has no Search Console sites or Business Profiles. Never set up anything new under the employee account.
- **Lead sheet: LIVE.** "Soundrich Hearing - Website Leads" (Google Sheet in the main account) with the Apps Script project "Soundrich Lead Engine" (code = `tools/lead-sheet.gs`), deployed as a web app; its `/exec` URL is `site.leadWebhook`. To change the script: edit `tools/lead-sheet.gs`, paste it into the Apps Script editor, then Deploy → Manage deployments → Edit → New version (keeps the URL). Run `setup()` after changing columns. Triggers: `remindUncalled` every 10 min, `exportAdsConversions` Mondays 9:00. Tests stub the sheet (`tests/helpers.mjs`), so test runs never write to it.
- **GTM version 3 live** (2026-12-06, published by the main account): `generate_lead` carries `lead_tier`, `value` and `currency`.

## Still open (ask the owner)
- Google Ads budget and billing; optionally the Meta Pixel ID.
- **Google Business Profiles** (access granted; questions from the 2026-12-06 audit):
  - Dwarka lists "Offers delivery" and "In-store pick-up", Uttam Nagar "Offers delivery". True? If not, remove them.
  - Secondary phone 098112 24059 is on a profile: whose is it, keep or remove? (Left untouched.)
  - Add secondary categories ("Audiologist", "Hearing aid repair service")? Only "Hearing Aid Shop" is set; category changes can trigger re-verification.
  - New photos (Dwarka's last upload was ~187 days ago); a weekly post routine; Uttam Nagar has no opening date.
- Domain access: DNS for Vercel and Search Console verification.
- BERA and ASSR fees: publish them or not.
- Fee for servicing hearing aids bought elsewhere (publish or not).
- Other audiologists at each centre (optional, for the About team section).
- Tie-up centres: their own phone numbers, or the main number?
- Google Business Profile, Justdial and Practo links, to add to `sameAs` once verified.

## Strategy
`docs/GROWTH-PLAN.md` holds the prioritised growth plan (P0–P2), the reasoning behind the home page structure and the monthly KPIs.

## For the owner
`docs/OFF-SITE-CHECKLIST.md` is a plain-language list of what only the owner can do:
- Google Business Profile for each main centre, Bing Places, Apple Business Connect and directories
- the review-request flow
- Search Console and Bing Webmaster
- the ad IDs to send
- the healthcare ad rules

## Next steps
1. Once domain access exists: connect the domain in Vercel, set up Search Console and Bing, submit the sitemap, and run IndexNow.
2. Once the IDs arrive: set `gtmId`, configure the GA4 and Ads conversion tags in GTM on the dataLayer events above, and test in GTM preview.
3. Have Mr. Mritunjay Kumar actually read the health pages he is named on; correct anything he flags.
4. More keyword pages from `research/competitor-seo-analysis.md` §3: PTA, BERA, OAE, tympanometry, speech therapy and an FAQ page. Also more brand comparisons, such as Signia vs Oticon and ReSound vs Phonak.
5. Owner items from the audit: SPF/DKIM/DMARC on the domain's email, and a professional security review if patient data is ever stored on a server.
