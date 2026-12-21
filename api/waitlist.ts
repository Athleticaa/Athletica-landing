import { z } from 'zod';
import { createHash, createHmac } from 'node:crypto';
import {
  FOUNDING_TOTAL, getPool, notifyEmail, setCors,
  type VercelRequest, type VercelResponse,
} from './_shared.js';
import { decideRegistration } from './_logic.js';

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  registration_type: z.enum(['founding', 'waitlist']).default('waitlist'),
  locale: z.enum(['ar', 'en']).optional().nullable(),
  email: z.string().trim().toLowerCase().max(255).email(),
  whatsapp: z.string().trim().min(8).max(20).regex(/^[+0-9][0-9\s\-().]*$/),
  clients_count: z.string().trim().max(100).optional().nullable(),
  coaching_type: z.string().trim().max(100).optional().nullable(),
  current_tools: z.string().trim().max(255).optional().nullable(),
  biggest_pain: z.string().trim().max(2000).optional().nullable(),
  would_try_tool: z.string().trim().max(255).optional().nullable(),
});


async function fireCrm(payload:any){const url=process.env.CRM_WEBHOOK_URL,secret=process.env.CRM_WEBHOOK_SECRET||process.env.LANDING_WEBHOOK_SECRET;if(!url||!secret)return'skipped';try{const body=JSON.stringify(payload),ts=String(Date.now());const sig=createHmac('sha256',secret).update(ts+'.'+body).digest('hex');const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json','x-timestamp':ts,'x-signature':sig},body});return r.ok?'sent':'failed'}catch{return'failed'}}

const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 10;
// In-memory first line (per warm instance). The DB-backed limiter below
// (registration_attempts, see supabase/schema.sql) is the shared one
// across instances; memory alone is bypassable by cold starts.
const hits = new Map<string, number[]>();
export function clientIp(req: VercelRequest): string {
  const fwd = req.headers?.['x-forwarded-for'];
  return (Array.isArray(fwd) ? fwd[0] : fwd || '').split(',')[0].trim() || 'unknown';
}
function memoryRateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const arr = (hits.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > RATE_MAX;
}

/**
 * POST only. There is intentionally NO GET: registrations hold PII
 * (name/email/WhatsApp) and must never be readable without auth.
 * (The legacy version of this endpoint exposed rows via GET — removed.)
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: 'Please check your details and try again.' });
  const d = parsed.data;
  const ip = clientIp(req);
  if (memoryRateLimited(`ip:${ip}`) || memoryRateLimited(`email:${d.email}`)) {
    return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
  }

  const pool = getPool();
  if (!pool) {
    console.error('Registration rejected: DATABASE_URL is not configured.');
    return res.status(503).json({ error: 'Registration is temporarily unavailable. Please try again later.' });
  }

  const client = await pool.connect().catch(() => null);
  if (!client) return res.status(503).json({ error: 'Registration is temporarily unavailable. Please try again later.' });
  try {
    // Shared DB rate limit (hashed IP, no raw IP stored). If the
    // attempts table is absent (schema not yet run) fall back to the
    // in-memory limiter above instead of failing registration.
    try {
      const ipHash = createHash('sha256').update(ip).digest('hex');
      const att = await client.query(
        `INSERT INTO registration_attempts (ip_hash, email) VALUES ($1,$2)
         RETURNING (SELECT COUNT(*)::int FROM registration_attempts
                    WHERE (ip_hash=$1 OR email=$2)
                      AND created_at > now() - interval '1 hour') AS n`,
        [ipHash, d.email]
      );
      if (att.rows[0].n > RATE_MAX) {
        await client.query('ROLLBACK');
        return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
      }
    } catch (e) {
      console.warn(JSON.stringify({ event: 'db_rate_limit_unavailable', error: String(e).slice(0, 200) }));
    }
    await client.query('BEGIN');
    // Serialize founding-seat allocation so two simultaneous signups
    // can never take the same seat or overshoot 60.
    await client.query('SELECT pg_advisory_xact_lock(20261231)');

    const existing = await client.query(
      'SELECT registration_type, seat_number FROM waitlist_submissions WHERE lower(email) = $1',
      [d.email]
    );
    const taken = await client.query(
      'SELECT seat_number FROM waitlist_submissions WHERE seat_number IS NOT NULL'
    );
    const decision = decideRegistration(
      existing.rows[0] ?? null, d.registration_type,
      taken.rows.map((r: any) => r.seat_number as number), FOUNDING_TOTAL
    );
    const { registration_type: type, seat_number: seat } = decision;

    if (decision.action === 'already') {
      await client.query('COMMIT');
      return res.status(200).json({
        success: true, already_registered: true, upgraded: false,
        registration_type: type, seat_number: seat,
      });
    }
    if (decision.action === 'upgrade') {
      // Old waitlist row moves to founding in place (leaves waitlist).
      await client.query(
        `UPDATE waitlist_submissions
         SET registration_type='founding', seat_number=$2, name=$3, whatsapp=$4,
             clients_count=COALESCE($5, clients_count),
             coaching_type=COALESCE($6, coaching_type),
             current_tools=COALESCE($7, current_tools),
             biggest_pain=COALESCE($8, biggest_pain),
             would_try_tool=COALESCE($9, would_try_tool),
             locale=COALESCE($10, locale)
         WHERE lower(email)=$1`,
        [d.email, seat, d.name, d.whatsapp, d.clients_count ?? null,
         d.coaching_type ?? null, d.current_tools ?? null, d.biggest_pain ?? null,
         d.would_try_tool ?? null, d.locale ?? null]
      );
    } else {
      await client.query(
        `INSERT INTO waitlist_submissions
          (name, email, whatsapp, registration_type, seat_number, clients_count,
           coaching_type, current_tools, biggest_pain, would_try_tool, locale)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
        [d.name, d.email, d.whatsapp, type, seat, d.clients_count ?? null,
         d.coaching_type ?? null, d.current_tools ?? null, d.biggest_pain ?? null,
         d.would_try_tool ?? null, d.locale ?? null]
      );
    }
    await client.query('COMMIT');

    const row=(await client.query('SELECT id,submitted_at FROM waitlist_submissions WHERE lower(email)=$1',[d.email])).rows[0];
    const crm_sync=await fireCrm({event:decision.upgraded?'upgraded':'created',landing_submission_id:row?.id,name:d.name,email:d.email,whatsapp:d.whatsapp,registration_type:type,seat_number:seat,clients_count:d.clients_count,current_tools:d.current_tools,biggest_pain:d.biggest_pain,coaching_type:d.coaching_type,would_try_tool:d.would_try_tool,locale:d.locale,submitted_at:row?.submitted_at});
    const sender = await notifyEmail({
      name: d.name, email: d.email, whatsapp: d.whatsapp,
      registrationType: type, seatNumber: seat, locale: d.locale,
    });

    return res.status(decision.upgraded ? 200 : 201).json({
      success: true, upgraded: decision.upgraded,
      registration_type: type, seat_number: seat,
      crm_sync, email_confirmation: !sender.configured ? 'skipped' : sender.emailOk ? 'sent' : 'failed',
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('Registration insert failed:', err);
    return res.status(503).json({ error: 'Registration is temporarily unavailable. Please try again later.' });
  } finally {
    client.release();
    await pool.end().catch(() => {});
  }
}
