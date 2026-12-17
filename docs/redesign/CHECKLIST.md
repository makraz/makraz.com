# MAKRAZ V2: checklist

Tick an item only when it is implemented **and** verified. IDs match ROADMAP.md.

## Phase 0: discovery and baseline

- [x] Stack and architecture inventoried (AUDIT §2)
- [x] 127 routes inventoried, all 200
- [x] Design tokens, type, spacing, breakpoints documented (DESIGN_SYSTEM.md)
- [x] Duplicated components identified (FAQ ×3, case-study meta ×4, project card ×2, text link ×~20)
- [x] Translation parity fr/en/ar: 418/418/418, none missing
- [x] Screenshots: 10 templates × fr 375/768/1440, en and ar 375/1440 (70 files, `baseline/screenshots/`)
- [x] Responsive metrics at 9 widths for all routes (`baseline/metrics.json`)
- [x] axe-core WCAG 2.2 AA run at 1440 and 375 on all routes
- [x] Lighthouse mobile on 7 production pages
- [x] Links: 141 unique, none broken
- [x] Analytics reviewed (Umami + GTM, no conversion events)
- [ ] Manual keyboard pass (mobile menu, FAQ, form): Increment 3 / N3
- [ ] Decisions D-004 to D-013 answered

## Increment 1: fixes

- [ ] R1 `StepList` responsive
- [ ] R2 code blocks and tables scroll inside the article
- [ ] P1 portfolio and case-study LCP images eager + `fetchpriority`
- [ ] A1 placeholder contrast
- [ ] A2 24 px targets in footer and back links
- [ ] A3 CTA band inside a landmark
- [ ] A4 logo alt
- [ ] A5 empty `th`
- [ ] A6 reduced motion
- [ ] C6 autocomplete
- [ ] V8 hard-coded colour
- [ ] V4 one `Faq` component, JSON-LD unchanged
- [ ] V5 home pillar cards are links

## Increment 2: design system

- [ ] DS1 type scale (D-004)
- [ ] DS2 one label style (D-005)
- [ ] DS3 `TextLink`, `MetaRow`, `ProjectCard`
- [ ] DS4 hero balance
- [ ] DS5 breakpoints normalised

## Increment 3: navigation and conversion

- [ ] N1 language switcher (D-011)
- [ ] N2 blog flag in both menus (D-008)
- [ ] N3 mobile menu keyboard behaviour
- [ ] N4 profile links (D-013)
- [ ] N5 booking path (D-006)
- [ ] N6 form states
- [ ] N7 conversion events

## Increment 4: content and trust

- [ ] T1 testimonials confirmed (D-007)
- [ ] T2 case-study related links
- [ ] T3 blog covers
- [ ] C5 remove placeholder project (D-009)
- [ ] T4 related articles per service
- [ ] AI1 AI & Automation page (D-010)

## Per-increment verification (repeat every time)

- [ ] `pnpm test` green (64+ tests)
- [ ] `pnpm check`: no new errors beyond the 2 that predate this work
- [ ] Playwright e2e green (needs port 4331 free)
- [ ] `node scripts/redesign-baseline.mjs` re-run; diff against `baseline/metrics.json`: no new overflow, small targets, axe violations or console errors
- [ ] Screenshots of affected pages in `after/<increment>/` at 375/768/1440, compared with the baseline
- [ ] fr, en and ar checked; ar right-to-left layout correct
- [ ] Keyboard: tab order, visible focus, no traps
- [ ] Lighthouse on the 7 pages: perf, a11y, SEO not lower than baseline
- [ ] Titles, descriptions, canonicals, hreflang, JSON-LD and `llms.txt` unchanged unless the increment says otherwise
- [ ] One-line commit per increment

## Definition of done (from the brief)

- [ ] Recognisably MAKRAZ: logo, ink-on-white, layouts unchanged
- [ ] Stronger hierarchy, consistent components
- [ ] Mobile: no overflow at 320–1920 px, targets ≥ 24 px
- [ ] Accessibility: axe clean + manual keyboard pass
- [ ] Performance ≥ baseline (LCP ≤ 2.5 s on every audited page)
- [ ] SEO structure and URLs unchanged
- [ ] Clear conversion paths with tracking
- [ ] No unconfirmed claims or testimonials
