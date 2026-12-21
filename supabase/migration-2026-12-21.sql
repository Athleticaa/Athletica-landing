-- Athletica landing — safe migration for the EXISTING (paused) project.
-- Run ONLY after the new landing version is live on the domain and the
-- old unauthenticated GET read is confirmed closed, then resume the
-- project and run this once in the SQL Editor. Idempotent; deletes no
-- rows. If duplicate emails exist it aborts (count only) so a human
-- decides — nothing is silently merged or deleted.
begin;

-- 1) Columns the new code needs on the old table.
alter table public.waitlist_submissions
  add column if not exists name text,
  add column if not exists registration_type text not null default 'waitlist',
  add column if not exists seat_number int,
  add column if not exists locale text;

update public.waitlist_submissions
   set registration_type = 'waitlist'
 where registration_type is null;

-- 2) Constraints: type whitelist + 60 founding seats (was 50).
alter table public.waitlist_submissions
  drop constraint if exists waitlist_submissions_seat_number_check;
do $$
begin
  if not exists (select 1 from pg_constraint
                  where conname = 'waitlist_registration_type_check') then
    alter table public.waitlist_submissions
      add constraint waitlist_registration_type_check
      check (registration_type in ('founding','waitlist'));
  end if;
  if not exists (select 1 from pg_constraint
                  where conname = 'waitlist_seat_number_check') then
    alter table public.waitlist_submissions
      add constraint waitlist_seat_number_check
      check (seat_number between 1 and 60);
  end if;
end $$;

-- 3) Unique email (case-insensitive) — abort if duplicates exist.
do $$
declare dupes int;
begin
  select count(*) into dupes from (
    select lower(email) from public.waitlist_submissions
     group by lower(email) having count(*) > 1
  ) d;
  if dupes > 0 then
    raise exception 'Migration aborted: % duplicate email(s) need a human decision; no rows changed.', dupes;
  end if;
end $$;
create unique index if not exists waitlist_submissions_email_unique
  on public.waitlist_submissions (lower(email));
create unique index if not exists waitlist_submissions_seat_unique
  on public.waitlist_submissions (seat_number) where seat_number is not null;

-- 4) Lock public access: RLS on, drop every policy (incl. the old anon
-- INSERT), revoke table privileges from public/anon/authenticated.
-- Only the server (DATABASE_URL) reads/writes from now on.
alter table public.waitlist_submissions enable row level security;
do $$
declare p record;
begin
  for p in select policyname from pg_policies
            where schemaname = 'public' and tablename = 'waitlist_submissions'
  loop
    execute format('drop policy %I on public.waitlist_submissions', p.policyname);
  end loop;
end $$;
revoke all on public.waitlist_submissions from public, anon, authenticated;

-- 5) Shared rate-limit table for POST /api/waitlist (hashed IP only).
create table if not exists public.registration_attempts (
  id         bigint generated always as identity primary key,
  ip_hash    text not null,
  email      text not null,
  created_at timestamptz not null default now()
);
create index if not exists registration_attempts_recent
  on public.registration_attempts (ip_hash, email, created_at desc);
alter table public.registration_attempts enable row level security;
do $$
declare p record;
begin
  for p in select policyname from pg_policies
            where schemaname = 'public' and tablename = 'registration_attempts'
  loop
    execute format('drop policy %I on public.registration_attempts', p.policyname);
  end loop;
end $$;
revoke all on public.registration_attempts from public, anon, authenticated;

commit;

-- Verify (aggregates only, no PII):
-- select registration_type, count(*) from public.waitlist_submissions group by 1;
-- select count(*) as policies_left from pg_policies
--  where schemaname='public' and tablename in ('waitlist_submissions','registration_attempts');
