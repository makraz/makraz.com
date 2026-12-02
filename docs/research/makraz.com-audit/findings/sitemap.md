# Sitemap findings: https://makraz.com (2026-12-01)

## Validation summary
| Check | Result |
|---|---|
| robots.txt declares sitemap | PASS (`/sitemap-index.xml`, 200) |
| Index + child valid XML | PASS (index -> `sitemap-0.xml`, 123 URLs, 60,647 bytes) |
| Limits (50k URLs / 50MB) | PASS |
| Duplicates / invalid loc / cross-host / tokens | PASS (0) |
| Status of all 123 URLs | PASS (all 200, no redirects) |
| Coverage vs crawl | PASS (123 crawled = 123 sitemap, zero diff both ways) |
| noindex in sitemap | PASS (`/mycard` excluded; `/fr` carries no robots noindex) |
| priority/changefreq | PASS (absent) |
| hreflang alternates | PASS (123/123 have fr, en, ar, x-default; all targets are in sitemap, self-referencing, reciprocal) |
| lastmod accuracy | FAIL (see F1) |
| Location-page gate | N/A (no location pages) |

## Findings

### F1 lastmod identical on all 123 URLs (and the index): 2026-11-29T13:42:03.000Z
- Severity: Low (Medium for trust: Google discounts a lastmod that is always "now")
- Effort: Low
- Surface: `astro.config.mjs` `lastmodFor()`, build/CI environment
- Evidence: `expanded` shows lastmod_identical_share 1.0 for sitemap-0.xml. That timestamp equals the HEAD commit date (60f1120). Local git gives real, varied dates (design.fr.md 2026-10-04, services/[slug].astro 2026-11-25, blog 2026-11-23, about 2026-11-25), so the logic is right locally but the deploy build sees one date. Likely cause: shallow clone in the Cloudflare build, where every file's last commit is the single cloned commit. The code comment assumes shallow clones omit lastmod; they actually stamp the clone's commit date. (Cause not confirmed; I did not see the build env.) Also, shared files (`BaseLayout`, layouts) are not in `sourcesFor`, so that is not the cause.
- Fix: fetch full history in the build (`git fetch --unshallow` before `astro build`, or set the clone depth), and in `lastmodFor` skip lastmod when `git rev-parse --is-shallow-repository` is true.
- Verify: after deploy, `curl -s https://makraz.com/sitemap-0.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c` shows many distinct dates, and `/fr/a-propos` differs from `/fr/services/design`.

### F2 Minor, info only
- lastmod is a full datetime with milliseconds; valid W3C, fine. Sitemap declares unused news/image/video namespaces (harmless).
- Common paths `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` return 404; fine since robots.txt declares the index. Severity: Info, effort: none.
- Blog maintenance flag: if BLOG_MAINTENANCE is toggled, blog URLs leave the sitemap automatically; currently blog URLs are listed and return 200.
