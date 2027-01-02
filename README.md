# makraz.com

Production site for [makraz.com](https://makraz.com), built with Astro on Cloudflare Pages/Workers. Visual and copy source of truth is `design_handoff_makraz_website/` (static HTML prototypes); the spec and implementation plan live under `docs/superpowers/` (`specs/`, `plans/`).

## Stack

- **Astro 7.5** with `@astrojs/cloudflare` 15, `output: 'static'`. Every page is prerendered except the contact API route and, while `BLOG_MAINTENANCE` is on, the blog routes (see [Blog maintenance](#blog-maintenance)).
- Worker config lives in `cloudflare.config.ts` (name, compatibility date, domains, bindings, required secrets). The build writes Cloudflare Build Output to `.cloudflare/output/v1/`: static files in `workers/default/assets/` and the Worker bundle (the contact API route, plus the blog routes during maintenance) in `workers/default/bundle/`. `cf deploy --prebuilt` uploads that output. Migrated from `wrangler.jsonc` + `wrangler deploy` on 2026-12-26.
- Tailwind CSS 4 via `@tailwindcss/vite`.
- `@astrojs/sitemap` for the sitemap, locale-aware (`fr`/`en`/`ar`).
- Content collections: `src/content/blog/` (three articles, `fr`/`en`/`ar`, shared slug via `generateId` in `content.config.ts`) and `src/content/case-studies/` (Farblieferant case study, same 3-locale pattern).

## Routes and i18n

Every page exists in three locales — `/fr`, `/en`, `/ar` — with French slugs used throughout (e.g. `/fr/a-propos`). The root `/` redirects to `/fr`. Arabic pages render right-to-left. Translation strings live in `src/i18n/*.json`, namespaced per page plus a shared `common.*` namespace.

Page titles: each page's `seo.<page>_title` key (or a service's `seoTitle` / an article's `title`) holds only the page's own part. `Base.astro` appends the brand suffix from `seo.title_suffix` ("— MAKRAZ, agence de communication" / "digital agency" / "وكالة رقمية"), so changing that label is one key per locale. The home page passes `brand={false}` because its title already leads with the brand. `tests/seo.test.ts` caps the page's own part at 65 characters; the suffix may run past what Google displays.

## Blog maintenance

`BLOG_MAINTENANCE` in `src/lib/flags.mjs` takes the blog offline temporarily. While it is `true`:

- every `/{fr,en,ar}/blog` URL and every real article answers **503** with `Retry-After` (via `answerBlogMaintenance` in `src/lib/blog-maintenance.ts`) and shows a short notice (`BlogMaintenance.astro`); unknown slugs and locales are 404s. A 503, not a noindexed 200, is what keeps the articles indexed through the outage, so keep it to weeks, not months;
- the blog routes are server-rendered instead of prerendered, switched by the `blog-maintenance` integration in `astro.config.mjs` (a prerendered page is served from static assets and can only ever be a 200);
- Blog disappears from the sitemap and `llms.txt`, and from the menus;
- the e2e suite skips the live-blog tests and runs the `blog maintenance` block instead.

To bring the blog back, set it to `false` and deploy: everything above reverts, and the blog pages are prerendered again.

The menus have their own switch, `BLOG_IN_MENUS` (currently `false`): the header (desktop and mobile) and footer only link to Blog when it is `true` and maintenance is off. Lifting maintenance alone brings the blog pages back without putting them in the menus.

## Contact form / API

`src/pages/api/contact.ts` sends form submissions via Resend and verifies Cloudflare Turnstile. Secrets are read at runtime via `import { env } from 'cloudflare:workers'` (not `import.meta.env`), matching how Cloudflare Pages/Workers inject bindings and secrets in production. If `TURNSTILE_SECRET_KEY` is missing or empty at request time, the route logs a distinct error and returns `500 {ok:false,error:'config'}` instead of calling the verify API with an undefined secret. A filled honeypot field returns a fake success (`200 {ok:true}` / redirect to `#form-sent`) without sending mail, so bots can't tell they were caught.

**Production builds require `PUBLIC_TURNSTILE_SITE_KEY` to be set.** `astro build` runs with `PROD=true`, and `ContactForm.astro` throws during prerender if that var is empty in a production build — this is intentional, so a misconfigured deploy fails loudly instead of shipping a contact form with no widget. Local dev (`npm run dev`) is unaffected since it isn't a production build. For local/CI builds without real keys (e.g. Playwright's `test:e2e`, which runs `npm run build` under the hood), set `ALLOW_MISSING_TURNSTILE=1` as an escape hatch — already wired into `playwright.config.ts`'s `webServer.command`. Do not set it in the deploy/CI build used for production.

## Commands

```bash
npm run dev         # local dev server
npm run build        # astro build -> .cloudflare/output/v1
npm run preview      # workerd-backed preview of the built output (reads .dev.vars)
npm run check        # astro check (TypeScript + template diagnostics)
npm test             # vitest run (unit/integration tests, excludes e2e/)
npm run test:e2e     # playwright test (builds + starts preview itself, pinned to port 4331)
```

`src/i18n/*.json` is the source of truth for all copy; edit it directly. (The one-off `extract-i18n` script that seeded it from the design prototypes was removed on 2026-12-26 with its cheerio dependency.)

## Local development secrets

Secret keys (read via `cloudflare:workers` at runtime) and public build-time vars (read via `import.meta.env`, embedded by Vite) live in two different files — Vite only ever reads `PUBLIC_*` vars from `.env`, not from `.dev.vars`, so keep them separate:

```bash
cp .dev.vars.example .dev.vars   # RESEND_API_KEY, TURNSTILE_SECRET_KEY (secrets, git-ignored)
cp .env.example .env             # PUBLIC_TURNSTILE_SITE_KEY (public; git-ignored, only needed to override the committed value)
```

Fill in real values in both. Both files are git-ignored and must never be committed.

## One-time manual setup (production)

### Cloudflare Workers

`@astrojs/cloudflare` 15 targets **Cloudflare Workers with static assets**, not classic Pages — there is no "output directory" setting to configure in a Pages project.

**Option A — GitHub Actions on push to `main` (the active flow).** `.github/workflows/deploy.yml` runs `pnpm install` → `pnpm test` → `pnpm build` → `cf deploy --prebuilt` on every push to `main`, so a failing unit test blocks the deploy. Requires two repository secrets:

- `CLOUDFLARE_ACCOUNT_ID` — set (`80116bd7a68613c096aa2189fa9e7067`).
- `CLOUDFLARE_API_TOKEN` — **not set yet**, so the deploy step currently *skips* with a warning while tests and build still run. A `wrangler login` OAuth session cannot mint this (it only carries `user (read)`); it has to be created in the dashboard: My Profile → API Tokens → Create Token → **Edit Cloudflare Workers** template → Account Resources `makraz`. Then `gh secret set CLOUDFLARE_API_TOKEN` and re-run the workflow.

Until that token exists, publish with **`npm run deploy`** (`astro build && cf deploy --prebuilt`), which uses your local `cf auth login` session.

Worker secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) are **not** part of this workflow — they live on the Worker itself and persist across deploys; set them once with `cf workers secrets` (or the dashboard). `cloudflare.config.ts` declares them as required but never holds their values. `PUBLIC_TURNSTILE_SITE_KEY` comes from the committed `.env.production`; the workflow deliberately does not set `ALLOW_MISSING_TURNSTILE`, so a missing site key fails the build instead of shipping a dead widget.

Playwright e2e (`npm run test:e2e`) is not in the workflow — it needs browser downloads and a `ALLOW_MISSING_TURNSTILE=1` build, which contradicts the production build gate. Run it locally before pushing anything that touches page structure.

History: no automation existed before 2026-08-03. Every deployment up to that date was a manual `wrangler deploy`, so pushing to `main` did **not** update the live site — that's why commits from 2026-07-26 sat undeployed. Verify what's actually live with `npx wrangler deployments list`.

**Option B — Cloudflare Workers Builds (not used).** The dashboard-native alternative to Option A: Workers & Pages → Create → connect to Git, production branch `main`, build command `npm run build`, deploy command `npx cf deploy --prebuilt`. Redundant with the GitHub Actions workflow — do not enable both, or every push deploys twice.

**Option C — Manual deploy from a local shell** (the fallback whenever Actions is down):

1. `npm run build`
2. `npx cf deploy --prebuilt` (add `--dry-run` first to verify without publishing)
3. Set secrets once (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) with `cf workers secrets` or in the dashboard. `PUBLIC_TURNSTILE_SITE_KEY` comes from the committed `.env.production`.

**Domains and KV, already done (any option).** Both `makraz.com` and `www.makraz.com` are declared as custom domains in `cloudflare.config.ts` and attached to the Worker, and a Cloudflare redirect rule 301s `www` to the apex (verified live). A first deploy on a fresh account may prompt to provision the `SESSION` KV namespace that the `@astrojs/cloudflare` adapter declares even though this site doesn't use sessions — accept it; the current config leaves this as-is.

### Resend

1. Create an API key in the Resend dashboard, use it as `RESEND_API_KEY`.
2. Verify the `makraz.com` domain (add the SPF/DKIM DNS records shown in the Resend dashboard). Done — verified, region `eu-west-1`.
3. Sender address used by the contact form: `contact@makraz.com` — the real Zoho mailbox, so replies land in the inbox even if a mail client ignores `Reply-To`. No separate `site@`/`noreply@` mailbox is needed.

#### Email templates

The contact form sends **published Resend templates**, referenced by stable alias — the copy and design live in the Resend dashboard, not in this repo:

| Alias | Purpose | Variables |
|---|---|---|
| `makraz-contact-notification` | Internal notification to `contact@makraz.com` | `SENDER_NAME`, `SENDER_EMAIL`, `COMPANY`, `LANG`, `MESSAGE` |
| `makraz-contact-confirmation-fr` | Auto-reply to the sender (French) | `SENDER_NAME` (`MESSAGE` is sent empty) |
| `makraz-contact-confirmation-en` | Auto-reply to the sender (English) | `SENDER_NAME` (`MESSAGE` is sent empty) |
| `makraz-contact-confirmation-ar` | Auto-reply to the sender (Arabic, RTL) | `SENDER_NAME` (`MESSAGE` is sent empty) |

Notes:
- The auto-reply goes to whatever address the visitor typed, so it must never repeat their text: otherwise anyone could send their own content from `contact@makraz.com` to any inbox. Remove the message block from the three confirmation templates, then drop `MESSAGE` from `sendConfirmation` in `src/lib/contact.ts`.
- For the same reason `SENDER_NAME` in the auto-reply is only a plain name (letters, spaces, apostrophes, hyphens, up to 40 characters) and is sent empty otherwise (`greetingName`), so the greeting must still read well when it is empty.
- Editing copy in the dashboard requires **re-publishing** the template; unpublished drafts are not sendable.
- Adding, removing or renaming a variable requires a matching change in `src/lib/contact.ts`.
- The notification send is fatal (a failure returns `form-error`); the confirmation is best-effort and only logged on failure, so a broken auto-reply never loses a lead.
- Confirmation subjects are also set in `src/lib/contact.ts` (`CONFIRMATION_SUBJECTS`) so the payload is self-contained — keep them in sync with the templates' own subjects.

#### Inbound mail

Inbound mail for `@makraz.com` is handled by **Zoho** — Resend is used for *sending only* (`receiving: disabled`). Do not enable Resend receiving: it requires an apex `MX` record pointing at `inbound-smtp.<region>.amazonaws.com`, which would take over all mail for the domain and break Zoho delivery to `contact@makraz.com`.

### Turnstile

1. Create a Turnstile widget for `makraz.com` in the Cloudflare dashboard.
2. The site key is committed in `.env.production` (`PUBLIC_TURNSTILE_SITE_KEY`) — public by design, since it is served inside the contact page HTML. The secret key is a Worker secret (`TURNSTILE_SECRET_KEY`) and must never be committed. To swap widgets, edit `.env.production` and re-run `wrangler secret put TURNSTILE_SECRET_KEY`.

## Content gaps awaiting client input

The site builds and deploys cleanly, but the following content is still placeholder pending material from the client:

- **Founder photo** — still an `ImagePlaceholder` slot on the About page (`a-propos.astro`, 1/1); swap in a real image once supplied.
- **Blog article visuals** — still `ImagePlaceholder` slots on the blog index (3×, 16/10) and the article page (16/8). These need original artwork or licensed images, not screenshots.
- **Portfolio screenshots** — done. Captured from the live sites into `src/assets/` and rendered through `Screenshot.astro` (build-time WebP, responsive `srcset`, localized alt text via the `img.*` keys): `farblieferant-{hero,card,catalogue,product}.png`, `phpmorocco-card.png`, `marrakechphp-card.png`. Used on the home page work grid, the portfolio page and the Farblieferant case study. Re-shoot at the same viewports if a client site is redesigned — 1512×648 for the 21/9 case-study hero, 1440×990 for 16/11 cards, 1200×900 for the 4/3 gallery.
- **Real testimonials** — `home.tm*` translation keys currently hold placeholder quotes.
- ~~Case study metrics~~ — dropped by decision on 2026-07-25. The Farblieferant case study no longer shows a metrics block or a tech-stack list; the stack is treated as client-confidential and must not be published. The `caseStudies` collection schema has no `stack`/`results` fields any more, so re-adding either means a schema change, not just frontmatter.
- **Legal information** — the legal notice shows RC 111683 and the hosting provider; ICE and IF are not published.
- **Blog article review** — the three articles need a content/editorial pass from the client; the blog is in maintenance until then (see [Blog maintenance](#blog-maintenance)).
- ~~EN/AR page titles and meta descriptions~~ — done: every `seo.*` key is translated per locale.

## Deploying

Until Workers Builds is confirmed connected, **a push to `main` does not deploy**. Ship with:

```bash
npm run build && npx cf deploy --prebuilt
```

Then sanity-check the live site rather than trusting the upload output — e.g. `curl -s https://makraz.com/en | grep '<title>'` should show the English title, not the French one.

## Testing

- `npm test` runs 19 Vitest tests (unit/integration, excludes `e2e/`).
- `npm run test:e2e` runs 30 Playwright tests; it builds the site and starts `wrangler`/`astro preview` itself on port 4331, so no separate server needs to be running first.
