import { describe, expect, it, vi } from 'vitest';
import {
  greetingName, parseSubmission, sendConfirmation, sendViaResend, validate, verifyTurnstile,
} from '../src/lib/contact';

const valid = {
  name: 'Jane', email: 'jane@example.com', company: '', message: 'Bonjour', projectType: '' as const,
  lang: 'fr' as const, turnstileToken: 'tok', honeypot: '',
};

describe('parseSubmission', () => {
  it('reads FormData fields including turnstile + honeypot', () => {
    const fd = new FormData();
    fd.set('name', 'Jane'); fd.set('email', 'jane@example.com');
    fd.set('message', 'Bonjour'); fd.set('lang', 'ar');
    fd.set('cf-turnstile-response', 'tok'); fd.set('website', '');
    const s = parseSubmission(fd);
    expect(s).toMatchObject({ name: 'Jane', lang: 'ar', turnstileToken: 'tok', honeypot: '' });
  });
  it('defaults missing fields to empty string and lang to fr', () => {
    const s = parseSubmission({});
    expect(s).toMatchObject({ name: '', email: '', message: '', lang: 'fr' });
  });
  it('caps field lengths so a bot cannot push pages of text through the form', () => {
    const s = parseSubmission({ name: 'n'.repeat(500), company: 'c'.repeat(500), message: 'm'.repeat(20000), email: 'a@b.co' });
    expect([s.name.length, s.company.length, s.message.length]).toEqual([100, 150, 5000]);
  });
});

describe('validate', () => {
  it('accepts a valid submission', () => expect(validate(valid)).toEqual({}));
  it('rejects missing name, bad email, empty message', () => {
    const errors = validate({ ...valid, name: '', email: 'nope', message: '' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name']);
  });
  it('rejects filled honeypot', () => {
    expect(validate({ ...valid, honeypot: 'spam' })).toHaveProperty('honeypot');
  });
});

describe('verifyTurnstile', () => {
  it('returns true on success:true', async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true })));
    await expect(verifyTurnstile('tok', 'secret', '1.2.3.4', f)).resolves.toBe(true);
    const body = f.mock.calls[0][1].body as URLSearchParams;
    expect(body.get('secret')).toBe('secret');
    expect(body.get('response')).toBe('tok');
  });
  it('returns false on success:false or fetch failure', async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false })));
    await expect(verifyTurnstile('tok', 'secret', null, f)).resolves.toBe(false);
    const boom = vi.fn().mockRejectedValue(new Error('net'));
    await expect(verifyTurnstile('tok', 'secret', null, boom)).resolves.toBe(false);
  });
});

describe('sendViaResend', () => {
  it('POSTs to resend with auth header and reply_to', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    await expect(sendViaResend(valid, 'key123', f)).resolves.toBe(true);
    const [url, init] = f.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(init.headers.Authorization).toBe('Bearer key123');
    expect(JSON.parse(init.body).reply_to).toBe('jane@example.com');
  });
  it('sends the whole submission as html and text, with the visitor\'s input escaped', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    await sendViaResend({ ...valid, company: '', message: '<b>Bonjour</b>\nLigne 2' }, 'key123', f);
    const body = JSON.parse(f.mock.calls[0][1].body);
    expect(body.from).toContain('contact@makraz.com');
    expect(body.to).toEqual(['contact@makraz.com']);
    expect(body.template).toBeUndefined();
    expect(body.subject).toBe('Contact makraz.com — Jane');
    expect(body.html).toContain('&lt;b&gt;Bonjour&lt;/b&gt;<br>Ligne 2');
    expect(body.html).not.toContain('<b>Bonjour');
    expect(body.text).toContain('E-mail : jane@example.com');
    expect(body.text).toContain('Entreprise : —');
  });
  it('returns false on non-2xx', async () => {
    const f = vi.fn().mockResolvedValue(new Response('err', { status: 500 }));
    await expect(sendViaResend(valid, 'key123', f)).resolves.toBe(false);
  });
});

describe('sendConfirmation', () => {
  it('replies to the sender in their language, without their message', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    await expect(sendConfirmation({ ...valid, lang: 'ar' }, 'key123', f)).resolves.toBe(true);
    const body = JSON.parse(f.mock.calls[0][1].body);
    expect(body.to).toEqual(['jane@example.com']);
    expect(body.from).toContain('contact@makraz.com');
    expect(body.html).toContain('dir="rtl"');
    expect(body.text).toContain('مرحباً Jane،');
    // The address is unverified, so the visitor's text must never be sent back out from our domain.
    expect(JSON.stringify(body)).not.toContain('Bonjour');
    expect(body.subject).toBeTruthy();
  });
  it('greets without a name when the name could carry a link', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    await sendConfirmation({ ...valid, name: 'Go to evil.example' }, 'k', f);
    const body = JSON.parse(f.mock.calls[0][1].body);
    expect(body.text.startsWith('Bonjour,')).toBe(true);
    expect(JSON.stringify(body)).not.toContain('evil.example');
  });
  it('picks a distinct subject per locale', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    for (const lang of ['fr', 'en', 'ar'] as const) await sendConfirmation({ ...valid, lang }, 'k', f);
    const bodies = f.mock.calls.map((c) => JSON.parse(c[1].body));
    expect(new Set(bodies.map((b) => b.subject)).size).toBe(3);
  });
  it('returns false on non-2xx or fetch failure without throwing', async () => {
    const bad = vi.fn().mockResolvedValue(new Response('err', { status: 422 }));
    await expect(sendConfirmation(valid, 'k', bad)).resolves.toBe(false);
    const boom = vi.fn().mockRejectedValue(new Error('net'));
    await expect(sendConfirmation(valid, 'k', boom)).resolves.toBe(false);
  });
});

describe('project type', () => {
  it('keeps a known value and drops anything else', () => {
    expect(parseSubmission({ project_type: 'ecommerce' }).projectType).toBe('ecommerce');
    expect(parseSubmission({ project_type: '<script>' }).projectType).toBe('');
  });

  it('appears in the notification when set', async () => {
    let body: any;
    const f = (async (_u: string, init: RequestInit) => { body = JSON.parse(String(init.body)); return new Response('{}', { status: 200 }); }) as unknown as typeof fetch;
    await sendViaResend({ ...valid, projectType: 'site' }, 'key123', f);
    expect(body.text).toContain('Type de projet : Site internet');
    expect(body.html).toContain('Site internet');
  });
});

describe('greetingName', () => {
  it('keeps plain names in any script', () => {
    for (const n of ['Jane', "Jean-Luc O'Neil", 'محمد أمين', 'Zoë']) expect(greetingName(n)).toBe(n);
  });
  it('drops anything that could carry a link or an instruction', () => {
    for (const n of ['Go to evil.example now', 'https://x.co', 'a@b.co', 'Call 0600000000', 'Jane\nClick here', 'x'.repeat(41)])
      expect(greetingName(n)).toBe('');
  });
});
