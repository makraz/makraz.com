# Content quality findings: makraz.com (2026-12-01)

Scores: **Content Quality 71/100**, **On-Page SEO 84/100**. Inputs: crawl-summary.json (123 pages, 200 everywhere), src/content, src/i18n.

## Deterministic metrics
- metadata_template.py (123 pages): site_risk **low**, templated_ratio **0.0**, no shared CTA phrases, no duplicate titles or descriptions. 4 low flags `brand_suffix_in_description` (ar/about is real; the legal-notice ones name the legal entity MAKRAZ SARLAU and are false positives).
- content_quality.py on 9 sampled sources: filler 0, AI-pattern 0, overall 69-80. Flags: `low-density` on service/case-study text (density 0.06-0.10), `thin-content` on design.en (307 w) and choisir-agence.en (257 w). Advisory only, not an AI verdict.
- Titles: the prior audit's title-suffix finding is **already fixed** (suffix is now " — MAKRAZ"; max title 69 chars, 12 titles over 60, 0 over 70). Descriptions 58-158 chars; 5 AR descriptions under 70.

## Findings (evidence | severity | effort | surface | verify)
1. **F1 French descriptor contradicts the other locales and the content.** FR home title/desc/footer say "Agence de communication" (fr.json seo.home_title, common.footer_about); EN/AR say "Digital agency"; mycard and legal say "agence digitale"; hero copy and services pitch software engineering. Mixed signal for query targeting and entity understanding. | High | Small (3 keys) | fr.json | Same descriptor in home title, desc, footer, schema across fr/en/ar. Recommendation: drop "communication" as primary descriptor; "Studio d'ingénierie logicielle / agence digitale". Owner decision open.
2. **F2 Trust proof is anonymous.** Home testimonials are attributed to "Client e-commerce — Europe", "Fondateur SaaS — Maroc", "Direction PME — Europe" (home.tm*_a); case studies contain no measured outcomes, quotes or named contacts; About says "réseau de développeurs certifiés" with no names or certifications. Weak Experience/Authoritativeness. | High | Medium (needs client approval) | home, case-studies, about | Each testimonial has a named, consenting source or is removed; at least one verifiable outcome per case study. Anything not supplied: TO CONFIRM.
3. **F3 Thin pillar/hub pages.** Crawl <300 w: portfolio, blog hub, contact, legal (hubs, acceptable); real thin: blog "MVP" article (FR 295 w, AR 221, EN 257), design.en 307 w, communication/design pillars 371-488 w versus 700-840 for peers, and those pillars have only 2 inlinks. Floors: service 800 (none reach it in FR; 14 of 24 are 600-800), blog 1,500 (3 of 6 articles at 300-460 w). | Medium | Medium | services, blog | Word counts and inlinks re-crawled.
4. **F4 FR blog slug mismatch.** `/fr/blog/choisir-agence` serves the MVP / technical-debt article (title "MVP : lancer vite…"); slug suggests "choosing an agency". EN/AR slugs are translated and correct. | Medium | Small (slug + 301) | content/blog/choisir-agence.fr.md | Slug matches topic; old URL 301s; hreflang reciprocal.
5. **F5 Author/E-E-A-T depth.** Author is "Hamza Makraz, Fondateur, ingénieur logiciel" on every article; About bio is 2 sentences, no named past employers, projects or credentials ("dix ans" stated, TO CONFIRM how evidenced). Technical articles (ddev-claude, kiri-vs-orbstack, claude-code-skills, 1,300-1,900 w, density 0.3) show genuine first-hand experience and are the strongest assets; the commercial pages lack it. | Medium | Small | about, articles | Bio lists verifiable facts; Person schema sameAs present.
6. **F6 Near-duplicate structure across services.** Every service uses the same template (problem, included, how, engagement, FAQ) with short generic leads; repetition scores low (2-6) so not copy-paste, but repeated one-word H1s ("Design", "Communication", "E-commerce", "DevOps & Cloud") are identical in FR and EN (crawl duplicate_h1s) and carry no keyword. | Low-Medium | Small | service H1s | H1 includes the service descriptor in each language.
7. **F7 Cross-locale parity.** FR/EN/AR content is translated, not duplicated verbatim; AR is shorter on 6 pages (about 275 vs 359 FR, blog hub, MVP 221). AR descriptions 58-74 chars on 8 pages. | Low | Small | AR | Native review (TO CONFIRM).
8. **F8 Freshness.** Only one article carries `updated` (2026-11-22); case studies and services have no date. Blog dates 2026-07 to 2026-11. | Low | Small | templates | dateModified in schema.
9. **F9 Voice inconsistency.** Articles mix "je/j'" (claude-code-skills) and "nous/we" (ddev-claude); site elsewhere uses "nous". Not a ranking issue; affects trust and identity. | Low | Small | blog | Editorial pass.
10. **F10 Single-word and generic hub titles are fine; descriptions 1 and 2 are good.** No templated or bulk-generated metadata found. (Positive.)

## Cross-page fact consistency (`fact_contradictions`)
- Descriptor: "Agence de communication" (FR home/footer) vs "Digital agency" (EN/AR) vs "Agence digitale" (mycard/legal). Contradiction (F1).
- Address consistent everywhere: Centre d'affaires Itrane, Bureau B52, 5e étage, Bab Doukkala, Marrakech (footer, contact, legal, mycard). RC 111683 on legal only. Keep as is.
- "Dix ans / plus de dix ans / ten years": consistent across home, services, about, SEO titles. Evidence not on site (TO CONFIRM).
- "Réponse sous 24 h": consistent in contact and descriptions; legal says 30 days for data requests (different scope, OK).
- Blog states 6 articles per locale; a prior audit counted 21 blog URLs (3 locales x 6 + hubs) vs 123 total: consistent.
- Prior audit statement "slugs identical across languages" is obsolete (slugs now translated).

## AI citation readiness: 62/100
Strengths: clear definitions in lead paragraphs, FAQ blocks on services, benchmark data in articles. Gaps: no quantified outcomes, anonymous testimonials, thin author bio, no dates on commercial pages.

## E-E-A-T (internal model)
Experience 62, Expertise 74, Authoritativeness 50, Trustworthiness 72 -> weighted ~66.

## Metadata
Candidate rows: /Users/hamza/Workspace/makraz.com/docs/research/makraz.com-audit/fixes/04-titles-and-descriptions.csv (8 rows; AR text needs native review; FR home row pending F1 decision).
