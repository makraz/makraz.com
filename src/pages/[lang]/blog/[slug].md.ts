import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_MAINTENANCE } from '../../../lib/flags.mjs';
import { localizeSlug } from '../../../lib/routes.mjs';
import { markdown, url } from '../../../lib/markdown';
import type { Locale } from '../../../i18n';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { lang: post.data.lang, slug: localizeSlug(post.data.lang, 'blog', post.data.slug) },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  // In maintenance every /blog route is server-rendered without props (see astro.config.mjs).
  if (BLOG_MAINTENANCE || !props.post) return new Response(null, { status: 404 });
  const { data, body } = props.post as CollectionEntry<'blog'>;
  return markdown([
    `# ${data.title}`,
    '',
    `<${url(data.lang as Locale, `/blog/${data.slug}`)}>`,
    '',
    `_${data.author}, ${data.authorRole} · ${data.date.toISOString().slice(0, 10)} · ${data.category}_`,
    '',
    `> ${data.description}`,
    '',
    body ?? '',
    ...(data.faq?.length ? ['', '## FAQ', '', ...data.faq.flatMap((f) => [`### ${f.q}`, '', f.a, ''])] : []),
  ]);
};
