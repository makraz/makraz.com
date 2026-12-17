# MAKRAZ V2: checklist

Status on 2026-12-17. `[x]` = implemented **and** verified. `[~]` = done as far as the facts allow; the rest is waiting on you (decision ID in brackets). `[ ]` = not done.

Verification used throughout: `pnpm build`, `pnpm test` (65 unit), `pnpm check` (0 errors, was 2), Playwright e2e in Chromium, Firefox and WebKit (123 tests each, all passing), `scripts/redesign-baseline.mjs` re-run into `after/` (127 routes × 9 widths, axe WCAG 2.2 AA, links), Lighthouse on 7 pages, and a head-tag diff of all 123 sitemap URLs against production.

## Phase 0: audit & baseline

- [x] Audit, design system, roadmap, decisions (AUDIT.md, DESIGN_SYSTEM.md, ROADMAP.md, DECISIONS.md)
- [x] Baseline metrics and 70 screenshots (`baseline/`)

## Phase 1: design system

- [x] Logo and colours preserved (no token changed; one `--color-danger` added for form errors)
- [x] Typography hierarchy (D-004): display, h1, h2, h2-sub, h3, meta
- [x] Spacing and grid: `mk-section` 48 px on phones, unchanged container and 900 px breakpoint
- [x] Tokens documented (DESIGN_SYSTEM.md)
- [x] Buttons and links: `.mk-link`, `.btn:disabled`, global `:focus-visible`
- [x] Cards and section headings: one label style (D-005), linked pillar cards
- [x] Form components: invalid, error, disabled states
- [x] Documentation updated to what was built

## Phase 2: global components

- [x] Header
- [x] Desktop navigation (Blog added, D-008)
- [x] Mobile navigation (Escape, focus return, CTA inside, auto-close on resize)
- [x] Language switcher (D-011, one click to any language)
- [x] Footer (24 px+ targets, Blog follows the flag)
- [x] Breadcrumbs (services, case studies, blog; matches the existing BreadcrumbList JSON-LD)
- [x] Reusable CTA (CTA band moved inside `<main>`, per-service CTA title)

## Phase 3: homepage

- [x] Hero (display size, tighter measure, LCP image `fetchpriority`)
- [x] CTA hierarchy (one primary, one ghost; header CTA kept)
- [x] Methodology (`StepList`, responsive)
- [x] Service cards (now links, with sub-service pills)
- [x] Portfolio (consistent 16/10 covers, hover state)
- [x] Target customers (h3 scale)
- [~] Testimonials: styling aligned; content untouched until you confirm the quotes are real and whether clients can be named (D-007)
- [x] Final CTA

## Phase 4: services

- [x] Listing page (numbering removed, pillar anchors)
- [x] Quick navigation (4 pillar anchors + 9 service chips, all tested to resolve)
- [x] Detail template (breadcrumbs, prose scale, `StepList`, `Faq`)
- [x] Related services (existing block kept)
- [x] Related case studies (existing block kept, ratio aligned)
- [~] AI & Automation: proposal written (AI_AUTOMATION_PROPOSAL.md), not published (D-010)
- [x] Service-specific CTAs ("Sites internet : parlons de votre projet.")

## Phase 5: portfolio

- [x] Cover consistency (16/10 everywhere)
- [x] Card refinement (Marrakech PHP row reworked)
- [x] Case-study template (`CaseStudy.astro`, one source for 4 pages)
- [x] Real screenshots (all existing; none generated)
- [~] Verified outcomes: none added; needs figures you can stand behind
- [x] Related projects and services ("Services mobilisés" + "Projet suivant")
- [x] Placeholders removed (D-009)

## Phase 6: about

- [x] Founder profile (name on the h2-sub scale; hero facts panel from facts already on the site)
- [~] Professional photography: current photo kept (D-012)
- [x] Team (existing copy, no invented people)
- [x] History (journey section, h3 scale)
- [x] Values (numbering removed)
- [x] Community (PHP Morocco and Marrakech PHP, both real projects)

## Phase 7: blog

