# Local SEO findings: makraz.com (2026-12-01)

Score: 58/100. Type: hybrid (Marrakech office + remote Morocco/Europe). Vertical: professional services (web/software agency). Proximity is outside our control.

| Dimension | Weight | Score |
|---|---|---|
| GBP signals | 25 | 13 (profile exists via share link; unverifiable: category, reviews, posts, photos; no Maps embed on site) |
| Reviews | 20 | 4 (no on-page reviews, no aggregateRating, none verifiable) |
| Local on-page | 20 | 14 |
| NAP and citations | 15 | 9 (site internally consistent; zero citations verifiable) |
| Local schema | 10 | 7 |
| Local links/authority | 10 | 5 |

## NAP sources
| Source | Name | Address | Phone |
|---|---|---|---|
| JSON-LD (home) | MAKRAZ / MAKRAZ SARLAU | Centre d'affaires Itrane, Bureau B52, 5e étage, Bab Doukkala, Marrakech, MA | +212661764392 |
| Footer | MAKRAZ | "Centre d'affaires Itrane, Marrakech" (short, no suite/Bab Doukkala/postal code) | +212 6 61 76 43 92 |
| Contact | - | short form (contact.val_studio) | same (tel + WhatsApp) |
| Legal notice | MAKRAZ SARLAU, RC 111683 | full, with Bab Doukkala | same |
| mycard | - | full; phone shown as +212 661 764 392 (different spacing) | +212661764392 |
| vcf | - | full, "5eme etage" (no accent) | same |
No real conflicts; only format variance. Postal code (40000) missing everywhere.

## Findings
1. HIGH / low effort / JSON-LD (src/pages/[lang]/index.astro ~L39-70): no geo, no postalCode, no addressRegion, no openingHoursSpecification, no hasMap. Evidence: homepage JSON-LD has PostalAddress with only streetAddress, addressLocality, addressCountry. Fix: add postalCode, addressRegion "Marrakech-Safi", geo (5-decimal lat/long), hasMap (real Maps place URL), openingHoursSpecification. Verify: Rich Results / validator.schema.org shows these fields.
2. HIGH / low / JSON-LD: GBP link is the only sameAs and is a share.google shortlink (302 to google.com/share.google?q=...). Shortlinks are weak entity identifiers. Fix: use the canonical Google Maps place URL (cid or place_id) as hasMap and sameAs; add LinkedIn/GitHub/other profiles to sameAs. Verify: curl -I resolves to google.com/maps/place.
3. HIGH / low / contact page: no Maps embed or directions link (grep for google.com/maps on /fr/contact = 0). Only mycard has a Maps search link. Fix: add directions link (and optional embed) on contact and footer. Verify: grep finds maps URL on /fr/contact.
4. MEDIUM / low / JSON-LD: schema emitted on the homepage only per locale; the address block is not repeated as a ContactPage/AboutPage reference. Fix: reference #organization from contact page. Verify: contact page JSON-LD has @id reference.
5. MEDIUM / low / footer + contact: address displayed short ("Centre d'affaires Itrane, Marrakech") while JSON-LD/legal show full suite. Fix: show the full address (Bureau B52, 5e étage, Bab Doukkala, Marrakech 40000) on contact and in footer, wrapped in <address>. Verify: visible text matches JSON-LD streetAddress.
6. MEDIUM / low / mycard + vcf: phone display format differs (+212 661 764 392 vs +212 6 61 76 43 92) and "5eme" vs "5e". Fix: one format constant. Verify: grep of both formats returns one.
7. MEDIUM / medium / reviews: no review widget, no testimonials with attribution, no aggregateRating (correctly absent when no verified reviews). Fix: gather GBP reviews, link "leave a review" (g.page/r link), show a few real ones; only add aggregateRating if reviews are visible on the page. Verify: GBP review count and reply rate checked manually.
8. MEDIUM / medium / citations: could not verify. WebSearch was not available to this agent; Yelp is bot-blocked (captcha); DuckDuckGo returned nothing. Not evidence of absence. Fix: manually check and claim Morocco-relevant listings (Pages Jaunes Maroc, Kerix/annuaires MA, Clutch, GoodFirms, LinkedIn company, Bing Places, Apple Business Connect, OpenStreetMap), with exact NAP. Verify: site: / name searches by owner.
9. MEDIUM / medium / on-page: no dedicated "agence web Marrakech" page; copy targets "Maroc" by design. Consider one Marrakech landing section (not a doorway) with real local proof (PHP Morocco / MarrakechPHP case). Verify: page ranks for "agence web Marrakech".
10. LOW / low / schema: Organization+ProfessionalService dual type is valid; priceRange absent (optional); areaServed Europe as Place is acceptable (could list countries). legalName and RC identifier present (good).
11. LOW / info / GBP: cannot observe primary category, service area setting, address-hidden vs shown, posts, photos. Owner checklist: primary category "Web designer"/"Software company" (must match services), secondary categories, SAB service areas for Morocco and Europe, hours, WhatsApp/phone, appointment URL, UTM-free website link to /fr/ or the locale root, weekly photos/posts.

## Limitations
No DataForSEO, no WebSearch: GBP profile content, review count/rating/velocity/response rate, rankings, and citations were not assessed. Only homepage raw HTML and repo source (read-only) were inspected; other locale pages were checked via source strings, not rendered. No sandbox warning.
