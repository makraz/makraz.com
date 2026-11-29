---
name: makraz-site-overview
description: Navigate and extract structured information from makraz.com — services, case studies, blog articles, contact details and locales.
type: site-overview
---

# MAKRAZ site overview

MAKRAZ is a communication agency based in Marrakech, Morocco: engineering, design, AI and automation, digital growth. Use this skill to answer questions about its services, client work, articles and how to get in touch.

## When to use

- A user asks what MAKRAZ offers, how an engagement is priced, or who it has worked for.
- A user wants to read a MAKRAZ blog article.
- A user wants MAKRAZ's email, phone, WhatsApp or office address.

## How to use

1. Fetch <https://makraz.com/llms.txt> first: the map of every page, service, case study and article in all three languages.
2. For full content, fetch the markdown copies (replace `fr` with `en` or `ar` for another language):
   - Services: <https://makraz.com/fr/services.md>
   - Case studies: <https://makraz.com/fr/portfolio.md>
   - Blog articles: <https://makraz.com/fr/blog.md>, then `https://makraz.com/fr/blog/<slug>.md`
   - Contact details and FAQ: <https://makraz.com/fr/contact.md>
3. New articles: RSS feeds at <https://makraz.com/fr/rss.xml>, <https://makraz.com/en/rss.xml> and <https://makraz.com/ar/rss.xml>.

In a browser that supports WebMCP, every page also registers the tools `list-services`, `list-case-studies`, `get-contact-info`, `list-posts` and `get-post`, which return the same markdown in the page's language.

## Locales

- Français (default): `/fr`
- English: `/en`
- العربية: `/ar`

English and Arabic URLs use English slugs (`/fr/a-propos`, `/en/about`, `/ar/about`). Language is chosen by URL path; `/` redirects to `/fr`.
