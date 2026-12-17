# MAKRAZ V2: Phase 0 audit

Date: 2026-12-17. Baseline commit: `ca3eb0f` (Astro 7.5.2). Everything below was measured, not estimated, unless marked "to verify".

How the baseline was taken:

- `scripts/redesign-baseline.mjs` against a local Wrangler server running the production build (port 4400): all 127 routes × 9 widths (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920), axe-core 4 (WCAG 2.0/2.1/2.2 A+AA plus best practice) at 1440 and 375, link check of all 141 unique URLs, heading outline, type metrics. Raw data: `baseline/metrics.json`.
- 70 full-page screenshots of the 10 core templates: fr at 375/768/1440, en and ar at 375/1440. `baseline/screenshots/`.
- Lighthouse 13 (mobile, simulated throttling) on 7 production pages, so the new Google Tag Manager tag is included. Those 7 visits were counted by Umami and GA4.
- Code read of every component, layout and page template.

## 1. The brief against the actual project

The brief assumes a few things that are not true of this site. The plan follows the actual project:

| Brief says | Actually | Consequence |
|---|---|---|
| Symfony / Twig Components | Astro 7 static site on Cloudflare Workers, Tailwind 4, content collections | Components are `.astro` files in `src/components/` |
| French and English; propose Arabic separately | Three locales are live and indexed: fr (default), en, ar (right-to-left), 418 keys each, no missing keys | Arabic is kept and tested in every phase like fr and en |
| Matomo for conversion tracking | Umami (self-hosted, with session recorder) and, since today, GTM `GTM-KM842VH5` (GA4) | Events go through GTM/GA4 and/or Umami; no Matomo |
| Hero heading 56–80 px, section headings 32–40 px | A documented "modest scale": every page h1 is 28 px, h2 22 px; DESIGN.md and `global.css` say weight and whitespace carry hierarchy, not size | Conflicts with a recorded design decision; needs your call (DECISIONS D-004) |
| Existing appointment booking, EspoCRM, n8n, Mattermost | Not referenced anywhere in this repo. "Réserver un appel découverte" links to `/contact` | Integrations need their own scoping; nothing to reuse here |

## 2. Stack and architecture

- Astro `output: 'static'`; every page is prerendered except `/api/contact` (Resend + Turnstile). Blog maintenance is off (`BLOG_MAINTENANCE = false`), so the blog is prerendered too.
- Layouts: `BaseLayout.astro` (document shell: SEO, icons, analytics) → `Base.astro` (Header, `<main>`, CtaBand, Footer).
- 13 components: Header, Footer, CtaBand, ContactForm, ServiceCard, SectionIntro, Kicker, Screenshot, ImagePlaceholder, BlogMaintenance, seo/SEO, seo/Analytics, seo/WebMcp.
- Content: 24 service pages (4 pillars + 20 leaves) from `src/content/services`, 4 case studies, 6 blog articles per locale, all in 3 locales. Localized slugs live in `src/lib/routes.mjs`; 45 redirect rules cover the old French-slug URLs.
- Tests: 64 Vitest unit tests (SEO lengths, i18n, services, case studies, blog), a Playwright smoke suite (`e2e/smoke.spec.ts`), `astro check` (2 errors that predate this work, in `about.astro:10` and `legal-notice.astro:10`).

## 3. Route inventory

127 routes, all 200: per locale home, services, 24 service pages, portfolio, 4 case studies, about, contact, legal notice, blog + 6 articles, mycard; plus `/mycard`. Machine-readable: `/llms.txt`, `/{lang}/*.md`, `/{lang}/rss.xml`, sitemap.

## 4. Findings

Severity: **High** = breaks something for real visitors or blocks conversions; **Medium** = visible quality or consistency problem; **Low** = polish.

### Responsive

