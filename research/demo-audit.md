# Soundrich Hearing — Demo Site Audit

Audited: `research/design-reference/soundrichhearingdemo-ORIGINAL-DEMO/index.html` (1,172 lines, 81.9 KB), `css/style.css` (2,529 lines, 71.2 KB), `js/script.js` (306 lines, 14.2 KB), `images/` (18 files, ~13.6 MB).
No demo files were modified. Line numbers are `index.html:L` unless prefixed `css:` or `js:`.

Headline numbers:
- 114 inline `style=""` attributes, 27 inline `onclick` handlers, 9 `javascript:void(0)` links.
- 52 `<img>` tags: 0 have `width`/`height`, 0 have `loading="lazy"`.
- 59 inline SVGs, none with `aria-hidden`.
- 27 `backdrop-filter` declarations and 14 `transition: all`.
- 2 CSS variables are referenced but never defined: `--font-display` and `--slate-dark`.
- About 35 CSS class selectors are dead, and 26 classes used in the HTML have no CSS.

---

## 1. Design system extraction

### 1.1 `:root` custom properties (css:4–73)

| Token | Value | Role / where used |
|---|---|---|
| `--teal` | `#0e8c99` | Primary brand colour. Used for labels, links, `nav-btn`, `btn-teal`, badges, icons and the focus ring. **4.02:1 on white, so it fails AA for small text** (see 3.1). |
| `--teal-dark` | `#0a6875` | Numbers (`tc-num`, `phi-num`), price text, `cf-submit` gradient end, hover text. 6.46:1 on white. |
| `--teal-deeper` | `#064e5a` | Topbar background (css:288), consult quote text. |
| `--teal-light` | `#e0f4f7` | Icon tiles, nav hover background, consult quote background. |
| `--teal-mid` | `#a8dde5` | Hover border colour on all cards, dropdown bullet, trust-row icons. |
| `--teal-accent` | `#17c3d4` | Hover background on `nav-btn`/`btn-teal`. **White on it is 2.14:1.** |
| `--blue`, `--blue-soft`, `--blue-light`, `--blue-mid` | `#1565c0`, `#1e88e5`, `#e3f2fd`, `#90caf9` | **Unused.** |
| `--gold` | `#d4a843` | Primary CTA (`btn-gold`), topbar CTA, conversion bar, hero price. |
| `--gold-hover` | `#e3b84f` | Topbar CTA hover only. `btn-gold:hover` uses a hard-coded `#ffcc33` instead. |
| `--gold-light`, `--gold-glow` | `#fdf6e3`, `rgba(212,168,67,.3)` | **Unused as tokens.** `#fdf6e3` is hard-coded in `.brand-rating`/`.cc-rating`. |
| `--charcoal` | `#0d2b38` | Main text colour, footer background, text on gold. |
| `--slate` | `#2e5868` | Secondary text (subtitles, card copy). 7.74:1 on white. |
| `--slate-light` | `#5a8494` | Tertiary text (labels, price note). 4.07:1 on white, 3.81:1 on mist, so it fails AA. |
| `--mist` | `#f0f9fc` | Section backgrounds (trust strip, testimonials), `mm-contact`. |
| `--mist-2` | `#e8f6fa` | Services and brands section backgrounds. |
| `--white` | `#fff` | Dropdown and mobile menu. |
| `--border` | `#c8e9ef` | Borders on dropdown, trust strip, `uc-divider`. |
| `--border-soft` | `#dff0f4` | Navbar bottom border, dividers, form inputs. |
| `--shine-gradient` | 135° transparent → `rgba(255,255,255,.4)` at 50% → transparent | Hover sweep on `price-card-v2`, `clinic-card` and `test-card` (css:1744–1762). |
| `--body-bg` | `fixed linear-gradient(120deg,#fdfbfb,#ebedee)` | Body background. Its image is overridden by `background-image` on css:109, so only `background-attachment: fixed` survives. |
| `--mesh-1`…`--mesh-6` | 6 radial gradients (hsla 160–210°, 85%, 92–96%) | Body `background-image` (css:109). Together they make the faint aqua mesh. |
| `--sh-xs` / `--sh-sm` / `--sh-md` / `--sh-lg` | `0 1px 4px` / `0 2px 12px` / `0 6px 24px` / `0 16px 48px`, all `rgba(14,140,153,.07/.10/.15/.18)` | Teal-tinted elevation scale. |
| `--sh-premium` | `0 15px 45px -10px rgba(14,140,153,.12), 0 5px 15px -5px rgba(0,0,0,.04)` | Resting shadow for glass cards. |
| `--sh-hover` | `0 35px 70px -15px rgba(14,140,153,.22)` | Hover shadow for glass cards. |
| `--f-head` | `'DM Serif Display', Georgia, serif` | Display font. |
| `--f-body` | `'DM Sans', system-ui, -apple-system, sans-serif` | Body font. |
| `--r-sm` / `--r-md` / `--r-lg` / `--r-xl` | `8px` / `16px` / `28px` / `40px` | Radius scale. |
| `--nav-h` | `72px` (64px at ≤768, 60px at ≤480) | Navbar height. |
| `--sec-pad` | `clamp(60px, 9vw, 100px)` (`60px` at ≤991) | Vertical section padding. Overridden by `section{padding}` at 768/600/480. |
| `--max-w` | `1400px` (`1540px` at ≥1441) | `.section-inner` max width, but css:1776 forces 1200px at ≤1440. |
| `--liquid-bg` | `rgba(255,255,255,.82)` | Glass card fill. |
| `--liquid-border` | `rgba(14,140,153,.1)` | Glass card border. |
| `--liquid-blur` | `blur(28px)` | Glass card backdrop-filter. |

**Undefined variables referenced:**
- `var(--font-display)`: L191, L295, L326, L388. Because the variable is undefined, `font-family` falls back to the inherited value. **Those four headings render in DM Sans (bold), not DM Serif.** This is a visible inconsistency in the current design.
- `var(--slate-dark)`: css:2101, `.modal-tech-specs li`. The colour falls back to inherited `--slate`.

**Hard-coded colours that should become tokens:**

| Proposed token | Value | Where it appears |
|---|---|---|
| `--cream` | `#fdf9f4` | L186, L321 (pain-points and why-us section backgrounds) |
| `--gold-bright` | `#ffcc33` | `btn-gold:hover` css:186; conversion bar gradient end css:2417 |
| `--amber-text` | `#d97706` (rating text) | css:1204, css:2137 |
| `--star` | `#f59e0b` | Star fill, css:1125 and the JS |
| `--star-off` | `#d1d5db` | Empty star fill (JS) |
| `--wa-green` | `#25d366` | WhatsApp button |
| `--success` | `#16a34a` | Hero mini-card icon (L176), JS success state |
| `--tier-basic` | `#455a64` | Pricing tier badge default |
| `--tier-premium` | `#7b4f2e` | Pricing tier badge, L577 |
| `--hero-grad` | `linear-gradient(130deg, #0b3a44 0%, #115c68 35%, #1a7f8e 70%, #1d9aad 100%)` | css:587 |
| `--cta-grad` | `linear-gradient(130deg, #0b3a44, #115c68 40%, #1a7f8e)` | css:1502 |

Inline greys `#555`, `#666` and `#777` should map to `--slate` / `--slate-light`.

### 1.2 Typography

**Fonts**

Google Fonts load (L25): DM Sans variable (opsz 9–40, wght 400–800, roman + italic) and DM Serif Display (400 roman + italic).
- DM Serif Display ships **only weight 400**.
- Every `h1`/`h2`/`h3` set in `--f-head` inherits the UA `font-weight: bold`, so the browser **synthesises faux-bold**. This affects the hero h1, `.section-title`, `.cta-band h2`, `.pcv2-title`, `.cc-title`, `.cml-name`, `.consult-title` and the FAQ sidebar h3.
- To keep the current look, either keep `font-synthesis` on (the default) and leave these at bold, or set `font-weight: 400` and accept a slightly lighter look. **Decide this explicitly.**

**Body text:** DM Sans, `line-height: 1.65`, `-webkit-font-smoothing: antialiased`. The root font size is 16px (css:2495 sets it again at ≤768, which is redundant).

**Type styles by element**

| Element | Family | Size | Weight | Line-height | Other | Source |
|---|---|---|---|---|---|---|
| Hero h1 | Serif | `clamp(2.4rem, 5vw, 4rem)` (2.2rem at ≤480) | bold (synth) | 1.1 | `-0.01em`, white | css:689, css:2516 |
| `.section-title` (h2) | Serif | `clamp(2rem, 5vw, 2.7rem)`; ≤480: `1.8rem` (css:2523 overrides the clamp at css:1899) | bold (synth) | 1.15 | `-0.01em`, charcoal, mb 12 | css:266 |
| Inline h2 (pain/about/why) | **Sans** (broken var) | `clamp(2rem, 4vw, 2.5rem)` | bold 700 | 1.2 (normal at L191) | charcoal, mb 24–48 | L191, L295, L326 |
| FAQ h2 | Serif | `2rem` inline | bold | 1.15 | — | L925 |
| CTA h2 | Serif | `clamp(1.8rem, 3.5vw, 2.8rem)` | bold | inherit | white | css:1508 |
| Consult h2 | Serif | `clamp(1.6rem, 4vw, 2.2rem)` | bold | 1.1 | — | css:2296 |
| Clinic-modal h2 | Serif | `clamp(1.5rem, 2.5vw, 2rem)` | bold | 1.15 | — | css:2206 |
| Card h3 (serif) | Serif | `.pcv2-title` 1.3rem, `.cc-title` 1.2rem, FAQ sidebar 1.4rem | bold | 1.2 | — | css:2103, css:2139, css:1439 |
| Card h3 (sans) | Sans | `.uc-title` 1.1rem/700, `.blog-title` 1.1rem/700/1.4, `.brand-name` 1.15rem/800, pain h3 1.1rem/bold/1.4 (inline), modal h3 1.4rem | 700–800 | 1.4 | — | — |
| Hero sub | Sans | `clamp(1rem, 2.4vw, 1.3rem)` | 700 | 1.4 | white | css:701 |
| Hero para | Sans | `clamp(.95rem, 2vw, 1.1rem)` | 400 | 1.7 | white .9 | css:711 |
| `.section-label` (eyebrow) | Sans | **0.68rem** in CSS; **0.85rem inline** on L188/294/325 | 700 | — | uppercase, `0.14em` (inline `0.12em`), teal, 16×2px bar `::before` | css:247 |
| `.section-sub` | Sans | 1.05rem | 500 | 1.6 | slate, max-w 600 | css:274 |
| Body copy in cards | Sans | 0.85–0.95rem | 400–500 | 1.5–1.7 | slate / #666 | — |
| Small/meta | Sans | 0.67–0.82rem | 600–800 | — | uppercase + 0.05–0.12em tracking (`uc-sub`, `blog-meta`, `cc-region`, `brand-country`, badges, footer h4) | — |
| Numbers | Serif | `tc-num` 2.2rem, `phi-num` 2.8rem (2rem ≤480) | 400 | 1 | teal-dark | — |
| Nav links | Sans | 0.855rem | 500 | — | slate → teal hover | — |
| Topbar | Sans | 0.76rem (hours 0.73, CTA 0.74) | 500 | — | — | — |
| Footer | Sans | 0.72–0.83rem | — | — | — | — |

