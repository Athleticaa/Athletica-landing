/**
 * Provider-agnostic transactional email adapter.
 *
 * Switch provider by env only — no code change:
 *   EMAIL_PROVIDER = resend | brevo | mailjet | sender
 *   EMAIL_API_KEY  = provider API key
 *   EMAIL_API_SECRET = Mailjet secret key (Mailjet only)
 *   EMAIL_FROM     = from address (default hello@athleticaapp.com)
 *   EMAIL_FROM_NAME= from name (default Athletica)
 * Legacy fallback: SENDER_API_KEY set + no EMAIL_PROVIDER => sender.
 */
export type EmailProvider = 'resend' | 'brevo' | 'mailjet' | 'sender';

export interface SendEmailOpts {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  text?: string;
}

export function emailConfig(): { provider: EmailProvider; key: string; secret?: string; from: string; fromName: string } | null {
  const legacy = process.env.SENDER_API_KEY;
  const provider = (process.env.EMAIL_PROVIDER || (legacy ? 'sender' : '')).toLowerCase() as EmailProvider;
  const key = process.env.EMAIL_API_KEY || (provider === 'sender' ? legacy : undefined);
  if (!provider || !key) return null;
  if (!['resend', 'brevo', 'mailjet', 'sender'].includes(provider)) return null;
  if (provider === 'mailjet' && !process.env.EMAIL_API_SECRET) return null;
  return {
    provider,
    key,
    secret: process.env.EMAIL_API_SECRET,
    from: process.env.EMAIL_FROM || process.env.SENDER_FROM_EMAIL || 'hello@athleticaapp.com',
    fromName: process.env.EMAIL_FROM_NAME || 'Athletica',
  };
}

export async function sendEmail(opts: SendEmailOpts): Promise<{ configured: boolean; ok: boolean; provider?: EmailProvider; error?: string }> {
  const cfg = emailConfig();
  if (!cfg) return { configured: false, ok: false };
  const { provider, key, secret, from, fromName } = cfg;
  let url: string;
  let headers: Record<string, string>;
  let payload: unknown;
  switch (provider) {
    case 'resend':
      url = 'https://api.resend.com/emails';
      headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
      payload = { from: `${fromName} <${from}>`, to: [opts.to], subject: opts.subject, html: opts.html, text: opts.text };
      break;
    case 'brevo':
      url = 'https://api.brevo.com/v3/smtp/email';
      headers = { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' };
      payload = { sender: { email: from, name: fromName }, to: [{ email: opts.to, name: opts.toName }], subject: opts.subject, htmlContent: opts.html, textContent: opts.text };
      break;
    case 'mailjet':
      url = 'https://api.mailjet.com/v3.1/send';
      headers = { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`, 'Content-Type': 'application/json' };
      payload = { Messages: [{ From: { Email: from, Name: fromName }, To: [{ Email: opts.to, Name: opts.toName }], Subject: opts.subject, HTMLPart: opts.html, TextPart: opts.text }] };
      break;
    case 'sender':
      url = 'https://api.sender.net/v2/message/send';
      headers = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' };
      payload = { from: { email: from, name: fromName }, to: { email: opts.to, name: opts.toName }, subject: opts.subject, html: opts.html, text: opts.text, headers: { charset: 'utf-8' } };
      break;
  }
  try {
    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload) });
    if (!r.ok) {
      const body = (await r.text()).slice(0, 300);
      console.error(JSON.stringify({ event: 'email_send_failed', provider, status: r.status, body }));
      return { configured: true, ok: false, provider, error: `${provider} ${r.status}: ${body}` };
    }
    console.log(JSON.stringify({ event: 'email_sent', provider }));
    return { configured: true, ok: true, provider };
  } catch (e) {
    console.error(JSON.stringify({ event: 'email_send_error', provider, error: String(e) }));
    return { configured: true, ok: false, provider, error: String(e).slice(0, 200) };
  }
}

/** Add to marketing list where the provider supports it (Sender groups / Brevo list). Best-effort. */
export async function addSubscriber(opts: {
  name: string; email: string; whatsapp?: string;
  registrationType: 'founding' | 'waitlist'; seatNumber: number | null;
}): Promise<boolean> {
  const cfg = emailConfig();
  if (!cfg) return false;
  const [firstname, ...rest] = opts.name.trim().split(/\s+/);
  try {
    if (cfg.provider === 'sender') {
      const r = await fetch('https://api.sender.net/v2/subscribers', {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: opts.email, firstname: firstname || opts.name, lastname: rest.join(' ') || undefined,
          phone: opts.whatsapp?.startsWith('+') ? opts.whatsapp : undefined,
          groups: process.env.SENDER_GROUP_ID ? [process.env.SENDER_GROUP_ID] : undefined,
          fields: { '{$registration_type}': opts.registrationType, ...(opts.seatNumber ? { '{$seat_number}': String(opts.seatNumber) } : {}) },
          trigger_automation: true,
        }),
      });
      if (!r.ok) console.error(JSON.stringify({ event: 'subscriber_failed', provider: 'sender', status: r.status, body: (await r.text()).slice(0, 300) }));
      return r.ok;
    }
    if (cfg.provider === 'brevo') {
      const listId = Number(process.env.BREVO_LIST_ID);
      const r = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: { 'api-key': cfg.key, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: opts.email, updateEnabled: true,
          attributes: { FIRSTNAME: firstname || opts.name, LASTNAME: rest.join(' ') || undefined, SMS: opts.whatsapp?.startsWith('+') ? opts.whatsapp : undefined, REGISTRATION_TYPE: opts.registrationType, SEAT_NUMBER: opts.seatNumber ?? undefined },
          listIds: Number.isFinite(listId) && listId > 0 ? [listId] : undefined,
        }),
      });
      if (!r.ok) console.error(JSON.stringify({ event: 'subscriber_failed', provider: 'brevo', status: r.status, body: (await r.text()).slice(0, 300) }));
      return r.ok;
    }
    return false; // resend/mailjet: transactional only here, list sync not wired
  } catch (e) {
    console.error(JSON.stringify({ event: 'subscriber_error', provider: cfg.provider, error: String(e) }));
    return false;
  }
}
