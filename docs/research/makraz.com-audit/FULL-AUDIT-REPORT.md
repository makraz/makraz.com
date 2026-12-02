# makraz.com SEO Audit (2026-12-01, rechecked 2026-12-02)

## Recheck 2026-12-02

| Item | 2026-12-01 | 2026-12-02 |
|---|---|---|
| HSTS | Missing | **Fixed**: `max-age=31536000; includeSubDomains` |
| Descriptor | FR "agence de communication" vs EN "digital agency" | **Fixed**: agence digitale / digital agency / وكالة رقمية in titles, meta and llms.txt |
| Sitemap lastmod | 123 identical dates | Still identical. Cause: `actions/checkout` fetches only one commit, so every page gets HEAD's date. Fix: `fetch-depth: 0` in `.github/workflows/deploy.yml` (not deployed yet) |
| makraz.ma | 3 hops | Still 3 hops (makraz.ma → www → apex → /fr) |

Re-scored: Technical 88 → 92, On-Page 84 → 89, **health 80.6 → 82.5**. Every other category is unchanged from 2026-12-01; the specialist agents weren't run again.


## 1. Executive verdict

The site is technically clean (every page 200, correct hreflang, fast, valid structured data), so the ceiling is not the code. What holds it back is that nothing outside makraz.com confirms MAKRAZ exists: no profile, directory, review or client link, and the six brand/category grounding queries return zero mentions. The positioning also contradicts itself: French metadata says "agence de communication" while the content sells software engineering.

- **SEO Health Score: 80.6 / 100**
- **Business type:** agency, hybrid local (Marrakech office, clients in Morocco and Europe)
- **Single biggest lever:** an off-site entity footprint (LinkedIn company and founder, GitHub, Clutch/Sortlist, a complete Google Business Profile, client credit links) wired into `sameAs`.
- **Top 3 blockers:**
  1. No entity footprint or third-party proof (brand absent from all 6 grounding queries).
  2. Descriptor contradiction across FR/EN/AR metadata, schema and llms.txt.
  3. No pricing or cost content, while competitors rank on "combien coûte un site web au Maroc" and similar.

## 2. Coverage and data limitations

| Item | Value |
|---|---|
| Pages crawled | 123 (crawl complete, 0 errors) |
| HTML pages | 123 |
| Sitemap URLs | 123 (matches crawl exactly) |
| Tools used | render_page, crawl_site, sitemap_discovery, keyword_discover, transport_check, page_checks, Lighthouse (lab), Playwright, Common Crawl, WebSearch |
| Unavailable | GSC, GA4, CrUX, PageSpeed Insights API (quota 429), Moz, Bing Webmaster, DataForSEO |

What that means: no traffic, indexation or field Core Web Vitals; keyword volumes and positions are unmeasured (left null); backlinks are Tier 0 (Common Crawl only); the Lighthouse agentic fraction wasn't measured; bot access was tested with spoofed user agents.

## 3. Weighted score breakdown

| Category | Weight | Score | Weighted | Takeaway |
|---|---|---|---|---|
| Technical SEO | 22 | 88 | 19.4 | Clean crawl; HSTS missing, identical sitemap lastmod |
| Content Quality | 23 | 71 | 16.3 | Strong new articles; thin older ones, anonymous proof |
| On-Page SEO | 20 | 84 | 16.8 | Good titles/headings; descriptor mismatch, one-word service H1s |
| Schema | 10 | 74 | 7.4 | Valid, consistent @ids; thin sameAs, missing address details |
| Performance (lab) | 10 | 94 | 9.4 | 0.96–1.00 on 5 pages; no field data |
| AI Search Readiness | 10 | 68 | 6.8 | Crawlers allowed, llms.txt present; no entity grounding |
| Images | 5 | 90 | 4.5 | Localized alt, WebP + srcset |
| **Total** | 100 | | **80.6** | |

Supplementary (not in the score): Local 58, SXO 62, Agentic UX 96, Backlinks Tier 0 (insufficient data).

## 4. Keyword opportunities and questions

Source: WebSearch. Volume, difficulty and positions are unmeasured.

