# Soundrich Hearing — Design System (MASTER)

Global source of truth for every page in `/site`. Page-specific overrides live in `pages/<page>.md` and win over this file. Extracted from the approved demo (`research/design-reference/soundrichhearingdemo-ORIGINAL-DEMO/`) and corrected for WCAG AA. Full extraction notes: `research/demo-audit.md` §1.

**Stack:** plain HTML + one shared CSS file + small vanilla JS. No framework, no CSS library.
**Product goal:** lead generation. Every page must offer **Call** and **WhatsApp** within one tap on mobile.

## 1. Colour tokens

| Token | Value | Use |
|---|---|---|
| `--teal` | `#0e8c99` | Brand primary: large text (≥24px / 19px bold), icons, borders, fills behind dark text |
| `--teal-text` | `#0a7681` | Teal **small text** on white/mist (eyebrows, links). Passes 4.5:1 |
| `--teal-dark` | `#0a6875` | Teal button background (white text passes AA) |
| `--teal-deeper` | `#064e5a` | Teal button hover, topbar |
| `--teal-light` | `#e0f4f7` | Tinted surfaces, icon chips |
| `--teal-mid` | `#a8dde5` | Hover borders |
| `--teal-accent` | `#17c3d4` | Decorative only (never text on white) |
| `--gold` | `#d4a843` | Primary CTA fill (**charcoal text only**, never white) |
| `--gold-hover` | `#e3b84f` | Gold CTA hover |
| `--gold-light` | `#fdf6e3` | Offer pills, highlight surfaces |
| `--charcoal` | `#0d2b38` | Headings, body text, footer background |
| `--slate` | `#2e5868` | Secondary text |
| `--slate-light` | `#4d7686` | Muted text (darkened from demo `#5a8494` for AA) |
| `--mist` | `#f0f9fc` | Alternate section background |
| `--cream` | `#fdf9f4` | Warm alternate section background (was inline in demo) |
| `--white` | `#ffffff` | Cards, base |
| `--border` / `--border-soft` | `#c8e9ef` / `#dff0f4` | Dividers, card borders |
| `--star` | `#b7791f` | Rating stars/text (amber that passes on white) |
| `--wa` | `#128c4a` | WhatsApp button (white text passes AA) |

**Hero/CTA gradient:** `linear-gradient(130deg, #0b3a44 0%, #115c68 40%, #1a7f8e 75%, #1d9aad 100%)`, white text.

