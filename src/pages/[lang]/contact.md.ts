import type { APIRoute } from 'astro';
import { t, type Locale } from '../../i18n';
import { localeStaticPaths, markdown, url } from '../../lib/markdown';

export const getStaticPaths = localeStaticPaths;

// Same details as the contact page (src/pages/[lang]/contact.astro); keep the two in step.
export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Locale;
  const faqs = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];
  return markdown([
    `# MAKRAZ — ${t(lang, 'seo.contact_title')}`,
    '',
    t(lang, 'contact.hero_sub'),
    '',
    `- ${t(lang, 'contact.lbl_email')}: contact@makraz.com`,
    `- ${t(lang, 'contact.lbl_wa')}: +212 6 61 76 43 92 (<https://wa.me/212661764392>)`,
    `- ${t(lang, 'contact.lbl_phone')}: +212 6 61 76 43 92`,
    `- ${t(lang, 'contact.lbl_studio')}: ${t(lang, 'contact.val_studio')} (<https://share.google/WllPHd9fKnFBdVmS0>)`,
    `- ${t(lang, 'contact.lbl_langs')}: ${t(lang, 'contact.val_langs')}`,
    `- ${t(lang, 'contact.form_title')}: <${url(lang, '/contact')}>`,
    '',
    `## ${t(lang, 'contact.faq_title')}`,
    '',
    ...faqs.flatMap((q) => [`### ${t(lang, `contact.${q}_t`)}`, '', t(lang, `contact.${q}_d`), '']),
  ]);
};
