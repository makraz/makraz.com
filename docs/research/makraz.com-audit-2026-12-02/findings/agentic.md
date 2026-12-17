# Agent-readiness audit: makraz.com (2026-12-02)

Lighthouse Agentic Browsing: unavailable (PSI HTTP 429 daily quota, mobile and desktop). No key configured. Re-run after `/seo google setup`.
Agent-UX heuristic (separate from Lighthouse): 100/100, complete (436 a11y nodes, 28 interactive, 0 unnamed, 12 landmarks). Previous audit: 96.
Browser sandbox: no `sandbox: false` warning seen.

## Access policy (robots.txt, single `*` group, Allow: /)
- Training crawlers: allowed by default, no named group, no Content-Signal.
- Search crawlers: allowed.
- User-triggered agents: allowed (vendor behaviour: Claude-User honours robots; ChatGPT-User may not; Perplexity-User and Google-Agent generally ignore).

## Verification of the recent commit
| Item | Result |
|---|---|
| llms.txt | PASS. 200 text/plain, 25 KB, all 121 listed makraz.com URLs return 200. llms-full.txt is 404 (optional). |
| Markdown copies | PASS. /{fr,en,ar}/{services,portfolio,contact,blog}.md and blog/<slug>.md return 200 text/markdown; unknown slug 404. |
| WebMCP tools | PARTIAL. Source (src/components/seo/WebMcp.astro) registers 5 tools that fetch those .md files, so the backing data works. Runtime registration not confirmed: the static scan sees 0 registerTool sites (it uses `provideContext`), and Lighthouse could not run. |
| Per-locale RSS | PASS. /{fr,en,ar}/rss.xml parse as valid XML, 6 items each; discoverable via `<link rel=alternate>` and Link header. /rss.xml is 404 (fine). |
| Agent-skills discovery | PASS. /.well-known/agent-skills/index.json 200, SKILL.md 200, sha256 matches the index. Link header `rel=https://agentskills.io/rel/skills-index` on /, /fr, /en, /ar. |
| og:image / twitter:image | PASS. og-image.png is 1200x630 (29 KB), width/height/alt set, twitter:card summary_large_image and twitter:image present; blog posts reuse the same generic image. |

## Findings
1. P2 WebMCP registration unverified, entry point only `navigator.modelContext`.
   - Evidence: agentic_check webmcp-entry-point warn (document.modelContext false); the component uses `provideContext`, which may differ from the current draft (checked 2026-09-23 vendor matrix; W3C Community Group draft, WebKit opposes).
   - Fix: in src/components/seo/WebMcp.astro use `const mc = document.modelContext ?? navigator.modelContext` and register with the method the current draft names (registerTool), falling back to provideContext.
   - Verify: Lighthouse `webmcp-registered-tools` lists 5 tools (4 when BLOG_MAINTENANCE), or in Chrome with the flag run `navigator.modelContext` tool listing.
2. P2 No Content-Signal in public/robots.txt (still open from last audit; draft, not enforcement, Google ignores it).
   - Fix: add `Content-Signal: search=yes, ai-input=yes, ai-train=<your policy>` under `User-agent: *` once policy is decided.
   - Verify: `curl -s https://makraz.com/robots.txt | grep -i content-signal`; agentic_check content-signal becomes pass.
3. P3 Lighthouse fraction unavailable (PSI quota). Fix: configure a Google API key. Verify: `lighthouse_agentic.py https://makraz.com --strategy both --json` returns X/N.
4. P3 Markdown negotiation absent: `Accept: text/markdown` on /fr returns HTML, no `Vary: Accept`. `.md` siblings work and are advertised via Link, so this is an opportunity only. /index.md is 404.
5. P3 Blog post HTML pages carry no `rel=alternate type=text/markdown` link or Link header to their own .md copy (the .md exists). Optional fix: add it in the blog post layout and public/_headers. Verify: `curl -sI https://makraz.com/fr/blog/<slug> | grep -i markdown`.
6. P3 Minor: RSS channel `<link>` is `/fr/blog/` (trailing slash) while canonical pages are slashless. Fix in src/pages/[lang]/rss.xml.ts.
7. P3 Contact form is Turnstile-gated (carried over); email/WhatsApp are in contact.md and llms.txt.

## Delta vs previous audit (docs/research/makraz.com-audit)
- Resolved/new passes: markdown siblings, RSS, agent-skills, Link headers, llms.txt verified; Agent-UX 96 to 100.
- Still open: Content-Signal, WebMCP entry point, Lighthouse unavailable, negotiation.

## Standards status (checked 2026-09-23 vendor matrix)
WebMCP, Content-Signal, ai-catalog.json and Web Bot Auth are drafts or proposals; llms.txt is a community spec. ai-catalog.json is absent (opportunity, not a defect; agent-skills index serves that role). No ranking or citation effect is implied.
