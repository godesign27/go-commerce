---
title: Listly compliance audit and gap analysis
date: 2026-11-28
status: Working document. Based on preliminary legal and marketplace policy research, not a legal determination.
scope: listly/ app (Expo SDK 58), listly/supabase (schema, Edge Functions), listly/targets/safari, PRD v10, stories
---

# Listly: compliance audit and gap analysis

**Baseline:** the app as of commit `e16da36`, tagged locally as `listly-pre-compliance-2026-11-28` (not pushed).
**Classifications:** VERIFIED (checked in code or a primary source in this audit), UNCONFIRMED (believed, not
checked against a primary source), FOR_COUNSEL, REQUIRES_FOUNDER_APPROVAL, REQUIRES_MARKETPLACE_APPROVAL.

## 1. Summary

The app's architecture already does much of what the update asks: tokens stay on the server, every table
has row-level security, the trial can't be skipped from the app, drafts are built only from the seller's
facts, and the sold-everywhere checklist exists. The main risks were:
1. The Safari extension, which fills Poshmark, Mercari and Facebook sell pages, was built into every
   build.
2. eBay asked for a scope it doesn't use.
3. Nothing stopped an item being posted to eBay twice.
4. There was no eBay account-deletion endpoint.
5. Account deletion wasn't built.
6. There was no AI disclosure or draft check.
7. **StoreKit isn't built**, so the app can't take payment yet.

This change fixes items 1 to 6 in code. Item 7 is the largest remaining blocker before launch (B-1).

## 2. What already met the requirements (VERIFIED in code)

| Requirement (update §) | Where | Notes |
|---|---|---|
| Tokens encrypted at rest, never on the phone (§7) | `supabase/functions/ebay/index.ts` (AES-GCM, `LISTLY_TOKEN_KEY`); `marketplace_connections` token columns not granted to the app | |
| Seller data isolation (§7, §14) | RLS on `profiles`, `items`, `marketplace_connections`, `oauth_states`, storage folder `{user id}/` | Every table checks `auth.uid()` |
| OAuth CSRF state, 15-minute expiry (§7) | `oauth_states`, `/callback` | |
| Expired or revoked eBay tokens handled (§7) | `userToken()` marks `needs_reconnect` | |
| Disconnect (§7) | `/disconnect` deletes the connection | eBay has no user-token revoke API `[UNCONFIRMED]` |
| Trial can't be skipped; failed drafts don't use a listing (§15) | `draft_items()` (security definer); `drafted` is server-owned | Publishing doesn't use a listing |
| Facts only from the seller (§10) | `src/ai.ts` stand-ins; `factsComplete()` requires condition and flaws | Real model not built yet |
| Copy per field, copy all, open marketplace, seller confirms "I posted it" (§6) | `app/haul/copy.tsx` | |
| Sold-everywhere checklist with a persistent Home reminder (§11) | `app/checklist/[id].tsx`, Home "Needs action" | |
| No automatic delisting (§11) | No delist code anywhere | |

## 3. Gaps found, and what this change does

