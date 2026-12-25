import { company } from '@/lib/company';
import { site } from '@/lib/site';

// Enquiry form handler: POST /api/contact. Same approach as adityachemicals.in (app/api/contact/route.ts):
// a Next.js route that emails the enquiry to info@adityachemicals.in through Resend.
//
// Needs a Node host (Vercel, or `npm run build` + `npm start`) and these environment variables:
//   RESEND_API   – Resend API key (RESEND_API_KEY also works), the same variable the main site uses
//   RESEND_FROM  – optional sender, e.g. "Aditya Chemicals <enquiries@adityachemicals.in>" once that
//                  domain is verified in Resend. Default: Resend's test sender, as on the main site.
//
// The file is named route.node.ts so `npm run export` (static HTML) leaves it out; see next.config.ts.
// Replies are JSON: { ok: true } or { ok: false, error }. Anything else makes the form open the email app.

const MIN_MS = 3000; // A form sent faster than this is a bot.

const LIMITS: Record<string, number> = {
  product: 200, request: 200, quantity: 200, name: 120, company: 160, email: 160,
  phone: 40, country: 80, application: 200, message: 5000, site: 80, _gotcha: 200, _t: 20,
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Single-line value: no line breaks (they would break email headers), trimmed and length-limited. */
const oneLine = (s: string, max: number) => s.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  // Accept the form's FormData, or JSON like the main site's form sends.
  let raw: Record<string, string> = {};
  try {
    if ((req.headers.get('content-type') ?? '').includes('application/json')) {
      const body = (await req.json()) as Record<string, unknown>;
      raw = Object.fromEntries(Object.entries(body).map(([k, v]) => [k, typeof v === 'string' ? v : '']));
    } else {
      const fd = await req.formData();
      for (const [k, v] of fd.entries()) if (typeof v === 'string') raw[k] = v;
    }
  } catch {
    return json(400, { ok: false, error: 'bad-request' });
  }

  const f: Record<string, string> = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = raw[k] ?? '';
    f[k] = k === 'message' ? v.replace(/\r/g, '').trim().slice(0, max) : oneLine(v, max);
  }

  // Spam traps: a hidden field people never fill in, and a minimum time on the page. Pretend success.
  const started = Number(f._t);
  if (f._gotcha || (started > 0 && Date.now() - started < MIN_MS)) return json(200, { ok: true });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
  if (!f.product || !f.name || !f.company || !f.country || !emailOk) {
    return json(422, { ok: false, error: 'invalid' });
  }

  const apiKey = process.env.RESEND_API || process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Enquiry form: RESEND_API is not set, so the enquiry could not be emailed.');
    return json(500, { ok: false, error: 'not-configured' });
  }

  const from = process.env.RESEND_FROM || `${company.name} <onboarding@resend.dev>`;
  const domain = f.site.replace(/[^a-z0-9.-]/gi, '') || site.domain;
  const rows: [string, string][] = [
    ['Product', f.product],
    ['Request', f.request || '-'],
    ['Quantity', f.quantity || '-'],
    ['Application', f.application || '-'],
    ['Name', f.name],
    ['Company', f.company],
    ['Email', f.email],
    ['Phone', f.phone || '-'],
    ['Country', f.country],
  ];
  const html = `
    <h2>New enquiry from ${escapeHtml(domain)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}
    </table>
    <h3>Message</h3>
    <p>${f.message ? escapeHtml(f.message).replace(/\n/g, '<br>') : '-'}</p>
    <hr><p style="color:#666;font-size:12px">Sent from the enquiry form on https://${escapeHtml(domain)}/contact/</p>`;
  const text = [
    `New enquiry from ${domain}`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Message:',
    f.message || '-',
    '',
    `Sent from the enquiry form on https://${domain}/contact/`,
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [company.email],
        reply_to: f.email,
        subject: `Enquiry: ${f.product} – ${f.name}, ${f.company} (${domain})`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error('Enquiry form: Resend error', res.status, await res.text().catch(() => ''));
      return json(502, { ok: false, error: 'mail' });
    }
  } catch (err) {
    console.error('Enquiry form: could not reach Resend', err);
    return json(502, { ok: false, error: 'mail' });
  }

  return json(200, { ok: true });
}
