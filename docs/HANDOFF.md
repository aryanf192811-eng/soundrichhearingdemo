# Handoff (updated 2026-12-08, session 2)

## Current standing (2026-12-08): launch-ready, waiting only for the domain
- **Site:** 83 pages built (79 indexable, 3 `/lp/`, 404), pushed to `main`, live on https://soundrichhearingdemo.vercel.app. Lighthouse mobile 100/100/100/100 on all 79 indexable pages; `npm test` 143 pass (4 skipped by design); html-validate clean; 533 redirects all valid.
- **Done this session:** Google 4.9 / 229 proof band and hero pill; new hero headline and Certified Audiologists badge; PTA and tympanometry pages; 4 blog guides (19 guides total); security audit (`docs/SECURITY-AUDIT.md`); manual monthly ratings tool; spam-flood defences for the lead sheet (below); client brief PDF `docs/Soundrich-Launch-Brief.pdf` (4 pages, plain language, source HTML was in the scratchpad: regenerate by editing the numbers and re-printing if scores change).
- **Not live yet / needs a human:**
  1. **Paste the updated `tools/lead-sheet.gs` into the Apps Script project** ("Soundrich Lead Engine"), Deploy → Manage deployments → Edit → New version (keeps the URL). Until then the live sheet still has the OLD flood behaviour (hard stop at 120 per 10 minutes). The site's form already sends the new hidden `hp` field; the old script ignores it. No `setup()` rerun is needed; the Quarantine tab is created on first use.
  2. **Domain access** (the single blocker): see the go-live checklist below.
  3. Owner: 2-step verification on Google, Vercel, GitHub and the registrar; SPF/DKIM/DMARC; real photos; review QR cards; Google Ads account decision (see "Tracking set up"); other audiologists' names for About (plural "audiologists" claims stay on purpose).
