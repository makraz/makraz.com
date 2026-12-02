# makraz.com Action Plan (2026-12-01)

Each task: Priority · Surface · Effort · Depends on / unblocks · Verify/falsify · Leading indicator.

## Quick wins (days 1–7)

1. ✅ **Done 2026-12-02.** **Enable HSTS**: High · Hosting/DNS · Low · none · `curl -sI https://makraz.com/fr | grep -i strict` returns max-age=15552000 · header present on every route.
2. ✅ **Done 2026-12-02.** **Pick the French descriptor and apply it everywhere** (seo.home_title/home_desc in fr/en/ar, JSON-LD description, llms.txt, legal page): High · Codebase/CMS · Low · unblocks off-site bios (task 6) and the title CSV · crawl shows one descriptor per language · GSC queries shift toward development terms.
3. 🔧 **Code change made 2026-12-02; deploy pending.** **Full git history in the deploy build** (`fetch-depth: 0`): Medium · Hosting/DNS · Low · none · sitemap-0.xml has more than one distinct lastmod · GSC sitemap "last read" follows real edits.
4. 🔧 **Cloudflare redirect rules set 2026-12-02; registrar name-server switch pending.** **makraz.ma → https://makraz.com{uri} in one hop**: Low · Hosting/DNS · Low · none · `curl -sIL http://makraz.ma` shows one 301 · none.
5. **fetchpriority="high" on case-study hero images**: Low · Codebase/CMS · Low · none · Lighthouse LCP request discovery passes · lab LCP stable.
6. **Ask the 4 client sites for a "Site by MAKRAZ" link**: High · Off-Site Accounts · Low · none · links visible in client footers · referring domains in GSC Links.
7. **Mobile CTA above the fold on inner pages**: Medium · Codebase/CMS · Low · none · 390 px screenshot shows the CTA without scrolling · contact form starts from inner pages.

## Strategic investments (weeks 2–8)

8. **Entity footprint**: LinkedIn company and founder, GitHub, Clutch, Sortlist; replace the share.google shortlink with the Maps place URL; add all to `ORG_SAME_AS` / `PERSON_SAME_AS` in `src/lib/entities.ts`, then ship `fixes/01-person-on-home.jsonld`. High · Off-Site + Codebase · Medium · depends on task 2 · Schema validator lists sameAs; brand queries return the profiles · brand query appears in recheck.
9. **Complete the Business Profile and local schema**: postalCode, geo, opening hours, logo dimensions; same address string everywhere. Medium · Off-Site + Codebase · Low · depends on confirmed facts · Rich Results Test clean · GBP views/actions.
10. **Named testimonials and case-study outcomes** (only what clients approve). High · Codebase/CMS · Medium · depends on client permission · each case study has at least one number · time on case-study pages.
11. **Pricing/cost guides**: website, e-commerce, mobile app, MVP/SaaS in MAD; FR first, then EN/AR; link from the matching service pages. High · Codebase/CMS · High · depends on you publishing real ranges · pages indexed and ranking for "combien coûte…" · impressions on cost queries.
12. **Search-phrase H1s and service depth** (nearshore, time zone, rates on EN development). Medium · Codebase/CMS · Medium · depends on task 2 · H1 contains target phrase; page over 800 words · impressions per service page.
13. **Fractional CTO Morocco pillar**: High · Codebase/CMS · Low · none · ranks top 10 for "CTO à la demande Maroc" · impressions.
14. **Expand the 3 thin articles** (answer first, FAQ, `updated:`). Medium · Codebase/CMS · Medium · none · each over 1,000 words · impressions per article.
15. **Article images** (1200×675 per post) for og:image and the cards. Low · Codebase/CMS · Medium · you supply the images · unique og:image per post · social CTR.
16. **Connect Google API key and Moz key** so the next audit has CrUX, PSI and backlink data. Medium · Off-Site Accounts · Low · none · `google_auth.py --check` passes · next audit has field data.

## 30-day recheck protocol (2026-12-31)

- Re-run the 6 grounding queries: MAKRAZ; MAKRAZ agence Maroc; Hamza Makraz; agence développement web Maroc; CTO à la demande Maroc; Kiri vs OrbStack benchmark DDEV. Success: at least 2 brand queries return a MAKRAZ-owned profile or the site.
- `curl -sI https://makraz.com/fr | grep -i strict`: success is the header present.
- Distinct lastmod values in `https://makraz.com/sitemap-0.xml`: success is more than 1.
- Rich Results Test on /fr, /fr/services/devops-cloud and /ar/blog/ddev-claude: success is 0 errors.
- Count third-party profiles linking to makraz.com: success is 4 or more.
- Search Console Pages report per locale: success is no unexplained "Discovered – not indexed" growth.
