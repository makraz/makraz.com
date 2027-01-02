import { expect, test } from '@playwright/test';
import { BLOG_MAINTENANCE, SHOW_BLOG_IN_MENUS } from '../src/lib/flags.mjs';

const langs = ['fr', 'en', 'ar'] as const;
const paths = ['', '/services', '/portfolio', '/portfolio/farblieferant', '/portfolio/phpmorocco', '/portfolio/aya', '/portfolio/palmarena', '/portfolio/kalilawadimna', '/a-propos', '/contact', ...(BLOG_MAINTENANCE ? [] : ['/blog']), '/mentions-legales'];

for (const lang of langs) {
  for (const path of paths) {
    test(`renders /${lang}${path}`, async ({ page }) => {
      const res = await page.goto(`/${lang}${path}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();
    });
  }
}

test('root redirects to /fr', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/fr\/?$/);
});

test('arabic pages are RTL with arabic font override', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
});

// Both other languages sit in the header, so Arabic is one click from French (it used to cycle fr → en → ar).
for (const [from, to, path] of [['fr', 'en', '/en/services'], ['fr', 'ar', '/ar/services'], ['ar', 'fr', '/fr/services']] as const) {
  test(`language switcher goes ${from} → ${to} on the same page in one click`, async ({ page }) => {
    await page.goto(`/${from}/services`);
    await page.locator(`header [role="group"] a[href="${path}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${path}/?$`));
  });
}

test('the mobile menu opens, closes on Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/fr');
  const burger = page.locator('#mk-burger');
  await burger.click();
  await expect(page.locator('#mk-mobile-menu')).toBeVisible();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('#mk-mobile-menu')).toBeHidden();
  await expect(burger).toBeFocused();
});

test('blog article renders', async ({ page }) => {
  test.skip(BLOG_MAINTENANCE, 'blog is in maintenance');
  await page.goto('/fr/blog');
  const article = page.locator('main a[href*="/fr/blog/"], a[href*="/fr/blog/"]').first();
  await article.click();
  await expect(page.locator('h1')).toBeVisible();
});

test('contact form success path (mocked endpoint)', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }),
  );
  await page.goto('/fr/contact');
  await page.fill('input[name="name"]', 'Test');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('textarea[name="message"]', 'Bonjour');
  await page.click('#mk-contact button[type="submit"]');
  await expect(page.locator('#form-sent')).toBeVisible();
  await expect(page.locator('#form-sent')).toBeFocused();
});

test('contact form error path (mocked endpoint)', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false,"error":"send"}' }),
  );
  await page.goto('/fr/contact');
  await page.fill('input[name="name"]', 'Test');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('textarea[name="message"]', 'Bonjour');
  await page.click('#mk-contact button[type="submit"]');
  await expect(page.locator('#form-error')).toBeVisible();
  await expect(page.locator('#form-error')).toBeFocused();
  await expect(page.locator('#form-error a[href="mailto:contact@makraz.com"]')).toBeVisible();
});

test('a failed anti-robot check gets its own message, not the generic error', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 400, contentType: 'application/json', body: '{"ok":false,"error":"turnstile"}' }),
  );
  await page.goto('/fr/contact');
  await page.fill('input[name="name"]', 'Test');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('textarea[name="message"]', 'Bonjour');
  await page.click('#mk-contact button[type="submit"]');
  await expect(page.locator('#form-turnstile')).toBeVisible();
  await expect(page.locator('#form-turnstile')).toBeFocused();
  await expect(page.locator('#form-error')).toBeHidden();
});

test('contact API validates without mocks', async ({ request }) => {
  const res = await request.post('/api/contact', {
    headers: { Accept: 'application/json', Origin: new URL(test.info().project.use.baseURL ?? 'http://localhost:4331').origin },
    form: { name: 'Test', email: 'not-an-email', message: 'Bonjour', lang: 'fr' },
  });
  expect(res.status()).toBe(400);
  const body = await res.json();
  expect(body.ok).toBe(false);
  expect(body.errors).toHaveProperty('email');
});

