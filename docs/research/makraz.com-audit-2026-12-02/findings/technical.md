# Technical SEO findings: makraz.com (2026-12-02)
Score 91/100 (was 88). No Critical/High. Sources: raw/ corpus, transport_check.py, page_checks.py on homepage.html, live curl 2026-12-02.

## Delta vs 2026-12-01 audit (docs/research/makraz.com-audit/)
- FIXED: T1 HSTS now sent (`max-age=31536000; includeSubDomains`, 2026-12-02 curl). Sitemap lastmod no longer identical (9 distinct values, last-commit based).
- PERSIST: T2 makraz.ma -> www.makraz.com (301) -> makraz.com (301) -> /fr (301); T3 /fr/ and /fr/portfolio/ return 307; T4 no CSP/nosniff/X-Frame-Options (Low), Referrer/Permissions-Policy absent (Info); T5 logo img lack width/height; T6 same 15 thin pages; titles over 60 chars (now ~8 real, was 5 at 66-69; max now 69 for a French service page).
- NEW (low): HSTS lacks `preload`; RSS channel link uses trailing slash; cert SAN does not cover www (www still 301s, TLS ok at the edge); no security.txt; page_checks flags on "/" are an artifact (see Notes).
- NEW pass: llms.txt 200 text/plain, per-locale rss.xml 200 application/xml, Link headers (llms, sitemap, markdown, rss, agent-skills) on locale homes, sitemap-index valid, 404 page is real 404.

## Pass
123/123 200, no chains, orphans, broken links, duplicate titles/descriptions. Canonical self-referencing, hreflang fr/en/ar + x-default reciprocal in sitemap. robots allow all + Sitemap. TLS 1.3, cert valid to 2027-02-28 (88 days). Static SSG, no JS needed. Viewport, lang/dir set.

## Findings
1. Medium: makraz.ma 3-hop redirect chain. Evidence: curl -sIL http://makraz.ma/ -> https://www.makraz.com/ -> https://makraz.com/ -> /fr. Fix: single 301 from makraz.ma (any path) to https://makraz.com/fr at the registrar/Cloudflare Redirect Rule. Verify: curl -sIL http://makraz.ma/ shows 1 hop.
2. Low: 307 on trailing slash. Evidence: /fr/ -> 307 /fr, /fr/portfolio/ -> 307. wrangler.jsonc `html_handling: "drop-trailing-slash"` emits 307. Fix: Cloudflare Redirect Rule (regex `^(.+)/$` -> 301 `$1`) or accept (canonicals slashless). Verify: curl -sI https://makraz.com/fr/portfolio/ gives 301.
3. Low: security headers missing. Evidence: transport_check csp-missing, nosniff-missing, clickjacking-protection-missing. Fix: add to /* in public/_headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`; CSP after testing Turnstile/inline scripts. Verify: rerun transport_check.py.
4. Low: HSTS not preload-eligible. Fix: append `; preload` only after confirming all subdomains (sylla.makraz.com etc.) serve HTTPS, then submit to hstspreload.org. Verify: transport_check preload_gaps empty.
5. Low: logo images lack width/height. Evidence: /_astro/logo-black.CWePzViq.png, logo-white.BN1zRApk.png (3 of 6 images on /fr); sized by Tailwind classes so shift unlikely. Fix: add width/height attrs where the logo is rendered in src. Verify: page_checks images-missing-dimensions clears.
6. Low: titles over 60 chars. Evidence: /fr/services/applications-mobiles (69), /fr/blog (68), /ar/blog/claude-code-skills, /fr and /en blog (67), /en/blog/claude-code-skills (66). Fix: drop the " — MAKRAZ" suffix or shorten the lead on listed pages. Verify: sitemap title scan, max <=60.
7. Low: RSS channel `<link>` is https://makraz.com/en/blog/ (trailing slash, 307s). Evidence: curl /en/rss.xml. Fix: drop the trailing slash in src/pages/[lang]/rss.xml.ts. Verify: curl -s /en/rss.xml | grep -m1 '<link>'.
8. Low: 15 thin pages (<300 words); listing/contact/legal are fine, blog posts fr/choisir-agence and en,ar/mvp-without-technical-debt are worth expanding. Verify: word count >600.
9. Low: cert SAN lacks www.makraz.com (transport_check covers_sibling false). Harmless while www only 301s over a valid edge cert; confirm browsers do not error: curl -sI https://www.makraz.com/ returned 301, so ok.
10. Info: no /.well-known/security.txt (404). Add public/.well-known/security.txt with Contact and Expires.

## Notes
- page_checks on cached homepage.html reports canonical-points-elsewhere (High) and hreflang-missing-self (Medium) because it was fed `/` while the canonical is /fr. `/` is a 301 to /fr (astro.config.mjs:152) and the /fr page self-references, so these are false positives. Not scored.
- CWV from source: static HTML 25.7 KB, 230 DOM nodes, no render-blocking JS found; LCP/INP/CLS risk low. No field data checked.
- Structured data: 1 JSON-LD block on /fr, valid. Not deepened (see schema findings).
- IndexNow: not implemented (Bing/Yandex only); optional.
- Browser sandbox: no rendering done, N/A.