| # | Sev | Finding | Evidence |
|---|---|---|---|
| R1 | High | On the 20 leaf service pages, "Comment nous travaillons" keeps 3 or 4 columns on phones. Columns shrink to about 60 px and words break across lines; the page scrolls sideways at 320–390 px | `services/[slug].astro:121` inline `repeat(n, minmax(0,1fr))` with no breakpoint. Overflow on 21 service URLs at 320 px, 3–28 px wide. Screenshot `fr-services-sites-internet-375.jpg` |
| R2 | Medium | Code blocks and the comparison table in two articles push the page wider than the screen up to 430 px | `blog/ddev-claude` (110 px), `blog/kiri-vs-orbstack` (148 px) in all 3 locales; needs `overflow-x:auto` wrappers |
| R3 | Low | Mobile home page is 8,267 px tall; the four service cards repeat the full sub-service list | `fr-home-375.jpg` |
| R4 | Info | Breakpoints: 900 px is used 82 times, plus one-offs at 760, 743 (container), 600 and 560 px. No horizontal overflow anywhere from 768 px up | `metrics.json` |

### Accessibility (WCAG 2.2 AA)

Lighthouse accessibility is 100 on 6 of 7 pages (95 on portfolio). axe found 4 rules:

| # | Sev | Finding | Evidence |
|---|---|---|---|
| A1 | Medium | Grey labels on image placeholders fail contrast: #717171 on #f2f2f2 is 4.35:1 (needs 4.5:1) | 36 nodes: every blog cover (placeholders, no real images) and the "coming soon" card on the portfolio |
| A2 | Medium | Footer links are 20 px tall and the "← Tous les services" / "← Retour au portfolio" links 18 px, under the 24 px target-size minimum (2.5.8) | 12 per page at 375 px |
| A3 | Low | The dark CTA band sits between `<main>` and `<footer>`, outside any landmark | axe `region`, 234 page views |
| A4 | Low | Header and footer logo `alt="MAKRAZ"` sits next to the visible word MAKRAZ, so screen readers say it twice | axe `image-redundant-alt` |
| A5 | Low | `kiri-vs-orbstack` comparison tables have an empty first `<th>` | axe `empty-table-header` |
| A6 | Low | No `prefers-reduced-motion` handling; `html { scroll-behavior: smooth }` applies to everyone | `global.css` |
| A7 | Info | Already good: skip link, one h1 on every page, no skipped heading levels, `lang`/`dir` per locale, mobile menu button with `aria-expanded`/`aria-controls`, visible 2 px focus rings, labels wrap every form field, no text under 12 px | `metrics.json` |
| A8 | To verify | Manual keyboard pass: mobile menu (Escape, focus return), FAQ disclosure, form error announcement | Not testable automatically |

### Visual hierarchy and consistency

| # | Sev | Finding | Evidence |
|---|---|---|---|
| V1 | Medium | Case studies invert the hierarchy: section h2 is `clamp(30px, 3vw, 42px)`, bold, tight tracking, under a 28 px h1. No other page does this | `portfolio/*.astro` prose classes; `fr-portfolio-farblieferant-1440.jpg` |
| V2 | Medium | Home hero: a 28 px h1 next to an illustration about 3× its height. The text column reads small and the right half dominates | `fr-home-1440.jpg` |
| V3 | Medium | Two label styles fight: the system says "a caption in sentence case, not a tracked-out uppercase eyebrow" (`.text-kicker`), yet 18 places use `12px uppercase tracking-[.2em]` (case-study meta, service engagement block, blog) | grep of `uppercase` |
| V4 | Medium | FAQs exist in three implementations: service and blog pages use a hidden marker with "+", contact uses the browser's default ▶ triangle with an `<h3>` inside `<summary>` | `contact.astro:60`, `services/[slug].astro:174`, `blog/[slug].astro:109` |
| V5 | Medium | Home service cards look like cards but are not links; only the "Découvrir tous nos services" link below is clickable. The same cards on pillar pages are links (`ServiceCard`) | `index.astro` |
| V6 | Low | Decorative 01–04 / 01–05 numbering on home service cards, about values and service pages adds no order information except for the method steps | screenshots |
| V7 | Low | About hero leaves the right half empty at 1440 px | `fr-a-propos-1440.jpg` |
| V8 | Low | Hard-coded text colour `#3a3a3a` in case-study prose, outside the token set | `portfolio/*.astro` |
| V9 | Low | Founder portrait wears sunglasses; reads informal for a B2B "who you'll work with" section | `fr-a-propos-1440.jpg` |

### Navigation and conversion

