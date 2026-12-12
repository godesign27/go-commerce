---
title: Keel sync design (phone ↔ CommerceOS)
status: draft, for the eng lead's review
author: pm-lead
created: 2026-12-12
updated: 2026-12-12 # S-5 decided by the PM: sign-in only for Pro and links
source:
  - PM, 2026-12-12: "Yes, draft it" (after pm-lead offered to draft the sync design for the eng lead)
  - docs/prd/keel-mvp-1.md v9.11: R-17, R-44, R-48, R-76, D-15, D-19, D-58
  - supabase/migrations/20261212191003_keel_schema.sql (applied to CommerceOS on 2026-12-12)
---

# Keel sync design: phone ↔ CommerceOS

A draft for the eng lead. Nothing here is decided. `[H]` marks an assumption that needs checking, and
`[TBD — owner]` marks an open question. It proposes how Keel's records, now stored only on the phone (SQLite,
`src/drafts.ts`), sync with the `keel` schema in the shared CommerceOS Supabase project. Nothing in this doc
has been built.

## 1. What the PRD already fixes

These requirements are settled. The design has to meet them; it doesn't get to choose them.

| Rule | Source | What it means for sync |
|---|---|---|
| Drafts save on the phone as they change and sync when online; losing more than 2 seconds of input is not allowed | R-44 | Every write goes to SQLite first. The server is never needed to keep work. |
| Offline, the user can edit drafts by hand, record a decline, costs, manual payments and refunds, and edit customers. Each change is marked "syncs when you're back online" and synced **in order** | R-44 | We need an ordered outbox of changes on the phone. |
| A failed sync shows M-35 and keeps the change on the phone | R-44 | A push can fail without losing anything, and it is retried. |
| The same record edited on two devices offline: **the newer edit wins and the older one is kept in the audit trail** `[H — eng lead]` | R-44 | Conflict rule is last-writer-wins, and the loser is kept, not dropped. |
| **Issuing, sharing, pay links, export and account deletion need a connection** | R-44 | Numbers can be given out by the server at issue time (§3). |
| Numbers are unique per operator, gap-safe and concurrency-safe; one estimate number with a version suffix (E-0001 v2); invoices get one number each | R-17, D-15 | The server owns the sequences. |
| Issued records never change or get deleted | R-17, R-24 | The `keel` schema already refuses changes and deletes (triggers, tested). |
| Undo decline is allowed until a newer version is issued (and, built, until an invoice exists) | D-19 | Answers can be deleted, but only while no invoice exists (already enforced in the schema). |
| Payment data never goes to the AI | D-58 | Payment tables must stay out of anything the briefing reads (§8). |
| The briefing says when Keel last synced, and past a threshold says the data may be old | R-76 | The server stores a last-synced time per device (§7). |

## 2. Approach in one paragraph

The **phone is the source of truth for anything that can be edited offline**: drafts, the business profile,
answers, and invoice drafts. The **server is the source of truth for anything issued**, because R-44 already
requires a connection to issue. Every local change is written to SQLite and, in the same transaction, to an
**outbox**. When the phone is online it **pushes** the outbox in order, then **pulls** everything changed on
the server since its last cursor. Issuing is a **server call** (an RPC), never a push: it takes the next
number and freezes the snapshot in one database transaction. This matches the phone's current behaviour
(`issueInvoice` in `src/invoices.ts`), moved to the server.

## 3. Issuing and numbering (D-15, R-17)

- **Proposal:** two Postgres functions, `keel.issue_estimate(draft_id, snapshot, …)` and `keel.issue_invoice(invoice_id, snapshot, …)`. Each one:
  1. locks the operator's row in `keel.sequences` with `select … for update`;
  2. takes `last + 1`;
  3. inserts the issued row, or sets `issued_at`, `sequence` and `snapshot` on the invoice;
  4. bumps `last`;
  5. returns the number.
  It's all one transaction, so a failed issue uses no number and two devices can never get the same one. The functions are `security invoker`, so RLS still applies.
- **The snapshot is built on the phone,** exactly as now, with totals from `totals()`. The server checks its shape but never computes money. `[H — eng lead]`: should the server recompute totals from the lines to double-check? It would mean porting the money engine to SQL or an edge function. Proposal: no for MVP 1, and the server keeps the phone's figures as issued.
- **Revisions:** the function takes the estimate's existing number and the next version (D-15). The number stays; the version goes up.
- **Offline:** the Issue button stays disabled with the existing "needs a connection" message (R-44). Nothing to design.
- **Local numbers before sign-in:** a phone used before an account existed has already issued E-0001 and so on. The server's sequences are seeded from the highest local number at first upload (§6). `[TBD — eng lead]`: what if two phones both issued locally before signing in to the same account? Rare in MVP 1. Proposal: refuse the second upload and show a support message rather than renumber issued documents, because customers may already hold them.