**Proposed type scale (rem)** — this consolidates the 20+ ad-hoc sizes:

| Token | Size | Replaces |
|---|---|---|
| `--fs-xs` | 0.75 | 0.67–0.76 (raises the smallest labels for legibility) |
| `--fs-sm` | 0.875 | 0.78–0.9 |
| `--fs-base` | 1 | — |
| `--fs-md` | 1.125 | 1.05–1.15 |
| `--fs-lg` | 1.3 | — |
| `--fs-xl` | 1.6 | — |
| `--fs-2xl` | `clamp(2rem, 4.5vw, 2.7rem)` | h2 |
| `--fs-3xl` | `clamp(2.4rem, 5vw, 4rem)` | h1 |

### 1.3 Spacing

**Values used:** 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 44, 48, 60, 68, 80, 100px, plus `5%` inline section padding.

**Proposed 4-based scale:** `--s-1: 4px`, `--s-2: 8px`, `--s-3: 12px`, `--s-4: 16px`, `--s-5: 20px`, `--s-6: 24px`, `--s-8: 32px`, `--s-10: 40px`, `--s-12: 48px`, `--s-15: 60px`, `--s-20: 80px`.

**Section rhythm**
- `--sec-pad` is `clamp(60px, 9vw, 100px)` by default.
- Media overrides: `section{padding: 48px 20px}` at ≤768, `40px 16px` at ≤600, `32px 14px` at ≤480.
- Inline `padding: 80px 5%` on L186 and L321 diverges from both. **Use `--sec-pad` everywhere.**

**Container widths are inconsistent**

| Element | Max width |
|---|---|
| `.section-inner` | 1400 (1200 at ≤1440, 1540 at ≥1441) |
| Topbar, nav, footer | 1200 |
| `.hero-inner` | 1320 (1600 at ≥1441) |
| `.trust-grid-inner` | 1100 |
| `.about-grid` | 1200 |
| Inline L187/L322 | 1200 |

On screens of 1441px and wider, the nav content is 1200px wide while sections are 1540px, so they are misaligned. **Proposal:** one `--container: 1200px` (optionally `--container-wide: 1320px` for the hero) with gutter `clamp(20px, 4vw, 60px)`.

### 1.4 Radii

| Value | Used on |
|---|---|
| 8 (`--r-sm`) | Nav link hover |
| 16 (`--r-md`) | Unified cards, blog cards, trust cards, inputs (12px hard-coded), FAQ items |
| 28 (`--r-lg`) | Pricing, clinic, brand cards, conversion bar, FAQ sidebar |
| 40 (`--r-xl`) | Hero image, testimonials, modals, product-hero row |
| 50px / 20px | Pills |

Inline outliers:
- 5px on mini-cards (L167)
- 8px on the inline `btn-teal` (L309) and `btn-dark` (L224)
- 20px on the about image (L314) and why-banner (L385)
- 4px/12px on the consult quote
- 14px, 11px, 10px, 9px and 7px on icon tiles

**Proposal:** `--r-xs: 6px` (icon tiles), `--r-sm: 8px`, `--r-md: 16px`, `--r-lg: 28px`, `--r-xl: 40px`, `--r-pill: 999px`.

### 1.5 Shadows

- **Tokens:** `--sh-xs`, `--sh-sm`, `--sh-md`, `--sh-lg`, `--sh-premium`, `--sh-hover` (see table above).
- **Hard-coded:**
  - Gold glow `0 4px 15px rgba(255,184,0,.25)` → hover `0 8px 25px rgba(255,184,0,.4)`. Note this is `#ffb800`, not the gold token.
  - Teal glow `0 4px 15px rgba(14,140,153,.25)` / `0 4px 12px rgba(14,140,153,.2)` → hover `0 8px 25px rgba(23,195,212,.4)`.
  - Modal shadows `0 25px 50px -12px rgba(0,0,0,.25)`, `0 32px 80px rgba(6,78,90,.32)`, `0 40px 100px rgba(6,78,90,.22)`.
  - Inline `0 20px 40px rgba(0,0,0,.1)` (L314) and `0 15px 35px rgba(0,0,0,.15)` (L385).
  - Brand box `0 8px 32px rgba(0,0,0,.03)`.
- **Proposal:** add `--sh-glow-gold`, `--sh-glow-gold-hover`, `--sh-glow-teal`, `--sh-glow-teal-hover` and `--sh-modal`. Map the inline shadows to `--sh-lg`.

### 1.6 Glass / "liquid" card treatment

The canonical recipe is used by `.test-card`, `.price-card-v2`, `.clinic-card`, `.modal-container`, `.consult-box`, and inline on pain, trust, why, mini-cards:

```css
background: var(--liquid-bg);                 /* rgba(255,255,255,.82) */
backdrop-filter: var(--liquid-blur);          /* blur(28px) */
-webkit-backdrop-filter: var(--liquid-blur);
border: 1px solid var(--liquid-border);       /* rgba(14,140,153,.1) */
border-radius: var(--r-lg) | var(--r-xl) | var(--r-md);
box-shadow: var(--sh-premium);
transition: all .4–.6s cubic-bezier(0.19,1,0.22,1);
/* hover */
transform: translateY(-10..-15px) scale(1.01..1.03);
box-shadow: var(--sh-hover);
border-color: var(--teal-mid);
/* + ::before shine sweep (left:-150% → 150%, .8s) on price/clinic/test cards */
```

**Variants**

| Variant | Recipe |
|---|---|
| `brand-box` (lighter glass) | `rgba(255,255,255,.5)` + `blur(12px)` + border `rgba(255,255,255,.8)` |
| `product-hero-row` | `.7` + `blur(12px)` |
| `faq-item` | `.4` + `blur(8px)` |
| Topbar | `blur(8px)` |
| Overlays | `blur(8/10/16px)` |

**Hover lift amounts are inconsistent:**
- `-3px` trust, `-5px` unified/blog, `-6px` brand
- `-10px scale(1.01)` clinic, `-12px scale(1.03)` price, `-15px scale(1.03)` test
- Proposal: two levels, `--lift-sm: translateY(-4px)` and `--lift-lg: translateY(-10px) scale(1.02)`.

**Rebuild recommendation:** create one `.glass` utility (fill + border + radius + shadow) and one `.glass--interactive` (hover lift + shine). Drop `backdrop-filter` from cards: they sit on near-flat backgrounds, so the blur is visually a no-op but costs GPU (see 3.2). Keep blur only on the sticky navbar and modal overlays.

### 1.7 Buttons

| Class | Resting | Hover | Notes |
|---|---|---|---|
| `.btn-gold` (css:171) | Bg `--gold`, text `--charcoal`, 700, padding `14px 32px`, radius 50px, inline-flex, gap 10, border `1px rgba(255,255,255,.2)`, shadow `0 4px 15px rgba(255,184,0,.25)`, `transition: all .4s cubic-bezier(.175,.885,.32,1.275)` (overshoot) | Bg `#ffcc33`, `translateY(-3px) scale(1.05)`, shadow `0 8px 25px rgba(255,184,0,.4)` | Primary CTA. Full-width at ≤480 (padding `12px 20px`, `.88rem`). Contrast 6.68:1 resting, 9.82:1 hover. |
| `.btn-teal` (css:220) | Bg teal, white, 700, `14px 32px`, pill, shadow teal glow | Bg `--teal-accent` (2.14:1 with white, **fail**), lift + scale 1.05 | **Its only use (L309) overrides it inline**: `display:inline-block`, `padding:12px 28px`, `radius:8px`, `weight:600`, `transition: background .3s`. So it currently renders as an 8px-radius rectangle and the hover background still changes. Contrast 4.02:1 (fail). |
| `.btn-ghost-white` (css:190) | Transparent, border `2px rgba(255,255,255,.4)`, white, 600, `.95rem`, `12px 26px`, pill | Border white, bg `rgba(255,255,255,.1)` | Used on the hero (L146) and footer (L1048, inline `.75rem`, `8px 16px`, i.e. a small variant). |
| `.btn-dark` (L224) | **No CSS rule.** Entirely inline: bg charcoal, white, `12px 24px`, radius 8px, bold, `transition: background .3s` | No hover defined | Needs a real class. |
| `.nav-btn` (css:473) | Teal, white, 600, `.845rem`, `9px 20px`, pill, shadow `0 4px 12px rgba(14,140,153,.2)` | Bg `--teal-accent`, `translateY(-2px)`, glow | Hidden at ≤768. Contrast 4.02 resting, 2.14 hover. |
| `.topbar-cta` (css:337) | Gold, charcoal, 700, `.74rem`, `5px 14px`, radius 20px | `--gold-hover`, `scale(1.02)` | Hidden at ≤480. |
| `.mm-cta` (css:550) | Teal, white, 700, `15px`, radius `--r-md`, `--sh-md`, many `!important` | none | The `!important`s exist only to beat `.mobile-menu a`. |
| `.cta-phone-link` (css:1511) | Ghost: `1.5px rgba(255,255,255,.3)` border, `.85` white, `.9rem`, 600, `12px 22px`, pill | Border white, bg `.08` | Actually a WhatsApp link (L978) despite the name. |
| `.cf-submit` (css:2382) | Full width, `linear-gradient(135deg, teal, teal-dark)`, white, 1rem/700, `16px`, pill, shadow `0 10px 30px rgba(14,140,153,.3)` | `translateY(-2px)`, bigger shadow, `filter: brightness(1.1)` | JS sets a green gradient on success (js:193). |
| `.cml-btn-primary` (css:2221) | Teal, white, `11px 22px`, pill, `.85rem`/700 | Teal-dark, `-1px` | Clinic modal. |
| `.cml-btn-secondary` (css:2224) | Transparent, teal text, `1.5px --teal-mid` border, `10px 20px`, pill | Bg teal-light, border teal | Rendered as a `<span onclick>` (js:141), so it is not a button. |
| Text links | `.blog-link`, `.pcv2-cta`, `.cc-cta`, inline L348 | teal 600–700 + `→` | `.blog-link` widens its gap on hover. |

