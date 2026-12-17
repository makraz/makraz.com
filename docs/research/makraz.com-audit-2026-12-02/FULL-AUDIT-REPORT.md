# makraz.com: Full SEO, GEO and AEO Audit

**Audit date:** 2026-12-02 · **Previous audit:** 2026-11-23 (`../makraz.com-audit/`) · **Recheck:** 2026-12-31
**Scope:** https://www.makraz.com (308 → https://makraz.com/fr), 123 HTML URLs across fr / en / ar
**Business type:** Digital agency (professional services), hybrid local: office at Centre d'affaires Itrane, Bureau B52, Marrakech, plus remote clients in Europe

---

## Executive summary

**Health score: 82.7 / 100** (previous 82.5, +0.2).

The site is technically excellent and agent-ready. Since 2026-11-23, HSTS shipped, sitemap `lastmod` follows each page's last commit, and the descriptor is the same in all three languages: *agence digitale / digital agency / وكالة رقمية*. None of this moved the score much, because the gap was never on-site plumbing.

What holds MAKRAZ back is **off-site entity weakness and a lack of verifiable proof**:

- No third-party profile exists on Clutch, Sortlist or Kerix. Those directories hold 85–100 % of the category SERPs.
- `sameAs` lists only a `share.google` shortlink.
- 0 of 5 grounding queries surfaced MAKRAZ.
- We verified 0 backlinks across 6 client/community sites plus 5 codestika work pages.
- Testimonials are anonymous, and case studies carry no figures.

The next score jump comes from work done outside the codebase. It starts with directory profiles, client credit links and the Google Maps place URL.

| Severity | Core categories | + Local / Backlinks / Visual / Agentic | Total |
|---|---|---|---|
| Critical | 0 | 0 | **0** |
| High | 6 | 3 | **9** |
| Medium | 13 | 4 | **17** |
| Low | 15 | 5 | **20** |
| Info | 2 | 0 | **2** |

---

## Method: PERCEIVE → ANALYZE → VALIDATE → ACT

1. **PERCEIVE.** We crawled 123 URLs (all 200) and captured the homepage, robots.txt, sitemap, 10 Playwright screenshots, Lighthouse lab runs, WebSearch SERP samples and Common Crawl graph data. Raw data is in `raw/`.
2. **ANALYZE.** 12 specialist agents covered technical, content, schema, sitemap, performance, visual, GEO, agentic, SXO, cluster, local and backlinks. Their output is in `findings/*.md|json`.
3. **VALIDATE.** The orchestrator cross-checked the agents' output and corrected these errors:
   - The office is real (Itrane, Bureau B52). It is not flagged as unverifiable.
   - HSTS without preload is the user's choice, made on 2026-12-02. It is Info, not a finding.
   - Backlinks were re-verified by hand: 0 of 6 client/community sites plus 5 codestika work pages. The agent's own count used matching that was too narrow.
   - The canonical and hreflang "error" on `/` is a false positive and is excluded: `/` 301s to `/fr`.
   - The descriptor is final and resolved.
   - The GitHub company field is treated as a neutral consistency item only.
4. **ACT.** Prioritized tasks are in `ACTION-PLAN.md`, paste-ready fixes in `fixes/`, and machine-readable data in `audit-data.json` (validator: PASS).

---

## Scores

| Category | Weight | 2026-12-02 | 2026-11-23 | Δ |
|---|---|---|---|---|
| Technical SEO | 22 % | 91 | 92 | −1 (new: security headers, title lengths) |
| Content Quality | 23 % | 74 | 71 | +3 (descriptor resolved) |
| On-Page SEO | 20 % | 86 | 89 | −3 (new: EN agency intent, H1s, home → service links) |
| Schema / Structured Data | 10 % | 74 | 74 | 0 |
| Performance (CWV, lab only) | 10 % | 95 | 94 | +1 |
| AI Search Readiness | 10 % | 71 | 68 | +3 (llms.txt / agentic verified) |
| Images | 5 % | 90 | 90 | 0 (carried over; the visual agent gave no score) |
| **Weighted health** | | **82.7** | **82.5** | **+0.2** |

The previous per-category values come from `../makraz.com-audit/audit-data.json`. A small move in either direction is within scoring noise.

**Supplementary scores (not weighted)**

