// Contact form e-mails, rendered here rather than as Resend dashboard templates (same approach as
// phpmorocco.ma): the copy is versioned and tested with the code, and the send-only API key is enough.
import type { Lang, ProjectType, Submission } from './contact';

const SITE = 'https://makraz.com';

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const p = (html: string) => `<p style="font-size:15px;line-height:1.65;margin:0 0 16px;color:#222222;">${html}</p>`;
const h1 = (text: string) => `<h1 style="font-size:22px;font-weight:700;line-height:1.3;margin:0 0 16px;color:#222222;">${text}</h1>`;

/** The shared layout: logo, white card, footer. `bodyHtml` is trusted: callers escape what they insert. */
export function renderEmail(lang: Lang, preheader: string, bodyHtml: string): string {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const font = lang === 'ar'
    ? `'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif`
    : `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
</head>
<body style="margin:0;padding:0;background:#f7f7f7;font-family:${font};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}${'&zwnj;&nbsp;'.repeat(30)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f7f7;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;">
<tr><td align="center" style="padding-bottom:20px;">
<img src="${SITE}/logo.png" alt="MAKRAZ" width="56" height="56" style="display:block;width:56px;height:56px;border:0;">
</td></tr>
<tr><td dir="${dir}" style="background:#ffffff;border:1px solid #e5e5e5;border-radius:12px;padding:32px;">
${bodyHtml}
</td></tr>
<tr><td align="center" style="padding-top:20px;">
<p style="font-size:12px;color:#737373;margin:0;">MAKRAZ · Marrakech · <a href="${SITE}" style="color:#737373;">makraz.com</a></p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export type Email = { subject: string; html: string; text: string };

const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  site: 'Site internet', app: 'Application web ou mobile', ecommerce: 'E-commerce', design: 'Design & identité',
  marketing: 'SEO, publicité ou réseaux sociaux', cto: 'Direction technique ou équipe', other: 'Autre',
};

/** Internal notification to contact@makraz.com, in French. Everything the visitor typed is escaped. */
export function notificationEmail(s: Submission): Email {
  const rows: [string, string][] = [
    ['Nom', s.name],
    ['E-mail', s.email],
    ['Entreprise', s.company || '—'],
    ['Type de projet', s.projectType ? PROJECT_TYPE_LABELS[s.projectType] : '—'],
    ['Langue', s.lang],
  ];
  const body = h1('Nouveau message depuis makraz.com')
    + rows.map(([k, v]) => p(`<strong>${k} :</strong> ${escapeHtml(v)}`)).join('')
    + `<div style="border-top:1px solid #e5e5e5;margin:8px 0 16px;"></div>`
    + p(escapeHtml(s.message).replace(/\r?\n/g, '<br>'));
  return {
    subject: `Contact makraz.com — ${s.name}`,
    html: renderEmail('fr', `Message de ${s.name}`, body),
    text: `${rows.map(([k, v]) => `${k} : ${v}`).join('\n')}\n\n${s.message}`,
  };
}

const CONFIRMATION: Record<Lang, { subject: string; hello: (name: string) => string; lines: string[]; sign: string }> = {
  fr: {
    subject: 'Merci, votre message est bien arrivé — MAKRAZ',
    hello: (n) => (n ? `Bonjour ${n},` : 'Bonjour,'),
    lines: [
      'Merci de nous avoir écrit. Votre message est bien arrivé et nous revenons vers vous sous 24 h.',
      'Pour ajouter un détail, répondez simplement à cet e-mail.',
    ],
    sign: 'L’équipe MAKRAZ',
  },
  en: {
    subject: 'Thanks — your message reached us — MAKRAZ',
    hello: (n) => (n ? `Hello ${n},` : 'Hello,'),
    lines: [
      "Thank you for writing to us. Your message reached us and we'll get back to you within 24 hours.",
      'To add anything, just reply to this e-mail.',
    ],
    sign: 'The MAKRAZ team',
  },
  ar: {
    subject: 'شكراً، وصلت رسالتكم — MAKRAZ',
    hello: (n) => (n ? `مرحباً ${n}،` : 'مرحباً،'),
    lines: [
      'شكراً على تواصلكم معنا. وصلت رسالتكم وسنعود إليكم خلال ٢٤ ساعة.',
      'لإضافة أي تفاصيل، يكفي الرد على هذه الرسالة.',
    ],
    sign: 'فريق MAKRAZ',
  },
};

/**
 * Auto-reply to the address the visitor typed. That address is unverified, so this e-mail never
 * carries their message, and greets by name only when `name` is already a plain name (greetingName).
 */
export function confirmationEmail(lang: Lang, name: string): Email {
  const c = CONFIRMATION[lang];
  const hello = c.hello(name);
  return {
    subject: c.subject,
    html: renderEmail(lang, c.lines[0], p(escapeHtml(hello)) + c.lines.map((l) => p(escapeHtml(l))).join('') + p(escapeHtml(c.sign))),
    text: [hello, ...c.lines, c.sign].join('\n\n'),
  };
}
