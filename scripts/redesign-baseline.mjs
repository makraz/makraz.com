// Phase 0 baseline for the V2 redesign: responsive, accessibility, link and typography metrics for
// every built route, plus screenshots of the core templates. Re-run after each phase and diff
// docs/redesign/baseline/metrics.json to catch regressions.
//
//   BASE=http://127.0.0.1:4400 AXE=/path/to/axe.min.js node scripts/redesign-baseline.mjs [--no-shots]
import { chromium } from '@playwright/test';
import { readdirSync, statSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const BASE = process.env.BASE ?? 'http://127.0.0.1:4400';
const AXE = process.env.AXE;
const OUT = process.env.OUT ?? 'docs/redesign/baseline';
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const SHOTS = !process.argv.includes('--no-shots');
const ONLY_SHOTS = process.argv.includes('--only-shots');
const CORE = ['', '/services', '/services/developpement', '/services/sites-internet', '/portfolio', '/portfolio/farblieferant', '/a-propos', '/contact', '/mentions-legales', '/blog'];
const CORE_EN = { '/services/developpement': '/services/development', '/services/sites-internet': '/services/websites', '/a-propos': '/about', '/mentions-legales': '/legal-notice' };

function routes(dir = '.cloudflare/output/v1/workers/default/assets', prefix = '') {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory() || name.startsWith('_') || name.startsWith('.')) continue;
    if (existsSync(join(p, 'index.html'))) out.push(`${prefix}/${name}`);
    out.push(...routes(p, `${prefix}/${name}`));
  }
  return out;
}
// Blog routes are server-rendered during maintenance, so they have no index.html; add the index.
const ALL = [...new Set([...routes(), '/fr/blog', '/en/blog', '/ar/blog'])].sort();

