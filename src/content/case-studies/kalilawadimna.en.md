---
project: Librairie Kalila Wa Dimna
lang: en
kicker: "Case study · Bookshop & e-commerce · Morocco · Launching soon"
---

## The context

Librairie Kalila Wa Dimna is a bookshop on Avenue Mohammed V in Rabat. Its catalogue spans a French section, an Arabic section, an English section, school books, children's books, bags and gifts — more than 80,000 titles in the French and Arabic sections alone.

The bookshop was already selling online. Its old site had built up years of data: customer accounts, their orders, the catalogue and the editorial content. The bookshop's management software keeps feeding that same database with the stock of every book.

So the project had to change everything for shoppers without losing anything behind the scenes. Starting again from an empty database was not an option, and neither was breaking the links to book pages that had already been shared or indexed. And the shop had to speak to both of the bookshop's audiences, in French and in Arabic.

## The solution

We built the new shop on our e-commerce foundation and connected it directly to the existing database. No migration to a new system: customer accounts, order history and the catalogue are there from day one. Every change to the database structure is approved by the bookshop before it reaches production. In production, the database is backed up every night and before every deploy that changes its structure.

Stock comes from the management software; the shop reads it and never changes it. A book that is not on the shelves can still be ordered "on request", with a longer delivery time shown up front. The old site's addresses redirect to their new page, so shared links and search results still lead to the right book.

Readers find a book by title or author, with an advanced search, new arrivals, a Top 100 of best sellers per section and an author of the month chosen by the bookshop.

The shop is available in French and Arabic; in Arabic, the whole page reads right to left. Customers can order without creating an account, with delivery anywhere in Morocco or free pickup at the bookshop, and pay on delivery or in store. Behind the scenes, the team works in a French-language back office where each person only reaches what their role allows: management, orders and delivery, customer service, content.

Every change goes through automated tests, including full journeys in the browser in French and Arabic. In CI, the tests run on a slice of the catalogue with made-up customers, never on real customer data.

## The shop today

The new shop runs on the bookshop's real catalogue at the staging address kalilawadimna.codestika.com, in French and Arabic.

The switch from the old site is planned step by step: a window during which the old site is frozen, a final copy of the data, then the domain change. Customers will find their account and their orders just as they left them.
