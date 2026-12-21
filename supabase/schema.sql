-- Athletica landing registrations — run once in the SEPARATE landing
-- Supabase project (not the CRM project): SQL Editor -> New query -> Run.
-- The landing API connects server-side via DATABASE_URL; the browser
-- never talks to Supabase directly and there is no public read path.

create table if not exists public.waitlist_submissions (
  id                bigint generated always as identity primary key,
  name              text,
  email             text not null,
  whatsapp          text not null,
  registration_type text not null default 'waitlist'
                    check (registration_type in ('founding','waitlist')),
  seat_number       int unique check (seat_number between 1 and 60),
  clients_count     text,
  coaching_type     text,
  current_tools     text,
  biggest_pain      text,
  would_try_tool    text,
  locale            text,
  submitted_at      timestamptz not null default now()
);

create unique index if not exists waitlist_submissions_email_unique
  on public.waitlist_submissions (lower(email));
create unique index if not exists waitlist_submissions_seat_unique
  on public.waitlist_submissions (seat_number) where seat_number is not null;

-- RLS on with NO anon policies: only the server (DATABASE_URL /
-- service role) can read or write. Never add an anon SELECT policy —
-- it would expose every registration's PII.
alter table public.waitlist_submissions enable row level security;

-- Shared rate limiting for POST /api/waitlist (hashed IP only).
create table if not exists public.registration_attempts (
  id         bigint generated always as identity primary key,
  ip_hash    text not null,
  email      text not null,
  created_at timestamptz not null default now()
);
create index if not exists registration_attempts_recent
  on public.registration_attempts (ip_hash, email, created_at desc);
alter table public.registration_attempts enable row level security;
