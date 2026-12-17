# Fix kit: makraz.com audit 2026-12-02

These are paste-ready files. Apply them in order. Each one maps to a finding in `../FULL-AUDIT-REPORT.md`.

| File | Finding | Target | Ready |
|---|---|---|---|
| `01-person-home-graph-node.jsonld` | M9: home `founder` @id dangles | Home JSON-LD graph (`src/lib/entities.ts`, home page) | Yes |
| `02-blog-author-by-reference.jsonld` | Low: author redeclared per post | Blog post Article `author` → `{ "@id": PERSON_ID }` | Yes |
| `03-blog-collectionpage.jsonld` | M10: no CollectionPage | `/[lang]/blog` index | Yes |
| `04-contactpage.jsonld` | M10: no JSON-LD on contact | `/[lang]/contact` (swap `fr` for each locale in `@id`, `url`, `inLanguage`) | Yes |
| `05-titles-and-descriptions.csv` | Low: titles > 60 chars, short AR descriptions | `seo.*` keys in `src/i18n/{fr,en,ar}.json` and content frontmatter | Partly: AR rows need native review |

The CSV was renamed from the duplicate `04-` prefix to `05-` so the files run 01–05.

## TO CONFIRM before or while applying

- **Postal code and geo coordinates** for Centre d'affaires Itrane, Bureau B52, Marrakech. Needed for `postalCode`, `geo` and `hasMap` in the Organization node; not part of these files.
- **Opening hours**, for `openingHoursSpecification`.
- **Google Maps place URL.** Only the `share.google` shortlink is known. Get the `/maps/place/…` or `?cid=` URL from Google Maps.
- **Arabic copy in `05-…csv`.** Rows marked `TO CONFIRM` have no proposed text and need a native Arabic writer.
- **Testimonial names and companies.** These need each client's consent before they appear in copy or schema.
- **Innov Invest / Tech Start eligibility.** Check on Tamwilcom before writing the MVP funding guide.

## Verify

Run the Rich Results Test or validator.schema.org on `/fr`, `/fr/blog`, `/fr/contact` and one post after deploy. No `@id` should be left unresolved.