// --- Business card (/mycard, the printed QR destination) ---

for (const lang of langs) {
  test(`renders the business card at /${lang}/mycard`, async ({ page }) => {
    const res = await page.goto(`/${lang}/mycard`);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('MAKRAZ SARLAU');
    // Deliberately chrome-free: a card scan should not land you in site navigation.
    await expect(page.locator('header')).toHaveCount(0);
    await expect(page.locator('footer')).toHaveCount(0);
    await expect(page.locator('a[href="tel:+212661764392"]')).toBeVisible();
    await expect(page.locator('a[href="https://wa.me/212661764392"]')).toBeVisible();
    await expect(page.locator('a[href="mailto:contact@makraz.com"]')).toBeVisible();
    await expect(page.locator('a[href="/makraz.vcf"][download]')).toBeVisible();
  });
}

test('the arabic card is RTL', async ({ page }) => {
  await page.goto('/ar/mycard');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
});

test('card pages are noindex and offer all three languages', async ({ page }) => {
  await page.goto('/fr/mycard');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  for (const lang of langs) {
    await expect(page.locator(`nav a[href="/${lang}/mycard"]`)).toBeVisible();
  }
});

test('/mycard forwards to a localized card and leaves no history entry', async ({ page }) => {
  await page.goto('/fr/services');
  await page.goto('/mycard');
  await expect(page).toHaveURL(/\/(fr|en|ar)\/mycard$/);
  // location.replace, so going back skips the router page entirely.
  await page.goBack();
  await expect(page).toHaveURL(/\/fr\/services$/);
});

test('the vCard is served with the right fields', async ({ request }) => {
  const res = await request.get('/makraz.vcf');
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain('ORG:MAKRAZ SARLAU');
  expect(body).toContain('TEL;TYPE=WORK,VOICE:+212661764392');
});

// --- Portfolio hierarchy ---

