import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { t, type Locale } from '../../i18n';
import { localeStaticPaths, markdown, url } from '../../lib/markdown';

export const getStaticPaths = localeStaticPaths;

/** Case studies with their own page, in the order the portfolio lists them (same list as llms.txt). */
const CASE_SLUGS = ['farblieferant', 'phpmorocco', 'aya', 'palmarena', 'kalilawadimna'] as const;

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Locale;
  const cases = await getCollection('caseStudies', (e) => e.data.lang === lang);

  const out = [`# MAKRAZ — ${t(lang, 'seo.portfolio_title')}`, '', t(lang, 'seo.portfolio_desc'), ''];
  for (const slug of CASE_SLUGS) {
    // startsWith, not `${slug}.`: the glob loader turns "aya.fr.md" into the id "aya-fr".
    const entry = cases.find((e) => e.id.startsWith(slug));
    if (!entry) continue;
    // Demote the case study's own headings one level so each project stays a single section.
    const body = (entry.body ?? '').replace(/^(#+) /gm, '#$1 ');
    out.push(`## ${entry.data.project}`, '', `<${url(lang, `/portfolio/${slug}`)}>`, '', `_${entry.data.kicker}_`, '', body, '');
  }
  return markdown(out);
};
