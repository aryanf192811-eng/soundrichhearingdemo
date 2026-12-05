# Soundrich Hearing website

Multi-page static site for https://soundrichhearing.com, built with plain HTML, CSS and JS.

**The repo root is the website.** `index.html`, the page folders (`about/`, `services/`, `hearing-aids/` …), `assets/`, `robots.txt`, `sitemap.xml` and `llms.txt` are what gets deployed.

## Work on it

```powershell
npm install          # once
npm run build        # regenerate the root pages from src/
npm run serve        # http://localhost:8080
npm run validate:html
```

- Edit pages in `src/pages/`, shared blocks in `src/partials/`, styles in `src/styles/` and business facts (address, phone, hours, centres) in `src/data/site.json`. Then run `npm run build`.
- Never edit the generated HTML at the root by hand. `tools/generated-files.json` lists those files.
- Images: replace files in `assets/img/` (keep the same names), or add source photos and run `node tools/images.mjs`.
- `research/design-reference/soundrichhearingdemo-ORIGINAL-DEMO/` is the client-approved design reference. Don't edit it.

## Deploy

Upload the repo root to the web root.
- `.htaccess` (Apache/LiteSpeed) blocks every private folder (`src/`, `tools/`, `docs/`, `research/`, including the archived demo, and `design-system/`) and the config files.
- It also forces HTTPS and sets caching and compression.

If you can, upload only the public files: the generated pages, `assets/`, `.htaccess` and the text files.

Status, open questions and next steps: `docs/HANDOFF.md`. Rules for contributors: `CLAUDE.md`.