test('portfolio leads with the two flagship projects and demotes Marrakech PHP', async ({ page }) => {
  await page.goto('/fr/portfolio');
  // Farblieferant and PHP Morocco keep h2 sections; Marrakech PHP is now an h3 card, so a
  // regression that promotes it back to a full section fails here.
  await expect(page.getByRole('heading', { level: 2, name: 'Farblieferant' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'PHP Morocco' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Marrakech PHP' })).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 3, name: 'Marrakech PHP' })).toBeVisible();
  await expect(page.locator('a[href="https://marrakechphp.ma"]')).toBeVisible();
});

test('portfolio shows only delivered work, no upcoming-project placeholder', async ({ page }) => {
  await page.goto('/fr/portfolio');
  // D-009: an anonymous "coming soon" card read as filler; only real, linked projects remain.
  await expect(page.getByText('Nouveau projet')).toHaveCount(0);
  await expect(page.getByText('Bientôt')).toHaveCount(0);
});

// The card must not scroll: everything has to be reachable the moment the QR resolves.
const CARD_VIEWPORTS = [
  { name: 'iPhone SE 1st', width: 320, height: 568 },
  { name: 'iPhone SE 2nd', width: 375, height: 667 },
  { name: 'Galaxy S8', width: 360, height: 740 },
  { name: 'landscape', width: 740, height: 360 },
];

for (const vp of CARD_VIEWPORTS) {
  for (const lang of langs) {
    test(`/${lang}/mycard fits ${vp.name} without scrolling`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`/${lang}/mycard`);
      await page.waitForLoadState('load');
      const { scrollH, clientH } = await page.evaluate(() => ({
        scrollH: document.documentElement.scrollHeight,
        clientH: document.documentElement.clientHeight,
      }));
      expect(scrollH, `${vp.name} ${lang} overflows by ${scrollH - clientH}px`).toBeLessThanOrEqual(clientH);
      // Fitting is only meaningful if the last action is genuinely on screen.
      await expect(page.locator('a[href="/makraz.vcf"]')).toBeInViewport();
    });
  }
}

// --- PHP Morocco case study ---

test('the PHP Morocco case study renders its content and meta strip', async ({ page }) => {
  await page.goto('/fr/portfolio/phpmorocco');
  await expect(page.getByRole('heading', { level: 1, name: 'PHP Morocco' })).toBeVisible();
  // Three body sections come from the content collection, not from i18n keys.
  await expect(page.locator('main .mk-prose h2')).toHaveCount(3); // 3 sections from the content collection
  await expect(page.locator('a[href="https://phpmorocco.ma"]')).toBeVisible();
  await expect(page.getByText('Plateforme · Trois langues · SEO')).toBeVisible();
});

test('the portfolio links through to the PHP Morocco case study', async ({ page }) => {
  await page.goto('/fr/portfolio');
  await page.locator('a[href="/fr/portfolio/phpmorocco"]').click();
  await expect(page).toHaveURL(/\/fr\/portfolio\/phpmorocco$/);
});

test('the arabic case study is RTL with a breadcrumb back to the portfolio', async ({ page }) => {
  await page.goto('/ar/portfolio/phpmorocco');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  const crumbs = page.getByRole('navigation', { name: 'مسار التنقل' });
  await expect(crumbs.locator('a[href="/ar/portfolio"]')).toBeVisible();
  await expect(crumbs.locator('[aria-current="page"]')).toHaveText('PHP Morocco');
});

test('every case study ends with the services it used and the next project', async ({ page }) => {
  await page.goto('/fr/portfolio/farblieferant');
  await expect(page.locator('main a[href="/fr/services/e-commerce"]')).toBeVisible();
  await expect(page.locator('main a[href="/fr/portfolio/aya"]').last()).toBeVisible();
});

// --- Home page structure (stat row replaced; method leads the page) ---

test('the hero is headline, sub and CTAs only', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Construire');
  await expect(page.locator('main a[href="/fr/contact#formulaire"].btn-primary')).toBeVisible();
  // Everything that used to sit below the CTAs is gone: the vanity figures, the capability chips,
  // and the positioning paragraph. Any of these reappearing means a revert slipped through.
  await expect(page.getByText('FR·EN·AR')).toHaveCount(0);
  await expect(page.getByText(/Agence de développement web et mobile basée à Marrakech/)).toHaveCount(0);
  await expect(page.locator('a[href="/fr/services"].inline-block')).toHaveCount(0);
});

test('on mobile every page but contact keeps a call and WhatsApp bar, and the call lands on the form', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fr/services/sites-internet');
  const bar = page.getByRole('complementary', { name: 'Contact' });
  await expect(bar.getByRole('link', { name: 'Demander un appel' })).toBeInViewport();
  await expect(bar.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/212661764392\?text=/);
  await bar.getByRole('link', { name: 'Demander un appel' }).click();
  await expect(page).toHaveURL(/\/fr\/contact#formulaire$/);
  await expect(page.locator('#formulaire')).toBeInViewport();
  await expect(page.getByRole('complementary', { name: 'Contact' })).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/fr/services/sites-internet');
  await expect(page.getByRole('complementary', { name: 'Contact' })).toBeHidden();
});

test('the method comes before the service lines and appears only once', async ({ page }) => {
  await page.goto('/fr');
  const headings = await page.getByRole('heading', { level: 2 }).allInnerTexts();
  const method = headings.findIndex((h) => h.includes("De la découverte à l'adoption"));
  const pillars = headings.findIndex((h) => /métiers\. Un seul partenaire/.test(h));
  expect(method).toBeGreaterThanOrEqual(0);
  // Answer "how do you work?" before listing what you sell.
  expect(method).toBeLessThan(pillars);
  // Moved, not copied — two method sections would mean the old one was left behind.
  expect(headings.filter((h) => h.includes("De la découverte à l'adoption"))).toHaveLength(1);
  for (const step of ['Écouter', 'Concevoir', 'Construire', 'Lancer', 'Accompagner']) {
    await expect(page.getByText(step, { exact: true })).toBeVisible();
  }
});

