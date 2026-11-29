import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPillars, getChildren, type ServiceData } from '../../lib/services';
import { t, type Locale } from '../../i18n';
import { localeStaticPaths, markdown, url } from '../../lib/markdown';

export const getStaticPaths = localeStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Locale;
  const services = (await getCollection('services', (e) => e.data.lang === lang)).map((e) => e.data as ServiceData);

  const section = (s: ServiceData, level: string) => [
    `${level} ${s.title}`,
    '',
    `<${url(lang, `/services/${s.slug}`)}>`,
    '',
    s.lead,
    '',
    ...(s.included?.length ? [...s.included.map((i) => `- **${i.title}**: ${i.description}`), ''] : []),
    `**${t(lang, 'service.engagement_model')}:** ${s.engagement.model}`,
    '',
    `**${t(lang, 'service.engagement_drivers')}:** ${s.engagement.drivers}`,
    '',
  ];

  const out = [`# MAKRAZ — ${t(lang, 'seo.services_title')}`, '', t(lang, 'seo.services_desc'), ''];
  for (const pillar of getPillars(services)) {
    out.push(...section(pillar, '##'));
    for (const leaf of getChildren(services, pillar.slug)) out.push(...section(leaf, '###'));
  }
  return markdown(out);
};
