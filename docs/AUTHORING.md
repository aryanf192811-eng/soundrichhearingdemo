# Authoring pages

Pages are **content fragments** in `src/pages/`; `node tools/build.mjs` wraps them in the shared layout and writes plain static HTML to the repo root (the root is the website).

- The layout adds the head, header, breadcrumbs, FAQ, CTA band, footer, mobile bar and booking dialog.
- Read `src/pages/index.html` (home) first: it is the reference for structure, classes and tone.

## File → URL
`src/pages/hearing-aids/brands/signia/index.html` → `/hearing-aids/brands/signia/`. Always use folder + `index.html` (trailing-slash URLs).

## Meta header (required, first thing in the file, valid JSON)
```html
<!--meta
{
  "title": "≤60 chars, primary keyword first, ends with | Soundrich",
  "description": "≤155 chars, specific, includes a number/benefit + action",
  "crumb": "Short breadcrumb label",
  "breadcrumb": [["Hearing Aids", "/hearing-aids/"]],
  "type": "WebPage | MedicalWebPage | AboutPage | ContactPage | CollectionPage",
  "faq": [{ "q": "Question?", "a": "40–60 word direct answer." }],
  "schema": [ { "@type": "…", … } ],
  "clinic": true,
  "updated": "2026-12-05"
}
-->
```
- `breadcrumb` lists the **parent** pages only. Home and the current page are added automatically.
- Use `MedicalWebPage` for health and medical topics (tests, hearing loss, devices). It adds `lastReviewed`.
- `faq` is rendered as a visible accordion and as FAQPage schema, so the two always match. Place it with `{{faq}}` inside the content; otherwise it is appended before the CTA band.
- `schema` holds extra JSON-LD nodes (e.g. `Service`, `ItemList`, `Product`/`Offer`, `Brand`). Organization, WebSite, WebPage and BreadcrumbList are added automatically.
- Set `"clinic": true` only on pages about the clinic or its contact details (adds the MedicalClinic node).

## Blog posts (`src/pages/blog/<slug>/index.html`)
A page is a blog post when its meta has `"article": true`. Extra meta for posts:
- `"breadcrumb": [["Blog", "/blog/"]]`, `"published": "YYYY-MM-DD"` (and `"updated"`).
- `"section"`: the topic. Use one of `TOPIC_ORDER` in `tools/build.mjs`: Hearing aids, Buying a hearing aid, Living with hearing aids, Hearing aid care, Hearing loss, Hearing tests, Family and carers. A new topic name creates a new topic block on the hub automatically.
- `"icon"`, `"cardText"` (one sentence for the card), optional `"sources"` (keys from `src/data/sources.json`, only sources the page agrees with).
- `"featured": true` on **one** post puts it in the hub's "Just published" slot (otherwise the newest post).
- Posts get BlogPosting schema, the reviewer byline (`{{updated}}`) and a reading time automatically.
- Shape: hero with Call + WhatsApp, then question-style H2s each followed by a 40–60 word `.answer`, then detail (tables as real `<table>`), then `{{faq}}` (include one Hinglish question). Link to the matching hub/service pages.
- Tokens on the hub: `{{blog-featured}}`, `{{blog-topics}}` (chips + topic sections), `{{blog-cards N}}` (newest N, used on the home page).
- If the old WordPress site had posts on the same topic, add a rule in `tools/redirects.mjs` (blog block) so they 301 to the new post.

## Tokens
| Token | Output |
|---|---|
| `{{phone}}` `{{tel}}` `{{email}}` `{{hours}}` | business facts from `src/data/site.json` |
| `{{site.priceFrom}}`, `{{site.stats.clients}}`, `{{site.mainClinic.street}}` … | any value from site.json |
| `{{wa}}` / `{{wa:Custom prefill text}}` | a WhatsApp link with a prefilled message (default mentions the page) |
| `{{img key\|Alt text\|sizes=(min-width: 992px) 560px, 100vw}}` | a responsive AVIF/WebP `<picture>` with width/height. Add `eager` only for an above-the-fold LCP image. Keys are in `src/data/images.json` |
| `{{icon name}}` | inline SVG: alert battery bluetooth child medical tv chat noise wrench globe phone whatsapp mail clock pin check arrow star menu close calendar shield home ear chevron wallet user |
| `{{faq}}` `{{updated}}` | FAQ accordion; "Updated <date>" byline |
| `{{> booking-form}}` | the booking form (WhatsApp hand-off) |

**Never hard-code** the phone number, email, hours, address or prices that live in site.json.

## Building blocks (existing CSS classes only, no inline `style`)
- **Inner-page hero:**
  ```html
  <section class="page-hero"><div class="container">
    <p class="eyebrow">…</p><h1>…</h1><p class="lead">…</p>{{updated}}
    <div class="btn-row">…</div>
  </div></section>
  ```
  For an image on the right, use `.page-hero-split`.
- **Sections:** `<section class="section [section--mist|section--cream|section--tight]"><div class="container [container--narrow]">`
- **Heading block:** `.section-head` (or `.section-head--center`) containing `.eyebrow`, `h2.section-title` and `p.section-sub`.
- **AEO answer:** a question-style `<h2>`, immediately followed by `<div class="answer"><p>40–60 word direct answer</p></div>`, then detail in `.prose`.
- **Grids and layout:** `.grid-2/.grid-3/.grid-4`, `.split`, `.stack`.
- **Cards:**
  - `.card` (+ `.card--hover`); `a.card.media-card` with `.card-body`, `.card-tag`, `.link-arrow`
  - `.icon-chip`, `.price-card` (+ `.is-featured`, `.price-tier`, `.price-amount`, `.price-unit`, `.price-flag`)
  - `.brand-card`, `.brand-origin`, `.quote-card`, `.contact-card`