**Consolidation proposal:**
- One `.btn` base: inline-flex, gap 10px, pill, 700, `transition: transform .3s var(--ease-spring), box-shadow .3s, background .3s` (not `all`).
- Modifiers: `.btn--gold`, `.btn--teal`, `.btn--dark`, `.btn--ghost-light`, `.btn--outline-teal`.
- Sizes: `.btn--sm` (`8px 16px`, `.8rem`), `.btn--md` (`12px 26px`), `.btn--lg` (`14px 32px`), plus `.btn--block`.
- Decide **one** radius. The current design mixes pill buttons with two 8px rectangles (L224, L309); pills are dominant, so use pills.
- Fix teal hover: use `--teal-dark` instead of `--teal-accent`.

### 1.8 Section background patterns (top → bottom)

| # | Section | Background |
|---|---|---|
| 1 | Topbar | `--teal-deeper` (the earlier rule at css:208 with `rgba(14,140,153,.95)` + blur is overridden by css:287) |
| 2 | Navbar | Glass `--liquid-bg` + `blur(28px)`, sticky; gains `--sh-md` when `.scrolled` |
| 3 | Hero | `--hero-grad` + SVG noise `::before` (opacity .4) + 3 concentric white rings (opacity .055, pulsing) |
| 4 | Pain points | `#fdf9f4` cream (inline) |
| 5 | Brand ticker | White, `border-soft` top and bottom |
| 6 | Trust strip | `--mist`, `--border` top and bottom |
| 7 | About | Transparent (shows the body mesh) |
| 8 | Why us | `#fdf9f4` inline (overrides CSS `white`) |
| 9 | Services | `--mist-2` |
| 10 | Pricing | Transparent (css:1920 overrides `--mist` at css:994) |
| 11 | Brands | `--mist-2` |
| 12 | Testimonials | `linear-gradient(135deg, --mist, #e2f1f8)` |
| 13 | Blog | White |
| 14 | Locations | Transparent (css:2114 overrides `--mist` at css:1363) |
| 15 | FAQ | White; sidebar card `linear-gradient(145deg, teal-dark, teal)` |
| 16 | CTA band | `--cta-grad` |
| 17 | Footer | `--charcoal` |

**Global layers**
- Body: fixed mesh gradients.
- `body::before`: fixed full-viewport SVG `feTurbulence` noise at `z-index: 10000`, opacity .4, sitting above everything. The first `body::before` (css:76) is fully overridden by the second (css:113).

**Proposal:** surface tokens `--surface-cream`, `--surface-mist`, `--surface-mist-2`, `--surface-white`, `--surface-hero`, `--surface-dark`, and a `<Section tone="cream|mist|mist2|white|transparent|hero|dark">` prop.

### 1.9 Breakpoints

| Query | Line(s) | Notes |
|---|---|---|
| `min-width: 1441px` | css:1764 | Wide screens |
| `max-width: 1440px` | css:1775 | |
| `max-width: 1200px` | css:1781 | |
| `max-width: 1100px` | css:1791 **and** css:2466 | Duplicate block |
| `max-width: 991px` | css:2473 | Overlaps 960 |
| `max-width: 960px` | css:1801 | Overlaps 991 |
| `max-width: 768px` | css:1825 **and** css:2494 | Duplicate block |
| `max-width: 600px` | css:1874 | |
| `max-width: 480px` | css:1896 **and** css:2515 | Duplicate block |

**Conflicting results caused by source order**
- **Brands grid:**
  - css:1846 sets 2 columns at ≤768, css:1887 sets 2 at ≤600, and css:1903 sets 2 at ≤480.
  - The later css:2501 sets 1 column at ≤768 and wins at all mobile widths. **The brands grid is actually 1 column on phones.**
- **Pain grid:** comments say "keep 2x2", but css:2499 makes it 1 column at ≤768.
- **Trust strip:** the `!important` rules at css:1838 (2 columns at ≤768) beat `.trust-grid-inner` 1fr (css:2499). It becomes 1 column only at ≤600.

**Proposal:** a mobile-first set: `sm 480`, `md 768`, `lg 992`, `xl 1200`, `2xl 1440`.

### 1.10 Animation and reveal system

**Scroll reveal (css:147–159, js:42–54)**
- `.reveal`: `opacity: 0; translateY(22px)`, transition .55s `cubic-bezier(.22,1,.36,1)`.
- `.revealed`: resets to visible.
- Stagger: `.reveal-d1`…`d4` add 0.08 / 0.16 / 0.24 / 0.32s delay.
- IntersectionObserver: `threshold .15`, `rootMargin 0 0 -40px 0`, unobserve after reveal.
- **No `prefers-reduced-motion` handling and no no-JS fallback:** without JS, all `.reveal` content stays invisible.
- `.reveal` is applied to the **hero content and hero image** (L127, L162), which delays LCP.

**Other motion**

| Name | Definition | Notes |
|---|---|---|
| `dropIn` | .18s | Dropdown |
| `ringPulse` | 6s infinite | Hero rings: opacity + scale |
| `tickerScroll` | 30s linear infinite, `translateX(-33.333%)` | Relies on the 3× duplicated list; pauses on hover |
| `waPulse` | 2.5s infinite | Animates `box-shadow` (non-composited) |
| `floatUp` | — | Unused (`.hero-float-card`) |

- **Hover easings:** spring `cubic-bezier(.175,.885,.32,1.275)` for buttons and modals; expo-out `cubic-bezier(.19,1,.22,1)` for cards.
- **Modals:** scale .92–.95 → 1 plus fade, .4–.5s spring.
- **FAQ:** `max-height` 0 → 300px over .35s, chevron rotates 180°.

**Proposed tokens:** `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-spring: cubic-bezier(.175,.885,.32,1.275)`, `--ease-expo: cubic-bezier(.19,1,.22,1)`, `--dur-fast: .2s`, `--dur-base: .4s`, `--dur-slow: .6s`. Wrap everything in `@media (prefers-reduced-motion: reduce)`.

### 1.11 Inline styles that contradict or duplicate the CSS (and the consolidated replacement)

| Line(s) | Inline style | Problem | Replace with |
|---|---|---|---|
| L53 | flex wrapper | — | `.topbar-right` |
| L110 | `padding-top:0` on `mm-section-title` | — | `.mm-section-title--flush` |
| L136, L142 | `margin-bottom:24px` | Contradicts CSS 24/32px | Set in CSS |
| L151 | `.hero-quick-info` gap 16, `.9rem`, `.85` white | CSS says gap 24 and has unused `.hero-qi` styles | Move into `.hero-quick-info` |
| L157 | `.hero-anchor-price` | No CSS rule | Class with `color: var(--gold)` (fix contrast, see 3.1) |
| L166–L178 | `.hero-mini-cards` / `.mini-card` × 3 | Each repeats ~12 declarations (glass recipe at 5px radius, `.68rem`) | `.mini-card` class |
| L186, L321 | `background:#fdf9f4; padding:80px 5%` | Overrides `.why-us{background:white}` | `<Section tone="cream">` + `--sec-pad` |
| L187, L322 | `.section-inner` `max-width:1200px` | Contradicts `--max-w` | Single container token |
| L188, L294, L325 | `.section-label` color/uppercase/700/`.12em`/`.85rem`/mb 12 | Contradicts CSS `.68rem`/`.14em`/mb 10. L188 adds literal `— … —` dashes **plus** the CSS `::before` bar, so it has double decoration | Pick one label size (`.75rem` recommended, compromise for legibility) and drop the text dashes |
| L191, L295, L326 | h2 `font-family: var(--font-display)` (undefined) + clamp | Different from `.section-title` | Use `.section-title` everywhere and define `--font-display: var(--f-head)` |
| L197–L215 | Pain cards: full glass recipe ×4, plus h3/p inline ×4 | — | `.glass .pain-card`, `.pain-card h3`, `.pain-card p` |
| L223–L224 | Conversion-bar text + `.btn-dark` | `.btn-dark` has no class rule | `.conversion-bar__text`, `.btn--dark` |
| L260, L269, L278 | `trust-card` liquid overrides | Contradicts CSS `.trust-card{background:white; border:border-soft}` | Decide: glass (current visual) → `.glass` |
| L296–L308 | About paragraphs (`#555`) and check list | — | `.prose`, `.check-list` |
| L309 | `btn-teal` override (radius 8, inline-block, padding) | Contradicts `.btn-teal` | `.btn--teal` |
| L314–L315 | About image (4px teal border, 20px radius, shadow) + caption `#777` italic | — | `.framed-img`, `.caption` |
| L328–L346 | `.animated-check-list` (no CSS) li ×6, each with a 24px teal circle span | ~10 declarations each | `.check-list--circle` |
| L348 | Text link | — | `.link-arrow` |
| L352–L381 | Why cards ×6, each glass + `strong` + `span` inline | — | `.glass .feature-tile` |
| L385–L390 | Why banner, overlay, caption | Caption uses the undefined `--font-display` | `.image-banner` |
| L398, L501, L602 | `text-align:center` on `.section-header` | Also has an unused `.text-center` class | `.section-header--center` |
| L399, L503, L603 | `justify-content:center` on labels | — | Same as above |
| L401, L504 | `.section-sub` margin auto / max-width 580 | — | Same as above |
| L558, L577 | `.pcv2-tier-badge` background | — | `--mid`, `--premium` modifiers |
| L593 | Centered CTA wrapper | — | `.section-cta` |
| L602, L923 | Header margin 30 / 24 | — | Spacing modifier |
| L925 | `.section-title` `font-size:2rem` | — | `.section-title--sm` |
| L1047–L1048 | Footer button small | — | `.btn--sm` |
| L1090 | iframe `border:0` | Duplicates css:2228 | Remove |
| L1141, L1154 | Form tweaks | — | Classes |
| js:114, js:111, js:263, js:193 | Image pane, star fills, success state | Inline styles from JS | Classes + data attributes |

### 1.12 Unused CSS (estimated ~380 lines, ~15% of the file)

