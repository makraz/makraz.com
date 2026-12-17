# makraz.com: Action Plan

**From audit:** 2026-12-02 (health 82.7) · **Recheck:** 2026-12-31

Each item lists Priority · Surface · Effort · Unblocks/Depends On · Verify/Falsify · Leading Indicator.

The off-site entity work comes first. On-site plumbing is already in the 90s. The gap is that neither Google nor AI assistants can confirm MAKRAZ exists outside makraz.com.

---

## Quick wins (this week)

1. **Create Clutch, Sortlist and Kerix profiles.**
   - Priority: High · Surface: Off-site · Effort: Medium (about 3 h)
   - Unblocks: `sameAs` expansion (task 2), review collection (task 8), and citations for Local L8
   - Requirements: use the exact name *MAKRAZ*, the descriptor *agence digitale*, the address *Centre d'affaires Itrane, Bureau B52, Marrakech*, and a link to https://makraz.com
   - Verify: each profile is public and links to makraz.com. Falsify: still no profile surfaces for "MAKRAZ agence digitale Maroc" by 2026-12-31
   - Leading indicator: the profile appears in a brand search

2. **Expand `sameAs` in `src/lib/entities.ts` (ORG_SAME_AS).**
   - Priority: High · Surface: Codebase · Effort: Low
   - Add: `https://www.linkedin.com/company/makraz`, `https://github.com/makraz`, the Google Maps place URL (from task 3), and each directory profile once live
   - Depends on: tasks 1 and 3 for their URLs. LinkedIn and GitHub can ship today
   - Verify: JSON-LD on `/fr` shows `sameAs` with at least 4 URLs. Falsify: the validator shows only share.google
   - Leading indicator: the Knowledge Panel or a brand query links one of these profiles

3. **Get the canonical Google Maps place URL and link it on site.**
   - Priority: High · Surface: Off-site + Codebase · Effort: Low
   - Open the profile in Google Maps and copy the `/maps/place/…` or `?cid=` URL. Put it in `sameAs`, in `hasMap`, next to the address on contact, and in the footer
   - Unblocks: Local H4/H5 and schema `hasMap`
   - Verify: `curl -s https://makraz.com/fr/contact | grep -c maps.google`. Falsify: a link still points to share.google
   - Leading indicator: GBP "website clicks" and "direction requests" rise

4. **Ask clients for a credit link.**
   - Priority: High · Surface: Off-site · Effort: Low (6 emails)
   - Targets: Farblieferant, Aya, Palmarena, PHP Morocco, Marrakech PHP, the codestika work pages
   - Ask for a footer "Site par MAKRAZ" link pointing to https://makraz.com/fr, or to the matching case study
   - Verify: `curl -s <client> | grep -i makraz.com`. Falsify: still 0 of 6 on 2026-12-31
   - Leading indicator: Common Crawl or Bing Webmaster Tools shows the first referring domains

5. **Align the GitHub and LinkedIn profiles.**
   - Priority: Medium · Surface: Off-site · Effort: Low
   - Set the website field on github.com/makraz to makraz.com and align the bio to "agence digitale". Do the same on LinkedIn
   - This is a neutral consistency item. The company field is the owner's call
   - Verify: both profiles show makraz.com
   - Leading indicator: the profiles are cited alongside makraz.com in grounding queries

6. **Complete the LocalBusiness fields and paste fixes 01–04.**
   - Priority: High · Surface: Codebase · Effort: Low
   - Add postalCode, addressRegion "Marrakech-Safi", geo, hasMap (task 3) and openingHoursSpecification to the Organization node. Add the Person node on home (01), author by @id (02), CollectionPage (03) and ContactPage (04)
   - Depends on: postal code, coordinates and hours (TO CONFIRM)
   - Verify: Rich Results Test or the Schema validator on `/fr`, `/fr/contact` and a post, with no dangling `@id`. Falsify: founder `@id` unresolved on home
   - Leading indicator: Search Console Enhancements counts, once GSC is connected

7. **Make the makraz.ma redirect a single hop.**
   - Priority: Medium · Surface: Cloudflare · Effort: Low
   - Verify: `curl -sIL http://makraz.ma | grep -ci '^location'` returns 1

8. **Small codebase batch.**
   - Priority: Low · Surface: Codebase · Effort: Low
   - Changes:
     - Apply the titles CSV (fix 05)
     - Remove the trailing slash in the RSS link
     - Add `public/.well-known/security.txt`
     - Add nosniff and frame-ancestors headers in `public/_headers`
     - Add Content-Signal to robots.txt
     - Add `aria-label` to the language switcher
     - Set `fetchpriority=high` on the portfolio heroes
   - Verify: each with a `curl` or grep, as in `audit-data.json` → `verify_check`

