# Schema audit: makraz.com (123 pages crawled, 3 locales)

Score: 74/100

## Detected (JSON-LD only, no Microdata/RDFa)
| Page type | Pages | Types |
|---|---|---|
| Home (fr/en/ar) | 3 | @graph: Organization+ProfessionalService (#organization), WebSite (#website) |
| About (a-propos / about) | 3 | AboutPage + nested Person (#hamza-makraz, with photo) |
| Articles | 18 | BlogPosting + BreadcrumbList; 9 also FAQPage (3 posts x 3 locales, not 3 pages) |
| Services | 72 | BreadcrumbList only |
| Case studies | 12 | BreadcrumbList only |
| Blog index, services index, portfolio index, contact, legal | 17 | none |

## Validation
- Syntax, https://schema.org context, absolute URLs, ISO dates: pass.
- Organization: pass. Has name, url, logo, address, contactPoint. Recommended gaps: postalCode, sameAs (only a share.google link), geo.
- WebSite: pass; Organization referenced by @id.
- BlogPosting: pass. Recommended gaps: image is the generic og-image.png for every post, author Person redeclared with different properties than #hamza-makraz (jobTitle added, no photo). Harmless but duplicates the entity.
- BreadcrumbList: pass.
- @id consistency: ORG_ID and PERSON_ID are identical across locales (good). Issue: the Person node is only defined on About and Org only on home, so the founder reference on home and author on posts resolve only if a consumer reads those other URLs. Person.url and author.url are locale-specific, so the same @id has three different url values (minor).
- FAQPage (Info): Google retired FAQ rich results on 2026-05-07; no SERP benefit, AI/GEO benefit unconfirmed. Keep or drop, no urgency.

## Missing opportunities
1. Define Person on home as well (fix 01).
2. CollectionPage for blog index (fix 02) and ContactPage (fix 03): low value, optional.
3. Service pages: no Service node. Optional, no rich result; only add with verified descriptions (no prices).
4. Case studies: could use WebPage/CreativeWork about the project; optional.
5. sameAs for Organization and Person: LinkedIn/GitHub.
6. Per-post image instead of the shared og-image.

## TO CONFIRM (omitted from fixes)
- LinkedIn, GitHub and other profile URLs for sameAs (Org and Person)
- postalCode and geo coordinates for the Marrakech address
- opening hours
- logo.png dimensions (Google wants a square-ish, at least 112px logo)
- per-post images
- Hamza's jobTitle in each locale (comes from i18n; fixes use none)

## Implementation
Fixes in fixes/*.jsonld use the fr locale URLs; replicate per locale in src (src/pages/[lang]/index.astro, blog/index, contact). Sandbox: no render was performed, source and crawl-summary only.
