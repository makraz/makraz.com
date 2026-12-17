# MAKRAZ V2: roadmap

Ordered by value to visitors divided by effort and risk. Each increment is one reviewable commit (or a few), verified with the checks in CHECKLIST.md before the next starts. IDs refer to findings in AUDIT.md and decisions in DECISIONS.md.

Complexity: **S** under 2 h, **M** half a day to a day, **L** more than a day.

## Increment 1: fixes that need no decision (do first)

Bugs and accessibility failures. No visual identity change; nothing to approve beyond "go".

| ID | Issue | Improvement | Pages / components | Cx | Risk | Depends | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R1 | Steps grid stays 3–4 columns on phones, so words break and the page scrolls sideways | Extract `StepList`: 1 column under 600 px, 2 under 900 px, n above | `services/[slug].astro`, new `StepList.astro` | S | Low | none | 0 overflow on all 60 service URLs at 320–430 px; step titles never break mid-word |
| R2 | Code blocks and tables overflow on phones | Wrap `pre` and `table` in prose in `overflow-x:auto`, keyboard-focusable (`tabindex=0`, labelled) | `blog/[slug].astro` prose styles | S | Low | none | 0 page-level overflow on the 18 article URLs at 320 px; the block scrolls on its own |
| P1 | Portfolio LCP 3.7 s: first image lazy-loaded | `loading="eager" fetchpriority="high"` on the first portfolio image and each case-study hero | `portfolio.astro`, `portfolio/*.astro`, `Screenshot.astro` prop | S | Low | none | Lighthouse mobile LCP ≤ 2.5 s and perf ≥ 95 on `/fr/portfolio` and one case study |
| A1 | Placeholder labels 4.35:1 | `txt-3` instead of `txt-4` on `surface-strong` | `ImagePlaceholder.astro` | S | Low | none | axe `color-contrast` 0 on all routes |
| A2 | Footer and back links under 24 px | `py-1`/min-height 24 px on footer links and back links | `Footer.astro`, service and case-study back links | S | Low | none | Baseline script: 0 small targets outside inline text at 375 px |
| A3 | CTA band outside landmarks | Render it as the last child of `<main>` (or `<aside aria-label>`) | `Base.astro`, `CtaBand.astro` | S | Low | none | axe `region` 0 |
| A4 | Logo alt repeats "MAKRAZ" | `alt=""` on the logo image; the link keeps the visible text | `Header.astro`, `Footer.astro` | S | Low | none | axe `image-redundant-alt` 0 |
| A5 | Empty table header | Give the first `th` text, or make it a `td` | `kiri-vs-orbstack` ×3 | S | Low | none | axe `empty-table-header` 0 |
| A6 | No reduced-motion support | Wrap smooth scroll and transitions in `prefers-reduced-motion: no-preference` | `global.css` | S | Low | none | With reduced motion emulated, no smooth scroll and no transitions |
| C6 | No autocomplete | `autocomplete="name" / "email" / "organization"` | `ContactForm.astro` | S | Low | none | Attributes present; e2e still green |
| V8 | Hard-coded #3a3a3a | Use `txt-2` | `portfolio/*.astro` | S | Low | none | No hex colours in templates (grep) |
| V4 | Three FAQ implementations | One `Faq` component (hidden marker, "+" rotating to "−", `aria` from native `<details>`), used on service, blog and contact | new `Faq.astro` + 3 pages | M | Low (FAQPage JSON-LD must stay identical) | none | One implementation; same JSON-LD output (diff of built HTML); keyboard toggle works |
| V5 | Home service cards not clickable | Make each pillar card a link to its pillar page, reusing `ServiceCard` styling | `index.astro` | S | Low | none | Each card is one link with visible hover and focus; no nested links |

Estimate: about 1.5 days for all of increment 1.

## Increment 2: design system consolidation (needs D-004, D-005)

| ID | Issue | Improvement | Pages / components | Cx | Risk | Depends | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| DS1 | 14 ad hoc type sizes; inverted case-study hierarchy (V1) | Implement the approved scale as `@layer components` classes; migrate templates | `global.css`, all pages | L | Medium: visible on every page; ar line-length check | D-004 | Only scale classes in templates (grep for `text-[1`…); h1 > h2 > h3 on every page; before/after screenshots signed off |
| DS2 | Two label styles (V3) | Single meta style | case studies, service engagement block, blog | S | Low | D-005 | 0 `uppercase` in templates except `mycard` |
| DS3 | Duplicated blocks | Extract `TextLink`, `MetaRow`, `ProjectCard` | home, portfolio, case studies | M | Low | DS1 | Case-study pages shrink; built HTML identical apart from intended changes |
| DS4 | Hero balance (V2) | With the display size, rebalance hero columns (text ~55 %, illustration ~45 %), illustration with explicit dimensions and `fetchpriority` | `index.astro` | S | Low | DS1 | 1440, 1024, 768, 375 screenshots approved; CLS stays 0 |
| DS5 | Breakpoint one-offs | Normalise 760/560 into 600/900 | 6 templates | S | Low | none | Baseline: no new overflow at any of the 9 widths |

