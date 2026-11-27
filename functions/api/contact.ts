import { site } from '../../src/config/active-client';

/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Responsibilities
 *  1. Accept JSON, form-urlencoded, or multipart submissions.
 *  2. Validate every field and silently absorb honeypot spam.
 *  3. Verify an optional Cloudflare Turnstile token.
 *  4. Deliver the enquiry through Resend (preferred) or MailChannels.
 *
 * Required environment variables (set in the Cloudflare Pages dashboard or in
 * `.dev.vars` for local development):
 *
 *   CONTACT_TO_EMAIL       Where enquiries should be delivered.
 *   CONTACT_FROM_EMAIL     Verified sender, e.g. "Site <hello@client.com>".
 *   RESEND_API_KEY         Resend API key (preferred provider).
 *   MAILCHANNELS_API_KEY   Alternative provider.
 *   TURNSTILE_SECRET_KEY   Enables CAPTCHA verification when present.
 */

interface Env {
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  RESEND_API_KEY?: string;
  MAILCHANNELS_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface ContactFields {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const LIMITS = {
  name: 100,
  email: 200,
  phone: 40,
  subject: 120,
  message: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
};

/* -------------------------------------------------------------------------- */
/*  Response helpers                                                          */
/* -------------------------------------------------------------------------- */

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

/** A browser form post (no JS) gets a redirect; fetch() gets JSON. */
function wantsJson(request: Request): boolean {
  return (request.headers.get('accept') ?? '').includes('application/json');
}

function successResponse(request: Request): Response {
  if (wantsJson(request)) {
    return json({
      ok: true,
      message: site.forms.successMessage ?? 'Thank you — we’ll be in touch shortly.',
    });
  }
  return Response.redirect(new URL('/contact?sent=1#contact-form', request.url).toString(), 303);
}

function errorResponse(request: Request, message: string, status = 400): Response {
  if (wantsJson(request)) {
    return json({ ok: false, error: message }, status);
  }
  return Response.redirect(new URL('/contact?error=1#contact-form', request.url).toString(), 303);
}

/* -------------------------------------------------------------------------- */
/*  Parsing & validation                                                      */
/* -------------------------------------------------------------------------- */

async function readFields(request: Request): Promise<Record<string, string> | null> {
  const contentType = request.headers.get('content-type') ?? '';

  try {
    if (contentType.includes('application/json')) {
      const body: unknown = await request.json();
      if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
      return Object.fromEntries(
        Object.entries(body as Record<string, unknown>).map(([key, value]) => [
          key,
          typeof value === 'string' ? value : value == null ? '' : String(value),
        ]),
      );
    }

    const form = await request.formData();
    const fields: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      fields[key] = typeof value === 'string' ? value : '';
    }
    return fields;
  } catch {
    return null;
  }
}

/** Collapse control characters so user input cannot inject email headers. */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function validate(fields: Record<string, string>):
  | { ok: true; data: ContactFields }
  | { ok: false; error: string } {
  const name = singleLine(fields.name ?? '');
  const email = singleLine(fields.email ?? '');
  const phone = singleLine(fields.phone ?? '');
  const subject = singleLine(fields.subject ?? '');
  const message = (fields.message ?? '').replace(/\u0000/g, '').trim();

  if (name.length < 2) return { ok: false, error: 'Please enter your name.' };
  if (name.length > LIMITS.name) return { ok: false, error: 'Your name is too long.' };

  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (phone.length > LIMITS.phone) return { ok: false, error: 'That phone number is too long.' };

  if (!subject) return { ok: false, error: 'Please choose a service or subject.' };
  if (subject.length > LIMITS.subject) return { ok: false, error: 'That subject is too long.' };

  if (message.length < 10) {
    return { ok: false, error: 'Please add a little more detail to your message.' };
  }
  if (message.length > LIMITS.message) {
    return { ok: false, error: 'Your message is too long. Please keep it under 2,000 characters.' };
  }

  return { ok: true, data: { name, email, phone, subject, message } };
}

/* -------------------------------------------------------------------------- */
/*  Turnstile                                                                 */
/* -------------------------------------------------------------------------- */

async function verifyTurnstile(
  secret: string,
  token: string | undefined,
  remoteIp: string | null,
): Promise<boolean> {
  if (!token) return false;

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (remoteIp) body.append('remoteip', remoteIp);

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body },
    );
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Email delivery                                                            */
/* -------------------------------------------------------------------------- */

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        character
      ] ?? character,
  );
}

