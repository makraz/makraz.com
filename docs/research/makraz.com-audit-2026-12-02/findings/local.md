# Local SEO findings: makraz.com (2026-12-02)

Score: 57/100 (prev 58; no local fixes shipped, homepage JSON-LD unchanged). Type: hybrid (Marrakech office + remote). Vertical: professional services (web/software agency). Proximity is outside our control. Deliberate "Maroc" copy is respected: not flagged as an error, only noted as a trade-off.

| Dimension | Wt | Score |
|---|---|---|
| GBP signals | 25 | 13 (profile linked via share.google; category, reviews, posts, photos unverifiable; no Maps embed) |
| Reviews | 20 | 4 (none on page, none verifiable) |
| Local on-page | 20 | 14 |
| NAP + citations | 15 | 9 |
| Local schema | 10 | 7 |
| Local links/authority | 10 | 5 |

## NAP source comparison (live fetch 2026-12-02)
| Source | Address | Phone |
|---|---|---|
| Homepage JSON-LD | Centre d'affaires Itrane, Bureau B52, 5e étage, Bab Doukkala, Marrakech, MA (no postalCode) | +212661764392 |
| Footer (all pages) | Centre d'affaires Itrane, Marrakech | +212 6 61 76 43 92 |
| /fr/contact | footer short form only; no full address | +212 6 61 76 43 92 |
| /fr/mentions-legales | Centre d'affaires Itrane, Bureau n° B52, 5ᵉ étage, Bab Doukkala, Marrakech, Maroc; RC 111683 | footer format |
| /fr/mycard | full address as legal page, plus Maps search link | +212 661 764 392 |
| /makraz.vcf | "5eme etage" (no accent/ᵉ), country "Maroc" | +212661764392 |
Verdict: no conflicts in name, street, city or digits. Only formatting variance (3 phone spacings, 4 address spellings). Postal code 40000 appears nowhere.

## Findings
1. HIGH | JSON-LD incomplete for local. Evidence: homepage PostalAddress has only streetAddress, addressLocality, addressCountry; no postalCode, addressRegion, geo, hasMap, openingHoursSpecification. Fix: add postalCode "40000", addressRegion "Marrakech-Safi", geo (5 decimals), hasMap (canonical Maps URL), openingHoursSpecification. Verify: validator.schema.org on https://makraz.com/fr/ shows the fields. (Unchanged since prev #1.)
2. HIGH | GBP link is a weak identifier. Evidence: sameAs holds only https://share.google/WllPHd9fKnFBdVmS0, which 302s to google.com/share.google?q=... (verified, not a Maps place URL). Fix: replace/add the canonical google.com/maps/place or cid URL as hasMap and sameAs; add LinkedIn/GitHub. Verify: curl -sI resolves to google.com/maps. (prev #2)
3. HIGH | No directions/Maps link on contact or footer. Evidence: /fr/contact and /fr/mentions-legales have no google.com/maps; only /fr/mycard has a Maps search link. Fix: add a "Itinéraire" link (and optionally embed) on contact and in footer. Verify: grep google.com/maps on /fr/contact. (prev #3)
4. MEDIUM | Footer and contact show the short address while schema/legal/mycard show the full one. Evidence: "Centre d'affaires Itrane, Marrakech" vs "...Bureau n° B52, 5ᵉ étage, Bab Doukkala, Marrakech, Maroc". Fix: render the full address in <address> on /contact and footer (or accept short footer and put full on contact). Verify: visible text on /contact matches JSON-LD streetAddress. (prev #5)
5. MEDIUM | Schema only on homepage; /fr/contact has no JSON-LD (0 blocks). Fix: ContactPage JSON-LD referencing {"@id":"https://makraz.com/#organization"}. Verify: contact page contains the @id reference. (prev #4)
6. LOW | Format drift: phone "+212 661 764 392" (mycard) vs "+212 6 61 76 43 92" (site); vcf "5eme etage". Fix: one phone display constant; "5e étage" in vcf. Verify: grep returns one format. (prev #6)
7. MEDIUM | Reviews: no testimonials, no GBP review link, no aggregateRating (correctly absent). Fix: collect GBP reviews, add g.page/r link, show a few real ones. Verify: manual GBP check of count/response rate. (prev #7)
8. MEDIUM | Citations not verifiable (no search tool, Yelp bot-blocked). Fix: owner claims Pages Jaunes Maroc, Clutch, GoodFirms, LinkedIn, Bing Places, Apple Business Connect, OSM with exact NAP. Verify: name searches by owner. (prev #8)
9. LOW (trade-off) | "Maroc, not Marrakech" copy plus a postal address: acceptable since the address, schema locality and GBP carry Marrakech. Cost: weak "agence web Marrakech" relevance. Option: one non-doorway Marrakech section with real proof. (prev #9)
10. LOW | GBP unobservable: primary category (#1 factor; use "Web designer"/"Software company" matching services), service areas, hours, posts, photos. Owner checklist only. (prev #11)

Passed: legalName + RC identifier, telephone/email in schema, areaServed, dual Organization+ProfessionalService type valid, NAP digits consistent everywhere.

## Limitations
No DataForSEO or search tool: GBP content, rating/count/velocity/response rate, rankings and citations not assessed. Live pages fetched with curl (no render; Maps embeds injected by JS would be missed, but source shows none). Only fr contact/legal/mycard, en contact checked live. No sandbox warning.
