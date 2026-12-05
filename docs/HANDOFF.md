# Handoff: session of 2026-12-05

## Done
1. **Tooling installed:**
   - Node 26.14 / npm 11, Git 2.56 and Python 3.13 (all via winget)
   - `npm install`: Playwright, @axe-core/playwright, Lighthouse, html-validate, http-server, linkinator, sharp-cli
   - Playwright Chromium
   - `git init`; nothing is committed yet
2. **MCP servers:** `.mcp.json` with **context7** and **playwright**. Both are **verified working** (2026-12-05).
   - **PATH fix:** the `env.PATH` entry in `.mcp.json` is there because the VS Code session predates the Node install.
   - **Playwright needs `--isolated`:** the default persistent Chrome profile crashed with exit code 9. Screenshots and snapshots go to `reports/playwright`.
3. **ui-ux-pro-max skill** installed at `.claude/skills/ui-ux-pro-max` (source: github.com/nextlevelbuilder/ui-ux-pro-max-skill, MIT licence; scripts reviewed: no network calls). Its generic design-system suggestion was **rejected** in favour of our own brand. Use it for `--domain ux` rule lookups.
4. **Design system:** `design-system/soundrich-hearing/MASTER.md`, built from the demo with AA contrast fixes.
5. **Research:**
   - `research/demo-audit.md`: full audit of the demo. Top issues:
     - The form sends nothing.
     - Facts disagree across the page.
     - Contrast failures.
     - Clickable divs.
     - 13.6 MB of PNGs.
     - Images hotlinked from WordPress.
     - `--font-display` is undefined.
   - `research/competitor-seo-analysis.md`: competitors (Ear Solutions, HearCure, Amplifon, hear.com/in, Hearing Hope, HearZap, HearingSol), keyword map, **recommended page list (~95–110 URLs)**, schema per page type, 301 redirect plan, Google Business Profile, review and medical-credibility (E-E-A-T) checklist. Note: Google India rankings could not be verified (the search tool uses a US index).
   - `research/content/` + `research/assets/`: **scrape COMPLETE.** 531 URLs: 37 pages, 274 posts, 22 categories, 196 tags. Also `_inventory.md`, `_business-facts.json` (with a `conflicts` section) and 582 images (93 MB, some paths longer than 260 characters).
     - No audiologist names or credentials exist anywhere on the live site; we need them from the user for E-E-A-T.
     - 492 URLs carry the same wrong BlogPosting schema, and 164 pages have no meta description.
     - The six `/hearing-aid-centre-*` pages are thin template copies.

## User decisions
- Plain HTML/CSS/JS, multi-page, focused on Call + WhatsApp leads.
- **Keep reviews/testimonials as they are for now.**
- **The user will replace photos manually later.**
- Content comes from the live site.

## Open questions for the user (ask FIRST after the restart; the live site contradicts itself, see `_business-facts.json` → conflicts)
- **Clinics that really exist, with full addresses.** Candidates:
  - Dwarka Sec-11 (main)
  - Uttam Nagar
  - Janakpuri C4E
  - Derawal Nagar
  - Noida Parsvnath Plaza
  - Varanasi
  - Meerut
  - Agra
  - Chandigarh
  - Ahmedabad
  - Patna
  - Model Town, Indirapuram, Mumbai, South Ex: mentioned but no address
- Phones: 98112 24051 (main + WhatsApp) and 98112 24059. Is 9810816996 (in the demo) valid?
- Hours: Mon–Sat 10:00–19:30 (header) vs Mon–Sun 10:00–18:00 (schema). Do they differ per clinic?
- Claims to standardise:
  - 10,000+ clients?
  - Since 2005?
  - 99.9% satisfaction?
  - Brands carried (5 core + Starkey?)
  - Warranty terms
  - Trial terms
  - Price per ear vs per pair
- Audiologists' names, qualifications and RCI registration numbers (for "Reviewed by" and E-E-A-T).
- Legal entity name for the footer and privacy policy: "Soundrich Hearing Pvt. Ltd."?
- Where should form leads go (WhatsApp only, email, or a form service such as Formspree or Web3Forms)?
- Production domain and hosting (affects canonicals, sitemap and the 301 redirects from old WordPress URLs).

## Next steps
1. Confirm the scrape is complete. Reconcile `_business-facts.json` conflicts with the user.
2. Build the shared foundation in `site/`:
   - `css/main.css`, built from the demo CSS with tokens consolidated, inline styles removed, no card blur, and AA fixes
   - `js/main.js`: mobile menu, `<dialog>` booking form → WhatsApp, reveal with reduced-motion support
   - self-hosted fonts in `fonts/`
   - optimised images in `img/` (AVIF/WebP via sharp-cli)
   - header/footer partials kept identical across pages; a small Node script may be used to stamp partials, while output stays plain HTML
3. Pages, phase 1:
   - home
   - /hearing-aids/ (+ types, brands)
   - /hearing-aid-price/
   - /services/* (hearing test, PTA, BERA, OAE, tympanometry, trial, home visit, tinnitus, speech therapy, cochlear implants)
   - /clinics/* (one page per location with MedicalClinic schema)
   - /about/, /contact/, /book-appointment/, /faq/, /blog/ (migrated posts, consolidated, not duplicated)
   - /privacy-policy/, /terms/
   - 404, sitemap.xml, robots.txt
4. QA loop with the Playwright MCP and `npm test`, Lighthouse mobile and desktop, then fix until every category scores 100.
