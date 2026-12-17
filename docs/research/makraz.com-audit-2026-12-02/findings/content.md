# Content quality findings: makraz.com (2026-12-02)

Scores: **Content Quality 74/100** (prior 71), **On-Page SEO 86/100** (prior 84). Inputs: raw/crawl-summary.json (123 pages, all 200), src/i18n, src/content. Compared with docs/research/makraz.com-audit/findings/content.md.

## Deterministic metrics (advisory, not an AI verdict)
- metadata_template.py, 123 pages: site_risk **low**, templated_ratio **0.0**, no shared CTA, 0 duplicate titles/descriptions. 4 low flags `brand_suffix_in_description` (ar/about; 3 legal pages naming MAKRAZ SARLAU, false positives).
- content_quality.py on 5 FR sources: filler 0 everywhere. Density: design 0.065 and sites-internet 0.018 (`low-density`); palmarena 0.289, ddev-claude 0.268, choisir-agence 0.258 (`thin-content`, 295 w).
- Titles: 12 over 60 chars (max 69), 0 over 70. Descriptions: 15 under 80 chars (12 AR services/portfolio, 59-76), none over 160.
- images_missing_alt = 1 on 110+ pages is the decorative `alt=""` in CtaBand.astro:11 (correct for decorative). Not a finding.

## Status against the previous audit
| Prior | Status |
|---|---|
| F1 FR descriptor "Agence de communication" | **Fixed.** FR home title/desc now "Agence digitale au Maroc"; grep for "agence de communication" in src is empty. |
| F2 anonymous testimonials / no outcomes | **Persists** (N1) |
| F3 thin pages | **Persists** (N3, partly new counts) |
| F4 FR slug `choisir-agence` serves MVP article | **Persists** (N4) |
| F5 author depth | **Persists** (N5) |
| F6 one-word duplicate H1s FR/EN | **Persists** (N6) |
| F7 AR parity / short AR descriptions | **Persists** (N7) |
| F8 freshness | **Persists** (N8), one improvement: sitemap lastmod now follows git history (commit 178ba03) |
| F9 je/nous voice | Not re-checked, assume persists, Low |
| Title suffix, case-study pitch | Fixed earlier; case studies now pitch client outcomes (22d67ea) and Palmarena was added with a real, specific narrative (new asset) |

## Findings (severity | evidence | fix | verify)
**N1 Trust proof still anonymous. High.** `home.tm1_a/tm2_a/tm3_a` in src/i18n/fr.json:64-68 ("Client e-commerce — Europe", "Fondateur SaaS — Maroc", "Direction PME — Europe"); the 4 case studies contain zero figures (no %, ms, counts; grep over src/content/case-studies/*.fr.md = 0). Fix: named, consenting attribution (or delete the quotes), and one verifiable result per case study (e.g. load time, bookings via WhatsApp, launch date). Supplied by client, otherwise TO CONFIRM. Verify: each testimonial has name+company+link; each case study has a number with its source.

**N2 Unevidenced credentials. High/Medium.** fr.json:82,170,173,282-283: "dix ans d'ingénierie en Europe et au Moyen-Orient", "réseau de développeurs certifiés". No named employers, projects, certifications or profile links on the page. Fix: add 3-4 verifiable facts to `about.t_bio` (roles, years, stack, certifications by name) and either name or drop "certifiés". Verify: every claim on About traceable to a public profile (sameAs in Person schema).

**N3 Thin pages vs topical floors. Medium.** Crawl: FR services 407-841 w, none at 800+ except applications-web-saas (841); under 500: design 407 (EN 371, AR 332, 2 inlinks), communication 488 (AR 404, 2 inlinks), direction-technique 469 (2 inlinks); about 358 FR / 307 EN / 275 AR; blog choisir-agence 295 FR, MVP 257 EN, 221 AR, website-or-platform 359-398, multilingual-seo AR 396. Density 0.018 on sites-internet means the copy is mostly generic bullets. Hubs (portfolio, blog, contact, legal, 217-302 w) are fine. Fix: expand design, communication, direction-technique and the MVP article with concrete process, deliverables, pricing ranges and one example each; link them from related services (2 inlinks only). Verify: re-crawl word_count and inlinks.

**N4 FR blog slug mismatch. Medium (small effort).** src/content/blog/choisir-agence.fr.md has `slug: choisir-agence` but title "MVP : lancer vite sans accumuler de dette technique"; EN/AR slugs are `mvp-without-technical-debt`. Fix: set FR slug to `mvp-sans-dette-technique`, add a 301 from the old URL, update sitemap/hreflang. Also rename the file; tag the FR/EN/AR trio. Verify: old URL 301s, hreflang reciprocal, crawl shows slug matches topic.

**N5 Author/E-E-A-T depth. Medium.** Same one-line byline "Fondateur, MAKRAZ — ingénieur logiciel" on every article; About bio 2 sentences. The technical posts (ddev-claude, kiri-vs-orbstack, claude-code-skills, density ~0.27) carry real first-hand experience and are the strongest asset; commercial pages lack it. Fix: author box linking to About with 2-3 verifiable facts; link the technical posts from the services they support. Verify: author box present, Person schema sameAs.

**N6 Generic one-word H1s, identical FR/EN. Low-Medium.** crawl duplicate_h1s: "Communication", "Design", "E-commerce", "DevOps & Cloud", "Maintenance & optimisation", "UX / UI design" (FR=EN); portfolio H1s (client names) are identical across 3 locales, which is fine. Fix: add the descriptor to the H1 or an eyebrow in the H1 ("Design de marque et d'interfaces pour sites et applications"). Verify: no duplicate H1 between fr and en on services.

**N7 AR parity. Low.** AR shorter on about (275 vs 358), blog hub, MVP (221 vs 295); 12 AR service/portfolio descriptions are 58-76 chars (e.g. ar/services/design 59, maintenance-optimisation 58, technical-leadership 59). Fix: lengthen to 110-155 chars with native review (TO CONFIRM). Verify: desc_len in crawl.

**N8 Freshness signals. Low.** Only ddev-claude has `updated` (2026-11-22); services and case studies carry no visible date; schema dateModified exists only on articles (blog/[slug].astro:62). Fix: show "Mis à jour" on service pages via git date and output dateModified in Service/WebPage schema. Verify: dateModified in JSON-LD.

**N9 Metadata is clean. Positive.** No templated or bulk metadata, unique titles/descriptions, specific benefit-led copy. Only polish: fr/a-propos desc 76 chars, en/portfolio/phpmorocco 78, farblieferant EN/AR 73-74.

## Cross-page fact consistency (`fact_contradictions`)
- Descriptor: **no contradiction now**. "agence digitale / digital agency / وكالة رقمية" in all three home titles and descriptions. Fixed.
- "Dix ans": consistent (home, services, about, SEO). Evidence not on site (N2).
- Address (Bab Doukkala, Marrakech) consistent in prior audit; not re-diffed in this pass, TO CONFIRM against the corpus.
- No price, tool-count or date contradictions found in the sampled pages.

## AI citation readiness: 64/100 (prior 62)
Strengths: FAQ schema on 9 articles/pages, definitional lead paragraphs, specific Palmarena narrative, per-locale markdown copies and llms.txt. Gaps: no quantified outcomes, anonymous testimonials, thin bio, undated service pages.

## E-E-A-T (internal model)
Experience 64, Expertise 74, Authoritativeness 50, Trustworthiness 72 -> weighted ~67.

## Metadata
Candidate rows: fixes/04-titles-and-descriptions.csv (AR rows need native review).
