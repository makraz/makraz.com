# SXO findings: makraz.com (2026-12-01)

SXO Gap Score is separate from SEO Health Score. Data: crawl-summary.json (123 pages, reused), homepage.html (reused), 5 WebSearch SERP lookups. No live Google PAA/AIO/SERP-feature access, no GSC data.

## Primary finding: positioning mismatch on home (HIGH)
- Evidence: /fr title "MAKRAZ — Agence de communication au Maroc", meta "Agence de communication au Maroc...". Body says "Agence digitale", leads with software/apps; communication is 1 of 4 pillars. SERP for dev/web queries rewards "web agency/dev company" pages, not communication agencies.
- Severity HIGH | Effort S | Surface: src home i18n title/description (FR; check EN/AR equivalents) | Verify: crawl title of /fr, /en, /ar contains "développement/création de site/applications"; GSC query mix shifts off "agence de communication".

## SERP consensus
Money keywords are dominated by directory/aggregator pages (Sortlist, Clutch, GoodFirms, Techbehemoths, Kerix, Avito) plus agency service pages and local-agency blog posts (Kolonell). Dominant type for "création site web Maroc agence": directory/listicle (~60% of 15 results) with agency service pages ~30%. For "application mobile Maroc agence": directory ~70%, agency ~20%, blog ~10%. SEO query: directory ~40%, blog/guide ~30%, classifieds ~15%, agency ~15%. Nearshore (EN): vendor guides/thought leadership + legal/news (Chambers, Pentalog, Hespress, CBI) ~ no pure service pages.
Confidence: medium (WebSearch snippets only, one location/lang, no real rank order). Implication: service pages are the right type to compete with agency pages but must also win trust via proof (reviews, listings) since directories take the top slots.

## SERP Features & Question Signals
| Feature | Status | Note |
|---|---|---|
| AI Overview | Not observable | Likely on informational/cost queries; llmrefs tracks "agence seo maroc" AI visibility |
| Featured snippet | Not observable | Cost/steps questions are candidates |
| PAA | Hidden in WebSearch | See fallback below |
| Video/Image | Not observable | |
| Local pack | Likely for "agence ... Casablanca/Rabat/Marrakech/Agadir" | City-qualified results seen (Technopark, Tanger, Agadir). MAKRAZ has no city LocalBusiness signal |
| Discussions/Forums | Avito classifieds, G2 discuss seen | Low |
| Related searches | Not observable | City + price variants implied |

Question-mining fallback (live Google PAA box hidden in WebSearch), derived from result snippets/titles:
- Combien coûte un MVP d'application mobile avec back-office au Maroc (Kolonell: 250 000-600 000 MAD HT)?
- Quel budget SEO mensuel au Maroc (4 000-20 000 MAD)? Contenu arabe en option?
- Quelles questions poser avant de signer avec une agence SEO (propriété, langue, accès, reporting)?
- Quelle agence mobile: React Native vs Flutter? Délais (1-2 mois no-code; 2-4 semaines site vitrine, 30 j support)?
- Why Morocco for nearshore? Cost vs Eastern Europe, time zone, GDPR/data adequacy, engineering talent pool.

## Page-by-page type match
| Page | Target type | SERP type | Mismatch | Key evidence |
|---|---|---|---|---|
| /fr (home) | Agency home | Directory + agency | MEDIUM | Title says "communication"; H1 "Construire, moderniser, faire grandir." is generic, no keyword; schema Organization/ProfessionalService/WebSite OK; 556 words |
| /fr/services/sites-internet | Service page | Directory + service pages | ALIGNED-MEDIUM | Title/H1 match query; 795 words; no pricing/timeline/FAQ visible in meta; only BreadcrumbList schema |
| /fr/services/applications-mobiles | Service page | Directory | MEDIUM | 725 words; competitors state stack (React Native/Flutter), delay, budget; H1 "Applications mobiles" lacks "Maroc" (title has it) |
| /fr/services/referencement-naturel-seo | Service page | Blog/guide + directory | MEDIUM | SERP rewards pricing/question content (budget ranges, questions to ask); page has 702 words, no price signal |
| /en/services/development | Service page | Vendor nearshore guides / directories | HIGH for nearshore intent | H1 "Development" only; 493 words (thinnest); no nearshore/Europe/time zone/GDPR angle; title targets "in Morocco" not "for European teams" |
| /fr/portfolio | Portfolio | Case-study/ directory profiles | MEDIUM | 292 words, no schema, meta 83 chars; reviews/ratings absent while SERP is review-driven (Clutch/Sortlist) |
| /fr/contact | Contact/conversion | n/a | ALIGNED | Free discovery call, 24 h reply, WhatsApp; no ContactPage/LocalBusiness schema, no address/city |

