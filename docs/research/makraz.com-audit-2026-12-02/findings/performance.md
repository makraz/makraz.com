# Performance findings, 2026-12-02 (LAB ONLY, no CrUX/PSI field data)

Tool: Lighthouse 13.5.0 via guarded wrapper (`lighthouse_agentic.py --local`), HeadlessChrome 158. The wrapper returns only the category score, so LCP/INP/CLS/TBT numbers are NOT available. Per-metric CWV pass/fail is therefore not measurable; INP cannot be measured in lab at all (needs field data or a scripted interaction trace). Sandbox: no warning emitted.

## Lab scores (0-100)
| Page | Mobile | Desktop | Prev. audit (mobile) |
|---|---|---|---|
| /fr | 100 | 100 | 100 |
| /ar | 99 | 100 | n/a (blog page 99) |
| /en/services/websites | 100 | 100 | n/a (development 100) |
| /fr/portfolio/palmarena | 99 | 99 | n/a (farblieferant 96) |

Server: TTFB 0.12-0.14s (under 0.8s), HTML 5-7 KB brotli, `cf-cache-status: HIT`. Portfolio mobile is up from 96 to 99, no regressions after self-hosted fonts, Umami replays or Node 26 (build-time only, no runtime effect).

## Third-party cost
| Script | Size (br / raw) | Loading | Cache |
|---|---|---|---|
| umami.codestika.com/script.js | 4.2 KB / 9.3 KB | `defer`, non-blocking | max-age 86400 |
| umami.codestika.com/recorder.js (replays) | 44 KB / 191 KB | injected by inline script at parse time, runs async | max-age 86400 |

Both are the only third-party origins (extra DNS/TLS to one host). Replays are the one real field risk for INP: the recorder observes DOM mutations and input events on every page for every visitor.

## Findings
1. **Replay recorder on all visitors (INP risk)** - Severity: medium (unmeasured). Evidence: recorder.js is 191 KB raw JS, loaded on every page in `src/components/seo/Analytics.astro`; lab score stays 99-100 but lab has no real interaction. Fix: sample sessions (inject only for a percentage, e.g. `Math.random() < 0.2`) and load after `load`/`requestIdleCallback`; skip on /contact form pages if typing latency matters. Verify: record a Chrome DevTools Performance trace of a menu/lang-switch click and form typing with and without recorder, INP under 200ms; later check CrUX INP p75.
2. **Portfolio hero LCP image not prioritised (carried over, still open)** - Severity: low. Evidence: palmarena hero `<img loading="eager" decoding="auto" width=1440 height=900>` with srcset/sizes, no `fetchpriority="high"`; same `loading="eager"` call on aya, farblieferant, phpmorocco (`src/pages/[lang]/portfolio/*.astro`, `Screenshot` component). Fix: pass `fetchpriority="high"` (and `decoding="async"`) through `Screenshot` for eager heroes. Verify: Lighthouse LCP request discovery/priority insight clears; palmarena mobile 99 to 100.
3. **No preload for primary font; swap with fallback (CLS/LCP risk)** - Severity: low. Evidence: 8 Instrument Sans + 16 IBM Plex Arabic `@font-face`, all `font-display:swap`, no `<link rel=preload as=font>` in `<head>` (grep of rendered HTML). Weights 400/500/600/700 are all imported in `src/styles/global.css`. Fix: preload the latin 400 and 600 woff2 (Instrument Sans) and the arabic 400 woff2 on `/ar`; drop unused weights; add `size-adjust` fallback metrics. Verify: Lighthouse CLS stays under 0.1 and the font request starts at HTML parse; the network waterfall shows font before first paint.
4. **Large single CSS file with inlined base64 fonts** - Severity: low. Evidence: one `/_astro/logo-black.*.css`, 56 KB raw / 17 KB brotli, render-blocking, immutable cache (good). Arabic subset faces are inlined as `data:font/woff2` in it, and all four languages' subsets ship to every page. Fix: limit `@fontsource` imports to needed subsets (`@fontsource/*/latin-400.css` style) or `unicode-range`-only files. Verify: CSS under 12 KB brotli, FCP/LCP unchanged or better.
5. **Analytics cache window short and CSP loose** - Severity: info. Evidence: umami assets `max-age=86400, must-revalidate` (their server, not controllable here). Fix: optional self-host/proxy via Worker with longer cache. Verify: repeat view shows 0 revalidation requests.
6. **Logo PNG used at 30-40px (carried over)** - Severity: low. Evidence: `logo-black/white.png` served as PNG. Fix: SVG/WebP. Verify: file under 5 KB.

Resolved since last audit: hashed `/_astro` assets confirmed `public, max-age=31536000, immutable` (was unchecked). HTML `max-age=0, must-revalidate` is fine behind Cloudflare HIT.

## Score: 95/100 (lab-only; field INP/LCP/CLS unverified)
