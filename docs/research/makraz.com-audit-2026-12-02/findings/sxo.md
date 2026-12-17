# SXO findings: makraz.com (2026-12-02)

SXO Gap Score is separate from SEO Health Score. Data: raw/crawl-summary.json (123 pages), raw/homepage.html (reused, no re-fetch), 5 WebSearch lookups (FR x3, EN, AR). No live Google SERP/PAA/AIO, no GSC. Fetched content treated as untrusted data.

## Delta vs previous audit (2026-12-01)
- FIXED: home title/meta no longer say "communication". /fr title "MAKRAZ — Agence digitale au Maroc"; EN "Digital agency in Morocco"; AR "وكالة رقمية في المغرب". Previous primary finding closed.
- FIXED: service pages restructured; titles now carry keyword + "au Maroc" (sites-internet H1 "Création de site web au Maroc"; mobile, e-commerce, SEO, development titles keyworded in 3 locales).
- OPEN: /en/services/development still 493 words, H1 "Development"; service H1s still generic ("Applications mobiles"); service pages only BreadcrumbList; portfolio 292/266/230 words no schema; contact no schema; no price/timeline/FAQ/reviews.
- NEW: home links only to /fr/services hub (no direct links to sites-internet, applications-mobiles, etc.); home has Service/OfferCatalog/PostalAddress (Marrakech) in JSON-LD but no visible city/proof.

## SERP consensus (estimates, WebSearch only)
| Query | Dominant type | Confidence | Evidence |
|---|---|---|---|
| agence digitale Maroc | Mixed intent: news/gov (ADD agency, Maroc Digital 2030) ~50%, directories (Clutch, Sortlist, Kerix, Techbehemoths, DesignRush) ~35%, agency pages ~15% | Low-Med | Home page cannot be the dominant type; ambiguous intent |
| création site web Maroc | Directory/classifieds (Kerix, annuaire-gratuit.ma, Sortlist, Avito, Bilarna) ~85% | Medium | Agency service pages barely present |
| développement application mobile Maroc | Directory (Sortlist, Clutch) ~40%, freelance marketplaces (Codeur, Fiverr) ~25%, jobs ~15%, agency page (212communication) ~10% | Medium | Budget/delay content ranks (Codeur quotes, 212 "MVP 2-4 months") |
| web development agency Morocco | Directory (Clutch) ~100% | High | 18/18 results Clutch |
| AR وكالة تصميم مواقع وتطبيقات المغرب | Directory (Clutch, English-language) ~95% | Medium | Arabic query returns English Clutch pages; Arabic agency pages absent |

Implication: service pages are the wrong type to take positions 1-5 on 4 of 5 head queries; realistic wins are long-tail/city/price queries plus presence on Clutch/Sortlist. Money-page mismatch is structural (directory intent), not fixable by on-page edits alone.

## SERP Features & Question Signals
| Feature | Status | Note |
|---|---|---|
| AI Overview | Not observable | Likely on cost/how questions |
| Featured snippet | Not observable | Price/delay answers are candidates |
| PAA | Hidden in WebSearch | See fallback |
| Video/Image | Not observable | |
| Local pack | Likely with city modifiers | Casablanca/Rabat/Marrakech/Tanger listings seen; MAKRAZ schema says Marrakech, no visible address/GBP evidence |
| Discussions/Forums | Avito, Codeur, Fiverr | Marketplace intent |
| Related searches | Not observable | |

Question-mining fallback (live Google PAA box hidden in WebSearch), from snippets:
- Combien coûte un site vitrine au Maroc (Avito 1 500 DH vs agency quotes)? Délai (2-4 semaines, 30 j support)?
- Combien coûte une application mobile au Maroc (Codeur avg ~1 750-5 750 EUR; Sortlist >40 000 EUR)? Délai MVP (2-4 mois)?
- Flutter vs React Native au Maroc? Comment choisir une agence (avis, réalisations, devis multiples)?
- Quelle différence entre l'ADD (agence publique) et une agence digitale privée?

## Page-type mismatch (query -> page -> rating)
| Query | Mapped page | Page type | Mismatch |
|---|---|---|---|
| agence digitale Maroc | /fr home | Agency home | HIGH (SERP: directories/news; home also ambiguous with ADD) |
| création site web Maroc | /fr/services/sites-internet | Service page | HIGH structural; content ALIGNED (H1/title exact, 795 w) |
| développement application mobile Maroc | /fr/services/applications-mobiles | Service page | HIGH structural; H1 lacks "Maroc"/"développement" (title ok, 725 w), no price/delay |
| web development agency Morocco | /en (home) + /en/services/development + /en/services/websites | Home/service | HIGH; no EN page targets "web development agency"; development H1 "Development", 493 w; websites 705 w |
| AR query | /ar, /ar/services/websites, /ar/services/mobile-apps | Service | MEDIUM-HIGH; Arabic SERP is English directories, so AR pages face weak Arabic competition (opportunity) but need Arabic keyword terms (موقع إلكتروني، تطبيق جوال) in H1 |
Primary finding: head queries are directory-owned; MAKRAZ lacks directory/review presence (CRITICAL for authority dimension, not page type).