## Increment 3: navigation, footer, conversion (needs D-006, D-008, D-011, D-013)

| ID | Issue | Improvement | Pages / components | Cx | Risk | Depends | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| N1 | Switcher cycles; Arabic 2 clicks away (C8) | Show both other languages | `Header.astro` | S | Low | D-011 | Every locale reachable in 1 click from every page; `hreflang`-matched URLs |
| N2 | Blog flag mismatch (C2) | Header and footer follow `BLOG_IN_MENUS` | `Header.astro`, `Footer.astro` | S | Low | D-008 | Both menus agree; e2e blog tests updated |
| N3 | Mobile menu keyboard behaviour (A8) | Escape closes, focus returns to the button, focus stays in the menu while open | `Header.astro` | S | Low | none | Manual keyboard pass recorded in CHECKLIST |
| N4 | No profile links (C4) | Footer "Suivre" group + `sameAs` | `Footer.astro`, `entities.ts` | S | Low | D-013 | Links render in 3 locales; JSON-LD validates |
| N5 | Booking button opens a form (C1) | Link to the booking tool, or relabel to match the form | `CtaBand.astro`, home hero, i18n | S–M | Low | D-006 | Button text matches what happens; booking opens in one click if a tool exists |
| N6 | Form has no visible states | Field-level errors (`aria-invalid`, `aria-describedby`), submitting state on the button, success panel; optional "Type de projet" select | `ContactForm.astro`, `/api/contact` unchanged | M | Medium: the form is the main conversion path | none | Error announced by screen reader; submit disabled while sending; success replaces form; e2e covers success and error |
| N7 | No conversion tracking (C3) | `dataLayer.push` on CTA click, form success, `mailto:`/`tel:`/`wa.me` clicks; no form content in events | small inline script in `Analytics.astro` | S | Low | D-003 | Events visible in GTM Preview; no PII in payloads |

## Increment 4: content and trust (needs D-007, D-009, D-010, D-012)

| ID | Issue | Improvement | Pages / components | Cx | Risk | Depends | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| T1 | Anonymous testimonials | Keep confirmed ones; add name, role and company where agreed | `index.astro`, i18n | S | Low | D-007 | Only confirmed quotes remain |
| T2 | Case studies are dead ends | "Services used" links + "Next project" at the end of each case study | 4 case studies, new `RelatedLinks` | M | Low | DS3 | Every case study links to ≥1 service and to the next case study |
| T3 | Blog covers are grey placeholders (A1) | Build-time typographic covers in the brand style (ink on white, category, title, MAKRAZ mark), SVG → PNG, also used as `og:image` | blog index, articles, new generator script | M | Low | none | 6 × 3 covers; no placeholders left; OG image per article |
| C5 | "Projet à venir" placeholder | Remove | `portfolio.astro` | S | Low | D-009 | No dashed placeholder on public pages |
| T4 | Weak related-article pairing | Choose the related article per service in content frontmatter | `content/services` | S | Low | none | Each service shows a topical article or none |
| AI1 | AI & Automation service | New pillar or leaf page in the existing template | services content, routes, i18n | L | Medium: taxonomy + SEO | D-010 | Page in 3 locales, sitemap, `llms.txt`, JSON-LD, internal links |

## Increment 5: service and case-study templates

The service detail template already has most of the brief's 10 sections: intro, problem, what's included, steps, case study, engagement model, FAQ, related article, related services, CTA. Missing: "deliverables" and "business benefits" as distinct blocks.

Proposal: only add them where the content exists, as optional frontmatter fields, so no empty sections. Case studies get the standard order: context → challenge → scope → solution → stack → deliverables → verified results (only where a number is confirmed) → live link. **Cx M–L, depends on content from you.**

## Not planned (and why)

- Portfolio filters: 5 projects don't justify them (the brief agrees).
- Services dropdown in the header: the services page already has quick-access pills to 9 of the main services; a dropdown adds JS for little gain.
- Animation library, new fonts, new colours: excluded by the brief.

## Verification after every increment

Re-run `scripts/redesign-baseline.mjs` and diff `metrics.json`; Lighthouse on the 7 pages; `pnpm test`, `pnpm check` (stays at the 2 errors that predate this work), Playwright e2e; before/after screenshots in `docs/redesign/after/<increment>/`. Details in CHECKLIST.md.
