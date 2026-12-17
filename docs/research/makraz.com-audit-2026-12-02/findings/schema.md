# Schema audit: makraz.com (2026-12-02, 123 pages)

Score 74/100, unchanged vs 2026-11-23: none of that audit's recommendations were applied (src/lib/entities.ts still has `PERSON_SAME_AS = []`, Person still only on About).
Method: crawl-summary.json schema_types, live curl of sampled pages, source read (index.astro, a-propos.astro, blog/[slug].astro, seo/SEO.astro). No browser render (JSON-LD is server-rendered, so not needed).

## Detected (JSON-LD only; no Microdata/RDFa)
| Pages | Types |
|---|---|
| Home x3 | @graph: Organization+ProfessionalService (#organization), WebSite (#website) |
| About x3 | AboutPage + Person (#hamza-makraz) |
| Blog posts x18 | BlogPosting + BreadcrumbList; 9 also FAQPage |
| Services x72, Portfolio x12 | BreadcrumbList only |
| Blog/services/portfolio index, contact, legal x17 | none |

Validation: pass for syntax, https://schema.org context, absolute URLs, ISO dates, stable @ids across locales, logo.png 591x591 (OK, resolves the old logo-size TO CONFIRM), hamza-makraz.jpg 640x640. No deprecated types (no HowTo/SpecialAnnouncement).

## Findings
**S1 Medium: Person defined only on About.** Home Organization has `founder: {@id: PERSON_ID}` and posts reference it, but the node exists only on /a-propos.
Evidence: index.astro @graph has no Person; a-propos.astro defines it.
Fix: add `fixes/01-person-home-graph-node.jsonld` as a third @graph entry on home (use locale URL per language).
Verify: Rich Results/validator.schema.org on /fr shows Person with same @id; `curl -s https://makraz.com/fr | grep -c hamza-makraz` is 2+.

**S2 Low: BlogPosting duplicates the author and uses the generic image.** blog/[slug].astro:65 declares Person with jobTitle and a different url; `image` is /og-image.png for all posts.
Fix: `author: {'@id': PERSON_ID}` and `publisher: {'@id': ORG_ID}` (fixes/02); per-post image when available (TO CONFIRM).
Verify: the post JSON-LD has one author node with no jobTitle/url conflict.

**S3 Low: sameAs thin.** Org has only a share.google link, Person none (entities.ts:7-8). Add real LinkedIn/GitHub URLs only once confirmed; no fix file (unverified).
Verify: sameAs URLs return 200 and link back to the site/person.

**S4 Low: no CollectionPage/ContactPage** on blog index and contact. Fixes 03, 04 (fr URLs; replicate per locale). Optional, no rich result.
Verify: validator.schema.org parses, isPartOf resolves to #website.

**S5 Info: FAQPage on 9 posts.** Google retired FAQ rich results 2026-05-07; keep or drop, no SERP benefit, AI/GEO benefit unconfirmed. Do not add more.

**S6 Info: services** have BreadcrumbList only; a Service node is optional and needs verified descriptions (no prices).

**S7 Info: hardening.** `set:html={JSON.stringify(...)}` (SEO.astro, index, a-propos, blog) does not escape `<`. Safe with repo-authored content; replace with `.replace(/</g,'\\u003c')` if content ever becomes untrusted.
Verify: `grep -c '</script' ` inside a block stays 0 on pages containing `<` in text.

## TO CONFIRM (omitted from fixes)
LinkedIn/GitHub sameAs, postalCode/geo for Marrakech, opening hours, per-post images, Hamza's jobTitle per locale.

Fix files: /Users/hamza/Workspace/makraz.com/docs/research/makraz.com-audit-2026-12-02/fixes/01..04 (*.jsonld, fr URLs).
