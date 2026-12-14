-- Pre-launch compliance foundations (docs/compliance/LISTLY_COMPLIANCE_IMPLEMENTATION_PLAN.md).
-- NOT APPLIED. Apply with `supabase db push` after review. Every table has row-level security; sellers can read
-- their own rows, and only the Edge Functions (service role) write the server-owned ones.

-- 1. Listing links the seller pastes after posting by hand. Seller-provided: never treated as verified.
alter table public.items add column listing_links jsonb not null default '{}'::jsonb;
grant insert (listing_links), update (listing_links) on public.items to authenticated;

-- 2. The eBay user id behind a connection, so Listly can honour eBay account-deletion notices.
alter table public.marketplace_connections add column account_id text;
create index marketplace_connections_account_idx on public.marketplace_connections (marketplace, account_id);
-- account_id is server-side only: not added to the app's select grant.

-- 3. One row per item per marketplace that Listly published through an API. Duplicate prevention, retries
--    that reuse the saved offer, and the record of what the seller authorized. Server-written only.
create table public.marketplace_publications (
  item_id uuid not null references public.items(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  marketplace text not null check (marketplace in ('ebay', 'depop')),
  environment text not null check (environment in ('sandbox', 'production')),
  state text not null check (state in ('publishing', 'published', 'failed')),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  offer_id text,
  listing_id text,
  error text check (char_length(error) <= 500),
  disclosure_version integer, -- the ebay-publish disclosure the seller saw when they tapped Publish
  primary key (item_id, marketplace)
);
create index marketplace_publications_user_idx on public.marketplace_publications (user_id);
alter table public.marketplace_publications enable row level security;
create policy "Sellers see their own publications" on public.marketplace_publications
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.marketplace_publications from anon, authenticated;
grant select on public.marketplace_publications to authenticated;

-- 4. Audit trail of seller-authorized marketplace actions (connect, publish, disconnect, deletion notices).
--    detail is redacted by the Edge Function and never holds tokens or buyer data.
--    [FOR_COUNSEL] retention period; until decided, rows go with the account (cascade).
create table public.marketplace_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  marketplace text not null,
  environment text,
  action text not null check (char_length(action) <= 40),
  outcome text not null check (outcome in ('ok', 'error', 'refused')),
  detail jsonb not null default '{}'::jsonb,
  at timestamptz not null default now()
);
create index marketplace_events_user_idx on public.marketplace_events (user_id, at desc);
alter table public.marketplace_events enable row level security;
create policy "Sellers see their own marketplace events" on public.marketplace_events
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.marketplace_events from anon, authenticated;
grant select on public.marketplace_events to authenticated;

-- 5. Disclosure acknowledgments (docs/compliance/SELLER_DISCLOSURES.md). A record that the seller was told,
--    not the marketplace's permission. Sellers can add and read their own, never change or delete them.
create table public.disclosure_acknowledgments (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  disclosure_id text not null check (disclosure_id in ('general-marketplace', 'inventory', 'safari-extension', 'ebay-publish', 'ai-draft')),
  version integer not null check (version > 0),
  marketplace text check (marketplace in ('ebay', 'poshmark', 'mercari', 'depop', 'facebook')),
  acknowledged_at timestamptz not null default now()
);
create index disclosure_acknowledgments_user_idx on public.disclosure_acknowledgments (user_id, disclosure_id);
alter table public.disclosure_acknowledgments enable row level security;
create policy "Sellers see their own acknowledgments" on public.disclosure_acknowledgments
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Sellers record their own acknowledgments" on public.disclosure_acknowledgments
  for insert to authenticated with check (user_id = (select auth.uid()));
revoke all on public.disclosure_acknowledgments from anon, authenticated;
grant select on public.disclosure_acknowledgments to authenticated;
grant insert (user_id, disclosure_id, version, marketplace) on public.disclosure_acknowledgments to authenticated;

-- 6. Reminder, not a change: public.prototype_start_plan (20261115020941) grants a plan without payment.
--    It must be dropped before launch, when StoreKit purchases are verified on the server (blocker B-1).