## User stories (signal -> story)
1. Awareness, Moroccan SME owner: "As an SME owner I want to know what a site costs and how long it takes so I can budget." Signal: SERP snippets quote delays (2-4 weeks, 1-2 months) and MAD budgets. Gap: service pages show no price range/timeline in meta/H1.
2. Consideration, European startup founder: "I want proof that a Morocco team works in my time zone with GDPR-safe contracts." Signal: nearshore results (Chambers, Pentalog, Hespress) emphasise time zone, cost vs Eastern Europe, data adequacy. Gap: /en/services/development 493 words, no such content.
3. Decision, buyer comparing agencies: "I want reviews, named clients and a shortlist-ready profile." Signal: top results are Clutch/Sortlist/GoodFirms listings. Gap: no listing profiles evidenced, no Review schema, portfolio thin.
4. Consideration, Arabic-speaking clinic: "I want an Arabic site and booking, from someone who has done health projects." Signal: Kolonell notes Arabic content billed extra; portfolio mentions santé (Aya cabinet). Gap: AR pages exist (/ar) but AR service targeting/ SERP not validated; no clinic-specific landing page.

## SXO Gap Score (home + service pages, average): 62/100
Page type 10/15 (home title misaligned) | Depth 9/15 (500-800 words, no FAQ/pricing) | UX 11/15 (clear CTAs, skip link, WhatsApp) | Schema 7/15 (service pages Breadcrumb only; contact/portfolio none) | Media 8/15 (3-8 imgs, 1 missing alt on every key page, no video) | Authority 7/15 (no reviews, no directory presence evidenced) | Freshness 7/10 (blog active; no dates on services).

## Persona scoring (Relevance/Clarity/Trust/Action, 25 each)
| Persona | R | C | T | A | Total | Fix |
|---|---|---|---|---|---|---|
| Moroccan SME owner (FR) | 20 | 17 | 13 | 18 | 68 | Add price-from, timeline, FAQ to sites-internet; WhatsApp CTA above fold |
| European startup founder (EN) | 14 | 14 | 12 | 16 | 56 | Expand /en development: nearshore, time zone, contracts, GDPR, team bios, rates |
| Agency comparer | 15 | 15 | 8 | 15 | 53 | Reviews, Clutch/Sortlist profiles, Review/Organization schema, client logos |
| Arabic-speaking clinic | 14 | 13 | 11 | 14 | 52 | Health vertical landing page in AR, local number/city, localized proof |
| SEO buyer (FR) | 18 | 16 | 11 | 16 | 61 | Budget ranges, deliverables, sample audit, "questions before signing" section |
Weakest first: Arabic clinic, agency comparer, founder.

## Recommendations
| # | Finding | Evidence | Sev | Effort | Surface | Verify |
|---|---|---|---|---|---|---|
| 1 | Home title/meta say "communication" | /fr title, meta | HIGH | S | home metadata in all 3 locales | Title contains web/app dev keywords |
| 2 | /en/services/development lacks nearshore intent | 493 words, H1 "Development" | HIGH | M | EN service page | >=900 words; sections on time zone, GDPR, pricing model, FAQ |
| 3 | Service pages lack Service/FAQPage-ready content and schema | Only BreadcrumbList | MEDIUM | M | service templates | Rich Results Test passes Service + FAQ (FAQ only if visible Q&A) |
| 4 | No price/timeline signals | SERP snippets cite MAD ranges and delays | MEDIUM | S | sites-internet, apps, SEO pages | "à partir de ... MAD", delay visible in first screen |
| 5 | Weak proof vs review-driven SERP | portfolio 292 words, no schema | MEDIUM | M | portfolio, home | Testimonials, outcomes, CreativeWork/Review schema; Clutch/Sortlist listing created |
| 6 | Contact/portfolio no schema; no city | schema_types [] | LOW | S | contact, portfolio | ContactPage + LocalBusiness/address if a physical office exists |
| 7 | Missing alt on 1 image per key page; H1s generic ("Development", "Applications mobiles") | crawl images_missing_alt=1 | LOW | S | service/portfolio templates | images_missing_alt=0; H1 includes keyword |
| 8 | Arabic/clinic vertical landing page not present | portfolio Aya (health) | MEDIUM | M | /ar + /fr new page | New indexed page; hreflang valid |

Cross-skill: /seo schema (Service, FAQ, ContactPage), /seo content (E-E-A-T, reviews), /seo local (city/GBP if office), /seo page for thin EN dev page.

## Limitations
No live Google SERP, PAA, AIO, or rank data; WebSearch gives snippets in unlisted order, one region. Directory/page-type percentages are estimates. No GSC/analytics, no Core Web Vitals, no rendering-based above-the-fold check (reused cached raw HTML for home only; service pages assessed from crawl-summary metadata, not full text). Arabic SERPs not queried. Unknown whether a physical Moroccan office exists (affects local recommendations). Wireframes not requested. Competitor figures (MAD ranges) come from vendor blogs.

Generate a PDF report? Use /seo google report
