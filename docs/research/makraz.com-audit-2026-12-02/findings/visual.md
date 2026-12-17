# Visual findings: makraz.com (2026-12-02)

Screenshots: ../screenshots/{fr,ar,en_services_development,fr_a-propos,fr_portfolio_palmarena}_{desktop,mobile}.png (1920x1080; 375x812 @2x). Sandbox on. Raw analyze_visual output in ../raw/vis_*.json.

## Pass summary
- No horizontal scroll, overlaps or text overflow on all 5 pages; viewport meta present; base font 16px (raw/vis_*.json).
- /ar RTL correct: logo right, burger and lang pill left, text right-aligned, headline and CTAs right-aligned, illustration mirrored (screenshots/ar_mobile.png, ar_desktop.png).
- /fr and /ar mobile: H1 plus both CTAs ("Book a free intro call" and "See our work") above the fold (ar_mobile.png).
- Header pill and burger ~40x40 CSS px: passes WCAG 2.2 AA 24px.

## Comparison with previous audit (2026-12-01)
All six prior findings are unchanged; none fixed (screenshots visually identical on the inner pages; /hamza-makraz.jpg still max-age=0, logo img still no width/height). No regressions, no new issues.

## Findings
1. Inner pages have no CTA above the fold on mobile. Severity: Medium. Surface: /en/services/development, /fr/portfolio/palmarena, /fr/a-propos. Evidence: screenshots/en_services_development_mobile.png, fr_portfolio_palmarena_mobile.png (back-link, H1, intro only; header CTA hidden behind burger). Analyzer cta_visible=true is a false positive (counts nav). Fix: show a compact "Start a project" button in the mobile header or a sticky bottom bar, or a CTA under the intro. Verify: at 375x812 a /contact link is visible without scrolling or opening the menu.
2. Header controls 40px, below 48px mobile guideline. Severity: Low. Evidence: all *_mobile.png. Fix: min-h/w 44-48px on lang pill and burger. Verify: getBoundingClientRect >= 44.
3. Lang switcher shows only code (AR/EN/FR); confirmed in HTML: <a> has no aria-label or lang attr, text is just "AR". Severity: Low. Evidence: en_services_development_mobile.png. Fix: aria-label with language name plus hreflang/lang attrs. Verify: accessibility tree shows "Arabic"/"Français".
4. /hamza-makraz.jpg served from /public, unoptimized, cache-control max-age=0 must-revalidate. Severity: Low. Surface: /fr/a-propos. Evidence: curl -I; fr_a-propos_desktop.png. Fix: move to src/assets with Image, or long immutable cache. Verify: webp srcset in HTML; immutable cache header.
5. Logo img lacks width/height attributes (CSS-sized, no shift seen). Severity: Info. Evidence: img tag in HTML. Fix: add width/height=34. Verify: attributes present.
