# Security audit (pre-launch, 2026-12-07)

Scope: the live preview https://soundrichhearingdemo.vercel.app, the repo and its Git history. Manual checks plus tools; **not** a formal third-party penetration test. Result: no vulnerabilities found, nothing blocks launch.

| Area | Check | Result |
|---|---|---|
| Headers | CSP (script-src hash-pinned, object-src none, base-uri/form-action self, frame-ancestors self, upgrade-insecure-requests), HSTS 2 years + preload, nosniff, X-Frame-Options SAMEORIGIN, strict referrer, Permissions-Policy | Pass |
| Private files | /src, /tools, /docs, /research, /.git, /.env, /package.json, /tests, /node_modules, /reports, /CLAUDE.md, /.mcp.json, /vercel.json, /design-system all 404 | Pass |
| XSS | Script/HTML payloads in the query string, UTM, gclid and hash: no dialogs, no injected nodes, no CSP violations; WhatsApp `[Ref: ...]` text sanitised | Pass |
| Secrets | Pattern scan of tree and full history (Google, AWS, GitHub, OpenAI, Slack keys, private keys, passwords): none. No API key anywhere on the site | Pass |
| Dependencies | `npm audit --omit=dev`: 0. Dev-only tooling has 6 moderate notices (glob, minimatch, uuid via html-validate, linkinator, lighthouse); none ships to visitors | Pass |
| Lead webhook | Shape/phone validation, formula-injection guard, length caps, dedupe, 120-per-10-minutes flood limit, script lock | Pass |
| Privacy | No tags before consent; ad personalisation always denied; no PII or health data in analytics | Pass |
| Links | All `target=_blank` have `rel=noopener`; no http:// resources; 533 redirects all land on built pages | Pass |

## Residual items
- **Owner:** 2-step verification on Google, Vercel, GitHub and the domain registrar; SPF, DKIM and DMARC on the domain's email.
- **Flood limit:** a determined attacker can exhaust the lead sheet's flood allowance (logging pauses; Call and WhatsApp still work). Acceptable; watch the sheet for bursts.
- **HSTS preload:** the header already carries `preload`. Only submit to hstspreload.org once the domain and every subdomain are permanently HTTPS.
- **security.txt** (`/.well-known/security.txt`) expires 2027-12-07: renew yearly.
- **Ratings:** updated by hand monthly (`npm run ratings`); no API key or third-party script on the site.