| Keyword | Intent | Est. difficulty | Opportunity | Target |
|---|---|---|---|---|
| combien coûte un site web au Maroc | Info/Commercial | Medium | High | NEW /fr/blog/cout-site-web-maroc |
| prix boutique en ligne Maroc | Commercial | Medium | High | NEW /fr/blog/prix-boutique-en-ligne-maroc |
| coût application mobile Maroc | Commercial | Medium | High | NEW /fr/blog/cout-application-mobile-maroc |
| budget MVP SaaS Maroc dirhams | Commercial | Low-Medium | High | NEW /fr/blog/budget-mvp-saas-maroc |
| CTO à la demande Maroc | Commercial | Low | High | /fr/services/cto-a-la-demande |
| fractional CTO Morocco | Commercial | Low | High | /en/services/fractional-cto |
| développement MVP startup Maroc | Commercial | Medium | High | /fr/services/mvp-lancement-rapide |
| développement SaaS sur mesure Maroc | Commercial | Medium | High | /fr/services/applications-web-saas |
| SEO multilingue Maroc français arabe | Info/Commercial | Low | High | /fr/blog/seo-multilingue-maroc |
| تطوير تطبيقات ومواقع المغرب | Commercial | Low-Medium | High | /ar/services/development |
| إنشاء موقع إلكتروني بالمغرب | Commercial | Low-Medium | High | /ar/services/websites |
| agence développement web Maroc sur mesure | Commercial | High | Medium | /fr/services/developpement |
| création site web Maroc | Commercial | High | Medium | /fr/services/sites-internet |
| création boutique en ligne Maroc | Commercial | Medium-High | Medium | /fr/services/e-commerce |
| développement application mobile Maroc | Commercial | High | Medium | /fr/services/applications-mobiles |
| software development company Morocco nearshore | Commercial | High | Medium | /en/services/development |
| mobile app development Morocco | Commercial | High | Medium | /en/services/mobile-apps |
| dedicated team Maroc nearshore | Commercial | Medium | Medium | /en/services/dedicated-product-team |
| site vitrine ou plateforme sur mesure | Informational | Low | Medium | /fr/blog/vitrine-ou-plateforme |
| maintenance application existante Maroc | Commercial | Low | Medium | /fr/services/maintenance-optimisation |
| audit technique application | Commercial | Low | Medium | /fr/services/audit-ingenierie |
| agence SEO Maroc | Commercial | High | Low-Medium | /fr/services/referencement-naturel-seo |

The 12 mined questions (cost, timeline, agency vs freelance, nearshore rates, CMI/COD payments) are in `findings/cluster.md`. Live Google PAA boxes are hidden in WebSearch, so they are question-mining results. Most cost and timeline questions aren't answered on the site yet.

## 5. Competitors and content gaps

Competitors found on the core SERPs: Kolonell, Digital Nova, 1K Bytes / Codingart / Agadir Concept. Directories (Sortlist, Clutch, GoodFirms, DesignRush) take most of the category results. MAKRAZ loses on pricing clarity, third-party proof and content assets, and wins on engineering depth and trilingual coverage.

| Gap | Stage | Priority | Effort |
|---|---|---|---|
| Website cost in Morocco (MAD ranges) | Consideration | High | Medium |
| MVP / SaaS / mobile budget and timeline | Consideration | High | Medium |
| Fractional CTO in Morocco (uncontested) | Awareness | High | Low |
| E-commerce for Morocco (CMI, COD, carriers) | Consideration | Medium | Medium |
| How to choose a web agency in Morocco | Consideration | Medium | Low |
| Third-party proof (Clutch/Sortlist/reviews) | Decision | Medium | Low |
| Native Arabic commercial content | Consideration | Medium | High |
| Funding aids (Innov Invest, Maroc PME) | Consideration | Low | Medium |

## 6. AI search, entity grounding and off-site consistency

**Crawler access:** robots.txt is `User-agent: * Allow: /` with no per-bot rules. The Cloudflare managed block seen on 2026-11-23 is gone, so search bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot) and training bots (GPTBot, ClaudeBot, Google-Extended) are all allowed. If you still want training blocked, re-enable it in AI Crawl Control (see `fixes/03-robots-or-llms.txt`). llms.txt, Markdown siblings, agent-skills discovery and WebMCP are present; agentic UX scores 96.

**Search and Entity Grounding Check (WebSearch proxy).** Tested 2026-12-01; recheck 2026-12-31. These are point-in-time, directional results.

| Query | Type | Appeared | Cited | Sources returned |
|---|---|---|---|---|
| MAKRAZ | Brand | No | No | Wikipedia namesakes |
| MAKRAZ agence Maroc | Brand | No | No | challenge.ma, yabiladi, expat.com |
| Hamza Makraz | Brand | No | No | namesakes |
| agence développement web Maroc | Category | No | No | Sortlist, Clutch, GoodFirms, DesignRush |
| CTO à la demande Maroc | Category | No | No | telecontact.ma, undp.org |
| Kiri vs OrbStack benchmark DDEV | Use-case | No | No | ddev.com, betterstack, orbstack.dev |

