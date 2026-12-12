-- Keel's records in the shared CommerceOS project (Supabase kkypjbwkcjecrhetawlm), schema `keel` only.
-- Applied 2026-12-12 on the PM's "Apply now". PM, 2026-12-12: CommerceOS is "Shared with Listly". So nothing here touches `public` or any
-- table Listly could use; shared tables (accounts, organisations) belong in their own PR, agreed with Listly.
-- Owners are Supabase's built-in auth.users, which this migration only references.
--
-- Mirrors the device database (src/drafts.ts). Money is integer cents, as on the device; totals are still computed by
-- the money engine (totals()), never by the database or an AI. Synthetic data only.
--
-- Not in this draft, on purpose:
--   * payments, refunds, deposits: none are recorded yet (R-28 to R-31). D-58: payment data never goes to the AI, so
--     when they're added they must stay out of anything the briefing (R-72 to R-78) reads. [TBD — eng lead]
--   * the sync protocol and how numbers stay gap-safe across two devices (D-15) [TBD — eng lead]
--   * the briefing's read path, the estimate/pay links (D-83, R-28), change requests and the thread (D-88) [TBD]
--   * audit trail (R-48) [TBD — eng lead]

create schema if not exists keel;
revoke all on schema keel from public;
grant usage on schema keel to authenticated;

-- updated_at on every change
create or replace function keel.touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;

-- Business profile (R-2): one per operator, checked again by the app on every read.
create table keel.business_profiles (
  owner_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  profile jsonb not null check (jsonb_typeof(profile) = 'object'),
  updated_at timestamptz not null default now()
);

-- Gap-safe numbering per operator (D-15): 'estimate', 'invoice'.
create table keel.sequences (
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (name in ('estimate', 'invoice')),
  last integer not null default 0 check (last >= 0),
  primary key (owner_id, name)
);

-- Estimate drafts. Ids are made on the device (uuid) so records sync without renumbering. [H — eng lead]
create table keel.estimate_drafts (
  id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 200),
  customer text not null check (length(trim(customer)) between 1 and 200),
  total bigint not null check (total between 0 and 999999999),
  lines jsonb check (lines is null or jsonb_typeof(lines) = 'array'),
  tax jsonb check (tax is null or jsonb_typeof(tax) = 'object'),
  revision integer not null default 1 check (revision >= 1),
  updated_at timestamptz not null default now(),
  unique (id, owner_id)
);
create index on keel.estimate_drafts (owner_id, updated_at desc);

-- Issued estimates (R-17): one frozen snapshot per version; never changed or deleted.
create table keel.issued_estimates (
  id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  draft_id uuid not null,
  sequence integer not null check (sequence >= 1),
  version integer not null default 1 check (version >= 1),
  issued_at timestamptz not null,
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object'),
  shared_at timestamptz,
  shared_via text check (length(shared_via) <= 40),
  unique (owner_id, sequence, version),
  unique (draft_id, version),
  unique (id, owner_id),
  foreign key (draft_id, owner_id) references keel.estimate_drafts (id, owner_id)
);

-- The customer's answer on one exact version (R-20). Undo deletes it (D-19) until an invoice exists.
create table keel.estimate_answers (
  issued_id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('accepted', 'declined')),
  how text check (length(how) <= 40),
  reason text check (length(reason) <= 500),
  answered_on timestamptz not null,
  recorded_at timestamptz not null default now(),
  foreign key (issued_id, owner_id) references keel.issued_estimates (id, owner_id)
);

