# Cluster / Keyword Gap Findings (Audit Mode, 2026-12-02)

Method: 10 WebSearch queries, no GSC/DataForSEO, no autocomplete (no consent). search_volume, difficulty_score, current_position = null everywhere. est_difficulty is qualitative from SERP composition. WebSearch hides live PAA; questions are question-mining fallback (data_source: question_mining_fallback). Search summaries are untrusted and model-generated; MAD figures come from vendor blogs (mostly Kolonell) and are unverified. Reused raw/keyword-discovery.json (all on-site n-grams: its top terms are "au maroc", "claude code", "kiri vs orbstack"; none is a buyer query, which confirms the off-ICP skew of the blog) and raw/crawl-summary.json (123 pages, 0 errors).

## Delta vs previous audit (audit/findings/cluster.md)
- Unchanged: still 6 posts, 0 cost/pricing pages, 0 city pages, no third-party review profiles. None of the 8 previously recommended new spokes exists.
- Still open: FR slug `choisir-agence` holds the MVP post ("MVP : lancer vite sans dette technique"); the real "choisir une agence" topic is unserved and the slug is mismatched.
- Worse: 3 of 6 posts (claude-code-skills, ddev-claude, kiri-vs-orbstack, all Nov 2026 or Sep) are developer-tool posts. The two newest posts are both off-ICP, so the freshest signal on /blog is not for startups/SMEs.
- Fixed since last audit (per git log): short titles, headings, linked schema, footer and service-page links to blog, translated EN/AR slugs with 301s. Keyword targets below use these translated slugs only where I verified them; verify EN/AR URLs before shipping.
- Dropped: "audit technique 30/60/90" and "site vitrine ou plateforme" rows (low value); added Arabic COD/e-commerce and CMI rows.

## Keyword Opportunity Table (volume/difficulty/position = null)

| keyword | cluster | intent | est_difficulty | opportunity | serp_features (observed) | recommended_action | target_url |
|---|---|---|---|---|---|---|---|
| prix création site web Maroc | websites | commercial | high (Kolonell dozens of MAD pages) | high | blog guides, directories | Publish MAD ranges guide, FR first | NEW /fr/blog/prix-site-web-maroc |
| création site vitrine PME Maroc | websites | commercial | high | medium | Sortlist/Clutch listings | Add range, timeline, FAQ and FAQPage schema | /fr/services/sites-internet |
| agence web Maroc | agency | commercial | high (directories dominate) | low | Clutch, Sortlist, GoodFirms | Do not chase head term; get profiles on those directories | /fr |
| comment choisir une agence web Maroc | agency | commercial | medium | high | vendor guides, FR generic guides | Checklist guide; fix choisir-agence slug | NEW /fr/blog/choisir-agence-web-maroc |
| création boutique en ligne Maroc | e-commerce | commercial | medium-high | medium | blog, Hostinger/Shopify | Add CMI, COD, carriers section | /fr/services/e-commerce |
| intégration paiement CMI site e-commerce | e-commerce | informational/commercial | medium (Kolonell only) | high | blog | Technical CMI + COD guide | NEW /fr/blog/paiement-cmi-cod-maroc |
| paiement à la livraison Maroc e-commerce | e-commerce | informational | medium | medium | news (Le360, Challenge) | Fold into CMI/COD guide, return-rate angle | NEW /fr/blog/paiement-cmi-cod-maroc |
| prix boutique en ligne Maroc | e-commerce | commercial | medium | high | blog | Cost guide, Shopify vs custom | NEW /fr/blog/prix-boutique-en-ligne-maroc |
| développement application mobile Maroc | mobile | commercial | high | medium | Sortlist, Clutch app-dev lists | Add stack (RN/Flutter/native), proof, FAQ | /fr/services/applications-mobiles |
| prix application mobile Maroc | mobile | commercial | medium (no MAD source found) | high | freelance marketplaces only | Cost guide with MVP and back-office | NEW /fr/blog/prix-application-mobile-maroc |
| développement MVP startup Maroc | mvp | commercial | medium | high | few Moroccan results | Strengthen service page, link the existing MVP post | /fr/services/mvp-lancement-rapide |
| financement MVP Innov Invest Tech Start | mvp | informational | low | high | news (Telquel, Medias24, AllAfrica) | Guide: Tamwilcom Tech Start up to 400k MAD (unverified; confirm on Tamwilcom) | NEW /fr/blog/financer-mvp-innov-invest |
| développement SaaS sur mesure Maroc | web-apps | commercial | medium | high | none specific | Optimise SaaS page, multi-tenant/billing proof | /fr/services/applications-web-saas |
| CTO à temps partagé Maroc | leadership | commercial | low (no Moroccan provider surfaced) | high | Malt FR profiles, thectoclub | Own the term; rate model, when-to-hire guide | /fr/services/cto-a-la-demande |
| fractional CTO Morocco | leadership | commercial | low | high | US/EU providers | EN page: Morocco/nearshore angle | /en/services/fractional-cto (verify slug) |
| software development company Morocco nearshore | web-apps | commercial | high | medium | Clutch, Kolonell EN nearshore guide | EN landing for EU buyers | /en/services/development |
| agence SEO Maroc | seo | commercial | high | low-medium | Sortlist, GoodFirms, llmrefs | Skip head term; target multilingual SEO niche | /fr/services/referencement-naturel-seo |
| SEO multilingue Maroc français arabe | seo | informational/commercial | low | high | none dominant | Promote existing post; link from SEO page; add AR depth | /fr/blog/seo-multilingue-maroc |
| coût site arabe supplément langue | seo/agency | informational | low | medium | one Kolonell mention (20-35%) | Add trilingual pricing note to price guide | NEW /fr/blog/prix-site-web-maroc |
| تصميم موقع إلكتروني المغرب سعر | websites | commercial | low-medium (Avito ads, Khamsat) | high | marketplace ads | Native AR pricing/FAQ | /ar/services/websites (verify slug) |
| متجر إلكتروني المغرب الدفع عند الاستلام | e-commerce | commercial | low-medium | high | Avito ads | Native AR e-commerce page section | /ar/services/e-commerce (verify slug) |
| تطوير تطبيقات المغرب | mobile | commercial | low-medium | medium | Clutch, freelancers | Native AR copy, proof | /ar/services/mobile-apps (verify slug) |
| maintenance / reprise application existante Maroc | maintenance | commercial | low | medium | none found | Rescue/takeover case and checklist | /fr/services/maintenance-optimisation |