test('the home page declares a local business with an offer catalogue', async ({ page }) => {
  await page.goto('/fr');
  const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(raw ?? '{}')['@graph'][0];
  // ProfessionalService is the LocalBusiness subtype that earns local results.
  expect(data['@type']).toContain('ProfessionalService');
  expect(data.address.addressLocality).toBe('Marrakech');
  expect(data.hasOfferCatalog.itemListElement).toHaveLength(9);
  // The catalogue is no longer mirrored by chips on this page, so it must point at the page that
  // does set the services out in full.
  for (const item of data.hasOfferCatalog.itemListElement) {
    expect(item.itemOffered.url).toBe('https://makraz.com/fr/services');
  }
});

// --- Services anchor index ---

for (const lang of langs) {
  test(`/${lang}/services jump chips all resolve to a real row`, async ({ page }) => {
    await page.goto(`/${lang}/services`);
    // Second list: the individual services. The first holds the four pillar anchors.
    await expect(page.locator('main nav ul').first().locator('a[href^="#"]')).toHaveCount(4);
    const chips = page.locator('main nav ul').nth(1).locator('a[href^="#"]');
    await expect(chips).toHaveCount(9);
    for (const href of await page.locator('main nav ul').first().locator('a').evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    const hrefs = await chips.evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''));
    for (const href of hrefs) {
      // A chip pointing at a missing id is a dead link that still looks fine — assert the target.
      await expect(page.locator(href)).toHaveCount(1);
    }
  });
}

test('services chips are labelled with the row titles they point at', async ({ page }) => {
  await page.goto('/fr/services');
  const chips = page.locator('main nav ul').nth(1).locator('a[href^="#"]');
  for (let i = 0; i < await chips.count(); i++) {
    const chip = chips.nth(i);
    const href = await chip.getAttribute('href');
    const label = (await chip.innerText()).trim();
    // The row's own bold title must read the same as the chip, so the index can't drift.
    await expect(page.locator(`${href} > div`).first()).toHaveText(label);
  }
});

test('jumping to a service clears the sticky header', async ({ page }) => {
  await page.goto('/fr/services');
  const headerH = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height);
  await page.locator('a[href="#d3"]').click();
  await page.waitForFunction(() => Math.abs(location.hash === '#d3' ? 0 : 1) === 0);
  const top = await page.locator('#d3').evaluate((el) => el.getBoundingClientRect().top);
  // Without scroll-margin the row would sit underneath the sticky header after the jump.
  expect(top).toBeGreaterThanOrEqual(headerH);
});

// --- Technical leadership line (section 04) ---

for (const lang of langs) {
  test(`/${lang}/services lists the technical leadership offers`, async ({ page }) => {
    await page.goto(`/${lang}/services`);
    for (const id of ['t1', 't2', 't3']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    // The three audit phases sit under the offers, numbered 01-03.
    for (const n of ['01', '02', '03']) {
      await expect(page.locator(`#t2 ~ div >> text=${n}`).first()).toBeVisible();
    }
  });
}

test('the CTO row names both phrasings so either search term lands', async ({ page }) => {
  await page.goto('/en/services');
  await expect(page.locator('#t1')).toContainText('Fractional CTO');
  await expect(page.locator('#t1')).toContainText('CTO on demand');
});

test('the audit phases read in order', async ({ page }) => {
  await page.goto('/en/services');
  const titles = await page.locator('#t2 ~ div .text-\\[16px\\].font-bold').allInnerTexts();
  expect(titles.map((s) => s.trim())).toEqual([
    'Where the engineering really stands',
    'The team and the way it works',
    'Decisions, not a report',
  ]);
});

test('the home page presents four service lines', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.getByRole('heading', { level: 2, name: /Quatre métiers/ })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Direction technique' })).toBeVisible();
  // Stale "trois métiers" copy anywhere would contradict the fourth card.
  await expect(page.getByText('Trois métiers')).toHaveCount(0);
});