**Off-site entity matrix:** the only profile is the Google Business Profile, linked through a `share.google` shortlink, so the name match and facts are unverified. There's no LinkedIn, GitHub, directory or Wikidata entry. The one contradiction is the descriptor split (FR "agence de communication", EN "digital agency", legal "agence digitale", content = software engineering).

## 7. Copy-paste fixes

Full files in `fixes/`. None are ready to paste blind: each has TO CONFIRM items listed in `fixes/README.md`.

1. **HSTS** (Cloudflare → SSL/TLS → Edge Certificates → HSTS, max-age 6 months, no includeSubDomains, no preload). Check: `curl -sI https://makraz.com/fr | grep -i strict`.
2. **Sitemap lastmod:** set the build to fetch full git history (e.g. `git fetch --unshallow` before `astro build`) so each page's lastmod comes from its own last commit.
3. **Person on home:** `fixes/01-person-on-home.jsonld`, to be added to the home @graph once LinkedIn/GitHub URLs exist.
4. **Titles and descriptions:** `fixes/04-titles-and-descriptions.csv`, once you pick the descriptor.
5. **Off-site bios:** `fixes/05-copy-and-offsite.md`, the same one-line definition on LinkedIn, GitHub, Clutch, Sortlist and Google Business Profile.

## 8. Category findings

### Technical SEO (88)
- **High: HSTS missing** on every response, even though it was reported as enabled. Hosting/DNS.
- **Medium: sitemap lastmod is identical on all 123 URLs** (build-time date from a shallow clone), which teaches crawlers to ignore it.
- **Low: makraz.ma takes 3 hops** to reach https://makraz.com. Point it straight at `https://makraz.com{uri}`.
- Works: all 200, no broken links or orphans, self-canonicals, reciprocal fr/en/ar + x-default hreflang, HTTP→HTTPS in one hop.

### Content quality (71)
- **High: proof is anonymous.** Testimonials carry no names, case studies have no numbers, and there are no reviews.
- **Medium: thin older articles.** choisir-agence (375 words), vitrine-ou-plateforme (513) and seo-multilingue-maroc (540).
- **Medium: no pricing or timeline content** on service pages; the contact FAQ has the ranges but the service pages don't.
- Works: three first-hand technical articles with real data; no templated or duplicated metadata.

### On-page SEO (84)
- **High: descriptor mismatch** between FR/EN/AR titles, meta, JSON-LD and llms.txt.
- **High: one-word service H1s** ("Développement", "Design"); /en/services/development (493 words) lacks nearshore, time-zone and rate answers.
- Correction to the SXO findings file: it says service pages have no FAQ. They do; each service page has an FAQ section with `<h3>` questions.
- Works: unique titles of 69 characters or fewer; real H2/H3 outline.

### Schema (74)
- **Medium: `sameAs` is one share.google shortlink.** Replace it with the full Maps place URL and add real profiles.
- **Low: address lacks postalCode and geo; no openingHours; logo has no dimensions.**
- **Info: FAQPage on 9 article pages.** Google retired FAQ rich results on 2026-05-07, so there's no SERP benefit. Leave it in place; don't add more for Google.
- Works: valid JSON-LD everywhere, stable @ids across locales, BreadcrumbList on services, case studies and articles.

### Performance (94, lab only)
- **Low: case-study hero images lack `fetchpriority="high"`.**
- No field data (CrUX unavailable); LCP/INP/CLS per metric not measured because the PSI quota was hit.
- Works: lab 0.96–1.00 on mobile and desktop, TTFB 0.12 s, edge cache HIT, self-hosted fonts.

### Images (90)
- **Low: articles share one generic og:image and a grey placeholder.**
- Works: localized alt text, WebP with srcset/sizes, correct RTL rendering.

### AI search readiness (68)
- **High: no entity grounding** (see section 6).
- **Medium: no one-sentence definition** of MAKRAZ near the top of the home page for AI answers to lift.
- Works: crawlers allowed, llms.txt valid, Markdown and agent discovery files served.

### Supplementary
- **Backlinks (Tier 0):** Common Crawl harmonic rank about 9.6M; 0 of 4 client homepages link back. The marrakechphp domain was guessed by the subagent and isn't verified.
- **Local (58):** address on site is complete, but the Business Profile isn't linked by its full URL, has no reviews found, and its facts couldn't be compared.
- **SXO (62):** SERPs for category terms want lists/directories and cost guides; MAKRAZ service pages are single-offer pages.
- **Visual/mobile:** no primary CTA above the fold on inner pages on mobile; otherwise renders well, including Arabic RTL. Screenshots in `screenshots/`.