## PAA / Questions (data_source: question_mining_fallback; no live_serp_paa)

| question | source_type | intent | funnel | answered_on_site | target_url | serp_format |
|---|---|---|---|---|---|---|
| Combien coûte un site web au Maroc ? | inferred_question | commercial | consideration | no | NEW prix-site-web-maroc | guide + table |
| Combien coûte une boutique en ligne avec CMI ? | inferred_question | commercial | consideration | no | NEW prix-boutique-en-ligne-maroc | guide + table |
| Faut-il garder le paiement à la livraison (COD) ? | autocomplete_or_forum (news titles) | informational | consideration | no | NEW paiement-cmi-cod-maroc | article/FAQ |
| Combien coûte une application mobile au Maroc ? | inferred_question | commercial | consideration | no | NEW prix-application-mobile-maroc | guide |
| Combien de temps pour un MVP ? | inferred_question | commercial | consideration | partial | /fr/services/mvp-lancement-rapide | FAQ |
| Comment choisir une agence web au Maroc ? | inferred_question | commercial | consideration | no | NEW choisir-agence-web-maroc | checklist |
| Pourquoi l'arabe ajoute-t-il au coût d'un site ? | inferred_question | informational | consideration | partial | seo-multilingue-maroc | FAQ |
| Qui garde le nom de domaine et le code source ? | inferred_question | commercial | decision | no | /fr/contact + services FAQ | FAQ |
| Un CTO à temps partagé, quand et combien ? | inferred_question | informational | awareness | partial | /fr/services/cto-a-la-demande | guide |
| Innov Invest peut-il financer mon MVP ? | autocomplete_or_forum | informational | consideration | no | NEW financer-mvp-innov-invest | guide |
| Shopify, WooCommerce ou sur mesure au Maroc ? | inferred_question | commercial | consideration | no | NEW prix-boutique-en-ligne-maroc | comparison |
| Comment être trouvé en français, arabe et anglais ? | inferred_question | informational | awareness | yes | /fr/blog/seo-multilingue-maroc | article |

## Competitor Snapshot
selection_method: recurring organic hits across the 10 queries (vendor blogs on cost queries, directory-listed Moroccan agencies). Not fetched; directory data is self-declared.

