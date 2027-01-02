export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  parseSubmission, sendConfirmation, sendViaResend, validate, verifyTurnstile,
} from '../../lib/contact';

const json = (data: unknown, status: number) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get('accept')?.includes('application/json') ?? false;
  // A body that is not form data (a bot posting JSON) is a bad request, not a crash.
  const data = await request.formData().catch(() => null);
  if (!data) return json({ ok: false, error: 'bad-request' }, 400);
  const s = parseSubmission(data);
  const back = (frag: 'form-sent' | 'form-error') => redirect(`/${s.lang}/contact#${frag}`, 303);

  const errors = validate(s);
  if (errors.honeypot) return wantsJson ? json({ ok: true }, 200) : back('form-sent');
  if (Object.keys(errors).length) return wantsJson ? json({ ok: false, errors }, 400) : back('form-error');

  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('TURNSTILE_SECRET_KEY is missing/empty — refusing to contact the verify API');
    return wantsJson ? json({ ok: false, error: 'config' }, 500) : back('form-error');
  }

  const ip = request.headers.get('cf-connecting-ip');
  if (!(await verifyTurnstile(s.turnstileToken, env.TURNSTILE_SECRET_KEY, ip)))
    return wantsJson ? json({ ok: false, error: 'turnstile' }, 400) : back('form-error');

  if (!(await sendViaResend(s, env.RESEND_API_KEY)))
    return wantsJson ? json({ ok: false, error: 'send' }, 500) : back('form-error');

  // Best-effort auto-reply: the submission already succeeded, so never fail the request on this.
  if (!(await sendConfirmation(s, env.RESEND_API_KEY)))
    console.error(`confirmation email to the sender failed (lang=${s.lang})`);

  return wantsJson ? json({ ok: true }, 200) : back('form-sent');
};