## 4. The outbox and push

**New local table, `sync_outbox`:**

| Column | Purpose |
|---|---|
| `op_id` (uuid) | Idempotency key: the same op sent twice is applied once |
| `seq` (integer) | Order on this phone |
| `table`, `record_id` (uuid) | What changed |
| `kind` | `upsert` or `delete` |
| `payload` (json) | The whole row after the change. Whole rows, not patches, keep the conflict rule simple `[H]` |
| `base_revision` | The row's revision when the edit started |
| `edited_at` | Phone clock, for "newer edit wins" |
| `attempts`, `last_error` | For retry and M-35 |

**Rules:**
- **Writes:** the row and its outbox op are written in one SQLite transaction. Several edits to the same record can be collapsed into the latest before pushing `[H]`, but never across a delete.
- **Push:** a single call, `keel.push(ops jsonb)`, applies ops in order and returns per-op results. It stops at the first op that fails for a reason other than a conflict, so the order R-44 asks for holds.
- **Idempotency:** a new table, `keel.applied_ops (owner_id, op_id, applied_at)`. An op seen before returns its earlier result.
- **Retry:** exponential backoff `[H]`. After N failures `[TBD — eng lead]` M-35 shows and the change stays on the phone. It is never discarded.

## 5. Conflicts: newer edit wins, older kept (R-44)

- **Detecting a conflict:** an op conflicts when the server row's `revision` is greater than the op's `base_revision`, meaning another device changed it first.
- **The winner:** the edit with the later `edited_at`. Ties go to the server. `[H — eng lead]`: phone clocks can be wrong. The alternative is to let the server's arrival order decide, which is simpler but means "newer" is when the edit arrived, not when it was made. Either way, record which rule was used.
- **The loser** is kept, not dropped. It goes in a new table, `keel.sync_conflicts (owner_id, table, record_id, losing_payload, winning_revision, at)`, until the R-48 audit trail exists. That table can then feed it. `[TBD — eng lead]`
- **Issued records** never conflict: they're made only by the server (§3) and never change.
- **A draft deleted on one device and edited on another:** proposal: the delete wins, and the edit is kept in `sync_conflicts`. `[TBD — PM]`: should the user be told? Proposal: yes, with a quiet note. Wording is ux-lead's.

## 6. Ids, first sign-in and the migration on the phone

- **Ids:** the phone uses integer ids today; the server uses uuids. Proposal: add a `uuid` column to each local table, filled once for existing rows. The integer id stays the local key, so screens don't change, and the uuid is what syncs. `[H — eng lead]`
- **First sign-in:** everything already on the phone is pushed as `upsert` ops:
  1. the profile;
  2. drafts;
  3. issued estimates, through an import function that keeps their existing numbers and snapshots exactly;
  4. answers;
  5. invoices.
  Sequences are then seeded from the highest number. This one-time import is the only path that writes issued rows without the issue functions. It needs its own function, which refuses anything that would overwrite an existing issued row.
- **Who signs in, decided by the PM (2026-12-12):** "Only Pro and links", answering "Should sign-in be required for everyone, or only for Pro, the links and the briefing?". Sign-in is the shared GO Commerce account (D-24). So:
  - **A free user who never sends a link never signs in.** Their records stay on the phone only, as now: no sync and no backup.
  - **Sign-in is asked for when the user** subscribes to Pro, or first sends an estimate link or pay link. That includes the free job's link (D-85). The first-sign-in import above runs then.
  - **Knock-ons, surfaced, not decided:**
    - **The briefing (R-72 to R-78)** wasn't in the PM's answer, but it can only read synced data, so in practice it needs sign-in. Either it's Pro-only (OQ-55's "Free or Pro" question), or turning it on asks for sign-in. See S-10. `[TBD — PM]`
    - **AI metering (R-47)** counts the free account's 3 AI drafts per user in the server gateway. A user who isn't signed in has no user id, so the free drafts need another way to count, such as a device id or App Attest. See S-11. `[TBD — eng lead]`
    - **A free user who loses their phone loses their records.** That's worth saying in Privacy and data or Help. The wording is ux-lead's. `[H]`

