-- StoreKit purchases (PRD R-3, D-15; docs/compliance/APP_STORE_SUBMISSION_CHECKLIST.md §3.1, blocker B-1).
-- NOT APPLIED. Apply after 20261128150000_compliance_foundations.sql.
-- Plans are now granted only by the purchases Edge Function, from transactions it fetched from Apple.

-- 1. App Store transactions, one row per transaction. Server-written; sellers can read their own.
create table public.store_transactions (
  transaction_id text primary key,
  original_transaction_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null,
  purchase_date timestamptz not null,
  expires_date timestamptz,
  revocation_date timestamptz,
  environment text,
  recorded_at timestamptz not null default now()
);
create index store_transactions_user_idx on public.store_transactions (user_id);
create index store_transactions_original_idx on public.store_transactions (original_transaction_id);
alter table public.store_transactions enable row level security;
create policy "Sellers see their own transactions" on public.store_transactions
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.store_transactions from anon, authenticated;
grant select on public.store_transactions to authenticated;

-- 2. The prototype stand-in that started a plan without paying. Gone: the app no longer calls it.
drop function if exists public.prototype_start_plan(text);
