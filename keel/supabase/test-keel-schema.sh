#!/bin/bash
# Tests the draft keel schema in a throwaway local Postgres with Supabase-like stubs. Nothing remote is touched.
# Run: LC_ALL=en_US.UTF-8 bash supabase/test-keel-schema.sh supabase/migrations/20261212000000_keel_schema.sql
S=$(mktemp -d); B=/opt/homebrew/bin
$B/initdb -D $S/data -U postgres -A trust >/dev/null || exit 1
$B/pg_ctl -D $S/data -o "-p 54329 -k $S -c listen_addresses=''" -l $S/log start -w >/dev/null || exit 1
trap '$B/pg_ctl -D $S/data stop -m fast >/dev/null' EXIT
P() { $B/psql -h $S -p 54329 -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
P <<'SQL'
create role authenticated nologin; create role anon nologin;
create schema auth; create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');
SQL
P -f "$1" && echo "MIGRATION APPLIED" || exit 1
t() { echo "== $1"; P -c "set role authenticated; set request.jwt.claim.sub = '$2'; $3" 2>&1 | sed 's/^/   /'; }
A=00000000-0000-0000-0000-00000000000a; Bu=00000000-0000-0000-0000-00000000000b
D=11111111-0000-0000-0000-000000000001; E=22222222-0000-0000-0000-000000000001; I=33333333-0000-0000-0000-000000000001
t "A inserts draft" $A "insert into keel.estimate_drafts (id,title,customer,total) values ('$D','Porch','Demo customer',62000)"
t "A issues v1" $A "insert into keel.issued_estimates (id,draft_id,sequence,issued_at,snapshot) values ('$E','$D',1,now(),'{}')"
t "B counts A's drafts (expect 0)" $Bu "select count(*) from keel.estimate_drafts"
t "B points at A's estimate (expect FK error)" $Bu "insert into keel.invoices (id,estimate_id,draft_id,lines,tax,due_days) values ('$I','$E','$D','[]','{}',14)"
t "B updates A's draft (expect UPDATE 0)" $Bu "update keel.estimate_drafts set title='x'"
t "A changes issued snapshot (expect refusal)" $A "update keel.issued_estimates set snapshot='{\"a\":1}'"
t "A records share on issued (allowed)" $A "update keel.issued_estimates set shared_at=now(), shared_via='Messages'"
t "A deletes issued (expect refusal)" $A "delete from keel.issued_estimates"
t "A accepts" $A "insert into keel.estimate_answers (issued_id,kind,answered_on) values ('$E','accepted',now())"
t "A invoice draft" $A "insert into keel.invoices (id,estimate_id,draft_id,lines,tax,due_days) values ('$I','$E','$D','[]','{}',14)"
t "A undoes acceptance (expect refusal)" $A "delete from keel.estimate_answers"
t "A half-issues (expect check error)" $A "update keel.invoices set issued_at=now()"
t "A issues invoice" $A "update keel.invoices set issued_at=now(), sequence=1, snapshot='{}'"
t "A edits issued invoice (expect refusal)" $A "update keel.invoices set due_days=30"
t "A records invoice share (allowed)" $A "update keel.invoices set shared_at=now(), shared_via='Mail'"
t "A deletes issued invoice (expect refusal)" $A "delete from keel.invoices"
t "A owner spoof (expect RLS error)" $A "insert into keel.estimate_drafts (id,owner_id,title,customer,total) values (gen_random_uuid(),'$Bu','x','y',1)"
echo "== anon reads (expect permission denied)"; P -c "set role anon; select count(*) from keel.invoices" 2>&1 | sed 's/^/   /'
