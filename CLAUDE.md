# Soundrich Hearing — website rebuild

We are rebuilding https://soundrichhearing.com/ (a hearing-aid clinic chain: Delhi NCR, Varanasi, Ahmedabad, Patna) as a faster multi-page site. Goals: Lighthouse 100 in Performance, Accessibility, Best Practices and SEO; top Google India rankings for hearing-aid queries; **lead generation through Call and WhatsApp**.

Current status and next steps: **read `docs/HANDOFF.md` first.**

## Decisions (made by the user)
- **Stack:** plain **HTML + CSS + vanilla JS** only. No framework. The shipped site is plain static files. Node is used only for dev tooling: a zero-dependency generator that stamps the shared header, footer and schema onto every page.
- **Content source of truth:** the live site, scraped into `research/content/` (and `research/content/_business-facts.json` for name, address, phone and other facts). Don't invent business facts. Where the scrape shows conflicting values, ask the user.
- **Design:** keep the demo's look (teal, gold and charcoal; DM Serif Display + DM Sans; glass cards). Rules are in `design-system/soundrich-hearing/MASTER.md`. Apply them on every page.
- **Reviews/testimonials:** keep them as they are for now (user's decision, 2026-12-05).
- **Photos:** the user will replace them manually later. Use the existing images with correct, honest alt text and explicit dimensions.
- **Multi-page architecture** following `research/competitor-seo-analysis.md` §3 (hub-and-spoke: hearing aids / brands / price / services / clinics / hearing loss / tinnitus / blog).

## Growth goals (user, 2026-12-05): be #1 for leads in hearing care and easy to discover everywhere
1. **SEO:** Lighthouse SEO 100 is the minimum, not the goal. Also needed:
   - one URL per search intent, with hub-and-spoke internal links
   - schema on every page
   - sitemap.xml with `lastmod`
   - IndexNow (Bing/Yandex)
   - Search Console and Bing Webmaster verification
   - 301 redirects from old WordPress URLs
2. **AEO (getting cited by Google AI Overviews, ChatGPT, Perplexity, Gemini and Claude):**
   - Question-style H2s, each answered in 40–60 words directly below, then the detail.
   - Fact tables (prices, specs, comparisons) written as real HTML tables.
   - Visible "Reviewed by [audiologist, RCI no.]" and "Updated [date]", mirrored in schema (`reviewedBy`, `dateModified`, Person with credentials).
   - FAQPage schema only where the FAQ is visible on the page.
   - Organization/MedicalClinic entities with `sameAs` links to the Google Business Profile, social, Practo and Justdial listings, and identical business details everywhere.
   - `robots.txt` explicitly allows OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot, Google-Extended and Bingbot.
   - `/llms.txt` summarises the site, services, prices and clinics.
3. **Ads-ready:**
   - Dedicated campaign landing pages under `/lp/` (noindex, fast, one goal, the same business details).
   - Conversion events on `tel:` clicks, `wa.me` clicks and form submits, pushed to `dataLayer`; Google Ads + GA4 conversion tracking through GTM; Meta Pixel optional.
   - UTM/gclid kept in the WhatsApp message prefill and in form fields.
   - Load all tags **after the first interaction or idle**, so Lighthouse stays at 100.
   - Consent banner plus Consent Mode v2, and a privacy policy (India's DPDP Act).
   - Ad copy must respect Google's healthcare policy: no remarketing lists built on health conditions.
4. **Off-site discovery** (a checklist to hand the user; not code): a verified Google Business Profile for each clinic, Bing Places, Apple Business Connect, and a review-request flow.

## Layout
**The repo root is the website.** The deployable pages sit at the root and are generated, so never edit them by hand:
- `index.html`, `404.html` and page folders such as `about/`, `services/` and `hearing-aids/`
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest` and `vercel.json` (headers, caching, and 301s from the old WordPress URLs via `tools/redirects.mjs`)

`tools/generated-files.json` lists every generated file. The build only ever deletes or overwrites files on that list.

**Hand-written and served:**
- `assets/`: `img/`, `fonts/`, `js/main.js` and `icons/`.
- `.vercelignore`: keeps every private folder below out of the Vercel deployment. Hosting is Vercel only (owner, 2026-12-05); WordPress is discontinued.

**Private (never served):**
- `src/`: **edit the site here.**
  - `pages/`: one HTML fragment per URL, each with a `<!--meta {...} -->` header.
  - `partials/`: shared blocks such as the CTA band and the booking form.
  - `styles/`:
    - `01-demo.css`: verbatim copy of the demo CSS; do not edit.
    - `02-fixes.css`: accessibility and performance fixes.
    - `03-pages.css`: inner-page components.
    - `04-home.css`: the home page.
  - `data/`:
    - `site.json`: the single source of business facts (NAP, hours, centres, prices).
    - `images.json` and `social-icons.json`.
- `tools/`:
  - `build.mjs`: builds `src/` into the root and inlines each page's CSS.
  - `images.mjs`: the image pipeline, writing to `assets/img`.
  - `serve.mjs`: local server with compression.
  - `validate-html.mjs`: runs html-validate on the generated pages.
- `research/design-reference/soundrichhearingdemo-ORIGINAL-DEMO/`: the original single-page demo, approved by the client. **Reference only; do not edit.** Its look is the visual source of truth. This folder is local only (gitignored); the demo is in git history (commit 17ba79d) and live at soundrichhearingdemo.vercel.app, and the photos the image pipeline needs are tracked in `src/images-source/`.
- `research/`: demo audit, competitor SEO analysis, scraped content and assets.
- `design-system/soundrich-hearing/`: MASTER.md, plus `pages/*.md` overrides.
- `docs/`: HANDOFF.md (status) and AUTHORING.md (how to write pages).
- `.claude/skills/ui-ux-pro-max/`: UI/UX skill. Run `python -I .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux`.
- `.mcp.json`: Context7 (library docs) and Playwright (browser testing) MCP servers.
- `reports/` and `node_modules/`: gitignored.

Page URLs must not start with a reserved folder name (`src`, `tools`, `assets`, `docs` and the like); the build warns if one does.

## Commands (PowerShell, Windows)
- `npm run build` (`node tools/build.mjs`): regenerate the root pages from `src/`. Run it after every change.
- `npm run serve`: serve the site at http://localhost:8080 with brotli/gzip, hiding private folders as production does. Don't open the HTML files directly: links and images use root paths such as `/assets/...`, so they need the server.
- `npm test`: Playwright + axe tests
- `npm run lighthouse` / `npm run lighthouse:mobile`: reports go to `reports/`
- `npm run validate:html`, `npm run check:links`

If `node`, `git` or `python` are not found in a fresh shell, refresh PATH:
`$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")`

## Every page must
- have a unique title (≤60 characters), meta description (≤155), canonical, OG/Twitter tags with absolute URLs, and JSON-LD for its page type plus BreadcrumbList
- have one h1, heading levels in order, and a skip link with header/nav/main/footer landmarks
- offer Call + WhatsApp in the header, a sticky mobile action bar, and a CTA band
- use the same name, address, phone (NAP) and hours everywhere, taken from `src/data/site.json` (owner-confirmed, 2026-12-05: Dwarka and Uttam Nagar are the main centres; Noida, Varanasi, Ahmedabad and Patna are tie-up centres; Mon–Sat 10:00–18:00 and Sunday closed at all centres; +91 98112 24051 for both calls and WhatsApp)
- avoid `javascript:void(0)`, `onclick` on divs, emoji icons, `maximum-scale` in the viewport, and content that exists only in JS
