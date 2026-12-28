import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    project: z.string(),
    lang: z.enum(['fr', 'en', 'ar']),
    kicker: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['fr', 'en', 'ar']),
    slug: z.string(),
    date: z.coerce.date(),
    author: z.string(),
    authorRole: z.string(),
    // Shown in the card's meta line. Localized per file rather than looked up, since the set of
    // categories is editorial and each translation names it in its own words.
    category: z.string(),
    // Optional questions shown under the article and published as FAQPage structured data.
    // Backtick-wrapped spans (`/command`, `.env`) render as code, so they stay left-to-right on
    // Arabic pages; the backticks are stripped from the structured data.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // Optional: last significant update, published as dateModified (defaults to `date`).
    updated: z.coerce.date().optional(),
    // Optional: heading of the closing call-to-action band, instead of the generic blog one.
    ctaTitle: z.string().optional(),
    // Optional: service slugs (French route keys) whose pages list this article under "Further reading".
    services: z.array(z.string()).optional(),
  }),
});

const serviceItem = z.object({ title: z.string(), description: z.string() });

const services = defineCollection({
  // generateId is required, not cosmetic: a `slug` field in frontmatter otherwise becomes the entry
  // id, so design.fr.md / design.en.md / design.ar.md would all collapse onto the id "design" and
  // two of the three locales would silently vanish from the collection.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/services',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z
    .object({
      slug: z.string(),
      lang: z.enum(['fr', 'en', 'ar']),
      kind: z.enum(['pillar', 'leaf']),
      pillar: z.string(),
      order: z.number(),
      number: z.string().optional(),
      title: z.string(),
      // Optional: overrides the <title>. Needed where a service name is identical across
      // locales ("Design", "E-commerce"), which would otherwise ship duplicate titles.
      seoTitle: z.string().optional(),
      // Optional: overrides the page's H1 only. `title` stays the short name used on cards and in
      // lists, while the heading can carry the phrase people search for.
      heading: z.string().optional(),
      lead: z.string(),
      included: z.array(serviceItem).optional(),
      steps: z.array(serviceItem).optional(),
      engagement: z.object({ model: z.string(), drivers: z.string() }),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).min(2),
      project: z.enum(['farblieferant', 'phpmorocco', 'marrakechphp', 'aya', 'palmarena', 'kalilawadimna']).optional(),
    })
    .superRefine((d, ctx) => {
      if (d.kind === 'leaf') {
        if (!d.included?.length) ctx.addIssue({ code: 'custom', message: `${d.slug}.${d.lang}: leaf requires a non-empty included[]` });
        if (!d.steps?.length) ctx.addIssue({ code: 'custom', message: `${d.slug}.${d.lang}: leaf requires a non-empty steps[]` });
      } else {
        if (d.included || d.steps) ctx.addIssue({ code: 'custom', message: `${d.slug}.${d.lang}: pillar must not define included/steps` });
        if (!d.number) ctx.addIssue({ code: 'custom', message: `${d.slug}.${d.lang}: pillar requires number` });
      }
    }),
});

export const collections = { caseStudies, blog, services };
