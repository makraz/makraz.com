import { bindings, defineConfig } from 'cf/config';

// Migrated from wrangler.jsonc with `cf migrate` (adapter 15). Secret values live in Cloudflare
// (production) and in .dev.vars (local preview); declaring them here only tells cf they are required.
export default defineConfig({
  worker: {
    name: 'makraz-com',
    compatibilityDate: '2026-07-23',
    compatibilityFlags: ['global_fetch_strictly_public'],
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    observability: { enabled: true },
    assets: { htmlHandling: 'drop-trailing-slash' },
    domains: ['makraz.com', 'www.makraz.com'],
    env: {
      ASSETS: bindings.assets(),
      RESEND_API_KEY: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
  },
});