// Runs in the page: what a visitor at this width would hit.
function probe() {
  const vw = window.innerWidth;
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const offenders = [];
  if (document.documentElement.scrollWidth > vw + 1) {
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && visible(el) && !el.closest('[aria-hidden="true"]')) {
        offenders.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''} (${Math.round(r.right - vw)}px)`);
        if (offenders.length >= 3) break;
      }
    }
  }
  let smallText = 0; const smallSamples = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode; const el = n.parentElement;
    if (!el || !n.textContent.trim() || !visible(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 12) { smallText++; if (smallSamples.size < 3) smallSamples.add(`${fs}px "${n.textContent.trim().slice(0, 30)}"`); }
  }
  // WCAG 2.5.8 (AA): 24x24 CSS px, inline links inside running text are exempt.
  const smallTargets = [];
  for (const el of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], summary')) {
    if (!visible(el)) continue;
    if (el.tagName === 'A' && el.closest('p, li p, td, .prose') && getComputedStyle(el).display === 'inline') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 24 || r.height < 24) smallTargets.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 25)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  return { overflow: document.documentElement.scrollWidth - vw, offenders, smallText, smallSamples: [...smallSamples], smallTargets: smallTargets.slice(0, 5), smallTargetCount: smallTargets.length };
}

function structure() {
  const hs = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => ({ l: +h.tagName[1], t: h.textContent.trim().slice(0, 60) }));
  const skips = []; for (let i = 1; i < hs.length; i++) if (hs[i].l > hs[i - 1].l + 1) skips.push(`h${hs[i - 1].l}→h${hs[i].l} "${hs[i].t}"`);
  const type = {};
  for (const sel of ['h1', 'h2', 'h3', 'main p', '.text-kicker', '.btn', 'nav a']) {
    const el = document.querySelector(sel); if (!el) continue;
    const s = getComputedStyle(el);
    type[sel] = `${s.fontSize}/${s.lineHeight} w${s.fontWeight} ls${s.letterSpacing} maxw${s.maxWidth}`;
  }
  const imgs = [...document.images];
  return {
    h1: hs.filter((h) => h.l === 1).map((h) => h.t), headings: hs.length, skips,
    landmarks: ['header', 'nav', 'main', 'footer'].filter((t) => document.querySelector(t)),
    imgNoAlt: imgs.filter((i) => !i.hasAttribute('alt')).length,
    imgNoDims: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length,
    lazyAboveFold: imgs.filter((i) => i.loading === 'lazy' && i.getBoundingClientRect().top < innerHeight).length,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.href),
    type,
  };
}

const browser = await chromium.launch();
const metrics = { base: BASE, date: new Date().toISOString(), routes: {}, axe: {}, links: {} };
const axeSrc = AXE ? readFileSync(AXE, 'utf8') : null;

async function pool(items, n, fn) { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); }

if (!ONLY_SHOTS) await pool(ALL, 4, async (route) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 140)));
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 140)));
  page.on('requestfailed', (r) => errors.push(`failed ${r.url().slice(0, 100)}`));
  const res = await page.goto(BASE + route, { waitUntil: 'load' }); await page.waitForTimeout(400);
  const r = { status: res.status(), errors, widths: {}, ...(await page.evaluate(structure)) };
  if (axeSrc) {
    for (const w of [1440, 375]) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.addScriptTag({ content: axeSrc });
      const out = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, target: v.nodes[0]?.target.join(' ') })));
      for (const v of out) {
        const a = (metrics.axe[v.id] ??= { impact: v.impact, help: v.help, pages: 0, nodes: 0, examples: [] });
        a.pages++; a.nodes += v.nodes; if (a.examples.length < 4) a.examples.push(`${route} @${w}: ${v.target}`);
      }
    }
  }
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(50);
    r.widths[w] = await page.evaluate(probe);
  }
  metrics.routes[route] = r;
  await ctx.close();
});

// Links: every unique href once.
const hrefs = new Set(Object.values(metrics.routes).flatMap((r) => r.links));
for (const r of Object.values(metrics.routes)) delete r.links;
await pool([...hrefs].filter((h) => /^https?:/.test(h)), 6, async (h) => {
  const url = h.split('#')[0];
  if (metrics.links[url]) return;
  metrics.links[url] = 'pending';
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(10000) });
    if (res.status === 405 || res.status === 403) res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
    metrics.links[url] = res.status;
  } catch (e) { metrics.links[url] = `error ${e.cause?.code ?? e.name}`; }
});

mkdirSync(OUT, { recursive: true });
if (SHOTS) {
  mkdirSync(`${OUT}/screenshots`, { recursive: true });
  const plan = [];
  for (const lang of ['fr', 'en', 'ar']) for (const p of CORE) for (const w of lang === 'fr' ? [375, 768, 1440] : [375, 1440]) {
    const path = lang === 'fr' ? p : (CORE_EN[p] ?? p);
    plan.push({ url: `/${lang}${path}`, w, file: `${lang}${(path || '/home').replaceAll('/', '-')}-${w}.jpg` });
  }
  await pool(plan, 4, async ({ url, w, file }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(BASE + url, { waitUntil: 'load' }); await page.waitForTimeout(400);
    // Lazy images below the fold never load in a full-page capture; load them first.
    await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; }))); });
    await page.screenshot({ path: `${OUT}/screenshots/${file}`, fullPage: true, type: 'jpeg', quality: 60 });
    await ctx.close();
  });
}
await browser.close();
if (!ONLY_SHOTS) writeFileSync(`${OUT}/metrics.json`, JSON.stringify(metrics, null, 2) + '\n');

if (ONLY_SHOTS) process.exit(0);
// Summary for the console.
const R = Object.entries(metrics.routes);
const sum = (f) => R.filter(([, r]) => f(r)).map(([k]) => k);
console.log(`routes ${R.length}, non-200: ${sum((r) => r.status !== 200).map((k) => `${k}=${metrics.routes[k].status}`).join(' ') || 'none'}`);
for (const w of WIDTHS) {
  const o = sum((r) => r.widths[w].overflow > 1), t = R.reduce((a, [, r]) => a + r.widths[w].smallTargetCount, 0), s = R.reduce((a, [, r]) => a + r.widths[w].smallText, 0);
  console.log(`@${w}: overflow on ${o.length} ${o.slice(0, 4).join(' ')} | small targets ${t} | text<12px ${s}`);
}
console.log('console errors:', sum((r) => r.errors.length).length, 'pages');
console.log('h1 != 1:', sum((r) => r.h1.length !== 1).join(' ') || 'none', '| heading skips on', sum((r) => r.skips.length).length, 'pages');
console.log('axe:', Object.entries(metrics.axe).map(([k, v]) => `${k}(${v.impact}) ${v.pages}p/${v.nodes}n`).join('; ') || 'clean');
console.log('bad links:', Object.entries(metrics.links).filter(([, s]) => typeof s !== 'number' || s >= 400).map(([u, s]) => `${u} ${s}`).join('\n  ') || 'none');
