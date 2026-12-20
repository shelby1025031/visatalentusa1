-- H-1B Data Brief subscribers — run ONLY after owner approval, in the
-- VisaTalentUSA Supabase project (fytleawqvncryxfjmjre).
-- Anti-pattern to avoid: the existing `i140` table has RLS disabled and is
-- publicly readable/editable/deletable (flagged 2026-12-01, fix pending).
-- This table is locked down from birth: RLS on, no anon/authenticated
-- policies at all, grants revoked. Only the service-role key (used
-- server-side in app/api/newsletter/route.ts) can read or write it.

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) <= 254),
  source text not null default 'sitewide',
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

-- One row per email, case-insensitive.
create unique index if not exists newsletter_subscribers_email_key
  on public.newsletter_subscribers (lower(email));

alter table public.newsletter_subscribers enable row level security;

-- No policies for anon/authenticated: with RLS on and no policy, both roles
-- are denied everything. Revoke table grants as belt-and-braces.
revoke all on public.newsletter_subscribers from anon;
revoke all on public.newsletter_subscribers from authenticated;

-- Verify after running (expect: relrowsecurity = true, zero policies):
-- select relname, relrowsecurity from pg_class where relname = 'newsletter_subscribers';
-- select * from pg_policies where tablename = 'newsletter_subscribers';