function buildEmail(data: ContactFields) {
  const businessName = site.business.name;
  const subject = `New website enquiry — ${data.subject}`;

  const rows: Array<[string, string]> = [
    ['Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone || '—'],
    ['Subject', data.subject],
  ];

  const text = [
    `New enquiry from the ${businessName} website`,
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    data.message,
    '',
    `Received: ${new Date().toISOString()}`,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111827;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px">New enquiry from the ${escapeHtml(businessName)} website</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <th align="left" style="padding:6px 12px 6px 0;color:#6b7280;font-weight:600;white-space:nowrap">${escapeHtml(label)}</th>
            <td style="padding:6px 0">${escapeHtml(value)}</td>
          </tr>`,
          )
          .join('')}
      </table>
      <h3 style="margin:24px 0 8px;font-size:16px">Message</h3>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(data.message)}</p>
      <p style="margin-top:24px;color:#9ca3af;font-size:12px">Received ${new Date().toISOString()}</p>
    </div>`;

  return { subject, text, html };
}

async function sendWithResend(env: Env, data: ContactFields): Promise<boolean> {
  if (!env.RESEND_API_KEY) return false;

  const { subject, text, html } = buildEmail(data);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL ?? 'Website <onboarding@resend.dev>',
      to: [env.CONTACT_TO_EMAIL ?? site.business.email],
      reply_to: data.email,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    console.error('Resend delivery failed', response.status, await response.text());
    return false;
  }
  return true;
}

async function sendWithMailChannels(env: Env, data: ContactFields): Promise<boolean> {
  if (!env.MAILCHANNELS_API_KEY) return false;

  const { subject, text, html } = buildEmail(data);
  const response = await fetch('https://api.mailchannels.net/tx/v1/send', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'X-Api-Key': env.MAILCHANNELS_API_KEY,
    },
    body: JSON.stringify({
      personalizations: [
        { to: [{ email: env.CONTACT_TO_EMAIL ?? site.business.email }] },
      ],
      from: {
        email:
          env.CONTACT_FROM_EMAIL?.match(/<(.+)>/)?.[1] ??
          env.CONTACT_FROM_EMAIL ??
          `website@${new URL(site.seo.siteUrl ?? 'https://example.com').hostname}`,
        name: site.business.name,
      },
      reply_to: { email: data.email, name: data.name },
      subject,
      content: [
        { type: 'text/plain', value: text },
        { type: 'text/html', value: html },
      ],
    }),
  });

  if (!response.ok) {
    console.error('MailChannels delivery failed', response.status, await response.text());
    return false;
  }
  return true;
}

/* -------------------------------------------------------------------------- */
/*  Handlers                                                                  */
/* -------------------------------------------------------------------------- */

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  const fields = await readFields(request);
  if (!fields) {
    return errorResponse(request, 'We could not read that submission. Please try again.');
  }

  // Honeypot: bots fill hidden fields. Pretend everything is fine.
  if ((fields.website ?? '').trim().length > 0) {
    return successResponse(request);
  }

  const result = validate(fields);
  if (!result.ok) {
    return errorResponse(request, result.error);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = fields['cf-turnstile-response'];
    const verified = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      token,
      request.headers.get('CF-Connecting-IP'),
    );
    if (!verified) {
      return errorResponse(
        request,
        'Verification failed. Please refresh the page and try again.',
      );
    }
  }

  try {
    const providerConfigured = Boolean(env.RESEND_API_KEY || env.MAILCHANNELS_API_KEY);
    const delivered =
      (await sendWithResend(env, result.data)) ||
      (await sendWithMailChannels(env, result.data));

    if (!delivered) {
      if (providerConfigured) {
        // A provider is configured but every attempt failed. Tell the visitor
        // rather than pretending the message went through.
        return errorResponse(
          request,
          'We could not deliver your message right now. Please call us instead.',
          502,
        );
      }

      // No provider configured (common in local dev). Log instead of losing it.
      console.warn(
        '[contact] No email provider configured. Enquiry received:',
        JSON.stringify({ ...result.data, receivedAt: new Date().toISOString() }),
      );
    }

    return successResponse(request);
  } catch (error) {
    console.error('[contact] Unexpected error', error);
    return errorResponse(
      request,
      'We could not send your message right now. Please call us instead.',
      502,
    );
  }
};

export const onRequestGet: PagesFunction = () =>
  new Response(JSON.stringify({ ok: false, error: 'Method not allowed. Use POST.' }), {
    status: 405,
    headers: { ...JSON_HEADERS, Allow: 'POST, OPTIONS' },
  });

export const onRequestOptions: PagesFunction = () =>
  new Response(null, {
    status: 204,
    headers: { Allow: 'POST, OPTIONS', 'cache-control': 'no-store' },
  });