**Contrast rules:** white on `--teal` (#0e8c99) is 4.02:1, so it is only allowed for large text. Small white text on teal must use `--teal-dark` or darker. Never put white text on gold.

## 2. Typography

- Display: **DM Serif Display** 400 (`--f-head`). Self-hosted woff2, `font-display: swap`, preload the one weight used above the fold. Do not synthesise bold: keep weight 400.
- Body: **DM Sans** variable 400–800 (`--f-body`), self-hosted woff2 subset (latin + ₹).
- Scale:
  - h1 `clamp(2.4rem, 5vw, 4rem)` / 1.1
  - h2 `clamp(2rem, 4vw, 2.7rem)` / 1.15
  - h3 `1.15–1.35rem` DM Sans 700 / 1.35
  - body `1rem` (16px min) / 1.65
  - small `0.875rem`; never below `0.75rem`
- **Eyebrow** (`.eyebrow`): `0.75rem`, uppercase, 700, letter-spacing `0.14em`, `--teal-text`, with a 16×2px bar before it.
- One `<h1>` per page. Heading levels never skip.

## 3. Spacing, layout, radii, shadows

- 4px base scale: `--s-1:4px … --s-2:8 --s-3:12 --s-4:16 --s-5:24 --s-6:32 --s-7:48 --s-8:64 --s-9:96`.
- Section padding `--sec-pad: clamp(60px, 9vw, 100px)`; container `--max-w: 1200px`; gutter `clamp(20px, 4vw, 60px)`.
- Breakpoints, mobile-first: 480 / 768 / 992 / 1200 / 1440.
- Radii: `--r-sm 8px`, `--r-md 16px`, `--r-lg 28px`, `--r-xl 40px`, pill `999px`.
- Shadows are teal-tinted: `--sh-xs … --sh-lg`; `--sh-premium` at rest and `--sh-hover` on hover.

## 4. Signature treatments

- **Glass card** (`.card`): `rgba(255,255,255,.82)` fill, 1px `rgba(14,140,153,.1)` border, `--r-md`, `--sh-premium`. **No `backdrop-filter` on cards** (it costs performance over flat backgrounds); blur is allowed only on the sticky navbar and overlays. Hover lifts by `translateY(-4px)` and the border turns `--teal-mid`.
- **Buttons** are pills, weight 700, min height 48px, transition 200ms using the spring curve `cubic-bezier(.175,.885,.32,1.275)` on transform only.
  - `.btn--gold`: charcoal text on gold. The primary CTA.
  - `.btn--teal`: white text on `--teal-dark`, hover `--teal-deeper`.
  - `.btn--wa`: white text on `--wa`, WhatsApp icon.
  - `.btn--call`: phone icon. Gold on dark sections, teal on light ones.
  - `.btn--ghost-light`: on dark backgrounds, 2px `rgba(255,255,255,.4)` border.
- **Icons:** inline SVG only, 24×24 viewBox, `fill: currentColor`. Decorative icons get `aria-hidden="true"`. **No emoji as icons.**

## 5. Motion

- Reveal is opacity 0→1 plus a 22px rise over .55s, staggered in 80ms steps, applied with `.js .reveal` so content stays visible without JS.
- **Never** apply reveal to above-the-fold content (hero, h1, LCP image).
- `@media (prefers-reduced-motion: reduce)`: no reveal, no ticker scroll, no transforms.
- No auto-rotating carousels. If one is ever unavoidable, it needs pause and previous/next controls.

## 6. Lead-generation components (required on every page)

1. **Header CTAs:** a Call button (`tel:+91…`) and a WhatsApp button, visible at every breakpoint. On mobile they are icon buttons with `aria-label`.
2. **Sticky mobile action bar** (≤768px): Call | WhatsApp | Book. Fixed to the bottom, respects `env(safe-area-inset-bottom)`, 56px tall, and the body gets matching bottom padding.
3. **In-content CTA band** after the main content section.
4. **Booking form:** a real `<form>` with visible labels. On submit it builds a pre-filled `wa.me` message (with progressive enhancement to a form endpoint once one is chosen). It must never fake a success message.
5. WhatsApp links use one canonical number and a pre-filled `?text=` naming the page the visitor came from (for attribution).

## 7. Accessibility baseline (WCAG 2.2 AA)

- Viewport: `width=device-width, initial-scale=1`. **Never** set `maximum-scale` or `user-scalable=no`.
- Skip link, plus `<header>`, `<nav aria-label>`, `<main id="main">` and `<footer>` landmarks on every page.
- All interactive elements are `<a>` or `<button>`; no `onclick` on `div` or `span`. Visible `:focus-visible` ring: 3px `--teal-accent` outline with 2px offset.
- Dialogs use native `<dialog>` with `showModal()` (built-in focus trap and Esc to close) and are labelled by their heading.
- Touch targets ≥44×44px, with ≥8px between them.
- Accordions use `<details>`/`<summary>`, which work without JS.

## 8. Performance baseline (Lighthouse 100)

- Images: AVIF/WebP via `<picture>` with explicit `width` and `height`; `loading="lazy"` below the fold. The hero image gets `fetchpriority="high"` and no lazy loading. Max 200 KB for the hero, 80 KB for cards.
- No preloader or skeleton screen. No render-blocking third parties. Maps load as a static image plus a "Open in Google Maps" link, or as an iframe injected only on click.
- One CSS file (target <40 KB gzipped... ideally <20 KB) and one deferred JS file (<10 KB). Inline critical CSS only if measurements show a need.
- Self-host fonts; no Google Fonts request chain.

## 9. Alive layer and phones (`src/styles/05-alive.css`, Dec 2026)
- **Icon chips:** gradient tile, white glyph and a soft glow. Tones rotate by card position: teal, gold, coral, blue, violet, green. Colour appears only on chips and accents, never on text.
- **Cards:** one border token (`--card-border`) and two shadow tokens (`--card-shadow`, `--card-shadow-hover`) for every card, table, FAQ and answer box. On touch screens, cards press down to 0.97 scale.
- **Phones (767px and below):**
  - one gutter of 18px. The demo's extra `.section-inner` padding is removed.
  - 2×2 grids for short tiles: paths, signs, steps, why-us, brands and `.grid-4`.
  - swipe rows with scroll-snap and a peek of the next card, plus a `.swipe-hint`, for long photo cards: prices, reviews, services and centres.
  - footer link groups are `<details class="footer-acc">` accordions. They stay open on larger screens, and the links stay in the HTML for crawlers.
  - a frosted bottom action bar that respects the safe-area inset.
- **Sources:** health pages list `"sources"` keys from `src/data/sources.json`. The build renders a Sources list and adds schema `citation`.

## Anti-patterns (rejected)

Emoji icons · fake or stock-photo testimonials · `javascript:void(0)` links · hash-only navigation for content that deserves its own URL · facts that disagree between pages (hours, phone, prices) · white text on gold · blur on every card · content that exists only inside JS strings.
