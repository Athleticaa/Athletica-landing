import { createHmac } from 'node:crypto';
import {
  AHMED_INTERESTED_CONVERTED, FOUNDING_TOTAL, getPool, setCors,
  type VercelRequest, type VercelResponse,
} from './_shared.js';

/**
 * Public aggregate counters ONLY — never row data / PII.
 * foundingRemaining = 60 - founding registrations on the landing
 * (founding offer is for landing registrants only).
 * interestedTotal = landing registrants (founders included once, they
 * are landing rows) + Ahmed's interested/converted baseline (27 on
 * 21 Dec 2026, see AHMED_INTERESTED_CONVERTED). The method is written
 * under the counter on the page.
 * Fail closed: no DB -> 503, frontend hides numbers.
 */

async function crmInterested(): Promise<{count:number;live:boolean;reason?:string}> {
  const url = process.env.CRM_WEBHOOK_URL;
  const secret = process.env.CRM_WEBHOOK_SECRET || process.env.LANDING_WEBHOOK_SECRET;
  if (!url || !secret) return {count:AHMED_INTERESTED_CONVERTED,live:false,reason:!url?'no-url':'no-secret'};
  try {
    const ts = String(Date.now());
    const sig = createHmac('sha256', secret).update(ts + '.stats').digest('hex');
    const target = new URL('/api/stats/interested', url).toString();
    const r = await fetch(target, { headers: { 'x-timestamp': ts, 'x-signature': sig }, signal: AbortSignal.timeout(3000) });
    if (!r.ok) return {count:AHMED_INTERESTED_CONVERTED,live:false,reason:'http-'+r.status};
    const j: any = await r.json();
    return Number.isFinite(j.interestedConverted) ? {count:j.interestedConverted,live:true} : {count:AHMED_INTERESTED_CONVERTED,live:false};
  } catch(e:any) { return {count:AHMED_INTERESTED_CONVERTED,live:false,reason:'fetch-'+(e?.name||'error')}; }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(req, res);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const pool = getPool();
  if (!pool) return res.status(503).json({ error: 'Stats unavailable' });
  try {
    // Schema is created once via supabase/schema.sql — no runtime DDL.
    // Documented test registrations (21 Dec 2026) are excluded from the
    // public counter only — rows are kept, never deleted.
    const r = await pool.query(`
      SELECT
        COUNT(*) FILTER (WHERE registration_type='founding' AND seat_number IS NOT NULL)::int AS founding_taken,
        COUNT(*) FILTER (WHERE registration_type='waitlist')::int AS waitlist_count,
        COUNT(*)::int AS total_count
      FROM waitlist_submissions
      WHERE lower(email) NOT IN (
        'abdulrahmanmustafa553@gmail.com',
        'crm-sync-test-1797876163@athleticaapp.com',
        'crm-sync-test-20261221-2022@athleticaapp.com'
      )`);
    const row = r.rows[0];
    const {count:crmCount,live:crmLive, crmReason: crmReason||null,reason:crmReason} = await crmInterested();
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120');
    return res.status(200).json({
      foundingTotal: FOUNDING_TOTAL,
      foundingTaken: row.founding_taken,
      foundingRemaining: Math.max(0, FOUNDING_TOTAL - row.founding_taken),
      waitlistCount: row.waitlist_count,
      landingCount: row.total_count,
      ahmedInterestedConverted: crmCount,
      crmLive, crmReason: crmReason||null,
      interestedTotal: row.total_count + crmCount,
      // Back-compat alias: total interested coaches (method above).
      totalCount: row.total_count + crmCount,
    });
  } catch (err) {
    console.error('Stats query failed:', err);
    return res.status(503).json({ error: 'Stats unavailable' });
  } finally {
    await pool.end().catch(() => {});
  }
}
