# Visual findings: makraz.com (2026-12-01)

Screenshots (desktop 1920x1080, mobile 375x812 @2x) in ../screenshots/: fr, ar, en_services_development, fr_portfolio_palmarena, fr_a-propos, each _desktop.png and _mobile.png. Browser sandbox active (sandbox: true).

## Pass summary
- No horizontal scroll, no overlaps, no text overflow, viewport meta present, base font 16px on all 5 pages (analyze_visual.py).
- Arabic RTL correct: dir mirrored, nav order reversed, logo right, CTA/lang switcher left, hero illustration flipped (rtl:-scale-x-100), process steps 01 starts right (ar_desktop.png, ar_mobile.png).
- Header controls (lang pill, burger) render ~40x40 CSS px, above WCAG 2.2 AA 24px and below the 48px guideline (all *_mobile.png).

## Findings
1. Inner pages have no primary CTA above the fold on mobile. Severity: Medium. Effort: S. Surface: /en/services/development, /fr/portfolio/palmarena, /fr/a-propos.
   Evidence: en_services_development_mobile.png and fr_portfolio_palmarena_mobile.png show only a back-link, H1, intro, and body; no contact/quote button (header "Start a project" button hidden on mobile, burger only). analyze_visual reports cta_visible true, likely counting the nav. Verify: at 375x812, a link to /contact is visible without scrolling or via a sticky bar.
2. Mobile home hero: H1 and both CTAs fit above fold, but illustration is pushed below (ar_mobile.png, 320px max). Severity: Info/Low. Effort: S. Surface: /fr, /ar. Verify: none needed; acceptable. Optional: LCP is an SVG with eager loading, fine.
3. Header controls are 40px, under the 48px mobile guideline (AA passes). Severity: Low. Effort: S. Surface: site header. Evidence: *_mobile.png header pills. Verify: computed size >= 44-48px on mobile.
4. Language switcher shows only target code ("AR", "EN", "FR") on mobile. Severity: Low. Effort: S. Surface: header. Evidence: en_services_development_mobile.png. Verify: control has aria-label/lang attr with the full language name (not checked in DOM).
5. /hamza-makraz.jpg is served from /public: not processed by Astro (no webp/srcset), cache-control max-age=0 must-revalidate. Severity: Low. Effort: S. Surface: /fr/a-propos (and Person schema). Evidence: curl -I, img tag has no srcset. Verify: moves to src/assets with Image component; immutable cache or hashed URL.
6. Logo imgs lack width/height attributes (sized via CSS classes only). Severity: Info. Effort: S. Surface: header/footer. No layout shift seen. Verify: width/height added.

## Images assessment (score 90/100)
- Alt text present, localized (FR/AR) and descriptive on all content images; decorative hero SVG and footer logo correctly alt="" (+aria-hidden).
- Cards/portfolio: WebP, srcset 600/900/1400, sizes, width/height set, lazy below fold, eager for hero (palmarena-hero).
- Deductions: finding 5 (unoptimized founder JPG), finding 6 (logo dimensions), /en/services/development has no content imagery. Alt for palmarena-hero is generic but OK.
- Not checked: actual byte sizes of the _astro webp files, palmarena fetchpriority.
