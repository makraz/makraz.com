import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { locales, t, type Locale } from '../../i18n';
import { BLOG_MAINTENANCE } from '../../lib/flags.mjs';
import { url } from '../../lib/markdown';

// One feed per locale, at /<lang>/rss.xml. No feed during blog maintenance, like the rest of the blog.
export const getStaticPaths = () => (BLOG_MAINTENANCE ? [] : locales.map((lang) => ({ params: { lang } })));

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Locale;
  const posts = (await getCollection('blog', (e) => e.data.lang === lang)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  return rss({
    title: `MAKRAZ — ${t(lang, 'common.nav_blog')}`,
    description: t(lang, 'blog.hero_sub'),
    site: url(lang, '/blog'),
    customData: `<language>${lang}</language>`,
    items: posts.map(({ data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: url(lang, `/blog/${data.slug}`),
      categories: [data.category],
    })),
  });
};
