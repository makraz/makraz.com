# Backlinks (Tier 0: Common Crawl + verify crawler)

Not measured (no Moz/Bing/DataForSEO): DA/PA, spam score, referring domain and backlink counts, anchor text, toxicity, velocity, follow ratio, geo. **Backlink Health Score: INSUFFICIENT DATA** (fewer than 4 factors).

## Common Crawl domain metrics (confidence 0.50, release cc-main-2026-sep-oct-nov)
| Metric | makraz.com |
|---|---|
| In crawl / in rankings | yes / yes |
| PageRank (raw) | 5.88e-09 (rank 9,606,198) |
| Harmonic centrality | 12,877,657 (rank 10,325,032) |
| Hosts | 2 |

Rank ~9.6M-10.3M: very low authority in the web graph, consistent with a young/small site. makraz.ma: not found in Common Crawl (too new, too small or not crawled).

## Redirects
- makraz.ma 301 -> https://www.makraz.com/ (good: consolidates equity). Apex makraz.com 301 -> /fr. Confirm single canonical host (www vs apex) matches canonicals/sitemap.

## Verification crawler (homepages only, confidence 0.95 for what was fetched)
| Source | Result |
|---|---|
| farblieferant.de | HTTP 200, no link to makraz.com on homepage |
| phpmorocco.ma | HTTP 200, no link on homepage |
| ayapsychomotricite.ma | HTTP 200, no link on homepage |
| palmarena.ma | HTTP 200, no link on homepage |
| marrakechphp.org | DNS failure (my domain guess, unverified; real domain unknown) |

0 verified. Caveats: only homepages checked; links may sit on subpages (credits, case studies, speaker/member pages), be JS-rendered, or use www.makraz.com.

## Recommendations
- High: ask these 4 clients/communities for a credited dofollow link on a real page (footer credit or case study); then verify at the exact URL.
- Medium: supply the correct marrakechphp URL and exact subpage URLs and re-run verify.
- Medium: add a Moz free key (2,500 rows/month) to get counts and DA/PA.
- Low: /seo content for E-E-A-T, /seo technical for crawlability (not covered here).
