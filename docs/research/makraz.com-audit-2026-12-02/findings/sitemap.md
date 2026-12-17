# Sitemap findings: https://makraz.com (2026-12-02)

## Validation summary
| Check | Result |
|---|---|
| robots.txt declares sitemap | PASS (`/sitemap-index.xml`, 200) |
| Index + child valid XML | PASS (index -> `sitemap-0.xml`, 123 URLs, 60,647 bytes) |
| Limits / duplicates / invalid loc / cross-host / tokens | PASS (0) |
| Coverage vs crawl | PASS (123 = 123, zero diff both ways; no orphans, no sitemap URL missing from crawl) |
| Redirects / non-canonical in sitemap | PASS (all 123 return 200 in crawl, canonical == loc; only `/` -> `/fr`, which is not listed) |
| Old French-slug EN/AR URLs | PASS (44 of 44 return 301 to the translated slug; none listed in sitemap) |
| noindex in sitemap | PASS (`/mycard` excluded) |
| priority/changefreq | PASS (absent) |
| hreflang alternates | PASS (123/123 carry fr, en, ar, x-default; each includes self; targets all in sitemap, translated slugs pair correctly) |
| lastmod | PASS, with F1 (previous F1 fixed) |
| Location-page gate | N/A |

## Change since previous audit (2026-12-01)
Previous F1 (identical lastmod on all URLs) is FIXED: lastmod_identical_share fell from 1.0 to 0.585, 20+ distinct values, range 2026-10-04 to 2026-12-02 (full-history build commit 178ba03 worked). Translated-slug move (EN/AR) did not break coverage or hreflang.

## Findings

### F1 Home and French about stamped 2026-12-02 by a copy-only commit
- Severity: Low
- Evidence: `/fr` and `/fr/a-propos` have lastmod 2026-12-02T01:05:28Z, from commit 5a53212 ("Describe MAKRAZ as an agence digitale"), a real wording change on those pages, so this is accurate. The sitemap index lastmod is the same value. Newest commit e6460f4 (wrangler/vitest bump) correctly touched no page. No inaccuracy found.
- Residual limit: `sourcesFor` ignores shared layouts/components (BaseLayout, Footer), so a footer text change (e.g. 9fa9e18) moves no page's lastmod. This under-reports, never over-reports.
- Fix: none required; optional, add Footer/BaseLayout only if a change there should count (it would re-stamp all 123 URLs, so probably not).
- Verify: `curl -s https://makraz.com/sitemap-0.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c` keeps showing multiple dates after an unrelated deploy.

### F2 Info
- 72 of 123 URLs (58%) share 2026-11-25T02:03:56Z (one bulk commit). Plausible, git-derived.
- `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` return 404; fine since robots.txt declares the index.
- Sitemap declares unused news/image/video namespaces; harmless.
- Fix/verify: none needed.