**Selectors with no matching markup**
- **Services (old):** `.svc-card`, `.svc-icon`, `.svc-desc` (css:872–932, plus shine at css:1744/1748/1760)
- **Why (old):** `.why-grid`, `.why-img`, `.why-list`, `.wl-icon`, `.wl-content` (css:936–991)
- **Pricing (old):** `.product-showcase`, `.price-card`, `.featured`, `.featured-badge`, `.price-tier`, `.price-range`, `.price-note`, `.price-divider`, `.price-feats`, `.pf-check` (css:995–1075)
- **Locations (old):** `.loc-card`, `.loc-region`, `.loc-addr`, `.loc-actions`, `.loc-btn`, `.loc-btn-wa` (css:1369–1422)
- **Hero leftovers:** `.hero-img-overlay`, `.hero-float-card`, `.hfc-icon`, `.hfc-text`, `@keyframes floatUp` (css:763–806), `.hero-qi` (css:729–742), `.offer-dot` (css:641–655), `.bp-dot` (css:682), `.hero h1 em` (css:697)
- **Footer:** `.fci-label`
- **Variables:** `--blue`, `--blue-soft`, `--blue-light`, `--blue-mid`, `--gold-glow`, `--gold-light`

**Classes used in HTML/JS but with no CSS**

| Class | Notes |
|---|---|
| `card`, `pain-points`, `pain-card`, `pain-icon` | — |
| `mini-card`, `hero-anchor-price` | — |
| `about-section`, `about-content`, `why-left`, `why-banner`, `animated-check-list` | — |
| `btn-dark`, `text-center`, `footer-links` | — |
| `test-rating-pill`, `test-title`, `test-author`, `ta-avatar`, `ta-info` | The static testimonial markup is **unstyled**; JS replaces it immediately |
| `skeleton-header`, `skeleton-content`, `skeleton-title`, `skeleton-text`, `skeleton-btn` | The **preloader has no CSS at all**: it is 5 empty zero-height divs |
| `cml-img-pane` | Styled inline from JS |

**Duplicate or overridden rules**

| Rule | Lines | Effect |
|---|---|---|
| `body::before` | css:76 vs css:113 | Second wins; the mesh version is dead |
| `body` | css:100 + css:105 | Mergeable |
| `.topbar` | css:208 vs css:287 | Background, colour, font-size and padding overridden; blur kept |
| `.pricing-grid` | css:1007 vs css:1996 | — |
| `.locations-grid` | css:1364 vs css:2115 | — |
| `.locations` background | css:1363 vs css:2114 | — |
| `.products` background | css:994 vs css:1920 | — |
| `.why-us` background | css:935 | Overridden inline |
| `.trust-strip .section-inner` | css:815 | Applies to the same element as `.trust-grid-inner` (css:2429), with `!important` media overrides |
| `.section-inner` padding | css:164 / css:1782 / css:2468 | — |
| `.footer-grid` @1100 | css:1794 and css:2469 | Duplicate |
| `.hero-inner` @960/@991 | css:1803 / css:2475 | — |
| `.nav-links` / `.hamburger` | @768 css:1830 and @991 css:2489 | — |
| `.btn-gold, .btn-ghost-white` @480 | css:1910 and css:2520 | — |
| `.section-title` @480 | css:1899 vs css:2523 | — |
| `.test-grid` | Set in 5 media blocks | — |
| `.wa-float` | Set in 2 blocks | — |
| `.services-grid` | 1100 / 991 / 768 ×2 | — |
| `html{font-size:16px}` | css:2495 | No-op |
| `!important` | 10 uses: css:555–560 (`.mm-cta`), css:1806, css:1814, css:1838, css:1878, css:1882 | — |

---

## 2. Component inventory (for reusable Astro components)

Each component below gives its markup and classes, followed by notes for the rebuild.

### `Topbar` (L41–61)

```
div.topbar > div.topbar-inner
  > div.topbar-contacts > a[mailto] (svg + text), a[tel]
  > div[inline flex] > div.topbar-hours (svg + hours), a.topbar-cta[#locations]
```

- **Props:** email, phone, hours, CTA.
- Wrap it in `<header>` together with the navbar.

### `Navbar` + `Dropdown` (L64–95)

```
nav.navbar > div.nav-inner
  > a.logo > img.logo-img (remote)
  > ul.nav-links > li > a
      li.has-drop > a + div.dropdown > a×4
  > a.nav-btn[javascript:void(0) onclick=openConsultForm]
  > button.hamburger#hamburgerBtn[aria-expanded] > span×3
```

- The dropdown opens on `:hover` only (css:451). Add `:focus-within` and a disclosure button.
- `.scrolled` is toggled by the scroll listener (js:31).

### `MobileMenu` (L98–114)

```
div.mobile-menu#mobileMenu
  > div.mm-section-title, a×6, a.mm-cta, div.mm-contact > div.mm-section-title + a[tel] + a[mailto]
```

- It is toggled with `.open` (display:flex).
- The menu does not close when a link is tapped (anchor links leave it open with `body{overflow:hidden}`), and ESC does not close it.

### `Hero` (L117–183)

```
section.hero > div.hero-rings>svg(circle×3)
  > div.hero-inner
    > div.hero-content.reveal
        > div.hero-offer-pill>span.offer-text
        > h1
        > p.hero-sub
        > p.hero-para
        > div.hero-trust-row > div.hero-badge-pill×3
        > div.hero-actions > a.btn-gold[tel], a.btn-ghost-white[wa.me]
        > div.hero-quick-info > span×3 (emoji)
        > div.hero-anchor-price
    > div.hero-visual.reveal.reveal-d2 > div.hero-img-wrap
        > img (LCP)
        > div.hero-mini-cards > div.mini-card×3 (svg + text)
```

- **Props:** offer text, h1, sub, para, badges[], CTAs[], quick-info[], price, image, mini-cards[].

### `PainPoints` (L186–229)

```
section.pain-points > div.section-inner
  > div.section-label, h2
  > div.pain-grid > div.pain-card.card.reveal×4 (div.pain-icon[emoji] + h3 + p)
  > div.conversion-bar > div(text) + a.btn-dark
```

- Split into `PainCard` and `ConversionBar`.

### `BrandTicker` (L232–255)

```
section.brand-ticker > div.brand-ticker-inner > div.ticker-item>img ×18 (6 brands × 3)
```

- Render the list twice, with the second copy `aria-hidden="true"`, and use `translateX(-50%)`.

### `TrustStrip` (L258–288)

```
section.trust-strip > div.section-inner.trust-grid-inner
  > div.trust-card.reveal.card ×3 > div.tc-icon>svg + div > div.tc-num + div.tc-label
```

- Make a `StatCard` component.

### `About` (L291–318)

```
section.about-section#about > div.about-grid
  > div.about-content > div.section-label, h2, p×2, ul>li×3 (span✔ + text), a.btn-teal
  > div.about-visual > img + span(caption)
```

- Make a `SplitFeature` component.

### `WhyUs` (L321–393)

```
section.why-us > div.section-inner > div.why-us-grid
  > div.why-left > label, h2, ul.animated-check-list>li×6, a(link)
  > div.why-cards-grid > div.card×6 (div[emoji] + strong + span)
  + div.why-banner > img + overlay div + caption div
```

- Make `CheckList`, `FeatureTile` and `ImageBanner` components.

### `ServiceCard` ×9 (L404–494)

```
div.unified-card.reveal[onclick=openModal(title, sub, html)]
  > img.uc-img (remote)
  > div.uc-body > hr.uc-divider + h3.uc-title + div.uc-sub + div.uc-bs
```

- The grid is `div.services-grid`.
- In the multi-page rebuild, each card should be an `<a>` to `/services/<slug>/` (the modal content becomes page content).

### `ProductHeroRow` (L507–531)

```
div.product-hero-row
  > div.product-hero-img > img + div.product-hero-badge(svg+span)
  > div.product-hero-stats > div.phi-stat(span.phi-num + span.phi-label) ×3 separated by div.phi-divider
```

### `PricingCard` ×3 (L533–591)

```
div.price-card-v2[.featured-v2][onclick=openModal]
  > div.pcv2-popular-ribbon?
  > div.pcv2-img-wrap > img + span.pcv2-tier-badge
  > div.pcv2-body > div.pcv2-price-tag(strong + span) + h3.pcv2-title + p.pcv2-desc
      + div.pcv2-features>span(svg+text)×3 + span.pcv2-cta
```

- The modal HTML is `.modal-tech-specs`.
- **Props:** tier, badge variant, featured, price range, title, desc, features[], specs{}.

### `BrandCard` ×6 (L606–685)

```
div.brands-grid > div.brand-box
  > div.brand-rating(svg + "4.9/5")
  > div.brand-logo-wrap>img
  > h3.brand-name + span.brand-country + p.brand-info
```

### `TestimonialCard` (L697–749 static; js:266–281 rendered)

- **Static version:**
  ```
  div.test-card > div.test-rating-pill + h3.test-title + p.test-text + hr.test-divider
    + div.test-author > div.ta-avatar + div.ta-info(strong + span)
  ```
  These classes are unstyled.
- **JS version:**
  ```
  div.test-card > div.test-top(span.test-score + div.test-stars>svg×5) + p.test-text + div.test-divider
    + div.test-profile > img.test-avatar + div.test-meta(div.test-name + div.test-role)
  ```
- **Use the JS (styled) structure, rendered statically, without stock photos** (initials avatar).

### `BlogCard` ×3 (L761–791)

```
div.blog-card > img.blog-img + div.blog-content > div.blog-meta + h3.blog-title + p.blog-excerpt + a.blog-link
```

- Make the whole card a link to `/blog/<slug>/`.

### `ClinicCard` ×6 (L804–907)

```
div.clinic-card[onclick=openClinicModal(name, region, address, rating, mapSrc, imageSrc, hours)]
  > div.cc-img-wrap > img + div.cc-badge?
  > div.cc-body > div.cc-rating(svg + num) + h3.cc-title + p.cc-region + p.cc-addr + span.cc-cta
```

- In the rebuild, link to `/clinics/<slug>/` (static NAP + map facade).

### `FAQ` (L912–969)

```
section.faq > div.section-inner.faq-wrap
  > div.faq-sidebar > div.faq-sidebar-card(h3 + p + button.btn-gold)
  > div.faq-list > div.section-header>h2
      + div.faq-item×4 > button.faq-btn[aria-expanded](text + div.faq-chev>svg) + div.faq-answer>p
```

- Rebuild with `<details>`/`<summary>` or a button with `aria-controls` + `hidden`.

### `CTABand` (L972–984)

```
section.cta-band > div.section-inner > h2 + p + div.cta-actions > a.btn-gold + a.cta-phone-link(WhatsApp svg)
```

### `Footer` (L987–1061)

