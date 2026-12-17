# Backlinks (Tier 0: Common Crawl + verify crawler), 2026-12-02

**Backlink Health Score: INSUFFICIENT DATA** (fewer than 4 factors; no Moz/Bing/DataForSEO). Not measured: DA/PA, spam score, referring-domain and backlink counts, anchors, toxicity, velocity, follow ratio, geo.

## Common Crawl (domain-level, confidence 0.50, release cc-main-2026-sep-oct-nov)
| Metric | makraz.com |
|---|---|
| In crawl / rankings | yes / yes |
| PageRank (raw) | 5.88e-09, rank 9,606,198 |
| Harmonic centrality | 12,877,657, rank 10,325,032 |
| Hosts | 2 |

Very low authority in the web graph. Identical to the 2026-11-23 audit (same CC release, so no change is expected; the next release is the earliest a change can show).

## Verification crawler (homepages only, confidence 0.95 for what was fetched)
Target: https://www.makraz.com/
| Source | Result |
|---|---|
| codestika.com | 200 (redirects to www.codestika.com), no link on homepage |
| phpmorocco.ma | 200, no link |
| marrakechphp.ma | 200 (redirects to /en), no link |
| farblieferant.de | 200, no link |
| ayapsychomotricite.ma | 200, no link |
| palmarena.ma | 200, no link |
| marrakechphp.org | DNS failure (old guess, wrong domain) |

0 of 6 reachable referrers verified. Caveat: homepages only; links may be on subpages, JS-rendered, or the crawler matched only the given target URL form.

## Change vs 2026-11-23
- Unchanged: CC metrics, 0 verified links on farblieferant.de, phpmorocco.ma, ayapsychomotricite.ma, palmarena.ma.
- New checks: codestika.com (no link) and marrakechphp.ma (correct TLD, resolves, no link); the .org guess still fails and is superseded by .ma.
- makraz.ma redirect not re-checked this run.

## Recommendations
- High: get a credited dofollow link on a specific page (footer credit or case study) from the clients (farblieferant, ayapsychomotricite, palmarena, codestika) and communities (phpmorocco, marrakechphp); verify at the exact URL.
- Medium: provide exact subpage URLs and re-run verify.
- Medium: add a free Moz key (2,500 rows/month) for counts and DA/PA.
- Low: /seo content (E-E-A-T), /seo technical (crawlability) are out of scope here.