| # | Sev | Finding | Evidence |
|---|---|---|---|
| C1 | High | "Réserver un appel découverte" (home hero, every CTA band) goes to the contact form; there is no booking step. A visitor who wants a call gets a form | `CtaBand.astro`, `index.astro:110` |
| C2 | Medium | Blog is in the footer but not in the header: the footer checks `BLOG_MAINTENANCE`, the header checks `BLOG_IN_MENUS` (false). README says both should follow `BLOG_IN_MENUS` | `Footer.astro:12`, `Header.astro:12` |
| C3 | Medium | No conversion events: no tracking of CTA clicks, form submissions, WhatsApp, phone or email clicks in Umami or GTM | `Analytics.astro` |
| C4 | Medium | No LinkedIn, GitHub or other profile links anywhere in the footer or in `sameAs` (SEO audit item too) | grep |
| C5 | Low | The portfolio shows an unnamed "Projet à venir" card with a dashed placeholder, which reads unfinished | `portfolio.astro:147` |
| C6 | Low | The contact form has no `autocomplete` attributes (name, email, organization) | `ContactForm.astro` |
| C8 | Medium | The language switcher cycles to the *next* locale (fr → en → ar). From French, Arabic takes two clicks through the English page, and the pill gives no hint that a third language exists | `Header.astro` `nextLocale(lang)` |
| C7 | Info | Already good: contact rows are real `mailto:`, `wa.me` and `tel:` links; honeypot + Turnstile; "Réponse sous 24 h" promise; active page indicator in the header | |

### Content and trust

| # | Sev | Finding | Evidence |
|---|---|---|---|
| T1 | High (to confirm) | The three home testimonials are anonymous ("Client e-commerce — Europe"). The brief forbids invented testimonials: please confirm each is a real quote from a real client, and whether any may be named | `home.tm*` keys |
| T2 | Medium | Case studies have no "related services" or "next project" links, and no verified result figure | `portfolio/*.astro` |
| T3 | Medium | All 6 blog articles use grey placeholders instead of covers (also the A1 contrast failure) | blog screenshots |
| T4 | Low | The "Développement" service page's only related article is about Claude Code skills, a weak match for a buyer | `fr-services-developpement-1440.jpg` |
| T5 | Info | Translation coverage is complete (418/418/418 keys). The 30 en keys identical to fr are brand words and labels such as "Services", "Portfolio", "Contact", "Email", which is expected | parity script |

### Performance (Lighthouse mobile, production)

| Page | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| /fr | 98 | 100 | 100 | 100 | 1.9 s | 60 ms | 0 |
| /fr/services | 97 | 100 | 100 | 100 | 1.9 s | 140 ms | 0 |
| /fr/services/developpement | 98 | 100 | 100 | 100 | 1.9 s | 50 ms | 0 |
| /fr/portfolio | **88** | 95 | 100 | 100 | **3.7 s** | 50 ms | 0 |
| /fr/portfolio/farblieferant | **91** | 100 | 100 | 100 | **3.3 s** | 20 ms | 0 |
| /fr/a-propos | 98 | 100 | 100 | 100 | 1.9 s | 20 ms | 0 |
| /fr/contact | 98 | 100 | 100 | 100 | 1.9 s | 50 ms | 0 |

| # | Sev | Finding |
|---|---|---|
| P1 | Medium | Portfolio LCP is the first screenshot, loaded with `loading="lazy"` and no `fetchpriority`; case-study hero lacks `fetchpriority="high"` (`Screenshot.astro` defaults to lazy) |
| P2 | Low | The largest unused JavaScript is third-party: `gtm.js` 78 KB and Umami `recorder.js` 54 KB. Both load on every page |
| P3 | Info | Zero layout shift everywhere, self-hosted fonts, prerendered HTML. No real-user (CrUX) data exists for the domain yet |

### SEO and localization

No regressions found: 127 routes return 200, all 141 linked URLs resolve (4 expected redirects: Google share link, wa.me, two client sites), one h1 per page, hreflang and canonical in place. The open items are off-site and are tracked in `docs/research/makraz.com-audit-2026-12-02/`. Any redesign must keep titles, descriptions, slugs, JSON-LD and `llms.txt` unchanged unless a change is approved.

## 5. What not to change

The audit backs most of the current design: one ink colour, hairline greys, 14 px card radius, 48 px controls, zero CLS, perf 97–98 on most pages, accessibility 100, complete translations. Most work is fixing execution, plus a few decisions.
