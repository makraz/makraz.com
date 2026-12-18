# MAKRAZ V2: decisions

Each decision has a status: **Decided** (follows from the brief or the code; no approval needed), **Proposed** (needs your approval before implementation) or **Blocked** (needs information only you have).

## D-001 Build in the existing stack · Decided

The brief mentions Twig Components; the site is Astro 7 + Tailwind 4 on Cloudflare Workers. New components are `.astro` files in `src/components/`, styled with existing tokens. No new runtime dependency, no JS framework. Interactions use CSS or a few lines of inline script, as the mobile menu already does.

## D-002 Arabic stays in scope · Decided

The brief says to propose Arabic separately. Arabic is already live, indexed, right-to-left and complete (418 keys). Removing it from testing would let regressions ship. Every phase is verified in fr, en and ar.

## D-003 Analytics through what is installed · Decided

The brief mentions Matomo. The site runs Umami (self-hosted) and GTM `GTM-KM842VH5` (GA4). Conversion events (Phase 13) are sent as GTM `dataLayer` events, and as Umami events if you want them in both. No personal form data goes into any event.

## D-004 Type scale · Applied

The current system deliberately keeps every h1 at 28 px ("weight and whitespace carry hierarchy, not size"). The brief asks for 56–80 px heroes and 32–40 px section headings. The audit supports part of the brief: the home hero looks underweight next to its illustration (V2), and case studies already break the rule with 42 px h2s (V1).

Recommendation: a measured step, not the brief's full range.

- Home hero h1 only: `clamp(36px, 4.2vw, 56px)`.
- Page h1: `clamp(30px, 3vw, 40px)`.
- Section h2: `clamp(22px, 2vw, 28px)`.
- Case-study h2 comes down into this scale.

Full table in DESIGN_SYSTEM.md. The alternative is to keep the 28 px scale and only fix V1, which is the smallest change but leaves the hero issue.

Applied 2026-12-17 as recommended: `.text-display`, `.text-h1`, `.text-h2`, `.text-h2-sub`, `.text-h3`, `.text-meta` in `global.css`.

## D-005 One label style · Applied

Drop the 12 px uppercase tracked label (18 uses) in favour of the sentence-case 13 px meta style. This matches the system's own rule; uppercase also tracks badly in Arabic.

Applied 2026-12-17: every uppercase label is now `.text-meta` (the business card keeps its own print-style label).

## D-006 Booking path for "Réserver un appel découverte" · Applied

Today the button opens the contact form. The brief asks for a real booking step if a booking system exists. Nothing in this repo references one. Needed from you: the booking tool and URL (Cal.com, Zoho Bookings, Google Calendar appointment page or other), or confirmation that there is none. Until then, the honest fix is to relabel the button "Demander un appel" so it matches what happens.

2026-12-18: no booking tool. The six booking buttons are relabelled "Demander un appel" / "Request a call" / "اطلب مكالمة" and still open the contact form.

## D-007 Testimonials · Applied

The three home testimonials are anonymous. Needed from you: confirmation that each is a real client quote, and whether any client agrees to be named (name, role, company, logo). Unconfirmed quotes are removed rather than kept; none will be written.

Applied 2026-12-17: you confirmed the quotes were not real; the section and its `home.tm*` keys are removed. The home order is otherwise unchanged (D-015).

## D-008 Blog in the header · Applied

The footer already shows Blog; the header hides it (`BLOG_IN_MENUS = false`), and README says both should follow that flag. Option A: set `BLOG_IN_MENUS = true`, so Blog appears in the header and the nav goes from 5 to 6 items (fits at 1024 px+; to verify). Option B: keep it out of the header and make the footer follow the flag too. Recommendation: A, once the six articles have covers (T3), since grey placeholders are the weakest page on the site.

Applied 2026-12-17 (option A): articles have typographic covers, `BLOG_IN_MENUS = true`; header and footer both follow `SHOW_BLOG_IN_MENUS`.

## D-009 Remove the "Projet à venir" card · Applied

The brief asks to remove unfinished placeholders from public pages. Recommendation: remove the card until the project launches. Marrakech PHP then sits alone in the secondary row, full width.

Applied 2026-12-17: the card and its `portfolio.soon_*` keys are gone; Marrakech PHP is a full-width row.

## D-010 AI & Automation as an expertise · Applied

The home hero and about page already say "l'IA", but there is no service page for it. Adding a pillar changes the service taxonomy, `routes.mjs`, the sitemap, `llms.txt`, JSON-LD and three translations. Needed from you: whether you sell this, what it covers, and any delivered project to point to. The brief's other proposed categories (cloud, consulting, maintenance, dedicated teams) already exist as leaves: devops-cloud, conseil-accompagnement / cto-a-la-demande, maintenance-optimisation, equipe-produit-dediee.

2026-12-17: you confirmed you sell it, with examples from projects used inside the company. Page waits on the list of those projects and the scope.

2026-12-18: draft page built on branch `feat/ia-automatisation` (`/fr/services/ia-automatisation`, `/en|ar/services/ai-automation`), citing only ddev-claude and the Claude Code skills workflow as internal tools. The four scope items are drafts to confirm or cut before merging.

2026-12-18: you kept all four scope items. Page merged to main.

## D-011 Language switcher · Applied

Replace the cycling pill with the two *other* languages shown side by side ("EN · عربي" on French pages), so every language is one click away. Same width budget at 900 px and up; inside the mobile menu on phones.

Applied 2026-12-17: "EN عربي" on French pages, with `hreflang` and `lang` on each link; pills inside the mobile menu.

## D-012 Founder photo · Decided (keep for now)

V9: the about portrait wears sunglasses. Needed from you: whether a different photo exists. Nothing is generated or swapped in from stock.

2026-12-17: you chose to keep the current portrait for now. A replacement should be without sunglasses, on a plain background, at least 640×640 px.

## D-013 Profile links · Blocked

Needed: the LinkedIn company page and GitHub URLs (and any others you want public). They go in the footer and in the Organization `sameAs`.

## D-014 Integrations (EspoCRM, n8n, Mattermost) · Blocked

None is configured in this repo, and credentials management for them is unknown. Out of scope for the UI phases. Scope them as one separate item after Phase 8 if you want form leads to reach the CRM; the contact API route (`/api/contact`) is where that would hook in.

2026-12-18: you chose to send leads to a CRM. Waiting on which CRM and its webhook or API URL; the hook point is `/api/contact`.

## D-015 Homepage section order · Decided (no change)

The brief forbids reordering without approval, and the audit found no reason to reorder. Order stays: hero, method, services, work, audiences, testimonials, CTA.