- [x] Branded covers (`BlogCover`, typographic, no stock)
- [x] Listing
- [x] Detail typography (`.mk-article`)
- [x] Author and reading time (author links to About)
- [x] Syntax highlighting (Shiki, already on; code scrolls inside the column)
- [x] Table of contents (articles with 4+ sections)
- [x] Related content (2 posts, same category first)

## Phase 8: conversion

- [x] Form enhancement (labels, autocomplete, `inputmode`, optional project type)
- [x] Validation and feedback (inline errors, focus to first error, submitting state, live region)
- [~] Booking journey: the button still opens the form; no booking tool exists in the repo (D-006)
- [x] WhatsApp interaction (prefilled message in each language)
- [x] Optional qualification (project type, allow-listed on the server, unit-tested)
- [x] CRM assessment (CRM_ASSESSMENT.md; nothing connected, D-014)
- [x] Conversion tracking (`generate_lead`, `contact_click`, `cta_click` to dataLayer and Umami; no personal data)

## Phase 9: responsive

- [x] Small mobile 320: horizontal overflow on 0 routes (was 29)
- [x] Mobile 375/390/430: 0 (was 13/12/4)
- [x] Tablet 768, desktop 1024–1440, large 1920: 0
- [x] Touch: targets under 24 px down from 619 to 22 per width; what remains is inline links inside sentences (exempt under WCAG 2.5.8)

## Phase 10: accessibility

- [x] Semantics (CTA in landmark, breadcrumbs `nav`/`ol`, `dl` facts, decorative logo `alt=""`)
- [x] Keyboard (scripted pass: skip link, nav, switcher, FAQ, mobile menu, form)
- [x] Focus (visible ring on every stop)
- [x] Contrast (placeholder failure gone with the placeholders)
- [x] Forms (`for`/`id`, `aria-invalid`, `aria-describedby`)
- [x] Reduced motion (smooth scroll and transitions off)
- [x] axe WCAG 2.2 AA: clean on all routes at 1440 and 375 (was 4 rules on up to 246 pages)
- [ ] Screen-reader pass with VoiceOver/NVDA: needs a person

## Phase 11: performance

- [x] Responsive images (existing `Screenshot` srcset)
- [x] Image optimisation (eager + `fetchpriority` on LCP images only)
- [x] Fonts (unchanged, self-hosted)
- [x] CSS (no new dependency; Tailwind only)
- [x] JS (small inline scripts only; no library)
- [x] Core Web Vitals, Lighthouse mobile: portfolio 88 → 98, case study 91 → 100, others 97–98 → 99–100, CLS ≤ 0.001. Caveat: the baseline ran on production (with GTM and the Umami recorder), the new run on the local build without them, so the absolute LCP gain is overstated. The portfolio LCP fix (eager first image) is real either way.

## Phase 12: SEO and localisation

- [x] URL preservation: no route added, removed or renamed
- [x] Metadata: title, description, canonical, robots identical on all 123 sitemap URLs
- [x] Structured data: JSON-LD types identical
- [x] Sitemap and hreflang identical
- [x] fr/en/ar: every new key in all three (unit test enforces parity)
- [x] Redirects: `_redirects` untouched

## Phase 13: final QA

- [x] Automated tests (unit, type check, e2e)
- [x] Visual regression: before `baseline/screenshots/`, after `after/screenshots/`, same 70 views
- [x] Cross-browser: Chromium, Firefox, WebKit
- [x] Before/after comparison (this file and `after/metrics.json`)
- [x] Performance regression: none
- [x] Final documentation
- [~] Deployment readiness: ready; not deployed. Pushing to main deploys production, so that waits for your yes.

## Waiting on you

| ID | Needed |
|---|---|
| D-006 | Booking tool URL, or OK to relabel the button "Demander un appel" |
| D-007 | Are the 3 testimonials real; may any client be named |
| D-010 | Do you sell AI & automation; one project to cite |
| D-012 | A different founder photo, if one exists |
| D-013 | LinkedIn / GitHub URLs for the footer and `sameAs` |
| D-014 | Whether to send leads to a CRM, and which |
| — | Verified client outcomes (figures) for case studies |