## User stories
1. Awareness, SME owner: wants a price and delay for a site. Signal: Avito 1 500 DH, "2-4 weeks, 30 days support" snippets. Gap: no price-from/timeline on sites-internet.
2. Consideration, startup founder: wants app cost + stack + MVP duration. Signal: Codeur quotes, 212communication "MVP 2-4 months". Gap: mobile page has no budget/stack/timeline.
3. Decision, comparer: wants reviews and a shortlist profile. Signal: Clutch/Sortlist dominate all 4 non-AR queries. Gap: no listing, no reviews, portfolio 292 words.
4. Consideration, European buyer: wants a vetted Morocco vendor. Signal: EN query = Clutch only (rates $25-150/h, team size). Gap: no rates/team size/Clutch link; EN dev page thin.
5. Awareness, public-sector-confused searcher: Signal: ADD/Maroc Digital 2030 dominate "agence digitale Maroc". Gap: home does not disambiguate, no "agence privée" cue.

## SXO Gap Score: 66/100 (previous 62)
Page type 10/15 | Depth 10/15 (450-840 words, no FAQ/pricing) | UX 12/15 | Schema 8/15 (home rich Service/OfferCatalog; services Breadcrumb only) | Media 8/15 | Authority 7/15 (no reviews/directory evidence) | Freshness 7/10 -> sum 62; +4 for home metadata fix/home schema = 66.

## Persona scoring (R/C/T/A of 25)
| Persona | R | C | T | A | Total | Fix |
|---|---|---|---|---|---|---|
| Moroccan SME owner (FR) | 21 | 18 | 13 | 18 | 70 | Price-from + delay + FAQ on sites-internet; link home straight to it |
| Mobile app founder (FR) | 19 | 16 | 12 | 17 | 64 | Stack, budget bracket, MVP timeline, store-release process on applications-mobiles |
| European buyer (EN) | 14 | 14 | 12 | 16 | 56 | Expand EN development/websites: rates, time zone, GDPR, team; Clutch link |
| Agency comparer | 15 | 15 | 8 | 15 | 53 | Create Clutch/Sortlist profiles, testimonials, client logos, Review schema |
| Arabic-speaking SME | 15 | 14 | 11 | 15 | 55 | Arabic H1s with query terms, AR FAQ, AR proof |
| Searcher confused with ADD | 16 | 14 | 12 | 15 | 57 | Home hero line "agence privée, Marrakech" |
Weakest first: comparer, Arabic SME, European buyer.

## Findings (severity / evidence / fix / verify)
| # | Finding | Sev | Evidence | Fix | Verify |
|---|---|---|---|---|---|
| 1 | No third-party proof where SERP is directory-led | HIGH | Clutch/Sortlist/Kerix own 4 of 5 head queries; no reviews/listing/Review schema on site | Claim Clutch + Sortlist + Kerix profiles, add 3 client testimonials to home/portfolio, link profiles via sameAs | Profiles live; sameAs in Organization JSON-LD; testimonial visible on /fr |
| 2 | EN pages do not target "web development agency Morocco" | HIGH | /en/services/development 493 w, H1 "Development"; EN query is Clutch-only | H1 "Web development agency in Morocco"; 900+ words with rates, stack, time zone, GDPR, FAQ | crawl: word_count>=900, H1 contains keyword |
| 3 | No price/delay/FAQ on money pages | MEDIUM | SERP snippets quote MAD/EUR and weeks; sites-internet, applications-mobiles, e-commerce have none | Add "a partir de" range, delay, visible FAQ (then FAQPage schema) | Price and delay in first screen; Rich Results Test valid |
| 4 | Mobile and generic service H1s lack query terms | MEDIUM | H1 "Applications mobiles", "Développement", "Development", "Websites" vs title keyworded | H1 = "Développement d'application mobile au Maroc" etc. in FR/EN/AR | Crawl H1 contains keyword in each locale |
| 5 | Home does not link to money service pages | MEDIUM | Homepage hrefs: only /fr/services hub, no direct service links | Add direct links to sites-internet, applications-mobiles, applications-web-saas, e-commerce, referencement | Home outlinks include those URLs |
| 6 | Home ambiguous vs ADD public agency; no city | MEDIUM | "agence digitale Maroc" half ADD news; JSON-LD has Marrakech but no visible mention (0 Casablanca/Rabat/Marrakech in visible text) | Hero/subline "agence digitale privée, Marrakech et Europe"; footer address if real; GBP if office | Visible city text; Local pack check manually |
| 7 | Arabic pages need Arabic query vocabulary | MEDIUM | AR H1s e.g. "مواقع الإنترنت", "تطبيقات الهاتف"; query uses "تصميم مواقع وتطبيقات" | Align H1/title with searched terms; add AR FAQ | AR H1 contains موقع/تطبيقات + المغرب |
| 8 | Services/portfolio/contact schema thin | LOW | services BreadcrumbList only; portfolio/contact none | Service + ContactPage schema; CreativeWork on case studies | Rich Results Test |
| 9 | Previous home "communication" mismatch | RESOLVED | Titles/meta now "agence digitale" in 3 locales | none | done |

Cross-skill: /seo schema, /seo content (testimonials, E-E-A-T), /seo local (Marrakech/GBP), /seo page for EN development.

## Limitations
WebSearch snippets only: no true rank order, one region, no live PAA/AIO/features; percentages are estimates. Service pages assessed from crawl metadata (titles, H1, word counts), not full text. No GSC/CWV. Arabic SERP sampled once. Office/GBP existence unknown. Home rendered via cached raw HTML (no sandbox note; not re-rendered). Wireframes not requested.