- **Lists, tables and steps:** `.checklist` (li with `{{icon check}}`), `.steps` > `.step`, `.table-wrap > table.table` (with `<caption>`, `<thead>`, `th scope`), `.note`, `.info-list`.
- **Buttons:** `.btn` plus `.btn--gold` (primary), `.btn--teal`, `.btn--wa`, `.btn--call`, `.btn--outline`, `.btn--ghost-light` (on dark), with size modifiers `.btn--lg` and `.btn--block`. Put groups in `.btn-row`.
- **Utilities:** `.inline-cta`, `.mt-4/5/6/7`, `.text-center`, `.reveal` (never on above-the-fold content), `.rounded-img`.
- **Booking links:** any link to `/book-appointment/` with `data-book` opens the booking dialog.
- **Logo strip:** `ul.brand-strip > li > a > {{img brand-x}}`.
- **Form card:** `.card.form-card` > `.consult-header` (with `.consult-title` and `.consult-sub`), then `{{> booking-form}}`.
- **Hero key facts (every inner page should have them):** set meta `"facts": [["icon", "Short value", "Label"], …]` (4 items). The build places the glass tiles at the bottom of the page hero. Values may use tokens such as `{{site.priceFrom}}`. Only use confirmed facts.
- **Urgent medical note:** `<div class="alert" role="note"><span class="alert-ico">{{icon alert}}</span><div><p><strong>…</strong> …</p></div></div>`. Use it for "see an ENT doctor the same day" warnings only.
- **Degree scale:** `ol.scale > li > span.scale-db + h3 + p` (up to 6 steps, coloured light to dark).
- **Keep pages visual:** after each answer box, prefer a grid of icon cards, a table, steps or a checklist (rendered as tiles) over more paragraphs. Long `.prose` belongs only on legal pages.
- **Icons:** `alert, battery, bluetooth, child, medical, tv, chat, noise, wrench, globe, phone, whatsapp, mail, clock, pin, check, arrow, star, calendar, shield, home, ear, wallet, user`.

## Layout and box rules (the CSS enforces these, so don't fight them)
- **One content measure (880px).** In a full `.container`, these blocks centre in one 880px column, so a heading, its answer box, its table and its note share the same edges:
  - `.section-head`, `.answer`, `.table-wrap`, `.note`, `.prose`, `.checklist`, `.inline-cta`, `.faq-list`, `.btn-row`
- **Full width.** Grids, `.steps`, `.stats`, `.split` and `.brand-strip` use the full container width.
  - A table, note or CTA placed after one of these also goes full width, to line up with it.
- **Text-only sections:** use `.container--narrow` (the same 880px measure).
- **Centred headings.** A `.section-head` directly followed by a grid, steps, stats or a brand strip is centred automatically, as on the demo home page. Any other heading stays left-aligned.
- **Boxes.**
  - Every card, table, step, price card, CTA bar and rounded image shares the same box: radius `var(--box-r)` (28px), border `--liquid-border` and shadow `--sh-premium`.
  - Exceptions: FAQ items use 16px, as in the demo, and quote cards use 40px (the demo's `test-card`).
  - Never set a radius, border or shadow on one page only.
- **Tables are responsive automatically.** The build copies each column header into `data-label` on the body cells. Below 640px every row becomes a labelled card.
  - Always give a table a `<thead>`, and use `<th scope="row">` for the first cell of each row.
- **Icons:** use SVG only, via `{{icon name}}`, usually inside `.icon-chip`. Never use emoji.

## Content rules
1. **Source of truth.**
   - Facts (prices, services, brands, claims, reviews) come from `research/content/*.md` (scraped live site) and `research/content/_business-facts.json`.
   - You may rewrite for clarity, structure and AEO. Do not invent prices, models, statistics, guarantees, staff names, credentials or clinic addresses.
   - General, well-established audiology explanations are fine. Keep them accurate and conservative (YMYL).
   - The live site contradicts itself in places, so prefer the values already in `site.json`. Never use the USD prices or the "made in the USA" claim.
2. **One h1 per page.** Heading levels never skip. One clear search intent per page.
3. **AEO pattern on every content page.** Use question H2s with direct answers, plus a real HTML table wherever there are numbers. Include an FAQ of 4–7 items that are **not duplicated** on other pages.
4. **Lead capture.** Every page has a hero CTA (Call + WhatsApp or Book) and at least one mid-page CTA (`.inline-cta`). The CTA band is added automatically.
5. **Internal links.** Link up to the hub, across to sibling pages and to `/hearing-aid-price/` and `/book-appointment/`. Only link to pages that exist; the build warns on missing pages.
6. **Accessibility.**
   - Every image has meaningful alt text (empty `alt` only for decoration).
   - Use real `<a>` for navigation and real `<button>` for actions.
   - Lists for groups of cards; `aria-labelledby` on sections that have a heading.
7. **Writing style.** Indian English: ₹ with Indian digit grouping (₹2,00,000), "centre", "programme". Write in a warm, plain, reassuring voice for older patients and their families.

## Check your work
```
node tools/build.mjs
```
Fix every warning for your pages: title/description length, h1 count, missing links, unknown tokens and images. When working in parallel, build to a scratch folder with `BUILD_OUT=<scratch dir>` so the live root pages aren't touched.
