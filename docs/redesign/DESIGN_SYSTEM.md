# MAKRAZ design system

The current system as built (source of truth: `src/styles/global.css` `@theme` and `@layer components`), and the consolidations the roadmap proposes. Everything marked **Proposed** waits for approval in DECISIONS.md.

`DESIGN.md` in the repo root is an external design analysis (Airbnb) that the site borrowed principles from, not MAKRAZ's spec. This file is the MAKRAZ spec.

## Principles (kept)

1. One near-black ink (#222222, never pure black) on white. No accent colour.
2. Hierarchy from weight, whitespace and hairlines more than size.
3. Flat by default. One shadow tier, only for things that float on hover.
4. Soft corners graded by size: 8 px controls, 14 px cards and media, pills fully round.
5. Press states change colour only: no movement, no glow.
6. Every string in fr, en and ar; ar is right-to-left with IBM Plex Sans Arabic and no letter-spacing.

## Colour tokens (current)

| Token | Value | Use |
|---|---|---|
| `ink` | #222222 | Text, primary buttons, the CTA band |
| `ink-soft` / `txt-2` | #3f3f3f | Body text, primary button hover |
| `txt-3` | #6a6a6a | Secondary text, kickers |
| `txt-4` | #717171 | Small labels (4.81:1 on white; **only 4.35:1 on `surface-strong`**, see A1) |
| `paper` / `card` | #ffffff | Page and card background |
| `surface-soft` | #f7f7f7 | Ghost button hover |
| `surface-strong` | #f2f2f2 | Image placeholders, screenshot backdrops |
| `line` / `line-mid` / `line-strong` | #ebebeb / #dddddd / #c1c1c1 | Hairlines, field borders, dashed placeholders |
| `line-dark` | #262626 | Hairlines on the dark band |
| `ondark-1/2/3` | #d4d4d4 / #a3a3a3 / #737373 | Text on the dark band |

**Proposed:**

- A semantic layer on top, with no new colours: `text-primary` = ink, `text-body` = txt-2, `text-muted` = txt-3, `text-subtle` = txt-4, `border-subtle` = line, `border-default` = line-mid.
- Functional colours for form states only: error #c13515 (passes AA on white), success shown as ink text plus an icon rather than green. These are the only non-grey values, and they never appear outside form feedback.
- Rule: `txt-4` never sits on `surface-strong`; use `txt-3` there.

## Typography (current)

Fonts: Instrument Sans 400/500/600/700 (Latin), IBM Plex Sans Arabic 400–700 (ar), both self-hosted via Fontsource.

| Class / role | Size / line-height | Weight | Where |
|---|---|---|---|
| `.text-h1` | 28 / 1.25, −0.01em | 700 | Every page h1, the CTA band line |
| `.text-h2` | 22 / 1.25, −0.02em | 600 | Section headings |
| `.text-h2-sub` | 20 / 1.2 | 600 | Portfolio project names |
| Card heading (ad hoc) | 16–17 px | 600–700 | Cards, FAQ questions, steps |
| Body | 16 / 1.6–1.65 | 400 | Running text; 17 / 1.75 in case-study prose |
| Small body | 14–15 px | 400 | Card text, lists |
| `.text-kicker` | 14 / 1.3 | 500, `txt-3` | Section eyebrow, sentence case |
| Tracked label (ad hoc) | 12 px, uppercase, .2em | 600, `txt-4` | Case-study meta, engagement block, blog |
| Case-study h2 (ad hoc) | clamp(30–42 px) / 1.1, −0.03em | 700 | Case-study sections only |

Sizes found in templates: 16 px ×78, 15 ×72, 14 ×46, 17 ×40, 13 ×23, 12 ×20, 20 ×5, which is seven body sizes for one system.

**Proposed** (pending D-004):

| Role | Size | Notes |
|---|---|---|
| Display (home hero h1 only) | `clamp(36px, 4.2vw, 56px)` / 1.08, −0.02em, 700 | The one large moment; low end of the brief's range |
| Page h1 | `clamp(30px, 3vw, 40px)` / 1.15, 700 | Services, portfolio, case studies, about, contact, blog |
| Section h2 | `clamp(22px, 2vw, 28px)` / 1.25, 600 | Replaces `.text-h2` and the 42 px case-study h2 |
| Card h3 | 18 / 1.3, 600 | Replaces the 16/17 px ad hoc card headings |
| Body | 16 / 1.65 (17 in long-form prose) | |
| Small | 14 / 1.5 | Replaces 13 and 15 px |
| Meta | 13 / 1.4, 500 | Replaces both the kicker and the tracked uppercase label |

That is seven roles instead of fourteen ad hoc sizes. Arabic keeps `letter-spacing: 0` and gets +2 px on body sizes if a check shows it reads small (to verify in Phase 1).

## Spacing and layout (current)

- Container: `max-width: 1280px`, 32 px side padding, 24 px under 744 px.
- Section: `.mk-section` 64 px top and bottom; heroes use `pt-16 pb-16`.
- Grids: 2-column text/media `1.25fr / 1fr` with 64 px gap; card grids 3-up → 2-up at 900 px → 1-up at 600 px.
- Breakpoints: **900 px** is the main one (82 uses); one-offs at 760, 743, 600 and 560 px.

**Proposed:** keep 900 px as the main break and normalise the one-offs to two more, `md` = 600 px and `lg` = 900 px (with 760 and 560 folded in). Spacing scale 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. Section rhythm 64 px desktop, 48 px mobile.

## Components

As implemented on 2026-12-17 (V2 Phases 1–8). The "before" column is the Phase 0 state.

| Component | Now | Before |
|---|---|---|
| Header + desktop nav | `Header.astro`; Blog included via `SHOW_BLOG_IN_MENUS` | 5 items |
| Mobile nav | 44 px burger, `aria-expanded`, Escape closes and refocuses, closes above 900 px, primary CTA and language pills inside | toggle only |
| Language switcher | The two other languages side by side, `hreflang` + `lang` | one cycling pill |
| Buttons `.btn-*` | unchanged, plus `:disabled` | |
| Text link | `.mk-link` (underlined, 24 px min height) | ~20 inline copies |
| Labels | `.text-meta` (13 px sentence case) | 12 px uppercase |
| Headings | `.text-display`, `.text-h1`, `.text-h2`, `.text-h2-sub`, `.text-h3` | all h1 28 px, case h2 42 px |
| Home pillar card | link card with arrow and sub-service pills | not a link |
| `StepList` | `<ol>`, 1 → 2 → N columns at 600 / 900 px | inline grid, overflowed at 320 px |
| `Faq` | native `<details>`, one style, optional backtick → `<code>` | 3 copies, 2 styles |
| `CaseStudy` | one template: hero, facts `<dl>`, eager hero image, prose, gallery, services used, next project | 4 page copies |
| `Breadcrumbs` | `<nav><ol>`, `aria-current`; pairs with BreadcrumbList JSON-LD | back links |
| `BlogCover` | typographic ink-on-white cover from category + title, decorative | grey placeholder |
| Article prose `.mk-article` | site type scale, scrollable tables/code, wrapping inline code, TOC from 4 h2s, related posts | 16 px h2, `#3a3a3a` text |
| Form fields `.mk-field` | `aria-invalid` danger border, `.mk-field-error`, disabled | no error state |
| `ContactForm` | labels with `for`, autocomplete, inline errors with `aria-describedby`, submitting state, live region, optional project type | status text only |
| CTA band | inside `<main>` | outside landmarks |
| Footer | 32 px link rows, Blog via flag | Blog always |
| `Screenshot` | `fetchpriority="high"` when eager | |

Not extracted on purpose: a shared `ProjectCard`. The home grid (compact, 3 up) and the portfolio list (alternating rows with bullets and two links) share only the image, so one component would be all props.

## States every interactive component must have

hover (colour only), `:focus-visible` (2 px ink ring, 2 px offset; white on the dark band), active (darker), disabled (`txt-4` on `surface-strong`, `cursor: not-allowed`), and a 24×24 px minimum target.