```
footer > div.footer-grid
  > div.footer-col.footer-brand(a.footer-logo>img.footer-logo-img + p + div.footer-social>a.soc-btn×4)
  > div.footer-col(h4 + ul>li>a)×2
  > div.footer-col(h4 + div.footer-contact-items > div.fci(div.fci-icon>svg + div.fci-body>span.fci-val)×3 + div.fci>a.btn-ghost-white)
+ div.footer-bottom > p(©) + div.footer-legal>a×2
```

### `WhatsAppFloat` (L1064–1066)

```
a.wa-float[aria-label][target=_blank] > svg
```

### `Modal` (generic, L1069–1078)

```
div.modal-overlay#globalModal[aria-hidden] > div.modal-container > button.modal-close + div.modal-content#modalContent
```

- Content is injected by `openModal()` (js:80): `<h3>`, `.modal-sub` and an HTML string.

### `ClinicModal` (L1081–1093)

```
div.clinic-modal-overlay#clinicModal > div.clinic-modal-container
  > button.clinic-modal-close + div.clinic-modal-left#clinicModalLeft + div.clinic-modal-right>iframe#clinicMapFrame
```

- The left pane is built in JS (js:113–146) from these classes: `cml-img-pane`, `cml-tag`, `cml-name`, `cml-region`, `cml-rating-row`, `cml-stars`, `cml-rating-num`, `cml-rating-count`, `cml-divider`, `cml-info-row`, `cml-info-icon`, `cml-info-label`, `cml-info-val`, `cml-actions`, `cml-btn-primary`, `cml-btn-secondary`.

### `ConsultForm` modal (L1096–1168)

```
div.consult-overlay#consultModal > div.consult-box
  > button.consult-close
  > div.consult-header(div.consult-logo>img + h2.consult-title + p.consult-sub + div.consult-quote(svg.quote-icon + em))
  > form.consult-form#consultForm[onsubmit]
      > div.cf-row > div.cf-field(label + input|select)×2  (×2 rows)
      > div.cf-field(select), div.cf-field(textarea)
      > div.cf-trust-row>span×3
      > button.cf-submit
```

- In the rebuild, use a native `<dialog>` and a real `/book-appointment/` page fallback.

### `Preloader` (L30–38)

```
div#preloader > div.skeleton-header + div.skeleton-content > div.skeleton-title, .skeleton-text×2, .skeleton-btn
```

- It has no CSS. **Delete it.**

### Shared primitives

- `SectionHeader` (label + title + sub, align prop)
- `SectionLabel`, `Icon` (inline SVG sprite: mail, phone, clock, pin, check, star, shield, calendar, close, chevron, whatsapp, socials)
- `RatingPill`, `Badge`, `Button`, `GlassCard`, `Container`, `Section`

---

## 3. Issues by Lighthouse category

Severity: **Critical** (directly fails an audit / large score hit), **High**, **Medium**, **Low**.

### 3.1 Accessibility

| # | Location | Sev | Issue | Fix |
|---|---|---|---|---|
| A1 | L5 | Critical | `maximum-scale=1.0` blocks zoom; fails the Lighthouse `meta-viewport` audit. | `width=device-width, initial-scale=1` |
| A2 | L405–485 (9 `unified-card`), L535/554/574 (3 `price-card-v2`), L806–892 (6 `clinic-card`), js:141 (`span.cml-btn-secondary`) | Critical | 19 clickable `div`/`span` elements with `onclick`: not focusable, no role, no keyboard activation. Visible "View Details →" / "View Clinic →" are plain `span`s. | Make each card an `<a href>` to its own page (multi-page build). In-page actions use `<button>`. |
| A3 | L87, L107, L224, L977 | High | `<a href="javascript:void(0)" onclick>` used as a button. | Use `<button type="button">`, or `<a href="/book-appointment/">` with progressive enhancement. |
| A4 | L1069, L1081, L1096; js:80–187 | High | Modals have no `role="dialog"`, `aria-modal` or `aria-labelledby`. Focus is not moved in, not trapped, not restored on close. The background is not `inert`. `aria-hidden` is used as a CSS state toggle. | Native `<dialog>` + `showModal()` (built-in focus handling and inertness) + `aria-labelledby`. Restore focus to the trigger. |
| A5 | L28 | High | No skip link. | `<a class="skip-link" href="#main">Skip to content</a>` |
| A6 | L41–L987 | High | No `<main>` landmark, and topbar + nav are not inside `<header>`. | Wrap `<header>` (topbar + nav), `<main id="main">` and `<footer>`. Add `aria-label` to the nav. |
| A7 | css:451 | High | Dropdown opens only on `:hover`, so keyboard and touch users can't reach the sub-items. | `.has-drop:focus-within .dropdown{display:block}` + a disclosure `<button aria-expanded aria-controls>`. In the multi-page build the dropdown links go to real service pages. |
| A8 | js:15–25; L98 | Medium | Mobile menu: no `aria-controls`, no focus management, ESC does not close it, and tapping an anchor link leaves it open with `body` scroll locked. At the top of the page its first items may sit under topbar + navbar (`padding-top: calc(var(--nav-h)+20px)` ignores the topbar height). | Close on link click and ESC; add `aria-controls="mobileMenu"`; focus the first link; make it `inert` when closed. |
| A9 | L929–L966; css:1489–1498 | Medium | FAQ: `<div class="faq-chev">` inside `<button>` is invalid HTML. Collapsed answers are hidden only by `max-height:0`, so they stay in the accessibility tree. There is no `aria-controls`. `max-height: 300px` can clip long answers. | `<details><summary>` or a button with `aria-controls` + `hidden`/`grid-template-rows: 0fr → 1fr` animation. Use `<span>` for the chevron. |
| A10 | js:291–294 | High | Testimonials auto-rotate every 6s with no pause/stop control (WCAG 2.2.2). The DOM is replaced each time and announced to no one. | Render static cards, or a carousel with a pause button and no auto-advance. |
| A11 | css:1270; L232–255 | Medium | Infinite ticker with hover-only pause (WCAG 2.2.2). Screen readers read 18 logo alts (each brand 3×). | Duplicate copy gets `aria-hidden="true"` + `alt=""`. Add a pause button or stop at `prefers-reduced-motion`. |
| A12 | css:all | High | No `prefers-reduced-motion` anywhere: reveal, `ringPulse`, `waPulse`, ticker, hover scales up to 1.05, modal springs. | `@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important} .reveal{opacity:1;transform:none}}` |
| A13 | L144, L147, L152–154, L198, L204, L210, L216, L353, L358, L363, L368, L373, L378 | Medium | Emoji used as icons are announced ("telephone receiver", "speech balloon"…). **L363 `&#9806;` renders ♎ (Libra sign)** and **L368 `&#128104;&#8205;&#9872;&#65039;` is a broken ZWJ sequence (👨 + ⚐ white flag; intended ⚕ U+2695)**. L216 `&#127978;` is 🏪 "convenience store" for "noisy environments". | Replace emoji with the inline SVG icon set, `aria-hidden="true"`. |
| A14 | 59 inline `<svg>` (e.g. L45, L49, L55, L168, L262, L545, L610…) | Low | Decorative SVGs lack `aria-hidden="true" focusable="false"`. | Add both in the `Icon` component. |
| A15 | L916 vs L925; L1003/L1015/L1027 | Medium | Heading order: the FAQ sidebar `h3` comes before the FAQ `h2`; the footer jumps from `h2` (CTA) to `h4` (Lighthouse `heading-order`). The modal injects `h3` (js:82) while the other modals use `h2`. | FAQ sidebar → `<p class="h3-style">` or place it after the h2; footer `h4` → `h2` (visually styled the same) or `<p>`; consistent dialog titles as `h2`. |
| A16 | L1112–L1166 | Medium | Form: labels are fine, but there are no `name` attributes (nothing submits), no `autocomplete="name"`/`"tel"`, no `inputmode`, no `pattern` on phone, no required indicator, and success text is not in an `aria-live` region. The button is disabled during success. The `(optional)` span at L1154 uses `opacity:.5` (low contrast). | Add `name`, `autocomplete`, `inputmode="tel"`, `pattern="[0-9+\s-]{10,15}"`, `aria-describedby` errors, `role="status"` for the result, a visible required marker, and a consent checkbox (see C-section). |
| A17 | css:2358–2363 | Low | Inputs remove `outline` and rely on the border colour + a 10%-alpha ring; the focus indicator is weak. | Ring `0 0 0 3px rgba(14,140,153,.35)` or keep the outline. |
| A18 | css:138 | Low | Global focus ring is teal `#0e8c99`; on the hero/CTA gradients and on teal buttons it is nearly invisible (teal on `#115c68`). | Use `outline: 2px solid currentColor` on dark sections, or a white+teal double ring. |
| A19 | L1008, L1010, L66, L71, L100, L990 | Low | `href="#"` links (Home, logo, "Patient Testimonials", "Blog") jump to the top instead of their destination. | Real URLs. |
| A20 | L768, L778, L788 | Low | Three identical "Read Article →" links (non-descriptive, also void). | Make the card title the link, or `aria-label`/visually-hidden text with the article title. |
| A21 | L614–679, L234–253 | Low | Logo alt "Signia Logo" next to `h3` "Signia" is redundant. | `alt=""` in the brand card (the name is in h3). In the ticker, the first copy keeps `alt="Signia"`. |
| A22 | L2 | Low | `lang="en"` for Indian English content. | `lang="en-IN"` |
| A23 | js:275 | Low | Testimonial avatar `alt="${t.name}"`: decorative next to the visible name. | `alt=""` |

**Colour contrast** (WCAG AA: 4.5:1 for normal text, 3:1 for ≥24px or ≥18.66px bold). Computed values with alpha blended over the real background:

