# GEO / AI Search Readiness - makraz.com (tested 2026-12-01)

Heuristic checklist score, not a predicted citation rate: **68/100**
Citability 15/25, Structural readability 16/20, Multi-modal 8/15, Authority & brand 10/20, Technical accessibility 19/20.

## AI crawler access (live robots.txt = raw/robots.txt: `User-agent: *` / `Allow: /`, sitemap declared)
| Bot | Governs | robots.txt | Edge (UA probe) |
|---|---|---|---|
| OAI-SearchBot | ChatGPT Search | allowed (wildcard) | 200 on /fr with its UA string |
| ChatGPT-User | user-triggered fetch in ChatGPT | allowed | 200 |
| Claude-SearchBot | Claude search | allowed | 200 |
| PerplexityBot | Perplexity index | allowed | 200 |
| GPTBot | OpenAI training only | allowed | 200 |
| ClaudeBot | Anthropic training only | allowed | 200 |
| Google-Extended | Gemini/Vertex training+grounding; NOT Search/AIO | allowed | n/a (robots token only) |
| Applebot-Extended | Apple Intelligence training only | allowed | n/a |

Cloudflare/PerplexityBot: the served robots.txt has no Cloudflare managed block (no Content-Signal / per-bot Disallow), so nothing in robots.txt blocks PerplexityBot. The owner's Cloudflare "Allow" change cannot be confirmed from outside: Cloudflare identifies verified bots by IP/ASN and signature, so a curl with a spoofed UA only proves that UA-only rules do not block; it does not prove the real PerplexityBot passes WAF/Bot Fight Mode. Verify in Cloudflare dashboard (Security > Bots / AI Crawl Control, and Security Events filtered by the bot) after a real crawl. Training bots are all allowed by default; if you want to opt out of training, block GPTBot/ClaudeBot/Google-Extended/CCBot explicitly (owner decision; does not affect search bots).

## llms.txt
Present, HTTP 200, text/plain, valid llmstxt.org shape (H1, blockquote, sections for FR/EN/AR pages, services, portfolio, blog). robots.txt mentions it in a comment (harmless). Optional, no Google Search weight, no proven effect on AI citations. Issues: (1) it repeats "Agence de communication" (see positioning flag); (2) case-study lines are just "Etude de cas - Secteur - Pays" (low information). No hidden/prompt-like instructions found (crawl `ai_directive_pages: []`).

## Citability (passage level, extracted from live pages)
Strengths: server-rendered HTML (crawl got full text, 123/123 pages 200); each service page opens with a one-line direct definition then "The problem / What is included" with H2/H3; case study Aya has context/solution/outcome; 3 blog posts (claude-code-skills, ddev-claude, kiri-vs-orbstack) are 1350-1710 words with BlogPosting+BreadcrumbList+FAQPage and datePublished/dateModified.
Gaps:
- Case studies (Farblieferant, PHP Morocco, Aya, Palmarena; 433-602 words) have only BreadcrumbList: no Article/CreativeWork schema, no dates, no named measurable outcomes visible in the sampled Aya page ("The practice today" is one sentence). Add real, verifiable results only if the owner can supply them.
- Service pages (700-760 words) contain no figures, pricing ranges, timelines or named stack; passages are well-written but generic, so little for an assistant to quote as a fact.
- Commercial blog posts (mvp-without-technical-debt 257 words, website-or-platform 398, multilingual-seo-morocco 434) are thin; the claim "most MVPs that find their market must be rewritten within eighteen months" has no source. Either cite or soften.
- Question-style headings are rare on service pages ("The problem"); FAQ only on 3 posts. No FAQ visible on services.
- FR slug /fr/blog/choisir-agence serves the MVP article (slug/title mismatch).
- Thin pages per crawl: hub pages, contact, legal, MVP posts (15 URLs under 300 words).
- Org JSON-LD `sameAs` contains only a `share.google` short link; no LinkedIn/GitHub/X/etc.