| Area | Now | Previous |
|---|---|---|
| Local SEO | 57 | 58 |
| SXO gap | 66 | 62 |
| Agentic UX | 100 | 96 |
| Backlinks | Tier 0, INSUFFICIENT DATA (Common Crawl PageRank rank ~9.6 M) | Tier 0 |

---

## Fixed since 2026-11-23

- HSTS `max-age=31536000; includeSubDomains` is live, with no preload by choice.
- Always Use HTTPS is on.
- Sitemap `lastmod` follows each page's last git commit, because the deploy fetches full history.
- The descriptor is unified across titles, JSON-LD, llms.txt, legal pages and the footer ("activités en ligne" avoids a double *digitale*).
- The home title names the descriptor and the city.
- Agentic UX went from 96 to 100: llms.txt (121 URLs), `.md` copies, RSS, agent-skills and Link headers are all verified.
- The ws vulnerability is patched (GHSA-37g9-w4hg-h9qr). Wrangler and vitest are upgraded.

## Still open from 2026-11-23

- The `makraz.ma` redirect still takes 3 hops.
- `sameAs` is still only `share.google`, and there are still no directory profiles.
- Testimonials are still anonymous, and case studies still have no figures.
- None of the 8 recommended content spokes has shipped: no price guides, no fractional CTO page, no CMI/COD guide.
- `/fr/blog/choisir-agence` still serves the MVP article.
- The Person node still sits only on About, so the home `founder` reference still dangles.
- The Umami recorder still loads on every visit.

## New this audit

- No EN page aligns to "web development agency Morocco", whose SERP is 100 % directories.
- Home is ambiguous against Morocco's public ADD (Agence de Développement du Digital), and the hero shows no visible city.
- Mobile inner pages have no CTA above the fold.
- Security headers are missing: CSP, nosniff and XFO. There is no `security.txt`.
- About 8 titles run over 60 characters (fix 05).
- Arabic fonts are inlined as base64 into a 56 KB CSS file loaded on every locale.

---

## Findings by severity

### High (9)

| # | Finding | Category | Surface | Fix |
|---|---|---|---|---|
| H1 | No directory or third-party presence (Clutch, Sortlist, Kerix); 0/5 grounding queries surface MAKRAZ | AI / Off-site | Off-site | Create the 3 profiles with the same name, address and descriptor, each linking makraz.com |
| H2 | `sameAs` has only the share.google shortlink | Schema | Codebase | Add linkedin.com/company/makraz, github.com/makraz, the Maps place URL, and the directories once live |
| H3 | 0 verified backlinks across 6 client/community sites + 5 codestika work pages | Backlinks | Off-site | Ask each client for a "Site by MAKRAZ" footer or credits link |
| H4 | Google Business Profile reachable only through a share.google shortlink, which 302s to a Google search | Local | Off-site | Get the canonical `maps.google.com/?cid=` or `/maps/place/` URL |
| H5 | No Google Maps link on the contact page or in the footer | Local | Codebase | Link the place URL next to the address |
| H6 | LocalBusiness fields missing: postalCode, addressRegion, geo, hasMap, openingHours | Schema / Local | Codebase | Extend the Organization node in `src/lib/entities.ts` |
| H7 | Anonymous testimonials; case studies have no figures | Content | Content | Named, consented testimonials; one verified number per case |
| H8 | "Dix ans" and "certified network" claims unevidenced | Content | Content | Link LinkedIn and past roles; name the network or drop the claim |
| H9 | No EN landing for "web development agency Morocco" | On-Page / SXO | Content | Retune the `/en` services hub (title, H1, proof, price range) |

### Medium (17)