- **Lead-sheet spam defences (2026-12-08):** a rival flooding fake enquiries used to be able to switch the log off (global hard stop). Now nothing is refused: fake-looking leads (hidden bot field, made-up numbers, names without letters, links in text, the same mobile 4+ times an hour) and anything over 120 per 10 minutes go to a **Quarantine** tab (capped at 300 rows) with at most one warning email an hour; alert emails are capped at 40 a day (+5 reserved for warnings) because a free Google account can only send 100. Check the Quarantine tab weekly: a real person parked by mistake still reaches the clinic on WhatsApp. Offline test: `node tools/lead-sheet.test.mjs` (replays a 400-lead flood). **Known limits:** the first 120 well-formed fakes per 10 minutes still reach the Leads tab; Apps Script has its own quotas (90 min/day trigger runtime, per Google's quota page); a stronger fix would be Cloudflare Turnstile checked inside the script (needs a Cloudflare account, a third-party script and CSP/consent changes), not done by choice.
- **Other rival tricks (in the client brief):** fake ad clicks (Google refunds invalid clicks; use the Click Quality form and IP exclusions), fake bad reviews (report in Business Profile), DDoS (static site on Vercel's network), password theft (2-step verification), look-alike domains (optionally register .in/.co.in).

## When we have the owner's Google account (do in one sitting, in this order)
The clinic's main Google account owns the lead sheet, Apps Script, Business Profiles, GTM, GA4 and Ads. Sign in to it in the browser (never the employee account).
1. **Update the lead sheet script (spam defences).** Open the Google Sheet "Soundrich Hearing - Website Leads" → Extensions → Apps Script (project "Soundrich Lead Engine") → open `Code.gs`, select all, paste the whole of `tools/lead-sheet.gs` from this repo → Save. Do NOT change `NOTIFY` unless the owner wants alerts at another address (empty = the sheet owner's email).
2. **Deploy it as a new version (keeps the same /exec URL):** Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy. Check the URL still matches `site.leadWebhook` in `src/data/site.json`. If Google asks to authorise new permissions, approve them with the main account.
3. **Triggers:** run `setup()` once only if the triggers or columns look wrong (it rebuilds the 10-minute `remindUncalled` and Monday 9:00 `exportAdsConversions` triggers; the Quarantine tab is created automatically on first use, so a rerun is normally not needed). Check Triggers (clock icon) shows both.
4. **Test both paths on the live site:** (a) book through the form with a normal name and a plausible number such as 9811234567: a row must appear in the Leads tab and an alert email must arrive; (b) book again with a clearly fake number such as 9999999999: no row in Leads, one row in the new **Quarantine** tab (reason "made-up mobile number"). Then delete the test rows. Both submissions still open WhatsApp, which is correct.
5. **Business Profiles** (Dwarka and Uttam Nagar): once the domain is live, change each website to `/clinics/dwarka/` or `/clinics/uttam-nagar/` (keep the UTM tags); verify categories no longer say "pending".
6. **Search Console and Bing:** verify (DNS is best, needs the domain registrar; otherwise HTML tag via `site.verification`), submit `https://soundrichhearing.com/sitemap.xml`.
7. **Security:** turn on 2-step verification on the Google account, Vercel, GitHub and the registrar; add SPF, DKIM, DMARC for the domain's email.
8. **Google Ads:** decide reactivate 491-554-4470 (settle dues) or a new account, then create the two offline conversion actions named exactly "Appointment booked (offline)" and "Hearing aid sale (offline)" and add the Ads conversion tags to `tools/gtm-container.mjs` (details in "Tracking set up" and `docs/LEAD-STRATEGY.md` §5).
9. **Weekly (staff):** look at the Quarantine tab; on Mondays download the "Ads upload" tab as CSV and upload it in Google Ads → Goals → Uploads once ads run.

## Next session: do this when the owner gives domain access
Connect the domain in Vercel, verify Search Console + Bing (fill `site.verification`), submit the sitemap, run IndexNow, switch both Business Profile websites to `/clinics/dwarka/` and `/clinics/uttam-nagar/` (keep UTM tags), test a live lead, rerun `node tools/lighthouse-all.mjs https://soundrichhearing.com mobile 2`, then Google Ads. Before launch, Mr. Mritunjay Kumar should read the health pages and blog guides he is named on.
1. **Browser:** the Playwright MCP browser is isolated, so the user signs in again to the main account (see memory; never the employee account).
2. **Verify the Business Profile categories went live** (Audiologist, Hearing aid repair service, Speech & Hearing Specialist without "pending").
3. **Blog / pages:** keep publishing. Next topics with demand and no page yet: tinnitus relief tips, hearing aid accessories (TV streamers), PTA test price (needs the owner's fee decision), Hindi pages, local area pages, model-series pages once prices are confirmed. Rules: `docs/AUTHORING.md` "Blog posts".
4. **Monthly:** `npm run ratings -- --dwarka R,N --uttam R,N`, build, commit, push. Check the lead sheet's Quarantine tab.
5. Update this file and commit + push (no Co-Authored-By trailer).

## Logo ® mark and tablet footer (2026-12-08)
- The ® is baked into the logo: `node tools/add-registered-mark.mjs` composites it onto `src/images-source/logo-original-no-mark.png` (untouched original) and writes `src/images-source/logo.png`; then `node tools/images.mjs` regenerates `assets/img/logo-*` (revert `assets/icons` afterwards, they only re-encode). To undo: copy the original back over `logo.png` and rerun images.
- Tablet footer (768–1100px): left-aligned brand row, then link groups in 3 columns (end of `05-alive.css`). Phone accordion and desktop grid are unchanged.

## Government scheme pages (2026-12-08, from the client's Word doc; not yet pushed)
- Pages: `/government-schemes/` (hub), `/cghs-hearing-aid/`, `/dgehs-hearing-aid/`, `/ndmc-hearing-aid/` (sources in `src/pages/`). Client wording kept; each page has its own FAQ (6 Q, one Hinglish) to avoid duplicate content.
- Wired in: nav item "Govt. Schemes" (shortened from the full name so the header fits; 992–1199px tightening rule in `02-fixes.css`), footer Services column, home `.home-schemes` section, a card on `/services/`.
- Design: boxed `.glance` card, `.scheme-disclaimer` card and sibling-guide cards (end of `03-pages.css`).
- Rules: guidance and hearing care only. No approval or reimbursement promises, no empanelment claims, no reviewer byline. The doc's developer-only last sentence was dropped.
- Checks: 147 tests pass, HTML valid, Lighthouse 100×4 (mobile) on all four pages and the home page. A full run showed 82 of 83 at 100; the Varanasi dip (87) was a noisy run, and a re-run gave 100.
- **Client must confirm before go-live:** scheme names and expansions, services offered, audiologist credentials, and that content matches the latest official CGHS/DGEHS/NDMC rules. Ask whether Soundrich is empanelled (we would add it only if so).
- Header label stays "Govt. Schemes" (owner decision 2026-12-08); also added to the mobile menu. Client's docx is kept in `research/client-docs/`.
- Client report with screenshots: `docs/Soundrich-Government-Schemes-Completion-Report.pdf`.

## Session 2 (2026-12-07): trust + more content (pushed to main, live on the preview)
- **Home trust:** a Google proof band after the brand ticker (`.proof-band`, `src/styles/03-pages.css`) and a "4.9 on Google · 229 reviews" hero pill. Figures live in `site.googleRating` (read from both Business Profiles on 2026-12-06: Dwarka 4.9 / 184, Uttam Nagar 4.9 / 45). **Update monthly.** Visible text only, no AggregateRating schema (Google ignores self-served review markup). Hero call button now reads "Call to Book Free Test".
- **New pages (83 total):** `/services/pta-test/`, `/services/tympanometry/` (in the Services menu and hub) and four blog guides: rechargeable vs battery, battery sizes, ear wax and hearing loss, hearing aids for children at school. Old WordPress posts on these topics 301 to them (`tools/redirects.mjs`). New source key `aao-earwax`.
- **Free tests wording:** the owner said "whatever tests are free", but 2026-12-05 confirmed BERA and ASSR are charged. Pages still say "basic hearing test free". Owner to confirm before we change it.
- **Tests:** `npx playwright install chromium` was needed on this laptop; 143 pass, 4 skipped by design (this build has the GTM ID, so the "no GTM ID" consent test skips; the mobile-only and desktop-only tests skip on the other device; the GTM consent test runs and passes). Run tests from a shell whose cwd uses an upper-case `C:` or `seo.spec` fails on its path.
- **Hero (later in session 2):** H1 "Hearing Aids in Delhi NCR. Hear the Difference Before You Pay.", sub-line "Certified audiologists · Dwarka & Uttam Nagar · Home visits across Delhi NCR", and a "Certified Audiologists" badge on the photo (`.hero-cert-badge`). **Audiologists (owner, 2026-12-07):** the clinic has more than one, but only Mr. Mritunjay Kumar is listed for now. The plural claims ("our audiologists", "Certified Audiologists") stay as written; add the others to About and `site.reviewer` later.
- **Pre-launch checks, all green on 2026-12-07:** Lighthouse mobile 100/100/100/100 on all 79 indexable pages (`node tools/lighthouse-all.mjs`), `npm test` 143 pass (4 consent cases need a GTM build), `validate:html` clean, design audit clean (only known false positives), all 533 redirects point at built pages, sitemap and llms.txt list the new pages. Gotcha: a CSS `:is()` after a space is mangled by the CSS minifier, so use plain selectors; and `main li > a:only-child` in `05-alive.css` overrides link padding (exclude with `:not(.your-class)`).
- **Go-live checklist (when the owner gives domain access):** 1) add the domain in Vercel, `www` redirects to bare; 2) verify Search Console by DNS, import to Bing; 3) submit `sitemap.xml`; 4) `npm run indexnow -- --since 2026-12-05`; 5) point both Business Profile websites at `/clinics/dwarka/` and `/clinics/uttam-nagar/` (keep UTM); 6) test a live lead end to end (WhatsApp, sheet row, GA4 events in Realtime); 7) re-run `lighthouse-all.mjs` against the live domain; 8) Google Ads once billing is decided. Nothing in the code needs to change for the domain: the canonical URL is already soundrichhearing.com.
- **Free tests (owner, 2026-12-07):** only the hearing test is free, as on the old site; BERA and ASSR are paid. Wording already matches.
- **Ratings refresh (manual by design, no API on the site):** every month run `npm run ratings -- --dwarka 4.9,190 --uttam 4.9,48` with the numbers from each Business Profile (`--dry-run` previews), then `npm run build`, commit, push. It averages the two, rounds down, and refuses a rating below 4.0 or a big drop in count unless `--force`.
- **Security (audited 2026-12-07):** see `docs/SECURITY-AUDIT.md`. `.well-known/security.txt` expires 2027-12-07: renew yearly.
- Plan for the next content batches: `docs/GROWTH-PLAN.md` §6.

