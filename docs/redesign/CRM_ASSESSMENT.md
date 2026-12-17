# CRM assessment (Phase 8)

Date: 2026-12-17. Recommendation only; nothing was connected.

## Today

A contact form submission goes through `/api/contact` (Turnstile check, then Resend) to contact@makraz.com (Zoho). The sender gets a localized auto-reply. WhatsApp, phone and email clicks go straight to those channels. Leads live in the inbox and WhatsApp; nothing records their status.

Since V2 the form also sends an optional project type, which leads the message body, and the site pushes `generate_lead`, `contact_click` (channel: email, phone or WhatsApp) and `cta_click` to GTM's dataLayer and to Umami. No personal data is in those events.

## Is a CRM worth it now?

At the current volume (one founder, inbound from the site and WhatsApp), a shared inbox with labels does the job. A CRM starts paying when one of these is true:

- leads are missed or answered late because they sit in two places (inbox and WhatsApp);
- a second person handles leads;
- you want the source of a lead (page, campaign) next to the deal.

## If yes: the smallest path

1. Pick the tool you already run. D-014 names EspoCRM and n8n. EspoCRM has a REST API for creating a Lead; n8n can take a webhook and create it, which keeps the CRM's credentials out of this site.
2. In `/api/contact`, after Resend succeeds, POST the submission (name, email, company, project type, message, language, page) to one webhook URL stored as a Worker secret. Best effort, like the auto-reply: a failure is logged and never fails the form.
3. WhatsApp leads stay manual (the WhatsApp Business app has no API on the free tier).

Needed from you before building: whether you want this, which tool, and where it is hosted.