## Search & Entity Grounding Check (WebSearch Proxy)
tested_date 2026-12-01, recheck_date 2026-12-31. Point-in-time: AI/search answers are non-deterministic and vary by model, session, location; 6 queries are directional only. Not a Live Assistant Visibility Snapshot (no paid scraper data supplied).
| # | query | type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | MAKRAZ | Brand | false | false | en.wikipedia.com Makra_Peak, Makran_IFV, Wikipedia Aziz_Maraka, warcraft.wiki.gg, scratch.mit.edu | namesakes only (Makra Peak, Makran IFV); no makraz.com |
| 2 | MAKRAZ agence Maroc | Brand | false | false | challenge.ma, yabiladi.com, lodj.ma, expat.com web-agency list, kerix.net | None observed (no mention at all) |
| 3 | Hamza Makraz | Brand/person | false | false | volleyballworld.com (Kherraz Hamza), J-PAL (Hamza Zakraoui), Wikipedia Hamza pages | confused namesakes (Kherraz, Zakraoui) |
| 4 | agence développement web Maroc | Category | false | false | sortlist.com, clutch.co/ma, goodfirms.co, designrush.com, techbehemoths.com | None observed |
| 5 | CTO à la demande Maroc | Category/Use-case | false | false | telecontact.ma, UNDP PDF, lodj.ma, tanmia.ma | None observed; no relevant provider surfaced for anyone |
| 6 | Kiri vs OrbStack benchmark DDEV | Use-case | false | false | ddev.com, betterstack.com, orbstack.dev, dev.to, zeli.app, github ddev discussions | None observed; the engine found no direct Kiri vs OrbStack DDEV benchmark, i.e. the post covers a gap but is not indexed in this engine |
Reading: brand entity not resolved at all by this search backend; the site is not (yet) surfaced for brand, founder, or category queries. Marrakech agencies in listings (Red City Web, ArfBlue, Zendev) are the visible competitors. Directory presence (Sortlist, Clutch, GoodFirms, Google Business Profile) is the likeliest lever for category queries.

## Off-Site Entity Consistency Matrix
Off-site profiles were not located by search (queries 1-3 returned none), so only on-site surfaces are verified; every external row is "not found/unverified" rather than a defect.
| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Site JSON-LD Organization | makraz.com/#organization | self | MAKRAZ / legalName MAKRAZ SARLAU | consistent: tel +212661764392, Marrakech address (Centre d'affaires Itrane, B52, Bab Doukkala), RC 111683 | sameAs only share.google short link |
| Site Person | makraz.com/#hamza-makraz | self | Hamza Makraz | jobTitle "Founder - Software engineer" | no sameAs for the person |
| llms.txt | makraz.com/llms.txt | self | MAKRAZ | descriptor "Agence de communication" | legal page says "agence digitale" |
| Google Business Profile | share.google/WllPHd9fKnFBdVmS0 | unverified | unverified | unverified | not fetched (short link); owner should confirm name/category/phone/address match |
| LinkedIn (company/person) | not found | unknown | unknown | unknown | not declared in sameAs |
| GitHub / DDEV add-on | not found by search | unknown | unknown | unknown | blog covers ddev-claude; the repo should link to makraz.com |
| Sortlist/Clutch/GoodFirms/Wikidata | not found | - | - | - | absence is neutral |

fact_contradictions (on-site): descriptor split. FR home/meta/llms.txt/schema "Agence de communication au Maroc"; EN meta "Digital agency in Morocco"; AR title "وكالة رقمية"; legal notice "agence digitale"; services/About describe software engineering (Fractional CTO, SaaS, DevOps). Flagged only; owner decides. The structured-data description (communication) is what engines will quote, and it conflicts with service content.

## Platform readiness (qualitative, no measured scores)
- Google AI Overviews/AI Mode: crawlable, indexable via Googlebot, schema present; no brand/category presence observed.
- ChatGPT Search: OAI-SearchBot allowed; not surfaced in proxy checks.
- Perplexity: robots allows; confirm Cloudflare real-bot pass-through.
- Bing Copilot: no Bing-specific check run; submit to Bing Webmaster Tools if not done.

## Top 5 changes
1. Resolve descriptor consistently across FR/EN/AR, schema, llms.txt, GBP (Codebase/CMS + Off-Site; owner decision; 1-2h).
2. Create/claim and cross-link profiles, add them to Org and Person `sameAs`: LinkedIn, GitHub, GBP (verified URL), directories (Off-Site + Codebase; 2-4h).
3. Add Article/CreativeWork schema and datePublished to case studies; add only verified outcomes (Codebase/CMS; 2h plus owner data).
4. Add checkable facts to service pages (typical timelines, scope, stack) and source/soften the unsourced MVP claim (Codebase/CMS; 3-5h).
5. Verify PerplexityBot/OAI-SearchBot/Claude-SearchBot in Cloudflare Security Events after real crawls; confirm no WAF challenge (Off-Site Accounts; 30 min).