## 7. Pull, deletes and the last-synced time

- **Pull cursor:** one per table, using the server-set `updated_at`. The `keel.touch()` trigger already sets it with the server clock, so the phone's clock never matters here. The phone asks for rows with `updated_at > cursor`, oldest first, in pages.
- **Deletes need tombstones.** Draft estimates and draft invoices can be deleted, and today the row simply disappears, which a pull can't see. Proposal: add `deleted_at` to `estimate_drafts` and `invoices` and soft-delete them. Rows past a retention period `[TBD — eng lead]` are purged by a scheduled job.
- **Last synced:** a new table, `keel.devices (id, owner_id, platform, last_push_at, last_pull_at)`, updated by `push` and by a small `keel.pulled()` call. The briefing (R-76) uses the oldest `last_pull_at` across the operator's active devices to say "as of …". The threshold is the eng lead's open question in OQ-55 (11).

## 8. Privacy and logging (D-58, R-51)

- **No payment tables in sync yet.** None exist (R-28 to R-31 aren't built). When they're added, they go in their own tables. The briefing reads through a view or function that has no payment columns, so a briefing bug can't leak them.
- **Never in logs:** sync payloads (customer names, line items). Logs carry op ids, table names, counts and error codes only.
- **Anonymous users** have no access to `keel` (verified on the live project). Every table forces RLS to the owner (verified).

## 9. Schema changes this needs (follow-up migration, not written)

1. `deleted_at` on `estimate_drafts` and `invoices`, with the RLS select policy unchanged. The app filters deleted rows out of what it shows.
2. `keel.devices`, `keel.applied_ops`, `keel.sync_conflicts`, owner-only like the rest.
3. The functions: `keel.issue_estimate`, `keel.issue_invoice`, `keel.push`, `keel.pulled`, and the one-time `keel.import_device`.
4. `keel.estimate_drafts`: an `edited_at` column (phone clock) next to the server's `updated_at`, if §5 keeps the phone-clock rule.
5. **A project setting, not a migration:** add `keel` to the Data API's exposed schemas. Do it only once login exists, so nothing is reachable before it's needed.

## 10. Tests

- **Server:** extend `supabase/test-keel-schema.sh` to cover:
  - two sessions issuing at once never share a number, and a failed issue leaves no gap;
  - a replayed op applies once;
  - a stale op is resolved by the rule and the loser lands in `sync_conflicts`;
  - an import never overwrites an issued row;
  - another operator's ops are refused.
- **Phone:** unit tests for the outbox (ordering, collapsing, never dropping), plus an end-to-end run on two simulators against a test project. Never against shared production data, and synthetic data only.

## 11. Open questions

| # | Question | Owner |
|---|---|---|
| S-1 | Newer edit wins by the phone's clock or by the server's arrival order? (§5) | eng lead |
| S-2 | Keep losing edits in `sync_conflicts` until R-48 exists, and does the user see a note? (§5) | eng lead; PM for the note |
| S-3 | Should the server recompute totals at issue, or trust the phone's `totals()`? (§3) | eng lead |
| S-4 | Two phones with local-only issued numbers signing in to one account (§3, §6) | eng lead |
| S-5 | ~~Is sign-in required in MVP 1?~~ **Decided by the PM, 2026-12-12: "Only Pro and links"** (§6) | PM |
| S-6 | Retry limits before M-35, tombstone retention (§4, §7) | eng lead |
| S-7 | A test project or Supabase branch for sync testing, separate from the shared CommerceOS data (§10). Branches cost money, so the PM decides | PM + eng lead |
| S-8 | Migration history in the shared project: how Keel's and Listly's migrations are kept in one order | eng lead + Listly |
| S-9 | The stale-data threshold for the briefing (already OQ-55 (11)) | eng lead |
| S-10 | The briefing needs synced data. Is it Pro-only, or does turning it on ask a free user to sign in? (§6) | PM |
| S-11 | How the free account's 3 AI drafts are metered (R-47) for a user who isn't signed in (§6) | eng lead |

## 12. Suggested order of work `[H]`

1. **Sign-in** (the shared GO Commerce account, D-24, on Supabase Auth), asked for only at Pro or a first link, with `keel` exposed in the Data API.
2. **Issue functions** and their tests. Issuing moves to the server, and the phone still works signed out.
3. **Outbox and push** for drafts and the profile.
4. **Pull,** with tombstones and `devices`.
5. **First-sign-in import.**
6. **Two-device testing**, then the briefing's read path (R-72 to R-78) on top.
