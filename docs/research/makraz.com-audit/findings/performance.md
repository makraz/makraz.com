# Performance findings (LAB ONLY, no CrUX/PSI field data)

Tool: Lighthouse 13.5.0 via guarded wrapper (lighthouse_agentic.py --local). The wrapper returns only the category score, NOT per-metric values, so LCP/TBT/CLS numbers were not obtained. Raw JSON in raw/perf/. A direct `npx lighthouse` run was denied by the permission classifier, so it was not retried.

## Lab scores (0-1)
| Page | Mobile | Desktop |
|---|---|---|
| /fr | 1.00 | 1.00 |
| /en/services/development | 1.00 | 1.00 |
| /fr/portfolio/farblieferant | 0.96 | 0.99 |
| /ar/blog/ddev-claude | 0.99 | 1.00 |
| /fr/a-propos | 1.00 | 1.00 |

Server: TTFB 0.12-0.13s, HTML 5-10 KB brotli, cf-cache-status HIT, HTTP/2 + h3. CWV pass/fail per metric: not measurable (no field data; lab metrics not exposed). Scores 0.96-1.0 imply LCP/TBT/CLS are in the good band in lab.

## Findings
1. Context correction, no issue: no Google Fonts or render-blocking font link in the HTML. Fonts are self-hosted (commit a7746e1). The only stylesheet is one /_astro CSS file. Severity none.
2. Farblieferant hero LCP candidate not prioritised. Evidence: hero `<img loading="eager" decoding="auto">` with srcset, width/height set (CLS safe), but no fetchpriority="high" or preload; mobile score 0.96 is the lowest of the set. Severity low. Effort S. Surface: /fr|en|ar/portfolio/* hero. Verify: add fetchpriority="high", rerun Lighthouse mobile, LCP subpart "load delay" should drop.
3. Third-party analytics script. Evidence: `<script defer src=umami.codestika.com/script.js>` on every page; defer so non-blocking. Severity info. Effort none. Verify: TBT stays ~0.
4. Cache-control: public, max-age=0, must-revalidate on HTML (Cloudflare edge HIT, fine). Hashed /_astro assets not checked for immutable. Severity low. Effort S. Verify: `curl -I` an /_astro asset, expect max-age=31536000, immutable.
5. Logo PNG (logo-black/white.png) not WebP, used at 30-40px. Severity low (tiny). Effort S. Verify: file size under 5 KB or convert to WebP/SVG.

## Score: 94/100 (lab-only, unverified by field data)