| Pair | Where | Ratio | Result | Fix (keeps the look) |
|---|---|---|---|---|
| White on `--teal #0e8c99` | `nav-btn`, `btn-teal`, `cml-btn-primary`, `cc-badge`, popular ribbon, tier badge "Mid Range" | **4.02** | Fail (all are small text) | Text-bearing teal fills → `#0a7681` (5.36) or `--teal-dark` (6.46) |
| White on `--teal-accent #17c3d4` | Hover of `nav-btn`/`btn-teal` | **2.14** | Fail | Hover → `--teal-dark` |
| `--teal` text on white | `section-label`, `uc-sub`, `blog-meta`, `cc-region`, `test-role`, `brand-country`, `pcv2-cta`, `cc-cta`, `modal-sub`, link L348 | **4.02** | Fail | Introduce `--teal-text: #0a7681` (5.36 white / 4.84 mist-2 / 5.11 cream / 4.71 teal-light) |
| `--teal` on `#fdf9f4` / `--mist #f0f9fc` / `--mist-2 #e8f6fa` / `--teal-light` | Inline labels, why/services/brands, nav hover | **3.83 / 3.76 / 3.63 / 3.53** | Fail | Same `--teal-text` |
| White bold 1.1rem on `--gold #d4a843` | Conversion bar text, L223 | **2.21** (1.51 at the `#ffcc33` end) | Fail | Use `--charcoal` text (6.68+) |
| `rgba(255,255,255,.5)` on `#064e5a` | `topbar-hours` | **3.56** | Fail | Alpha .82 (6.85, same as links) |
| `--gold` on hero `#115c68` / `#1a7f8e` | `hero-anchor-price` L157 | **3.44 / 2.12** | Fail | `#ffe08a` (5.91 / 3.64), or put the price in a gold pill with charcoal text |
| `rgba(255,255,255,.85)` on hero `#1a7f8e` | `hero-quick-info` (14.4px) | 3.87 | Fail | Full white, and darken the gradient behind text (see below) |
| `rgba(255,255,255,.88)` on badge pill over `#1a7f8e` | `hero-badge-pill` (12px) | 3.41 | Fail | White + pill bg `rgba(0,0,0,.15)` |
| White on lightest hero stop `#1d9aad` | Stacked mobile hero, centred text reaches the light end | 3.35 | Fail for paragraph text | Change the hero end stop to ~`#14808f`, or add `linear-gradient(rgba(6,40,48,.35))` under the text column on mobile |
| `#f5d88a` on offer pill over `#115c68` | `offer-text` | 4.66 | Pass (3.37 if on `#1a7f8e` at mobile) | Keep; ensure the pill sits on the dark side |
| `#d97706` on `#fdf6e3` | `brand-rating`, `cc-rating` | **2.95** | Fail | `#b45309` (4.66) or `#92400e` (6.57) |
| `--slate-light #5a8494` on white / mist | `pcv2-price-tag span`, `phi-label`, `cf-trust-row`, `mm-section-title`, `cml-info-label`, `cml-rating-count` | **4.07 / 3.81** | Fail | `--slate-light: #4d7686` (4.62 on mist) |
| `rgba(255,255,255,.75)` on teal end of FAQ sidebar | FAQ sidebar p | **2.93** | Fail | Alpha .95, or darker gradient (`teal-dark → #0a7681`) |
| `rgba(255,255,255,.7)` on CTA band `#1a7f8e` / `#115c68` | CTA band p | **3.14** / 4.65 | Fail at right end | Alpha .92 |
| `rgba(255,255,255,.35)` on charcoal | Footer copyright | **3.07** | Fail | Alpha .6 (6.21) |
| `rgba(255,255,255,.45)` on charcoal | Footer legal links | **4.14** | Fail | Alpha .6 |
| `rgba(255,255,255,.5)` / `.55` / `.58` / `.75` on charcoal | Footer h4 / p / links / `fci-val` | 4.78 / 5.49 / 5.91 / 8.89 | Pass | — |
| `#777` on white | About caption L315 | **4.48** | Fail (barely) | `--slate` |
| `#666` / `#555` / `--slate` on white | Card copy | 5.74 / 7.46 / 7.74 | Pass | — |
| Charcoal on gold / `#ffcc33` | `btn-gold` | 6.68 / 9.82 | Pass | — |
| White on `#455a64` / `#7b4f2e` | Tier badges | 7.24 / 7.0 | Pass | — |
| White on `#16a34a` | `cf-submit` success state | 3.3 | Fail (1rem bold) | `#15803d` (5.02) |
| White icon on `#25d366` | `wa-float` (non-text) | 1.98 | Below 3:1 (non-text, 1.4.11) | Keep the brand green but add a dark ring/shadow; low priority |

**Recommended token change for accessibility without visibly changing the design:** keep `--teal: #0e8c99` for fills, icons, borders and large display text. Add `--teal-text: #0a7681` for all small teal text and for any teal fill carrying white text. The shift is subtle (about 10% darker).

### 3.2 Performance

**Images** (local; dimensions from file headers; "displayed" sizes are max CSS box at 1x)

| File | Size | Intrinsic | Used at | Displayed (max) | Recommendation |
|---|---|---|---|---|---|
| `office-1.png` | **1,989 KB** | 1630×965 | Hero LCP (L164) + Dwarka card (L808) | ~610×361 hero; 400×190 card | AVIF/WebP `srcset` 480/768/1080/1440w, ~70–140 KB at 1080w. `fetchpriority=high` + `<link rel=preload imagesrcset>`. Card: 400/800w crop 2.1:1. |
| `office-2.png` | **1,827 KB** | 1501×860 | Uttam Nagar card (L826) | 400×190 | WebP/AVIF 400/800w, ≤40 KB, lazy |
| `office3.png` | 1,140 KB | 1128×610 | Noida card | 400×190 | Same |
| `office4.png` | 1,022 KB | 1126×606 | Varanasi card | 400×190 | Same |
| `office5.png` | 1,095 KB | 1116×593 | Patna card | 400×190 | Same |
| `blog-hearing-center.png` | 1,254 KB | 892×815 | Blog card (L783) | 400×200 | WebP 400/800w, ≤35 KB |
| `clinic-interior.png` | 1,233 KB | 893×821 | Blog card (L773) | 400×200 | Same |
| `blog-hearing-test.png` | 732 KB | 1024×1024 | Blog card (L763) | 400×200 | Same |
| `hero-consultation.png` | 765 KB | 1024×1024 | Why banner (L386), cropped to max-h 350 | 1200×350 | WebP 768/1200w crop ~3.4:1, ≤90 KB, lazy |
| `1.png` | 474 KB | 1024×1024 | About (L314) | ~560×560 | WebP 560/1120w ≤60 KB, lazy. **Also a content problem: it shows a "HEARWELL" brand, see C-section.** |
| `hearing-aid-products.png` | 418 KB | 1895×533 | **Unused** | — | Delete, or use instead of the hotlinked lineup |
| `starkey.png` | **288 KB** | 1151×556 | Ticker ×3 + brand card | ≤130×36 / 140×40 | SVG (vector logo) or 280×80 WebP ≤6 KB |
| `main-clinic-banner.jpeg` | 81 KB | 1280×570 | Ahmedabad card (L877) + `og:image` | 400×190 | Card: 400/800w WebP. OG: 1200×630 JPEG, absolute URL. |
| `phonak` / `resound` / `widex` / `signia` / `oticon.png` | 28 / 33 / 23 / 22 / 14 KB | ~180h | Ticker + brand cards | 130×36 | SVG logos (≤3 KB each) |

Total local image weight is **~13.6 MB**. The first view alone pulls office-1 (2 MB) plus, because nothing is lazy, every image on the page.

**Other performance issues**

| # | Location | Sev | Issue | Fix |
|---|---|---|---|---|
| P1 | 52 `<img>` | Critical | No `width`/`height` on any image, so CLS from every image, the remote logo (navbar!) and ticker logos. | Astro `<Image>` / `<Picture>` emits dimensions. CSS `aspect-ratio` on wrappers. |
| P2 | All imgs except L164 | Critical | No `loading="lazy"`/`decoding="async"`. ~13 MB requested on load. | Lazy everything below the fold; eager + high priority only for the hero. |
| P3 | L127, L162; css:147 | Critical | Hero text and hero image carry `.reveal` (opacity 0 until JS + IntersectionObserver + .55s/.16s transition), so **LCP waits for JS**. With JS off they are never shown. | No reveal above the fold. Make reveal opt-in via `html.js .reveal` and disable it under reduced motion. |
| P4 | L30–38; js:1–9 | Medium | Preloader: zero visual (no CSS) but removed only on `window.load` (after all ~13 MB). Wasted DOM + JS; if styled later it would block LCP. | Delete. |
| P5 | L23–25 | High | Render-blocking Google Fonts CSS plus 3rd-party font origin (DNS/TLS to 2 hosts). The variable DM Sans request includes the italic and full opsz axes (~4 woff2 files). | Self-host via Fontsource/Astro fonts. Subset to latin (verify U+20B9 ₹ is included). Preload the 2 critical woff2 files (DM Sans roman, DM Serif 400). Add `font-display: swap` + a metric-adjusted fallback (`size-adjust`) to avoid CLS. Drop DM Serif italic unless `<em>` in titles is kept (L503 uses it). |
| P6 | L26 | Medium | `style.css` is 71 KB unminified, ~15% dead, plus 114 inline styles. | Astro component-scoped CSS + minify. Inline critical CSS (Astro `inlineStylesheets: 'auto'`). |
| P7 | L67, L991, L1103 | High | Logo hotlinked from the old WordPress site (`…/elementor/thumbs/Asset-2-….png`, 5.5 KB) with no dimensions, in the navbar (above fold → CLS). Also, once the old site is replaced, this URL will 404. | Self-host an SVG logo. Inline it in the header. |
| P8 | L406–486, L509, L537, L557, L576 | High | 13 images hotlinked from `soundrichhearing.com/wp-content/uploads/…webp` (11–116 KB each; BERA 116 KB), no dimensions or srcset. Extra origin; they break when the WordPress site goes away. | Download, re-encode, serve locally through Astro assets. |
| P9 | js:216–244; L841, L858 | Medium | Unsplash images: 5 testimonial avatars injected by JS, and 2 used in the clinic modal. 3rd-party origin, no dimensions. | Remove (also a trust issue). |
| P10 | L697–749; js:248–294 | High | Testimonials: static HTML is replaced on DOMContentLoaded by differently-structured, differently-sized JS cards (CLS + wasted HTML), then re-rendered every 6s (layout shift, image refetch). | Static, build-time rendered cards. No rotation, or CSS scroll-snap carousel. |
| P11 | L232–255; css:1266 | Medium | Ticker: 18 `<img>` (3 copies), `will-change: transform` permanently, animates off-screen too. | Two copies (second `aria-hidden`), `translateX(-50%)`. Pause with `animation-play-state` when off-screen (IntersectionObserver) and under reduced motion. Use SVG logos. |
| P12 | 27× `backdrop-filter` (css:210, css:362, css:874, css:1089, css:1179, css:1445, css:1682, css:1698, css:1929, css:1960, css:2003, css:2118, css:2152, css:2237, css:2252, inline L167/171/175/197–215/260–278/352–377) | High | `blur(28px)` on ~30 elements over flat backgrounds: big GPU/compositing cost, slow scrolling on low-end Android (the core audience is older users on mid-range phones). Navbar blur repaints on every scroll. | Remove from cards (visually identical on flat bg). Keep only on navbar (or use a solid `rgba(255,255,255,.92)`) and modal overlays. |
| P13 | css:76–124, css:108–109 | High | `body::before` is a **fixed full-viewport SVG `feTurbulence` noise layer at `z-index:10000`** over all content, and the body has `background-attachment: fixed` with 6 radial gradients. Both force full-viewport repaint/composite on scroll; feTurbulence is CPU-rasterised. `.hero::before` adds another turbulence filter. | Replace the noise with a 128×128 pre-rendered WebP tile (~2 KB) at low opacity, or drop it. Put mesh gradients on a `position:fixed; z-index:-1` pseudo-element (compositor-friendly) instead of `background-attachment: fixed`. |
| P14 | css:1607, css:1613 | Medium | `waPulse` animates `box-shadow` infinitely (non-composited animation, Lighthouse diagnostic). | Animate a pseudo-element's `transform: scale` + `opacity`. |
| P15 | 14× `transition: all` (css:181, css:230, css:483, css:881, css:1097, css:1450, css:1606, css:2010, css:2124, css:2284, css:2356, css:2396…) | Low | Transitions layout properties unintentionally. | List explicit properties. |
| P16 | L806–892, js:148 | Low | Map iframes load only on click (good). But the URLs use fabricated `pb` params (rounded coordinates, fake CIDs `0x6b876c1234567890` for Ahmedabad/Patna). A Google Maps iframe costs ~1 MB+ JS and 3rd-party cookies when opened. | Clinic pages: static map image (or lightweight facade) + "Open in Google Maps" link using the real Place ID / CID. Load the iframe only on explicit click. |
| P17 | js:31 | Low | Scroll listener toggles a class each scroll event (passive, OK). | IntersectionObserver on a sentinel. |
| P18 | js:1 | Low | Script at end of body, not `defer`/module. | Astro islands: only the tiny scripts needed (menu, dialog, FAQ if not `<details>`). |
| P19 | css:1764–1768 | Low | `min-width:1441` sets `--max-w:1540` while `max-width:1440` caps `.section-inner` at 1200. Layout jumps at 1441px. | Single container token. |