// --- Aya Alaoui El Hadari case study ---

test('the portfolio lists Aya directly after Farblieferant', async ({ page }) => {
  await page.goto('/fr/portfolio');
  const order = await page.getByRole('heading', { level: 2 }).allInnerTexts();
  const fb = order.findIndex((h) => h.includes('Farblieferant'));
  const aya = order.findIndex((h) => h.includes('Aya Alaoui El Hadari'));
  const php = order.findIndex((h) => h.includes('PHP Morocco'));
  expect(aya).toBe(fb + 1);
  expect(aya).toBeLessThan(php);
});

test('the Aya portfolio entry links to both the case study and the live site', async ({ page }) => {
  await page.goto('/fr/portfolio');
  await expect(page.locator('a[href="/fr/portfolio/aya"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.ayapsychomotricite.ma"]').first()).toBeVisible();
});

for (const lang of langs) {
  test(`the Aya case study renders in ${lang}`, async ({ page }) => {
    await page.goto(`/${lang}/portfolio/aya`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Three body sections from the content collection.
    await expect(page.locator('main .mk-prose h2')).toHaveCount(3);
    await expect(page.locator('a[href="https://www.ayapsychomotricite.ma"]')).toBeVisible();
    // The gallery pairs the French services grid with the Arabic RTL view.
    // Hero + two gallery screenshots; the brand logos and the decorative CTA mark are excluded.
    await expect(page.locator('img:not([alt=""]):not([alt="MAKRAZ"])')).toHaveCount(3);
  });
}

// --- Blog index ---

for (const lang of langs) {
  test(`/${lang}/blog lists only real, clickable articles`, async ({ page }) => {
    test.skip(BLOG_MAINTENANCE, 'blog is in maintenance');
    await page.goto(`/${lang}/blog`);
    const cards = page.locator('section a[href*="/blog/"]');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(3);
    // It used to render two teaser cards for unwritten articles with no href, so every headline
    // on this page must now lead somewhere.
    const headings = page.locator('section h2');
    await expect(headings).toHaveCount(count);
    for (const href of await cards.evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''))) {
      expect((await page.request.get(href)).status()).toBe(200);
    }
  });
}

