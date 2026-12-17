# GEO / AI Search Readiness - makraz.com (tested 2026-12-02)

Heuristic checklist score, not a predicted citation rate: **71/100** (prev 68). Citability 15/25, Structure 16/20, Multi-modal 8/15, Authority & brand 12/20, Technical 20/20.
Sandbox: no browser render used; raw/ cache reused (123/123 pages 200, server-rendered).

## AI crawler access (robots.txt: `User-agent: *` / `Allow: /`, sitemap declared)
| Bot | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search | allowed |
| Claude-SearchBot | Claude search | allowed |
| PerplexityBot | Perplexity index | allowed (robots); Cloudflare real-bot pass-through unverifiable from outside |
| GPTBot / ClaudeBot / CCBot | training only | allowed (owner choice) |
| Google-Extended / Applebot-Extended | Gemini training+grounding / Apple Intelligence training; not Search/AIO/Siri | allowed |
## llms.txt
Present, HTTP 200, text/plain, valid shape. Descriptor now "Agence digitale" (the earlier "Agence de communication" is gone; 0 matches). "Communication" remaining is the legitimate service category. No AI-directive text (`ai_directive_pages: []`). Optional; no Google ranking weight. RSL: none found (not needed).
Descriptor on-site now consistent: FR title "Agence digitale au Maroc", EN "Digital agency in Morocco", AR "وكالة رقمية في المغرب", JSON-LD description FR agence digitale. Previous contradiction resolved.

## Search & Entity Grounding Check (WebSearch Proxy)
tested 2026-12-02, recheck_date 2026-12-31. Point-in-time; answers vary by model, session and location; directional only. Not a Live Assistant Visibility Snapshot.
| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | MAKRAZ agence digitale Maroc | Brand | No | No | clutch.co/ma lists, 212communication.com, goodfirms.co, sortlist.co.uk, kerix.net | none; engine said it found nothing on MAKRAZ |
| 2 | Hamza Makraz founder MAKRAZ SARLAU | Brand/person | No | No | artmajeur, musicinafrica, linkedin (other Hamzas), behance, weforum | namesakes only |
| 3 | makraz.com | Brand/domain | No | No | builtwith, webrate, addons.mozilla.org (lookalike domains) | none |
| 4 | agence digitale Maroc création site web et applications sur mesure | Category | No | No | sortlist.com, kerix.net, designrush, g2 (Technopek, Red City Web, Bidayalab, Digital Nova named) | none |
| 5 | best digital agency in Morocco for web apps and SEO | Category | No | No | clutch.co/ma (Howdy Code, RHILLANE, Crafted) | none |
Only 5 queries run (search backend returns similar content). Result: still no brand, founder or category surfacing. Directories (Clutch, Sortlist, GoodFirms, Kerix) dominate and MAKRAZ is absent from all.

## Off-Site Entity Consistency Matrix
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Site JSON-LD Org | makraz.com/#organization | self | MAKRAZ / MAKRAZ SARLAU | consistent (tel, Marrakech address, RC 111683) | sameAs = only share.google short link |
| llms.txt | makraz.com/llms.txt | self | MAKRAZ | consistent (agence digitale) | fixed since 11-23 |
| GitHub user | github.com/makraz (200) | yes: repos homepage flyfactor.makraz.com, but profile `blog` empty | "Hamza Makraz" | bio "Software Engineer mainly focus on PHP, Symfony", company "TechMyTeam", Marrakech | MISMATCH: profile names another company, no MAKRAZ/founder mention, no link to makraz.com |
| LinkedIn company | linkedin.com/company/makraz (200, title "MAKRAZ \| LinkedIn") | unverified (login wall) | MAKRAZ | unverified | exists but not in sameAs; ownership/same entity unconfirmed |
| LinkedIn person | /in/hamzamakraz | n/a (999 blocked) | unknown | unknown | unverified |
| Google Business Profile | share.google/WllPHd9fKnFBdVmS0 | unverified | unverified | unverified | short link not resolved |
| Clutch/Sortlist/GoodFirms/Kerix/Wikidata | not found | - | - | - | absence neutral but is the category-query gap |
fact_contradictions: GitHub company "TechMyTeam" vs MAKRAZ founder claim; no other cross-profile facts verified.
Brand mention analysis vs 2026-11-23 ("zero off-site mentions"): **Not changed in search.** New since last audit: a GitHub profile and a LinkedIn company page were located by direct probe (not by search), so profiles exist but earn no independent third-party mentions. No YouTube, Reddit, Wikipedia/Wikidata mentions found.

## Platform readiness (qualitative; no paid measurements)
Google AIO/AI Mode: crawlable, schema present, no brand presence. ChatGPT Search: OAI-SearchBot allowed, not surfaced. Perplexity: allowed in robots; confirm in Cloudflare. Bing Copilot: not checked; confirm Bing Webmaster Tools.

## Findings
| id | sev | finding | evidence | fix | verify |
|---|---|---|---|---|---|
| G1 | High | Org `sameAs` has only a share.google link; no LinkedIn/GitHub | homepage JSON-LD | Add LinkedIn company URL, GitHub, resolved GBP URL (Org) and personal profiles (Person) | view-source sameAs lists them; Rich Results/validator parses |
| G2 | High | No directory/third-party presence; absent from all category queries | queries 1-5 | Create/claim Clutch, Sortlist, GoodFirms, Kerix, GBP with identical name/descriptor/phone/address | re-run queries 2026-12-31; profiles live |
| G3 | Medium | GitHub profile names TechMyTeam, no link to makraz.com | api.github.com/users/makraz | Update bio/company/blog to "Founder, MAKRAZ" and makraz.com (Off-Site) | profile shows site URL |
| G4 | Medium | LinkedIn pages unverified/not linked from site | 200 but login wall | Make company page link makraz.com, use "agence digitale" descriptor; link from footer | page About shows domain |
| G5 | Medium | Case studies lack Article/CreativeWork schema, dates, verified outcomes; service pages have no checkable facts | prior audit, crawl | Add schema; add only real figures | Schema validator; passages quotable |
| G6 | Low | Training bots open; PerplexityBot Cloudflare pass-through unverified | robots.txt | Owner decision; check Cloudflare Security Events | events show 200 for real bots |
| G7 | Info | Descriptor contradiction resolved | titles + llms.txt | none | recurring check |

## Top 5
1. sameAs completion (Codebase, 30 min). 2. Directory listings + GBP (Off-Site, 3-4h). 3. Fix GitHub/LinkedIn facts and backlinks (Off-Site, 30 min). 4. Case-study schema + verified outcomes (Codebase, 2h + owner data). 5. Cloudflare bot check (Off-Site, 30 min).
