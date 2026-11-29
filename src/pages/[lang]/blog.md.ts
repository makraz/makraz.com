import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { locales, t, type Locale } from '../../i18n';
import { BLOG_MAINTENANCE } from '../../lib/flags.mjs';
import { localizeSlug } from '../../lib/routes.mjs';
import { markdown, url } from '../../lib/markdown';

// No file during blog maintenance, like the rest of the blog.
export const getStaticPaths = () => (BLOG_MAINTENANCE ? [] : locales.map((lang) => ({ params: { lang } })));

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Locale;
  const posts = (await getCollection('blog', (e) => e.data.lang === lang)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const out = [`# MAKRAZ — ${t(lang, 'seo.blog_title')}`, ''];
  for (const { data } of posts) {
    const slug = localizeSlug(lang, 'blog', data.slug);
    out.push(
      `## ${data.title}`,
      '',
      `- slug: \`${slug}\``,
      `- date: ${data.date.toISOString().slice(0, 10)}`,
      `- category: ${data.category}`,
      `- url: <${url(lang, `/blog/${data.slug}`)}>`,
      `- markdown: <${url(lang, `/blog/${data.slug}`)}.md>`,
      '',
      data.description,
      '',
    );
  }
  return markdown(out);
};
