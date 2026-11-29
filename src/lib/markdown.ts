// Markdown copies of the site's content, served at /<lang>/*.md for AI agents (WebMCP tools,
// llms.txt readers). Built from the same collections and i18n strings the pages render, so they
// cannot drift from the site.
import { locales, localePath, type Locale } from '../i18n';

export const SITE = 'https://makraz.com';

/** One static path per locale, for endpoints that exist in every language. */
export const localeStaticPaths = () => locales.map((lang) => ({ params: { lang } }));

/** Absolute URL of a page, from its French route key. */
export const url = (lang: Locale, path: string) => `${SITE}${localePath(lang, path)}`;

/** A markdown response; charset is explicit so Arabic never gets decoded as latin-1. */
export const markdown = (lines: string[]) =>
  new Response(`${lines.join('\n').trim()}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