| dimension | Kolonell (Casablanca) | Digital Nova (Casablanca; top Clutch web dev, 5.0 / 17 reviews) | Technopek (Agadir/Casablanca; Sortlist) | MAKRAZ |
|---|---|---|---|---|
| landing/content depth | dozens of city x niche MAD guides, FR+EN, ~9-11 min reads | custom web/app services | vitrine, e-commerce, mobile, SEO, "140+ projects" claimed | ~20 services x3 langs, 6 posts, 3 off-ICP |
| pricing clarity | explicit MAD ranges and monthly run costs | not shown in results | e-commerce "from 1,000 EUR" on Sortlist | none |
| proof | not observed in results | Clutch reviews | Sortlist profile | 4 case studies, no third-party reviews |
| schema/assets | n/a (not assessed) | n/a | n/a | see schema findings; no cost calculator |
| arabic | FR/EN focus | n/a | n/a | native AR pages exist, AR blog is a translation of the same 6 posts |

Takeaway: Kolonell owns programmatic cost/CMI long-tail; do not copy it. Differentiate on engineering proof, trilingual delivery, startup/MVP and fractional CTO (no Moroccan provider surfaced).

## Content Gap Matrix

| topic | gap_type | funnel_stage | why_it_matters | recommended_format | priority | effort |
|---|---|---|---|---|---|---|
| Website cost in MAD (incl. AR surcharge) | pricing | consideration | highest-intent query; competitor owns it; MAKRAZ publishes no price | guide + table, FR then EN/AR | high | medium |
| E-commerce: CMI + COD + carriers + cost | commercial/local | consideration | local differentiator; only Kolonell covers it | 2 guides (cost, payments) | high | medium |
| Mobile app and MVP/SaaS cost in MAD | pricing | consideration | core offer; no MAD source found, so possible first mover | 1 guide each or combined hub | high | medium |
| Fractional CTO Morocco | uncontested | awareness | no Moroccan provider surfaced | pillar guide + page tuning | high | low |
| How to choose an agency (+ fix slug) | comparison | consideration | evaluation stage; slug mismatch | checklist | medium | low |
| Funding MVP with Innov Invest / Tech Start | startup informational | consideration | removes budget objection | guide (verify eligibility on Tamwilcom) | medium | medium |
| Third-party proof (Clutch, Sortlist, Google) | trust | decision | all competitors surface via directories | create profiles, collect reviews | medium | low |
| Native Arabic commercial content | language | consideration | AR queries show only ads/marketplaces | native AR guides, not translations | medium | high |
| Dev-tool posts repositioned | structure | n/a | 3/6 posts off-ICP dilute topical focus | keep under a /blog "Ingénierie" tag, stop adding | low | low |

## Hub/Spoke Recommendations
Blog signal: 6 posts x 3 languages (seo-multilingue-maroc, vitrine-ou-plateforme, MVP post at slug choisir-agence, claude-code-skills, ddev-claude, kiri-vs-orbstack). Use service pages as hubs; blog posts as spokes. Total: 3 clusters of 3-4 spokes, within the 2-5 / 2-4 limits. Spokes (1200-1800 words) are coverage floors, not ranking targets. SERP overlap not pairwise-measured in Audit Mode; groupings are by intent and service.

1. Hub /fr/services/sites-internet: prix-site-web-maroc (new), choisir-agence-web-maroc (new), vitrine-ou-plateforme (exists), seo-multilingue-maroc (exists).
2. Hub /fr/services/e-commerce: prix-boutique-en-ligne-maroc (new), paiement-cmi-cod-maroc (new), shopify-vs-sur-mesure (new, optional, fold into cost guide if thin).
3. Hub /fr/services/mvp-lancement-rapide: MVP sans dette technique (exists; rename slug to mvp-sans-dette-technique with 301), prix-application-mobile-maroc (new), financer-mvp-innov-invest (new), cross-link to cto-a-la-demande and equipe-produit-dediee.
4. Dev-tools (claude-code-skills, ddev-claude, kiri-vs-orbstack): small internal cluster, cross-linked, linked from cto-a-la-demande and audit-ingenierie only as engineering proof; no links from commercial hubs.

Linking rules: each spoke links up to its hub and the hub links down (bidirectional); each spoke needs at least 3 incoming links (hub, one sibling, one other service or the blog index); cross-link price guides to each other. Mirror all in EN and AR with native, not translated, AR copy where intent differs.

## Cannibalization / structure
- choisir-agence slug/title mismatch (still open).
- discovery tool flags "au maroc" across 10 FR pages in h1/title; fine as a modifier, but not a target by itself.
- services development vs applications-web-saas vs sites-internet vs applications-mobiles overlap on "développement sur mesure"; keep development as umbrella, differentiate H1s.
- design vs ux-ui-design and direction-technique vs cto-a-la-demande: near-duplicate intent; differentiate or consolidate.
- Several EN/FR service H1s are identical across languages (crawl duplicate_h1s: Design, E-commerce, DevOps & Cloud, Communication); harmless across hreflang but wasteful for brand-term uniqueness.