9. **Sample or drop the Umami recorder.**
   - Priority: Medium · Surface: Codebase · Effort: Low
   - Change `src/components/seo/Analytics.astro`
   - Verify: no `recorder.js` on a default visit
   - Leading indicator: INP in CrUX, once there is enough traffic

---

## Strategic investments (weeks 2–8)

10. **Named proof.**
    - Priority: High · Surface: Content · Effort: Medium
    - Get consented names, roles and companies for the `home.tm*` testimonials, plus one verified figure per case study (orders, load time, launch date, members). Link the ten-years claim to LinkedIn; name the certified network or drop the claim
    - Depends on: client consent
    - Verify: every testimonial on `/fr` is named. Falsify: still anonymous on 2026-12-31
    - Leading indicator: contact-form conversion rate in Umami

11. **Request the first Google reviews.**
    - Priority: Medium · Surface: Off-site · Effort: Low
    - Depends on: tasks 3 and 10, which use the same client conversations
    - Verify: GBP shows at least 3 reviews
    - Leading indicator: the review count

12. **MAD price guides.**
    - Priority: High · Surface: Content · Effort: Medium (3 guides)
    - Write *Prix d'un site web au Maroc*, *Boutique en ligne au Maroc: CMI, COD, transporteurs, coût*, and *Coût d'une application mobile / MVP au Maroc*. Write FR first, then EN, then native AR
    - Unblocks: the PAA questions, competitor parity with Kolonell, and the price ranges on service pages
    - Verify: pages are live, in the sitemap and in llms.txt. Falsify: no impressions after 6 weeks (needs GSC)
    - Leading indicator: GSC impressions for "prix site web maroc"

13. **EN agency landing and service page upgrade.**
    - Priority: High · Surface: Content · Effort: Medium
    - Retune `/en` services for "web development agency Morocco". On every service page, add an intent H1, a "from X MAD" range, timelines, a short FAQ, proof, and links from the home service cards to each service. Put "Marrakech" in the hero to separate MAKRAZ from the public ADD
    - Depends on: task 10 for proof and task 12 for prices
    - Verify: EN services title contains "Morocco", and each service page is over 600 words
    - Leading indicator: EN impressions

14. **Fix the choisir-agence slug, then write the real guide.**
    - Priority: Medium · Surface: Codebase + Content · Effort: Low, then Medium
    - Move the MVP article to a matching slug with a 301, then write *Comment choisir une agence digitale au Maroc*
    - Verify: the old URL returns 301 and the title matches the slug

15. **Fractional CTO Morocco pillar.**
    - Priority: Medium · Surface: Content · Effort: Low
    - Tune `/fr/services/direction-technique` and add a guide. No Moroccan competitor surfaced for this topic
    - Leading indicator: the first ranking for "CTO à temps partiel Maroc"

16. **Author depth and dateModified.**
    - Priority: Medium · Surface: Content + Codebase · Effort: Low
    - Add a per-post author box linking LinkedIn and GitHub, and `updatedDate` in frontmatter and schema

17. **Performance and Arabic polish.**
    - Priority: Low · Surface: Codebase · Effort: Medium
    - Split the base64 Arabic fonts so they load only on `/ar`, preload the primary Latin face, and route the founder JPG through `astro:assets`. Write native AR descriptions and guides rather than translations
    - Verify: CSS on `/fr` is under 30 KB

---

## 30-day recheck: 2026-12-31

| Check | Command / method | Pass |
|---|---|---|
| Grounding queries (5) | Re-run the queries in `audit-data.json` → `assistant_visibility` | ≥ 1 surfaces MAKRAZ or a profile |
| Directory profiles | Search Clutch, Sortlist, Kerix for "MAKRAZ" | ≥ 2 live, linking makraz.com |
| `sameAs` | `curl -s https://makraz.com/fr \| grep -o '"sameAs":\[[^]]*'` | ≥ 4 URLs, no share.google-only |
| Maps link | `curl -s https://makraz.com/fr/contact \| grep -c 'google.com/maps'` | ≥ 1 |
| Client backlinks | `curl -s <each client> \| grep -ci makraz.com` | ≥ 2 of 6 |
| makraz.ma | `curl -sIL http://makraz.ma \| grep -ci '^location'` | 1 |
| Schema | Rich Results Test on `/fr`, `/fr/contact`, one post | No errors, founder resolves |
| Health score | Re-run `/seo audit` | ≥ 85 |