-- Invoices (R-22 to R-24): one per accepted version; a draft until issued, then frozen.
create table keel.invoices (
  id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  estimate_id uuid not null unique,
  draft_id uuid not null,
  lines jsonb not null check (jsonb_typeof(lines) = 'array'),
  tax jsonb not null check (jsonb_typeof(tax) = 'object'),
  notes text check (length(notes) <= 1000),
  due_days integer not null check (due_days between 0 and 365),
  revision integer not null default 1 check (revision >= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  sequence integer check (sequence >= 1),
  issued_at timestamptz,
  snapshot jsonb check (snapshot is null or jsonb_typeof(snapshot) = 'object'),
  shared_at timestamptz,
  shared_via text check (length(shared_via) <= 40),
  unique (owner_id, sequence),
  check ((issued_at is null) = (sequence is null) and (issued_at is null) = (snapshot is null)),
  -- every link carries the owner, so no row can point at another operator's record (FKs bypass RLS)
  foreign key (estimate_id, owner_id) references keel.issued_estimates (id, owner_id),
  foreign key (draft_id, owner_id) references keel.estimate_drafts (id, owner_id)
);
create index on keel.invoices (owner_id, updated_at desc);

create trigger estimate_drafts_touch before update on keel.estimate_drafts for each row execute function keel.touch();
create trigger business_profiles_touch before update on keel.business_profiles for each row execute function keel.touch();
create trigger invoices_touch before update on keel.invoices for each row execute function keel.touch();

-- Frozen records: the same rules as the device triggers.
create or replace function keel.issued_estimate_fixed() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'DELETE' then raise exception 'An issued estimate cannot be deleted.'; end if;
  if (new.owner_id, new.draft_id, new.sequence, new.version, new.issued_at, new.snapshot)
     is distinct from (old.owner_id, old.draft_id, old.sequence, old.version, old.issued_at, old.snapshot) then
    raise exception 'An issued estimate cannot be changed.';
  end if;
  return new;
end $$;
create trigger issued_estimates_fixed before update or delete on keel.issued_estimates
  for each row execute function keel.issued_estimate_fixed();

create or replace function keel.invoice_fixed() returns trigger language plpgsql set search_path = '' as $$
begin
  if old.issued_at is null then return coalesce(new, old); end if;
  if tg_op = 'DELETE' then raise exception 'An issued invoice cannot be deleted.'; end if;
  if (new.owner_id, new.estimate_id, new.draft_id, new.lines, new.tax, new.notes, new.due_days, new.sequence,
      new.issued_at, new.snapshot)
     is distinct from (old.owner_id, old.estimate_id, old.draft_id, old.lines, old.tax, old.notes, old.due_days,
      old.sequence, old.issued_at, old.snapshot) then
    raise exception 'An issued invoice cannot be changed.';
  end if;
  return new;
end $$;
create trigger invoices_fixed before update or delete on keel.invoices
  for each row execute function keel.invoice_fixed();

-- An answer can't be undone once its version has an invoice (D-19, R-22).
create or replace function keel.answer_kept() returns trigger language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from keel.invoices i where i.estimate_id = old.issued_id) then
    raise exception 'This estimate has an invoice, so its acceptance can''t be undone.';
  end if;
  return coalesce(new, old);
end $$;
create trigger estimate_answers_kept before update or delete on keel.estimate_answers
  for each row execute function keel.answer_kept();

-- Row-level security: an operator sees and changes only their own records. No anon access at all.
do $$
declare t text;
begin
  foreach t in array array['business_profiles', 'sequences', 'estimate_drafts', 'issued_estimates',
                           'estimate_answers', 'invoices'] loop
    execute format('alter table keel.%I enable row level security', t);
    execute format('alter table keel.%I force row level security', t);
    execute format('create policy own_select on keel.%I for select to authenticated using (owner_id = (select auth.uid()))', t);
    execute format('create policy own_insert on keel.%I for insert to authenticated with check (owner_id = (select auth.uid()))', t);
    execute format('create policy own_update on keel.%I for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()))', t);
    execute format('create policy own_delete on keel.%I for delete to authenticated using (owner_id = (select auth.uid()))', t);
    execute format('grant select, insert, update, delete on keel.%I to authenticated', t);
  end loop;
end $$;
