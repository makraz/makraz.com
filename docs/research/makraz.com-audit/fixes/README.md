# Fix kit: deploy checklist

| File | Target | How to deploy | Verify |
|---|---|---|---|
| 01-person-on-home.jsonld | Home `<head>` @graph (`src/pages/[lang]/index.astro`) | Add the node once sameAs URLs exist | validator.schema.org on /fr |
| 02-blog-index-collectionpage.jsonld | `/[lang]/blog` | Add via the Base `head` slot | Rich Results Test, no errors |
| 03-contact-contactpage.jsonld | `/[lang]/contact` | Add via the Base `head` slot | Rich Results Test, no errors |
| 03-robots-or-llms.txt | `public/robots.txt` | Optional Content-Signal line; decide training policy first | `curl https://makraz.com/robots.txt` |
| 04-titles-and-descriptions.csv | `src/i18n/{fr,en,ar}.json` seo keys | Apply after choosing the descriptor | crawl titles ≤ 60–69 chars, one descriptor |
| 05-copy-and-offsite.md | LinkedIn, GitHub, Clutch, Sortlist, GBP, llms.txt | Paste the bios once facts are confirmed | profiles link to makraz.com |

None of these files is ready to paste blind (`ready_to_paste: false`) because of the items below.

## TO CONFIRM

- LinkedIn company, LinkedIn founder and GitHub profile URLs for `sameAs`.
- The full Google Maps place URL behind `https://share.google/WllPHd9fKnFBdVmS0`.
- postalCode and geo coordinates for Centre d'affaires Itrane, Bab Doukkala, Marrakech.
- Opening hours.
- Logo pixel dimensions (`/logo.png`).
- One image per blog post (1200×675).
- The French business descriptor (and its EN/AR equivalents).
- Testimonial client names, and their permission to publish.
- Measurable case-study outcomes each client approves.
- Certifications or awards, if any (none are claimed in the files).
- The PHP Morocco / marrakechphp domain (guessed by the backlinks subagent, unverified).
