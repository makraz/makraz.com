// /llms.txt — the site's content map for language models, per the llmstxt.org convention.
//
// Generated rather than hand-written: the service taxonomy alone is 24 slugs × 3 locales, so a
// static file in public/ would be stale the first time a service is renamed. Everything below is
// read from the same content collections the pages themselves render, which means this file cannot
// drift from the site — a service that does not exist can never appear here.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPillars, getChildren, type ServiceData } from '../lib/services';
import { locales, localePath, t, type Locale } from '../i18n';
import { BLOG_MAINTENANCE } from '../lib/flags.mjs';

const SITE = 'https://makraz.com';

/** Names each locale in its own language, so a model can tell the sections apart. */
const LOCALE_LABEL: Record<Locale, string> = { fr: 'Français', en: 'English', ar: 'العربية' };

/**
 * The static pages worth listing, as [path, i18n key for the description]. Deliberately not every
 * route: /mycard is a QR destination rather than readable content (it is kept out of the sitemap
 * too), and the /blog hub is only a list of links: the articles themselves are listed below,
 * since those are the genuine content.
 */
const PAGES: [path: string, titleKey: string, descKey: string][] = [
  ['', 'common.nav_home', 'seo.home_desc'],
  ['/services', 'common.nav_services', 'seo.services_desc'],
  ['/portfolio', 'common.nav_portfolio', 'seo.portfolio_desc'],
  ['/a-propos', 'common.nav_about', 'seo.about_desc'],
  ['/contact', 'common.nav_contact', 'seo.contact_desc'],
  ['/mentions-legales', 'legal.lg_title', 'seo.legal_desc'],
];

/** Case-study pages, keyed by the portfolio slug that has its own page. */
const CASE_SLUGS = ['farblieferant', 'phpmorocco', 'aya', 'palmarena', 'kalilawadimna'] as const;

/**
 * One markdown link line. Newlines inside a description would break the list, and llms.txt is
 * parsed line-wise, so descriptions are flattened to a single line.
 */
const link = (name: string, url: string, desc?: string, indent = '') =>
  `${indent}- [${name}](${url})${desc ? `: ${desc.replace(/\s+/g, ' ').trim()}` : ''}`;

export const GET: APIRoute = async () => {
  const allServices = await getCollection('services');
  const allBlog = await getCollection('blog');
  const allCases = await getCollection('caseStudies');

  const out: string[] = [
    '# MAKRAZ',
    '',
    `> ${t('fr', 'seo.home_desc')}`,
    '',
    'Agence digitale basée au Maroc. Ingénierie, design, IA et automatisation, croissance digitale.',
    'Le site est publié en trois langues — français (par défaut), anglais et arabe — sous /fr, /en et /ar.',
    'Les URL anglaises et arabes utilisent des slugs anglais (ex. /fr/a-propos, /en/about, /ar/about).',
    `Sitemap : ${SITE}/sitemap-index.xml`,
  ];

  for (const lang of locales) {
    const services = allServices
      .filter((e) => e.data.lang === lang)
      .map((e) => e.data as ServiceData);

    out.push('', `## ${LOCALE_LABEL[lang]} — Pages (${lang.toUpperCase()})`, '');
    for (const [path, titleKey, descKey] of PAGES) {
      out.push(link(t(lang, titleKey), `${SITE}${localePath(lang, path)}`, t(lang, descKey)));
    }

    // Pillars carry their leaves indented beneath them, so the taxonomy's shape survives the
    // flattening into a list — a model can see that "Sites internet" sits under "Développement".
    out.push('', `## ${LOCALE_LABEL[lang]} — Services (${lang.toUpperCase()})`, '');
    for (const pillar of getPillars(services)) {
      out.push(link(pillar.title, `${SITE}${localePath(lang, `/services/${pillar.slug}`)}`, pillar.lead));
      for (const leaf of getChildren(services, pillar.slug)) {
        out.push(link(leaf.title, `${SITE}${localePath(lang, `/services/${leaf.slug}`)}`, leaf.lead, '  '));
      }
    }

    out.push('', `## ${LOCALE_LABEL[lang]} — ${t(lang, 'common.nav_portfolio')} (${lang.toUpperCase()})`, '');
    for (const slug of CASE_SLUGS) {
      // startsWith(slug), not `${slug}.` — the glob loader slugifies "aya.fr.md" to the id
      // "aya-fr", so a dot never survives. Same lookup the portfolio pages use.
      const entry = allCases.find((e) => e.data.lang === lang && e.id.startsWith(slug));
      if (entry) out.push(link(entry.data.project, `${SITE}${localePath(lang, `/portfolio/${slug}`)}`, entry.data.kicker));
    }

    const posts = allBlog
      .filter((e) => e.data.lang === lang)
      .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
    if (posts.length && !BLOG_MAINTENANCE) {
      out.push('', `## ${LOCALE_LABEL[lang]} — ${t(lang, 'common.nav_blog')} (${lang.toUpperCase()})`, '');
      for (const post of posts) {
        out.push(link(post.data.title, `${SITE}${localePath(lang, `/blog/${post.data.slug}`)}`, post.data.description));
      }
    }
  }

  out.push('');

  return new Response(out.join('\n'), {
    headers: {
      // text/plain so it renders in a browser rather than downloading; charset is not optional
      // here, since the Arabic section is unreadable if a client guesses latin-1.
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