| # | Gap | Risk | Done in this change | Complexity |
|---|---|---|---|---|
| G-1 | The Safari extension target ships in every build | Marketplace terms (FOR_COUNSEL), App Review 4.4.2 / 5.2.2 | `app.config.js` compiles the target only when `LISTLY_BUILD=development` and `LISTLY_DEV_EXTENSION=1`; registry refuses it in production; `fillOnMarketplace` refuses when not allowed | Low |
| G-2 | No capability model; posting rules hard-coded in the app | Can't enforce server-side or add marketplaces cleanly | `supabase/functions/_shared/marketplaces.ts` registry, used by the app and the eBay function | Medium |
| G-3 | eBay asked for `sell.fulfillment` (unused) | Over-broad consent | Removed. `commerce.identity.readonly` added for deletion notices (see D-2) | Low |
| G-4 | No duplicate-publish guard; offer id saved only on success | Duplicate eBay listings; orphan offers on partial failure | `marketplace_publications` row per item: one publish at a time, already-published refused, offer id saved at creation, publish reconciled from the offer | Medium |
| G-5 | No eBay Marketplace Account Deletion endpoint | Required for production keysets `[UNCONFIRMED]` | `/ebay/account-deletion`: challenge, signature verification, deletes the connection | Medium |
| G-6 | No production sign-off for eBay | Publishing before entitlements are checked | `EBAY_PRODUCTION_VERIFIED=true` required in production | Low |
| G-7 | No pre-publish review | Seller publishes without seeing policies | eBay review panel: account, title, description, photos, price, quantity, condition, specifics, three policies, fees note; "Publish to eBay" | Medium |
| G-8 | No AI disclosure, no draft check | Inaccurate listings; App Review and consumer-protection exposure | `AI_DRAFT_DISCLOSURE` on every review screen; `checkDraft()` blocks dropped flaws, invented authenticity, condition, origin, retail price, accessories, unstated brand, over-limit titles; asks to confirm material and rarity words | Medium |
| G-9 | Listing status didn't separate "seller said so" from "API confirmed" | Misleading status | `listing-status.ts`: eight statuses; seller-confirmed and API-verified kept apart in labels | Low |
| G-10 | Manual flow lacked Save photos, Copy item details, instructions and listing link | Weak manual experience | Added to every manual marketplace; listing link stored as seller-provided | Medium |
| G-11 | Account deletion not built (Profile row was a stub) | App Review 5.1.1(v) | `account` Edge Function and a confirmed Profile action | Medium |
| G-12 | No disclosure records | Can't show what sellers were told | `disclosures.ts` (versioned) and `disclosure_acknowledgments` | Low |
| G-13 | No data-origin controls for AI and shared services | Marketplace data could reach AI or other GO apps | `data-governance.ts`: origins, purposes, `gate()`, `redact()`; marketplace, buyer and credential data refused for every AI and sharing purpose | Low (enforced once the AI gateway exists) |
| G-14 | Logs could carry tokens | Token exposure | `redact()` on error logs and audit detail | Low |
| G-15 | No automated tests | Regressions | 30 tests (`npm test`) on the registry, statuses, draft checks, disclosures, data gate, eBay notifications and publish decisions | Low |
| G-16 | Checklist said "Still live" and its Open button did nothing | Overstated status; broken action | "Still listed"; Open goes to the saved listing link, else the marketplace; inventory disclosure | Low |

## 4. Still open (not fixable in code here)

| # | Blocker | Class | Owner |
|---|---|---|---|
| B-1 | **StoreKit isn't implemented.** Plans are granted by `prototype_start_plan()` without payment. Needs App Store Connect products, a purchase library, server receipt validation, App Store Server Notifications, restore and expiry | REQUIRES_FOUNDER_APPROVAL (App Store Connect), eng work | Founder + eng lead |
| B-2 | eBay production keyset, API entitlements, call limits, Growth Check, licence obligations | UNCONFIRMED; REQUIRES_MARKETPLACE_APPROVAL | Founder |
| B-3 | Safari extension use in production | FOR_COUNSEL; REQUIRES_MARKETPLACE_APPROVAL | Legal + founder |
| B-4 | Depop Partner API | REQUIRES_MARKETPLACE_APPROVAL | Founder |
| B-5 | Real AI gateway (S-39) and speech: the data gate and draft checks are ready but have nothing to guard yet | Eng work | Eng lead |
| B-6 | Location metadata from photo-library picks isn't confirmed stripped (R-23) | UNCONFIRMED | Eng lead |
| B-7 | Google Sign-In is a placeholder button | Eng work | Eng lead |
| B-8 | Privacy policy, Terms of Service: drafts need counsel | FOR_COUNSEL | Legal |
| B-9 | Retention periods (audit events, AI logs, backups) | FOR_COUNSEL | Legal |

## 5. Dependencies on GO Commerce shared services

No GO Commerce shared service exists in code yet. `docs/planning/GO_Commerce_Shared_Services.md` describes a
lead agent, specialist agents and shared intelligence. The data-governance module is written so it can move to
the shared layer unchanged (it has no imports), and the rules it sets (marketplace-derived data never reaches
shared memory, training, pricing intelligence or other apps) should become shared-service policy. See
`MARKETPLACE_DATA_GOVERNANCE.md`.

## 6. Conflicts with earlier decisions

- **PRD v10 D-13** made the Safari extension P0 for launch, and launched on iOS only *because* the extension
  is iOS only. This update makes the extension development-only. PRD v11 D-14 records the change. **The
  reason for an iOS-only launch no longer holds** for posting: REQUIRES_FOUNDER_APPROVAL (decision F-1).
- **Stories** S-60 c3, S-62 and S-34 c6 describe the extension as the production route. They need rewriting.
  Per the working rules, the stories weren't edited without asking (decision F-6).
- **Design doc** DD-46 and PQ-34: PQ-34's check-in proposal now applies only to development builds.