## Where things are
- **GitHub:** https://github.com/aryanf192811-eng/soundrichhearingdemo, branch `main`. The approved demo is tagged `demo-approved` (commit 17ba79d).
- **Live preview:** https://soundrichhearingdemo.vercel.app. Vercel redeploys on every push to `main`. `.vercelignore` keeps `src/`, `tools/`, `docs/` and `research/` out of the deployment.
- **Hosting (owner, 2026-12-05):** Vercel only; WordPress is discontinued. The company domain gets connected in Vercel once we have access (steps in `README.md`). The build generates `vercel.json`: security headers, one-year caching of `?v=`-hashed assets, `www` to bare domain, and 301s for every old WordPress URL.
- **Local:** `npm run build`, then `npm run serve`, then http://localhost:8080.
- **The repo root is the website.** Generated pages sit at the root; sources are in `src/`. The layout is in `CLAUDE.md` and the page-writing rules are in `docs/AUTHORING.md`.

## Built: 77 pages (incl. 6 area pages + hub, second opinion, 4 Hindi pages, 15 blog guides)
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
- **Blog section (2026-12-07, client asked for a dedicated blog):** "Blog" is now a top-level menu item (desktop and mobile). The hub shows a featured post (`"featured": true`), topic chips with counts and one block of cards per topic, and each card shows date and reading time. Seven new guides: how to read an audiogram, when a parent refuses a hearing aid (featured), hearing aid myths, hearing aids with glasses, travelling with hearing aids, earphones and hearing loss (WHO safe listening limits), and a 10-question buying checklist. Old WordPress posts on these topics now 301 to them. New sources: WHO safe listening, ASHA audiogram and degree of hearing loss.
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
  - **Done 2026-12-06/07 (both profiles unless noted):** descriptions rewritten (live); website links with UTM tags `utm_campaign=gbp_dwarka` / `gbp_uttam_nagar` (live); Uttam Nagar Sunday → Closed (live); secondary categories **Audiologist, Hearing aid repair service, Speech & Hearing Specialist** added 2026-12-07 (pending Google review; primary stays Hearing Aid Shop). Review links are in `docs/OFF-SITE-CHECKLIST.md` §5.
  - **Owner confirmed 2026-12-07:** delivery and in-store pick-up are true (keep); 098112 24059 is the backup number for when the main line doesn't work (keep as secondary).
  - **Later, once the domain points to Vercel:** switch each profile's website to its clinic page (`/clinics/dwarka/`, `/clinics/uttam-nagar/`, keep the UTM tags) and add a booking link.
  - Tie-up centres (Noida, Varanasi, Ahmedabad, Patna) get **no** profiles: the owner passes those leads on personally.

