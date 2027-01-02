export const langs = ['fr', 'en', 'ar'] as const;
export type Lang = (typeof langs)[number];

export type Submission = {
  name: string; email: string; company: string; message: string; projectType: ProjectType | '';
  lang: Lang; turnstileToken: string; honeypot: string;
};

// The optional qualification select. Anything else posted is dropped, never echoed into the email.
export const projectTypes = ['site', 'app', 'ecommerce', 'design', 'marketing', 'cto', 'other'] as const;
export type ProjectType = (typeof projectTypes)[number];
const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  site: 'Site internet', app: 'Application web ou mobile', ecommerce: 'E-commerce', design: 'Design & identité',
  marketing: 'SEO, publicité ou réseaux sociaux', cto: 'Direction technique ou équipe', other: 'Autre',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Caps keep a bot from pushing pages of text through the form into our inbox.
const MAX = { name: 100, email: 254, company: 150, message: 5000 } as const;

function field(data: FormData | Record<string, unknown>, key: string, max = 2048): string {
  const v = data instanceof FormData ? data.get(key) : data[key];
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function parseSubmission(data: FormData | Record<string, unknown>): Submission {
  const rawLang = field(data, 'lang');
  return {
    name: field(data, 'name', MAX.name),
    email: field(data, 'email', MAX.email),
    company: field(data, 'company', MAX.company),
    message: field(data, 'message', MAX.message),
    projectType: (projectTypes as readonly string[]).includes(field(data, 'project_type')) ? (field(data, 'project_type') as ProjectType) : '',
    lang: (langs as readonly string[]).includes(rawLang) ? (rawLang as Lang) : 'fr',
    turnstileToken: field(data, 'cf-turnstile-response'),
    honeypot: field(data, 'website'),
  };
}

export function validate(s: Submission): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!s.name) errors.name = 'required';
  if (!EMAIL_RE.test(s.email)) errors.email = 'invalid';
  if (!s.message) errors.message = 'required';
  if (s.honeypot) errors.honeypot = 'spam';
  return errors;
}

export async function verifyTurnstile(
  token: string, secret: string, ip: string | null, fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set('remoteip', ip);
    const r = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = (await r.json()) as { success: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/** Published Resend templates (managed in the Resend dashboard, referenced by alias). */
export const NOTIFICATION_TEMPLATE = 'makraz-contact-notification';
export const confirmationTemplate = (lang: Lang) => `makraz-contact-confirmation-${lang}`;

/** Mirrors each confirmation template's own subject; sent explicitly so the payload is self-contained. */
const CONFIRMATION_SUBJECTS: Record<Lang, string> = {
  fr: 'Merci, votre message est bien arrivé — MAKRAZ',
  en: 'Thanks — your message reached me — MAKRAZ',
  ar: 'شكراً، وصلت رسالتك — MAKRAZ',
};

async function postEmail(
  apiKey: string, payload: Record<string, unknown>, fetchImpl: typeof fetch,
): Promise<boolean> {
  try {
    const r = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** Internal notification to contact@makraz.com. Failure means the submission is lost — treat as fatal. */
export async function sendViaResend(
  s: Submission, apiKey: string, fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  return postEmail(apiKey, {
    from: 'MAKRAZ Site <contact@makraz.com>',
    to: ['contact@makraz.com'],
    reply_to: s.email,
    subject: `Contact makraz.com — ${s.name}`,
    template: {
      id: NOTIFICATION_TEMPLATE,
      variables: {
        SENDER_NAME: s.name,
        SENDER_EMAIL: s.email,
        COMPANY: s.company || '—',
        LANG: s.lang,
        // The Resend template has no slot for it, so the project type leads the message.
        MESSAGE: s.projectType ? `Type de projet : ${PROJECT_TYPE_LABELS[s.projectType]}\n\n${s.message}` : s.message,
      },
    },
  }, fetchImpl);
}

/** Localized auto-reply to the person who filled the form. Best-effort: never blocks a successful submission. */
/**
 * The name as the auto-reply may greet it, or '' when it is not plainly a name. The address is
 * unverified, so anything that could carry a link or an instruction (digits, dots, slashes, @, a
 * colon, a newline) must never be mailed out from our domain.
 */
export function greetingName(name: string): string {
  return /^[\p{L}\p{M}' -]{1,40}$/u.test(name) ? name : '';
}

export async function sendConfirmation(
  s: Submission, apiKey: string, fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  // From is the real Zoho mailbox, so a reply reaches the inbox even if a client ignores Reply-To.
  // The address is whatever the visitor typed, so this mail must never carry their text: echoing the
  // message would let anyone send their own content from contact@makraz.com to any inbox.
  // MESSAGE stays in the payload, empty, until the templates drop it (see README).
  return postEmail(apiKey, {
    from: 'MAKRAZ <contact@makraz.com>',
    to: [s.email],
    subject: CONFIRMATION_SUBJECTS[s.lang],
    template: {
      id: confirmationTemplate(s.lang),
      variables: { SENDER_NAME: greetingName(s.name), MESSAGE: '' },
    },
  }, fetchImpl);
}