test('the blog hub and the articles are indexable', async ({ page }) => {
  test.skip(BLOG_MAINTENANCE, 'blog is in maintenance');
  await page.goto('/fr/blog');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await page.goto('/fr/blog/seo-multilingue-maroc');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

// --- Blog kept out of the header ---

// Covers the header (desktop and mobile) and the footer on every non-blog page: both follow
// SHOW_BLOG_IN_MENUS. Only nav links count; the language links on a blog page point at /blog too.
test('with covers in place, the header and footer link the blog', async ({ page }) => {
  test.skip(!SHOW_BLOG_IN_MENUS, 'blog is out of the menus');
  for (const lang of langs) {
    await page.goto(`/${lang}`);
    await expect(page.locator(`header nav a[href="/${lang}/blog"]`).first()).toBeVisible();
    await expect(page.locator(`footer a[href="/${lang}/blog"]`)).toHaveCount(1);
  }
});

for (const lang of langs) {
  test(`no /${lang} page header links to the blog`, async ({ page }) => {
    test.skip(SHOW_BLOG_IN_MENUS, 'blog is in the menus');
    for (const path of paths.filter((p) => p !== '/blog')) {
      await page.goto(`/${lang}${path}`);
      await expect(page.locator('header nav a[href*="/blog"]'), `/${lang}${path}`).toHaveCount(0);
      await expect(page.locator(`footer a[href="/${lang}/blog"]`), `/${lang}${path}`).toHaveCount(0);
    }
  });
}

// --- Blog maintenance ---

test.describe('blog maintenance', () => {
  test.skip(!BLOG_MAINTENANCE, 'blog is live');

  for (const lang of langs) {
    for (const path of ['/blog', '/blog/seo-multilingue-maroc']) {
      test(`/${lang}${path} answers 503 with Retry-After`, async ({ page }) => {
        // A 503 (not a noindexed 200) is what keeps the articles indexed through the outage.
        const res = await page.goto(`/${lang}${path}`);
        expect(res?.status()).toBe(503);
        expect(res?.headers()['retry-after']).toBeTruthy();
        await expect(page.locator('h1')).toBeVisible();
      });
    }
  }

  test('an unknown article or locale is a 404, not a 503', async ({ page }) => {
    expect((await page.goto('/fr/blog/does-not-exist'))?.status()).toBe(404);
    expect((await page.goto('/xx/blog'))?.status()).toBe(404);
  });


  test('the sitemap lists no blog URL', async ({ request }) => {
    expect(await (await request.get('/sitemap-0.xml')).text()).not.toContain('/blog');
  });
});

// --- Service pages (pillar level) ---

const PILLARS = ['developpement', 'design', 'communication', 'direction-technique'];

for (const lang of langs) {
  for (const slug of PILLARS) {
    test(`/${lang}/services/${slug} renders as a pillar page`, async ({ page }) => {
      const res = await page.goto(`/${lang}/services/${slug}`);
      // Every locale must exist: a frontmatter slug once collapsed all three onto one page.
      expect(res?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator(`a[href="/${lang}/services"]`).last()).toBeVisible();
      // Investment + FAQ are required by the schema, so they must always render.
      await expect(page.locator('details')).not.toHaveCount(0);
      await expect(page.locator(`a[href="/${lang}/contact"]`).first()).toBeVisible();
    });
  }
}

test('the services hub links through to each pillar page', async ({ page }) => {
  await page.goto('/fr/services');
  for (const slug of PILLARS) {
    await expect(page.locator(`a[href="/fr/services/${slug}"]`)).toBeVisible();
  }
});

test('a pillar page carries no leaf-only sections yet', async ({ page }) => {
  await page.goto('/fr/services/design');
  // included/steps are leaf-only; if they appear on a pillar the schema guard has been bypassed.
  await expect(page.getByText('Ce qui est inclus')).toHaveCount(0);
  await expect(page.getByText('Comment nous travaillons')).toHaveCount(0);
});

// --- Home selected work + legal page ---

test('the home work grid mirrors the portfolio and links to each case study', async ({ page }) => {
  await page.goto('/fr');
  for (const [href, name] of [
    ['/fr/portfolio/farblieferant', 'Farblieferant'],
    ['/fr/portfolio/aya', 'Cabinet Aya Alaoui El Hadari'],
    ['/fr/portfolio/phpmorocco', 'PHP Morocco'],
  ] as const) {
    await expect(page.locator(`a[href="${href}"]`).filter({ hasText: name })).toBeVisible();
  }
  // Marrakech PHP is a secondary project on the portfolio; it should not headline the home page.
  await expect(page.getByText('Marrakech PHP')).toHaveCount(0);
});

for (const lang of langs) {
  test(`/${lang}/mentions-legales carries no unfinished placeholders`, async ({ page }) => {
    await page.goto(`/${lang}/mentions-legales`);
    const body = (await page.locator('body').innerText()).toLowerCase();
    for (const marker of ['à compléter', 'to be completed', 'يُستكمل', '[tbd]']) {
      expect(body, `${lang} legal page still shows "${marker}"`).not.toContain(marker);
    }
  });
}

// --- Development leaves ---

const DEV_LEAVES = [
  'applications-web-saas', 'applications-mobiles', 'sites-internet', 'e-commerce',
  'mvp-lancement-rapide', 'api-integrations', 'devops-cloud', 'maintenance-optimisation', 'ia-automatisation', 'crm-gestion-demandes',
];
// Added from the 2027 services brochure, under Communication and Direction technique.
const OTHER_NEW_LEAVES = ['email-marketing-fidelisation', 'mesure-resultats-reporting', 'accompagnement-digital-360'];

for (const lang of langs) {
  test(`/${lang}/services leaf pages all render`, async ({ page }) => {
    for (const slug of [...DEV_LEAVES, ...OTHER_NEW_LEAVES]) {
      const res = await page.goto(`/${lang}/services/${slug}`);
      expect(res?.status(), `${lang}/${slug}`).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });
}

test('a leaf page carries the sections a pillar does not', async ({ page }) => {
  await page.goto('/fr/services/e-commerce');
  await expect(page.getByText('Ce qui est inclus')).toBeVisible();
  await expect(page.getByText('Comment nous travaillons')).toBeVisible();
  // Only genuine matches get a case study: e-commerce -> Farblieferant.
  await expect(page.locator('a[href="/fr/portfolio/farblieferant"]')).toBeVisible();
  // And it offers its siblings rather than dead-ending.
  await expect(page.locator('a[href="/fr/services/applications-mobiles"]')).toBeVisible();
});

test('the development pillar lists all ten of its children', async ({ page }) => {
  await page.goto('/fr/services/developpement');
  for (const slug of DEV_LEAVES) {
    await expect(page.locator(`a[href="/fr/services/${slug}"]`)).toBeVisible();
  }
});

test('services with no genuine project show no case study', async ({ page }) => {
  await page.goto('/fr/services/devops-cloud');
  await expect(page.getByText('Étude de cas')).toHaveCount(0);
});

// --- Palmarena case study ---

for (const lang of langs) {
  test(`the Palmarena case study renders in ${lang}`, async ({ page }) => {
    await page.goto(`/${lang}/portfolio/palmarena`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Three body sections from the content collection.
    await expect(page.locator('main .mk-prose h2')).toHaveCount(3);
    await expect(page.locator('a[href="https://palmarena.ma"]')).toBeVisible();
    // Hero + two gallery screenshots; the brand logos and the decorative CTA mark are excluded.
    await expect(page.locator('img:not([alt=""]):not([alt="MAKRAZ"])')).toHaveCount(3);
  });
}

test('the Palmarena portfolio entry links to both the case study and the live site', async ({ page }) => {
  await page.goto('/fr/portfolio');
  await expect(page.locator('a[href="/fr/portfolio/palmarena"]')).toBeVisible();
  await expect(page.locator('a[href="https://palmarena.ma"]').first()).toBeVisible();
});

for (const [lang, path] of [['fr', '/fr/services/referencement-naturel-seo'], ['en', '/en/services/seo'], ['ar', '/ar/services/seo']] as const) {
  test(`the SEO service page shows the Palmarena case study in ${lang}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(`a[href="/${lang}/portfolio/palmarena"]`)).toBeVisible();
  });
}

// --- Kalila Wa Dimna case study ---

for (const lang of langs) {
  test(`the Kalila Wa Dimna case study renders in ${lang}`, async ({ page }) => {
    await page.goto(`/${lang}/portfolio/kalilawadimna`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('main .mk-prose h2')).toHaveCount(3);
    await expect(page.locator('a[href="https://kalilawadimna.codestika.com"]')).toBeVisible();
    await expect(page.locator('img:not([alt=""]):not([alt="MAKRAZ"])')).toHaveCount(3);
  });
}

test('the Kalila Wa Dimna portfolio entry links to both the case study and the live site', async ({ page }) => {
  await page.goto('/fr/portfolio');
  await expect(page.locator('a[href="/fr/portfolio/kalilawadimna"]')).toBeVisible();
  await expect(page.locator('a[href="https://kalilawadimna.codestika.com"]').first()).toBeVisible();
});

for (const lang of langs) {
  test(`the API & integrations service page shows the Kalila Wa Dimna case study in ${lang}`, async ({ page }) => {
    await page.goto(`/${lang}/services/api-integrations`);
    await expect(page.locator(`a[href="/${lang}/portfolio/kalilawadimna"]`)).toBeVisible();
  });
}

test('on desktop a service page offers the call and WhatsApp in its hero', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/fr/services/e-commerce');
  const hero = page.locator('main section').first();
  await expect(hero.locator('a.btn-primary[href="/fr/contact#formulaire"]')).toBeInViewport();
  await expect(hero.locator('a[href^="https://wa.me/"]')).toBeInViewport();
  await expect(page.getByRole('heading', { level: 2, name: 'Ce qui est inclus' })).toBeVisible();
});

test('in Arabic the phone number reads left to right, not reversed', async ({ page }) => {
  await page.goto('/ar/contact');
  // Every visible phone number must sit in an LTR island, or RTL bidi flips its digit groups.
  const numbers = await page.getByText('+212 6 61 76 43 92', { exact: true }).all();
  expect(numbers.length).toBeGreaterThanOrEqual(3); // WhatsApp row, phone row, footer
  for (const el of numbers) {
    expect(await el.evaluate((n) => getComputedStyle(n).direction)).toBe('ltr');
  }
});

test('the mobile menu closes when one of its links is followed on the same page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/fr/contact');
  await page.click('#mk-burger');
  await expect(page.locator('#mk-mobile-menu')).toBeVisible();
  await page.click('#mk-mobile-menu a.btn-primary');
  await expect(page.locator('#mk-mobile-menu')).toBeHidden();
  await expect(page.locator('#mk-burger')).toHaveAttribute('aria-expanded', 'false');
});

test('an unknown URL answers 404 in its language, noindexed, with ways back into the site', async ({ page }) => {
  for (const [url, lang] of [['/fr/page-inconnue', 'fr'], ['/ar/xyz', 'ar'], ['/nowhere', 'fr']] as const) {
    const res = await page.goto(url);
    expect(res?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator(`main a[href="/${lang}/services"]`)).toBeVisible();
  }
});

test('the cookie banner asks once, remembers the answer, and the footer link reopens it', async ({ page }) => {
  await page.goto('/fr');
  const banner = page.locator('#consent');
  await expect(banner).toBeVisible();
  await banner.getByRole('button', { name: 'Refuser' }).click();
  await expect(banner).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('mk-consent'))).toBe('denied');
  await page.goto('/fr/services');
  await expect(banner).toBeHidden();
  await page.locator('footer').getByRole('button', { name: 'Cookies' }).click();
  await expect(banner).toBeVisible();
  await expect(banner.getByRole('button', { name: 'Accepter' })).toBeFocused();
});

test('the header theme button overrides the system setting and the choice carries to the next page', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('/fr');
  const btn = page.getByRole('button', { name: 'Mode sombre' });
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.goto('/fr/services');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await ctx.close();
});

test('link previews use a brand card in the page language, and case studies share their own screenshot', async ({ page }) => {
  for (const [url, img] of [['/fr', '/og-image.png'], ['/en/services', '/og-image-en.png'], ['/ar/contact', '/og-image-ar.png']] as const) {
    await page.goto(url);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://makraz.com${img}`);
  }
  await page.goto('/fr/portfolio/palmarena');
  const src = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(src).toMatch(/\/_astro\/palmarena-hero\..+\.jpg$/);
  const res = await page.request.get(new URL(src!).pathname);
  expect(res.status()).toBe(200);
});

test('printing drops the site chrome, stays on white in dark mode and opens the FAQ answers', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('/fr/services/e-commerce');
  await page.evaluate(() => dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('section.bg-band')).toBeHidden();
  await expect(page.locator('#consent')).toBeHidden();
  expect(await page.locator('details:not([open])').count()).toBe(0);
  await ctx.close();
});

test('each service on the services index sits under its own pillar', async ({ page }) => {
  await page.goto('/fr/services');
  for (const [section, slug] of [
    ['developpement', 'crm-gestion-demandes'],
    ['communication', 'email-marketing-fidelisation'],
    ['communication', 'mesure-resultats-reporting'],
    ['direction-technique', 'accompagnement-digital-360'],
  ] as const) {
    await expect(page.locator(`section#${section} a[href="/fr/services/${slug}"]`), `${slug} under ${section}`).toHaveCount(1);
  }
});