### 3.3 Best Practices

| # | Location | Sev | Issue | Fix |
|---|---|---|---|---|
| B1 | `<head>` | High | No favicon `<link>`, so the browser requests `/favicon.ico`, which 404s on a static host and logs a console error (fails Lighthouse "No browser errors logged to the console"). No `apple-touch-icon`, `theme-color` or manifest. | Add `favicon.svg` + `favicon.ico` + `apple-touch-icon.png` (180), `<meta name="theme-color" content="#0e8c99">`, `site.webmanifest`. |
| B2 | L87, L107, L224, L768, L778, L788, L977, L1057, L1058 | High | `javascript:void(0)` hrefs (9). Breaks open-in-new-tab and CSP; also fails SEO crawlable-anchors (S5). | Real URLs or `<button>`. |
| B3 | 27 inline `onclick` + L1112 `onsubmit`; js:82, js:113, js:266 `innerHTML` with template strings | Medium | Incompatible with a strict CSP (Lighthouse "Ensure CSP is effective against XSS"). `innerHTML` injection pattern. | Event listeners in modules, data attributes, `<template>`/DOM APIs. Add a CSP with no `unsafe-inline` for scripts. |
| B4 | js:189–202 | **Critical (business)** | Consult form never sends data: `preventDefault()`, fake "Confirmed! We'll call you shortly." then reset. **Every lead is lost**, while the page promises "Callback within 2 hrs" (L1160). | Real endpoint (Formspree/Netlify Forms/Cloudflare Worker → email/CRM/WhatsApp API), server-side validation, spam protection (honeypot/Turnstile), proper success/error states. |
| B5 | js:216–244, L841, L858 | Medium | External Unsplash images (3rd-party requests, trust and licensing for implied identities). | Remove. |
| B6 | L931, L941, L951, L961 | Low | `<div>` inside `<button>` (invalid HTML). | `<span>` |
| B7 | L1090 | Low | `<iframe src="">` (empty src) and no `title` (a11y + BP). | Remove the src attribute until it is used; add `title="Map of {clinic}"`. |
| B8 | L176, js:111/263 | Low | Hard-coded colours in markup/JS. | Tokens / classes. |
| B9 | L1064, L995–998 | OK | `target=_blank` has `rel="noopener"`. L146/L978 open in the same tab (fine). | — |
| B10 | All URLs | OK | All https; no mixed content; no deprecated APIs found. `-webkit-` prefixes fine. | — |
| B11 | js:299–305 | Low | ESC handler calls all three close functions unconditionally, each resetting `body.style.overflow`. It could unlock scroll while the mobile menu is open. | Central overlay manager / `<dialog>`. |
| B12 | L17 | Low | `article:modified_time` on a website type (copied from Yoast). | Remove. |

### 3.4 SEO

