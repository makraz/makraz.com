# Agentic readiness: makraz.com (checked 2026-12-01)

Lighthouse Agentic Browsing: UNAVAILABLE (PSI HTTP 429 daily quota, mobile and desktop; no API key). No X/N reported. Re-run with a Google API key.
Agent-UX heuristic (/fr/contact): 96/100, complete (separate from Lighthouse). 255 a11y nodes, 0 unnamed interactive. Only deduction: 1 input without label = the hidden honeypot `website` (aria-hidden, tabindex -1), a false positive. Turnstile widget is an iframe, not exposed in the static a11y tree; an agent cannot pass it (by design).

Access policy (robots.txt: single `User-agent: *` / `Allow: /`, no named groups, no Content-Signal)
- Training: allowed (falls through to *)
- Search: allowed
- User-triggered: allowed; ChatGPT-User/Perplexity-User/Google-Agent may ignore robots.txt anyway
- WAF: spot-check with 4 UA strings (ClaudeBot, GPTBot, OAI-SearchBot, ChatGPT-User) on /fr returned 200 each (UA string only, not verified-bot IPs; AI Crawl Control rules for real crawler IPs not testable from here). The orchestrator did not request the --ua-matrix; this was a 4-request spot check.

Passing: server-rendered (653 words w/o JS), robots 200, llms.txt 200 text/plain 21 KB (Lighthouse rules pass; llms-full.txt 404, optional), /fr/contact.md /fr/portfolio.md /fr/services.md serve text/markdown, true 404s, Link headers advertise llms.txt, skills index and sitemap, /.well-known/agent-skills/index.json 200 (1 skill with sha256). No hidden AI-directive text found in llms.txt or robots.txt (the robots.txt comment about llms.txt is a plain pointer, not an instruction).

## Findings
1. P2 WebMCP entry point (draft, W3C CG, checked 2026-09-23). Evidence: src/components/seo/WebMcp.astro uses only `navigator.modelContext.provideContext`; checker sees document.modelContext false. Static scan shows 0 registerTool sites (tools are passed via provideContext, so scan undercounts). Fix: `const mc = document.modelContext ?? navigator.modelContext`; verify tools at runtime with lighthouse_agentic.py webmcp-registered-tools once PSI quota is back. Effort S. Surface: src/components/seo/WebMcp.astro.
2. P2 No Content-Signal in robots.txt (draft/preference, not enforcement; Google does not act on it). Opportunity: state intent, e.g. `Content-Signal: search=yes, ai-input=yes, ai-train=no` under `User-agent: *`. Decide training policy first; named groups only if policy differs by purpose. Effort S. Verify: curl robots.txt. Draft in fixes/03-robots-or-llms.txt. Note Cloudflare managed robots.txt, if enabled, may overwrite this.
3. P3 Markdown negotiation: `Accept: text/markdown` on /fr returns text/html, no `Vary: Accept`. .md siblings work, so this is optional. Also /index.md 404. Not a defect.
4. P3 Contact form for agents: Turnstile blocks automated submission; email/WhatsApp are in the page and llms.txt. Consider listing contact@ in the skill file. Optional WebMCP read-only tool already covers content; do not add a submit tool without a human-in-the-loop. Effort S.
5. P3 Honeypot input `website` lacks label (checker false positive); no change needed.
6. P3 Absent, not defects: ai-catalog.json (ARD draft), A2A card, API catalog, OAuth metadata (no such services). Web Bot Auth proposal not applicable.
7. Info: PSI quota. Verify: `lighthouse_agentic.py https://makraz.com --strategy both` with a key.

Verify checks use curl -sI https://makraz.com/ and the scripts in the claude-seo plugin.