| # | Finding | Category |
|---|---|---|
| M1 | makraz.ma redirect is a 3-hop chain | Technical |
| M2 | Thin services (design, communication, direction-technique < 500 words; MVP post ~295 words) | Content |
| M3 | `/fr/blog/choisir-agence` serves the MVP article | Content |
| M4 | Author depth: short bio, no per-post author box | Content |
| M5 | Generic one-word H1s | On-Page |
| M6 | Home doesn't link to individual service pages | On-Page |
| M7 | No price, timeline or FAQ on commercial pages | On-Page / SXO |
| M8 | Home ambiguous against the public ADD; no city in the hero | On-Page / SXO |
| M9 | Person node only on About; home `founder` dangles (fix 01) | Schema |
| M10 | No CollectionPage on blog or ContactPage on contact (fixes 03, 04) | Schema |
| M11 | Umami `recorder.js` (191 KB) on every visit is an INP risk | Performance |
| M12 | GitHub company field reads TechMyTeam; profile has no makraz.com link (neutral consistency) | AI / Off-site |
| M13 | LinkedIn company page not linked from the site or `sameAs` | AI / Off-site |
| M14 | Short vs full address shown in different places | Local |
| M15 | No Google reviews | Local |
| M16 | Citations unverifiable without directory listings | Local |
| M17 | No above-the-fold CTA on mobile inner pages | Visual |

### Low (20)

Technical:
- 307 on trailing-slash URLs
- No CSP, nosniff or XFO
- RSS channel link has a trailing slash
- About 8 titles over 60 characters (fix 05)
- No `security.txt`; the certificate SAN lacks www

Content:
- No `dateModified`
- Arabic parity: 12 short AR descriptions

Schema:
- Blog author redeclared on each post (fix 02)
- Case studies have no CreativeWork schema

Performance:
- No `fetchpriority` on portfolio heroes
- No font preload; base64 Arabic fonts in a 56 KB CSS file

AI:
- WebMCP registration unverified; no Content-Signal
- PerplexityBot pass-through on Cloudflare unverified

Images:
- Founder JPG unoptimized, served with `max-age=0`
- Logo PNG without width/height

Local:
- Phone format drifts between pages

Visual:
- 40 px header controls (under the 48 px guideline)
- Language switcher has no `aria-label`

Agentic:
- Posts don't link their `.md` copy
- No markdown content negotiation

### Info (2)

- HSTS preload is not set, intentionally (user decision, 2026-12-02).
- FAQPage on 9 posts is valid. Keep it: AI engines parse it even though Google limits FAQ rich results.

The descriptor and sitemap checks pass and are not counted.

---

## Keywords, questions and competitors (summary)

The full tables are in `audit-data.json` and `findings/cluster.md`.

- **23 keyword opportunities.** Volume and difficulty are null because no keyword API was available. Three hubs:
  - Sites internet: *création site web Maroc*, *prix site web Maroc*
  - E-commerce: CMI, COD, carriers
  - MVP / mobile / fractional CTO
- **12 PAA-style questions**, none answered on site. The strongest is *Combien coûte un site web au Maroc ?*
- **Competitors:** Kolonell, Digital Nova and Technopek. They win on published pricing and directory reviews. MAKRAZ wins on technical quality and native trilingual coverage.
- **Uncontested gaps:**
  - Fractional CTO Morocco
  - Mobile app and MVP cost in MAD
  - Innov Invest MVP funding (eligibility TO CONFIRM on Tamwilcom)

## Off-site entity

| Platform | Status |
|---|---|
| Google Business Profile | Shortlink only. The Maps place URL is needed for `sameAs`, the footer and the contact page |
| LinkedIn company | Exists. Not linked from the site |
| GitHub (github.com/makraz) | Name matches. Company field reads TechMyTeam, and there's no makraz.com link. Neutral consistency item |
| Clutch / Sortlist / Kerix | Not found |

---

## Limitations

- **No Google Search Console, GA4 or CrUX.** There are no field Core Web Vitals, real rankings, impressions or indexation counts.
- **No Moz, Ahrefs or DataForSEO.** Keyword volume, difficulty and backlink counts are null. Backlinks are Tier 0: Common Crawl data plus manual verification.
- **PageSpeed Insights API returned HTTP 429.** Performance is local Lighthouse lab data only, and the Lighthouse agentic fraction is unavailable.
- **Assistant visibility is a WebSearch proxy**, not live ChatGPT, Perplexity or Gemini answers.
- **The Images score (90) is carried over**, because the visual agent returned no numeric score.

## Artifacts

- `ACTION-PLAN.md`: prioritized tasks and the 30-day recheck
- `audit-data.json`: machine-readable (validator PASS)
- `fixes/`: 01–05 paste-ready files plus `README.md`
- `findings/`: the 12 agent reports
- `screenshots/`: 10 PNGs
- `raw/`: crawl and SERP data
