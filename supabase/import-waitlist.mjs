#!/usr/bin/env node
/**
 * Import old landing registrants (import/waitlist-import.csv, gitignored
 * PII — never commit it) into waitlist_submissions.
 *
 * Run AFTER migration-2026-12-21.sql, with DATABASE_URL set in the shell
 * (never paste it into chat/files):
 *   DATABASE_URL=... node supabase/import-waitlist.mjs
 * Idempotent: existing emails are left untouched (DO NOTHING), no row is
 * deleted or overwritten. Prints counts only, never PII.
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const csvPath = process.argv[2] || 'import/waitlist-import.csv';
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set; aborting.');
  process.exit(1);
}

// Minimal CSV parser (quoted fields, commas/newlines inside quotes).
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [header, ...data] = rows;
  return data.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

const records = parseCsv(readFileSync(csvPath, 'utf8'))
  .filter((r) => r.email && r.whatsapp);
console.log(`CSV rows with email+whatsapp: ${records.length}`);

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED !== 'false' },
  max: 1,
});
try {
  const before = (await pool.query('SELECT count(*)::int AS n FROM waitlist_submissions')).rows[0].n;
  let inserted = 0;
  for (const r of records) {
    const res = await pool.query(
      `INSERT INTO waitlist_submissions
         (name, email, whatsapp, registration_type, seat_number,
          clients_count, coaching_type, current_tools, biggest_pain,
          would_try_tool, locale, submitted_at)
       VALUES ($1,$2,$3,'waitlist',NULL,$4,$5,$6,$7,$8,NULL,
               COALESCE($9::timestamptz, now()))
       ON CONFLICT (lower(email)) DO NOTHING`,
      [
        r.name || null,
        r.email.toLowerCase(),
        r.whatsapp,
        r.clients_count || null,
        r.coaching_type || null,
        r.current_tools || null,
        r.biggest_pain || null,
        r.would_try_tool || null,
        r.submitted_at || null,
      ],
    );
    inserted += res.rowCount;
  }
  const after = (await pool.query(
    `SELECT count(*)::int AS total,
            count(*) FILTER (WHERE registration_type='waitlist')::int AS waitlist,
            count(*) FILTER (WHERE registration_type='founding')::int AS founding
       FROM waitlist_submissions`,
  )).rows[0];
  console.log(`Before: ${before} | inserted: ${inserted} | skipped (already present): ${records.length - inserted}`);
  console.log(`After: total=${after.total} waitlist=${after.waitlist} founding=${after.founding}`);
} finally {
  await pool.end();
}