| # | Location | Sev | Issue | Fix |
|---|---|---|---|---|
| S1 | L6 | High | Title is **117 chars**, keyword-stuffed ("Best Hearing Aids Delhi \| Top Hearing Aid Dealers in Delhi NCR \| Best Hearing Aid Centre in Delhi \| Soundrich Hearing"). Truncated at ~60 chars in SERPs. | ≤60 chars, e.g. "Hearing Aids in Delhi NCR – Free Hearing Test \| Soundrich" (57). Unique titles per page. |
| S2 | L7, L14 | High | Meta description is **367 chars** (truncated at ~155), begins "Call us at - +91 9811224051 …", generic marketing copy. | 140–155 chars, benefit + location + CTA. Unique per page. |
| S3 | L13 | Medium | `og:title` = "Home". | Real title. |
| S4 | L18 | High | `og:image` is relative (`images/main-clinic-banner.jpeg`), so social scrapers can't resolve it. No `og:image:width/height/alt`, no `twitter:title/description/image`. `og:locale` is `en_US`. | Absolute URL to a 1200×630 image; width/height/alt; twitter tags; `og:locale` `en_IN`. |
| S5 | L87, L107, L224, L768, L778, L788, L977, L1057, L1058 | Critical | `javascript:` hrefs fail Lighthouse **"Links are crawlable"** (`crawlable-anchors`). | Real hrefs. |
| S6 | L21 | Medium | Schema is a pasted Yoast WordPress graph: `WebPage` + `WebSite` with `SearchAction` to `/?s=` (WP search, which won't exist), `thumbnailUrl` on `/wp-content/`, `datePublished` 2019. **No `Organization`/`MedicalBusiness`/`LocalBusiness`.** | Per-site: `Organization` (logo, sameAs socials, contactPoint). Per clinic page: `MedicalClinic` (or `MedicalBusiness` + `Store`) with `address`, `geo`, `telephone`, `openingHoursSpecification`, `hasMap`, `priceRange`. `BreadcrumbList` per page. `Service`/`MedicalProcedure` on service pages. `FAQPage` (no rich result for most sites since 2023, but valid). `Article` + author/reviewer on blog posts. **Do not** add `Review`/`AggregateRating` for self-hosted testimonials (self-serving reviews are ineligible and risky). Remove `SearchAction` unless site search exists. |
| S7 | L66, L71, L100, L990, L1008, L1010; L74–79, L1017–1022 | High | Hash-only navigation: all 4 dropdown services → `#services`; 6 footer clinic links → `#locations`; "Patient Testimonials" and "Blog" → `#`. Single-page structure means one URL competing for every intent (brand, price, each test, each clinic, tinnitus, cochlear implant…). | Multi-page IA: `/hearing-aids/` (+ `/hearing-aids/<brand>/`, `/hearing-aid-price/`), `/services/<slug>/` (PTA, tympanometry, OAE, BERA, trial, home visit, speech therapy, tinnitus, cochlear implants), `/clinics/<city-area>/` (6+), `/about/`, `/testimonials/`, `/blog/<slug>/`, `/faq/`, `/book-appointment/`, `/privacy-policy/`, `/terms/`. Descriptive internal anchor text. |
| S8 | L309, L348 | Medium | Links point to the old WordPress site `https://soundrichhearing.com/about-us/`. In the rebuild, ensure the URL structure keeps or 301s old WP URLs (`/about-us/` etc.). | Internal `/about-us/` (preserve the old slug or 301). Crawl the old site for its URL list and backlinks before launch. |
| S9 | L405–L592 | High | All service detail and pricing spec content lives inside `onclick` JS string arguments, so it is not indexable as page content and is invisible to search. | Move into real service/pricing pages. |
| S10 | L9, L15 | Medium | Canonical/`og:url` point to production `https://soundrichhearing.com/`. Correct for launch, but any staging deploy must be `noindex` to avoid duplicate content. | Per-page self-canonicals from `Astro.site`; `noindex` on preview builds. |
| S11 | L132 | Medium | H1 "Hear Better. Live Better." has no topical keyword (the keyword sits in `p.hero-sub`). | e.g. H1 "Hearing Aids & Hearing Tests in Delhi NCR", with the slogan as the eyebrow/sub. |
| S12 | Alts: L406 "PTA Test", L466 "Speech Therapy" (BERA image), L476 "Tinnitus Management" (OAE image), L486 "Cochlear Implants" (PTA image), L537 "Basic Digital Hearing Aid" (generic `1.webp`), L576 "Premium AI Hearing Aid" (BERA image), L314 "Our Clinic" (image shows "HEARWELL"), L773 "Choosing right hearing aid" (clinic interior), L783 "Tinnitus causes" (shop front) | Medium | All images have alt text (no missing alts), but **many alts don't describe the image**. The clinic-modal image is a CSS background (no alt). | Correct images + descriptive alts. |
| S13 | Small text: `.section-label` .68rem (10.9px), `.offer-text` min .65rem (10.4px), mini-cards .68rem, ribbon/badges .7rem, `cml-tag` .7rem, `loc-*`, footer h4 .72rem | Low | Risk on Lighthouse "Document uses legible font sizes" (needs ≥60% of text ≥12px; currently probably passes, but close on mobile). | Minimum 12px (`.75rem`). |
| S14 | Site root | Medium | No `robots.txt`, `sitemap.xml`, or 404 page. | `@astrojs/sitemap`, robots with sitemap URL, custom 404. |
| S15 | Content | High | No author/reviewer, audiologist credentials (RCI registration), or medical-review dates. This is a YMYL health topic. | Team page with named audiologists + RCI CRR numbers; "Medically reviewed by" on blog/service pages. |
| S16 | NAP | High | Inconsistent NAP (hours, head office, WhatsApp number; see C-section) hurts local SEO and Google Business Profile consistency. | Single source of truth (`src/data/clinics.ts`, `site.ts`) used by pages + schema. |

---

## 4. Content and trust issues

### 4.1 Inconsistent facts within the page

| Fact | Occurrences | Resolve to |
|---|---|---|
| **Opening days/hours** | L56 "Mon - Sat: 10:00 AM - 7:00 PM"; L152 "Mon–Sat 10AM–7:30PM"; L1044 "Mon-Sun: 10:00 AM - 7:30 PM"; js args L806–892 "10:00 AM - 07:30 PM" (no days, identical for all 6 cities) | Confirm per clinic with the owner. Store per-clinic `openingHours`. |
| **Starting price** | L158 "Starting from ₹20,990*" (asterisk with no footnote); L541 Basic "₹20,990 – ₹60,000"; **L934 FAQ "from ₹18,500 … to over ₹1,50,000"** | Single price source. FAQ upper bound contradicts Mid (₹65,000–₹2,00,000, L561) and Premium (₹3,00,000–₹7,99,990, L580). ₹7.99 lakh for a pair is far above typical Indian market pricing; verify. |
| **Brand count** | L374 "5 Global Brands"; L523 "9 Global Brands"; ticker + brands grid show **6** (Signia, Phonak, Oticon, ReSound, Widex, Starkey); FAQ L944 lists **5** (omits Oticon) | Confirm the authorised-dealer list; use one number derived from data. |
| **Patients / clients** | "10,000+ Clients" L137; "10,000+ Happy Clients Across India" L274; "10,000+ Happy Patients" L330; "10,000+ families" L389; **"15K+ Patients Fitted" L517** | One verified figure. |
| **Clinic count / geography** | "10+ clinics … Delhi · Gurgaon · Noida · Faridabad and beyond" L134; "10+ Locations" L138; "10+ Clinic Locations Pan India" L283; **6 clinics listed** (Dwarka, Uttam Nagar, Noida, Varanasi, Ahmedabad, Patna; **no Gurgaon or Faridabad**); CTA L975 "any of our clinics in Delhi NCR" (3 of 6 are outside NCR); positioning "Delhi NCR" vs heading L800 "Across India" | List every clinic, or say "6 clinics". |
| **Head office** | Footer L1032 "South Ex, New Delhi (Head Office)" — no South Ex clinic exists on the page; Dwarka is labelled "Main Branch" (L809) / "Dwarka Main Clinic" (L806) | Confirm. |
| **WhatsApp number** | `919811224051` (L146, L1064) vs **`919810816996`** (L978 CTA band). Shop-front image shows "98112 24051 / 98112 24059" | Confirm; one number in `site.ts`. |
| **Phone** | Every clinic modal uses the same +91 98112 24051 (js:130, js:137) | Per-clinic numbers if they exist. |
| **Copyright** | L1055 "© 2024" while metadata says modified 2026 | `new Date().getFullYear()` at build. |
| **Warranty** | "5-Year Warranty Available" L512; Basic "2 Yr" L547; Mid "3-4 Years" (modal); Premium "5 Years" | Qualify: "up to 5 years on premium models". |
| **Satisfaction** | "99.9% Satisfaction" L139/L265 | Unverifiable; remove or cite a source (e.g. Google rating + count). |
| **"Best Price Guaranteed"** | L129 | Needs terms, or remove. Advertising-claim risk (ASCI / Consumer Protection Act 2019). |
| **"100% Digital Certified"** | L528 | Meaningless claim; remove. |
| **Premium tier claims** | "100% Invisible", "Annual Health Tracking Reports via AI sensors", "Acoustic Motion Sensors" (L574–586) | Medical-device claims must match the manufacturer's spec sheets. |
| **Brand ratings "4.9/5", "4.8/5"** | L611–676 | Unsourced ratings attributed to manufacturers; remove. |
| **Clinic ratings 4.9 / 4.8 / 4.7** | L814–899 | Must equal live Google ratings (show review count and link), or remove. |
| **FAQ brand answer** | L944 | Omits Oticon although it's in the grid. |
| **Footer description** | L993 "premier audiology and speech therapy center in Delhi NCR" vs pan-India clinics | Align. |
| **Hero "Free 7-Day Home Trial"** vs why-us "Free 7-Day Trial" vs modal "multi-brand trials" | — | Consistent offer wording + terms page. |

### 4.2 Testimonials: fabricated-looking (high risk)

The **same three review texts are attributed to different people** in the static HTML vs the JS array:

| Static HTML (L699–748) | JS (js:210–246) | Same text? |
|---|---|---|
| "Suresh Kumar, Delhi" ✓ (L705–710): "The doctor was very patient, explained the audiometry report clearly…" | "Neha D., IT Consultant & Tech Enthusiast" (js:213) | Yes (only "Signia" removed) |
| "Meena Sharma, Janakpuri" ✓ (L722–727): "…free trial for different brands, never pressured me… ethical healthcare provider" | "Ela Robert, Senior Librarian" (js:220) | Yes |
| "Rahul V., Gurgaon" ✓ (L739–744): "My grandfather was struggling…" | "Ramesh Singh, Senior HR" (js:227) | Yes |

Further problems:
- **JS avatars are Unsplash stock portraits** (`photo-1494790108377…`, `1438761681033…`, `1472099645785…`, `1544005313…`, `1507003211169…`). These are widely reused stock faces presented as patients. "Ela Robert" with a Western stock photo as a Delhi patient is implausible.
- The static cards show a **check-mark "verified" icon** next to names (L710, L727, L744) with nothing verifying them.
- Testimonial ratings (5.0 / 4.9 / 4.8) are invented per review.
- "Anjali D." mentions a BERA test for her child; "Vikram Singh" mentions a home visit. There are no dates, no source and no link to Google.

**Risk**
- Google's policies prohibit fake reviews and self-serving review markup.
- India's Consumer Protection Act 2019 and the CCPA/BIS IS 19000:2022 framework on online consumer reviews treat fabricated reviews as an unfair trade practice.
- For a YMYL health provider, this undermines E-E-A-T.

**Fix**
- Use only real, consented testimonials (name/initials + area + date + source, e.g. "Google review, Mar 2026"), or embed/link real Google Business Profile reviews.
- Initials avatars, no stock faces.
- No `Review` schema.

### 4.3 Images: AI-generated / mismatched / misattributed

| Image | Used as | Problem |
|---|---|---|
| `1.png` (L314) | About section, captioned **"Our Clinic — A Warm, Professional Environment"** | Shows a product display with a blurred **"HEARWELL"** logo and a "Healthcare Brochure" (an AI-generated image of a *different brand*). It is not a clinic. **Remove immediately.** |
| `office-1.png` (hero L164, Dwarka L808) | "Soundrich Hearing Clinic Reception" | Appears AI-generated (poster reads "HMOGRAPHIC OF HEARING LOSS"). Presenting a rendered interior as the real clinic is misleading; replace with real photography of the actual branch. |
| `office-2`, `office3`, `office4`, `office5.png`, `main-clinic-banner.jpeg` | Uttam Nagar / Noida / Varanasi / Patna / **Ahmedabad** cards | Very likely AI renders (same style). `main-clinic-banner.jpeg` is the "main clinic" banner (also the OG image) yet is labelled Ahmedabad. Each card must show that branch's real photo. |
| `blog-hearing-center.png` (L783) | Blog "Understanding Tinnitus", alt "Tinnitus causes" | AI shop-front with Soundrich signage and "98112 24051 / 98112 24059". Unrelated to tinnitus. |
| `clinic-interior.png` (L773) | Blog "How to Choose the Right Hearing Aid" | AI clinic interior (Hindi signage). Unrelated to the topic. |
| `blog-hearing-test.png` (L763) | Blog "5 Signs…" | AI image of a Western clinician/patient. Generic but acceptable as illustrative if not implied to be Soundrich. |
| `hero-consultation.png` (L386) | "Audiologist with patient", "Expert care. Trusted by 10,000+ families" | AI image: shelf signs read "PHONAK" and **"aticon"**; the otoscope is held at the patient's forehead (clinically wrong, noticeable to professionals). Replace with a real photo. |
| `Brain-Evoked-Response-Audiometry-BERA.webp` | BERA card L436 ✓; **Speech Therapy card L466** ✗; **Premium AI pricing card L576** ✗ ("Premium AI Hearing Aid"); Ahmedabad modal image (L875) ✗ | Mismatched |
| `Oto-Acoustic-Emissions-OAE.webp` | OAE card L426 ✓; **Tinnitus card L476** ✗; Patna modal image (L892) ✗ | Mismatched |
| `1.webp` (remote) | PTA L406; **Cochlear Implants L486** ✗; **Basic pricing card L537** ✗; Dwarka modal (L806) | Mismatched |
| `2.webp` (remote) | Home visit L456; Uttam Nagar modal (L824) | — |
| `2020_TH19-LandingPage-Lineup.webp` | Trials L446; product hero L509; Mid pricing L557 | This is a manufacturer (Starkey "TH19") marketing image; check usage rights. |
| Unsplash `photo-1519494026892…`, `photo-1629909613654…` | Noida (L841) and Varanasi (L858) modal images | Stock hospital photos shown as the branch. |
| Clinic modal vs card | — | Every clinic shows **a different image in the card vs the modal** (js `imageSrc` arg ≠ card `img`). |

### 4.4 Other content and trust gaps

- **No privacy policy or terms.** Both are `javascript:void(0)` (L1057–1058), yet the form collects name, phone, age and health concerns and claims "100% Confidential" (L1158). India's **DPDP Act 2023** requires a notice and consent for personal data, and health data is sensitive. Add a privacy policy page and a consent checkbox/notice on the form.
- **No named audiologists, qualifications or RCI registration numbers** anywhere. For YMYL, add a team section and per-clinic audiologist.
- **Medical content without review attribution:** service modals, FAQ, and the "BERA … retrocochlear lesions" text.
- **Map embeds are fabricated:** Ahmedabad and Patna use placeholder CIDs `0x…6b876c1234567890` and just the city names. Dwarka/Noida/Varanasi `pb` strings use rounded coordinates.
- **Blog posts don't exist** (void links), and "Blog" in the footer goes to `#`.
- **Inconsistent addresses:** "Flat No. 63 … Sunview Apartment" (modal) vs "Flat 63, Sunview Apt" (card). Fine, but use full NAP on clinic pages.
- **Name drift:** Google Maps place names in the embeds alternate between "Soundrich Hearing Care" and "Soundrich Hearing Clinic"; the brand is "Soundrich Hearing". Align with the Google Business Profile names.
- **Footer social:** Facebook uses `profile.php?id=…` (fine); the Google Maps short link `goo.gl/maps/…` relies on Google's deprecated shortener (goo.gl links were being retired; verify it resolves). Use the full Maps URL.
