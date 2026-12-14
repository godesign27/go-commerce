---
title: Listly compliance implementation plan
date: 2026-11-28
status: P0 code items done in this change, except those blocked on external approval or StoreKit. See the changelog.
---

# Listly compliance implementation plan

Status key: **Done** (in this change, verified as noted) · **Blocked** (needs an approval or a decision) ·
**Open** (engineering work not started).

## P0: before launch

| # | Item | Status | Verification |
|---|---|---|---|
| P0-1 | Exclude the Safari extension from production | Done | `npx expo config` for all four variable combinations; registry tests; iOS export bundles |
| P0-2 | Manual listing assistance: copy title, description, price, item details, all; Save photos; Open marketplace; instructions; I posted it; listing link | Done | `tsc`, iOS export; **not run on a device** |
| P0-3 | Verify eBay production integration | Blocked (B-2) | Founder: keyset, entitlements, limits, Growth Check, licence |
| P0-4 | Reduce eBay OAuth scopes | Done: `sell.fulfillment` removed | Registry test. Added `commerce.identity.readonly` for deletion notices (founder-approved, D-15) |
| P0-5 | eBay account-deletion notifications | Done, UNCONFIRMED against eBay's live test | Unit tests: challenge, signature (ECDSA P-256, SHA-1, DER), parsing |
| P0-6 | Token security audit | Done | Encrypted at rest, never to the client or AI, redacted from logs; see audit §2 |
| P0-7 | AI listing accuracy safeguards and disclosure | Done (checks); model not built | 13 safeguard tests |
| P0-8 | Publication reliability: duplicate prevention, retry, reconciliation, ids, timestamps, audit | Done | Decision tests; Edge Function typechecked with shims; **not run against eBay** |
| P0-9 | Marketplace data isolation and AI eligibility | Done (rules); enforced once the AI gateway exists | Data-gate tests; RLS on every new table |
| P0-10 | Privacy and data inventory | Done | `PRIVACY_DATA_INVENTORY.md` |
| P0-11 | StoreKit | Built (2026-11-29); **needs App Store Connect setup and a sandbox test** | 9 entitlement tests; `purchases` function typechecked; iOS export bundles; **not run against Apple** |
| P0-12 | App Store submission documents | Done (drafts) | `APP_STORE_*` files |
| P0-13 | Essential seller disclosures with acknowledgment records | Done | Disclosure tests; migration written, not applied |
| P0-14 | Account deletion | Done | Edge Function typechecked; **not run** |

## P1: product improvements

| # | Item | Status |
|---|---|---|
| P1-1 | Safari extension hand-off redesign (App Group, native messaging, one-time handles) | Open: `SAFARI_EXTENSION_SECURITY_PLAN.md` X-1 to X-8 |
| P1-2 | Capability management | Done (registry) |
| P1-3 | Manual sold-item reconciliation | Done (checklist wording, links, inventory disclosure) |
| P1-4 | Marketplace-specific consent | Done for eBay publish and the extension; general on setup |
| P1-5 | Publication audit records | Done (`marketplace_events`) |
| P1-6 | Depop Partner API preparation (PKCE, multi-seller, inventory, webhooks) | Open: registry entry ready; blocked on approval |
| P1-7 | Policy monitoring: a review date per marketplace in the registry, and a reminder to re-read terms quarterly | Partly: the `policyReviewed` field exists; process `[TBD — owner]` |

## P2: future authorized capabilities

eBay read-only order sync (`sell.fulfillment.readonly`, minimal fields), Depop production, authorized
extension use, authorized delisting, cross-marketplace inventory sync, seller sales reporting. All gated by
the register.

## To run before merge

1. `npm test` and `npm run typecheck` (both pass in this change).
2. On a Mac: `LISTLY_BUILD=development LISTLY_DEV_EXTENSION=1 npx expo prebuild --clean` → the extension is
   there; `npx expo prebuild --clean` with no variables → it isn't.
3. Apply `20261128150000_compliance_foundations.sql` to a branch database; deploy `ebay` (with
   `--no-verify-jwt`) and `account`; run the sandbox: connect, preview, publish, publish again (expect
   "already live"), disconnect, delete account.
