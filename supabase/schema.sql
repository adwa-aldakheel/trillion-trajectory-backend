-- ═════════════════════════════════════════════════════════════
-- Trillion Trajectory — database schema for the LIVE backend.
--
-- HOW TO USE (once, when you're ready to go live):
--   1. Create a free project at https://supabase.com
--   2. Open the project → SQL Editor → New query
--   3. Paste this whole file → click "Run"
--   4. Put your Project URL + anon key into app/.env.local
--
-- This creates the `diagnostics` table and locks it down with Row Level
-- Security so each signed-in user can only read/write THEIR OWN rows.
-- Accounts themselves are handled by Supabase Auth — no table needed.
-- ═════════════════════════════════════════════════════════════

create table if not exists public.diagnostics (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  title         text not null default 'Untitled diagnostic',
  company_name  text not null default '',
  locator       jsonb not null default '{}'::jsonb,
  locator_evidence jsonb not null default '{}'::jsonb,
  scores        jsonb not null default '{}'::jsonb,
  ceiling_pool  numeric not null default 50,
  ceiling_share numeric not null default 8,
  -- Route Studio + Ceiling v2 selections (added with the v2 diagnostic suite).
  industry_id    text,
  ambition_b     numeric not null default 50,
  chosen_route   text not null default 'A',
  gate3_evidence boolean not null default false,
  language      text not null default 'en',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Idempotent migration for databases created before the v2 suite.
alter table public.diagnostics add column if not exists industry_id    text;
alter table public.diagnostics add column if not exists ambition_b     numeric not null default 50;
alter table public.diagnostics add column if not exists chosen_route   text not null default 'A';
alter table public.diagnostics add column if not exists gate3_evidence boolean not null default false;

-- Fast lookups of "my diagnostics, newest first".
create index if not exists diagnostics_user_updated_idx
  on public.diagnostics (user_id, updated_at desc);

-- ── Row Level Security ───────────────────────────────────────
alter table public.diagnostics enable row level security;

drop policy if exists "read own diagnostics" on public.diagnostics;
create policy "read own diagnostics"
  on public.diagnostics for select
  using (auth.uid() = user_id);

drop policy if exists "insert own diagnostics" on public.diagnostics;
create policy "insert own diagnostics"
  on public.diagnostics for insert
  with check (auth.uid() = user_id);

drop policy if exists "update own diagnostics" on public.diagnostics;
create policy "update own diagnostics"
  on public.diagnostics for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "delete own diagnostics" on public.diagnostics;
create policy "delete own diagnostics"
  on public.diagnostics for delete
  using (auth.uid() = user_id);

-- Keep updated_at honest on every update.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists diagnostics_touch_updated_at on public.diagnostics;
create trigger diagnostics_touch_updated_at
  before update on public.diagnostics
  for each row execute function public.touch_updated_at();

-- ═════════════════════════════════════════════════════════════
-- Consultation requests (lead capture for the Altitude consulting offer).
--
-- Anyone — signed in or not — can SUBMIT a request (public lead form on the
-- results page, the /consult page, and the footer). Only ADMINS can READ or
-- UPDATE them (the /admin inbox). "Admin" is defined by the ADMIN_EMAILS list
-- below; keep it in sync with VITE_ADMIN_EMAILS in the app's env.
-- ═════════════════════════════════════════════════════════════

create table if not exists public.consultation_requests (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid references auth.users (id) on delete set null,
  status             text not null default 'new'
                       check (status in ('new','contacted','scheduled','closed')),
  name               text not null,
  email              text not null,
  phone              text,
  company            text,
  role               text,
  website            text,
  company_size       text,
  session_type       text,
  timeline           text,
  objective          text not null,
  brief              text,
  diagnostic_context text,
  source             text,
  language           text not null default 'en',
  created_at         timestamptz not null default now()
);

create index if not exists consultation_requests_created_idx
  on public.consultation_requests (created_at desc);

-- Who is an admin. EDIT THIS LIST to match VITE_ADMIN_EMAILS in your env.
-- (A plain SQL function keeps the policies below readable.)
create or replace function public.is_abtaker_admin()
returns boolean language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = any (array[
    'adwa@falak.sa'
  ]);
$$;

alter table public.consultation_requests enable row level security;

-- Public lead capture: anyone (anonymous visitors included) may insert.
drop policy if exists "anyone can submit a request" on public.consultation_requests;
create policy "anyone can submit a request"
  on public.consultation_requests for insert
  to anon, authenticated
  with check (true);

-- Only admins can read the inbox.
drop policy if exists "admins read requests" on public.consultation_requests;
create policy "admins read requests"
  on public.consultation_requests for select
  to authenticated
  using (public.is_abtaker_admin());

-- Only admins can move a request through its lifecycle.
drop policy if exists "admins update requests" on public.consultation_requests;
create policy "admins update requests"
  on public.consultation_requests for update
  to authenticated
  using (public.is_abtaker_admin())
  with check (public.is_abtaker_admin());