- **Google Ads plan and policy rules:** see `docs/GOOGLE-ADS-PLAYBOOK.md` (health-policy limits, safe keywords and copy, campaign structure, day-1 checklist).
- **Lead strategy (hear.com, local areas, outstation, premium):** `docs/LEAD-STRATEGY.md` (§5 is the lead engine and the staff routine).
- **Accounts (owner, 2026-12-06):** the clinic's **main Google account** owns everything. Done 2026-12-06: GTM account 6435396085 and GA4 account 418723492 (property 567468216) were transferred to the main account (same IDs) and the employee account removed from both. It has no Search Console sites or Business Profiles. Never set up anything new under the employee account.
- **Lead sheet: LIVE.** "Soundrich Hearing - Website Leads" (Google Sheet in the main account) with the Apps Script project "Soundrich Lead Engine" (code = `tools/lead-sheet.gs`), deployed as a web app; its `/exec` URL is `site.leadWebhook`. To change the script: edit `tools/lead-sheet.gs`, paste it into the Apps Script editor, then Deploy → Manage deployments → Edit → New version (keeps the URL). Run `setup()` after changing columns. Triggers: `remindUncalled` every 10 min, `exportAdsConversions` Mondays 9:00. Tests stub the sheet (`tests/helpers.mjs`), so test runs never write to it.
- **GTM version 3 live** (2026-12-06, published by the main account): `generate_lead` carries `lead_tier`, `value` and `currency`.

## Still open (ask the owner)
- Google Ads budget and billing; optionally the Meta Pixel ID.
- **Google Business Profiles:**
  - New photos (Dwarka's last upload was ~187 days ago); a weekly post routine; Uttam Nagar's opening date (Dwarka: 4 April 2021).
- Domain access: DNS for Vercel and Search Console verification.
- BERA and ASSR fees: publish them or not.
- Fee for servicing hearing aids bought elsewhere (publish or not).
- Other audiologists at each centre (optional, for the About team section).
- Tie-up centres: their own phone numbers, or the main number?
- Justdial and Practo links, to add to `sameAs` (both Business Profiles are already in the organisation `sameAs`, 2026-12-07).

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
