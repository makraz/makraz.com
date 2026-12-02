# Technical SEO findings: makraz.com (2026-12-01)
Score 88/100. No Critical/High. Details with evidence and verify checks in technical.json.

- Medium: HSTS absent (curl and transport_check). Owner reported done; not live. Hosting/DNS, S effort. Always Use HTTPS works (http -> 301 https).
- Medium: makraz.ma -> www.makraz.com -> makraz.com -> /fr (3x 301). Collapse to makraz.ma -> https://makraz.com/fr.
- Low: /fr/ and /fr/portfolio/ return 307 instead of 301 to slashless.
- Low: no CSP, nosniff, X-Frame-Options; logo images without width/height; 15 thin pages (<300 words, two blog posts worth expanding); sitemap lastmod identical on all URLs; 5 titles 66-69 chars.
- Pass: 123/123 200, no chains/orphans/duplicates, canonicals self-referencing, hreflang fr/en/ar + x-default reciprocal, old slugs 301, robots allow all (PerplexityBot 200), sitemap valid, TLS 1.3, static SSG, viewport, RTL.
