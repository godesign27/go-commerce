---
title: Compliance changelog
---

# Compliance changelog

## 2026-11-29: StoreKit purchases (blocker B-1, built)

- `expo-iap` 6.7.0 (StoreKit 2). `src/purchases.ts`: buy with `appAccountToken` = the Listly user id; one
  app-wide listener verifies on the server, then finishes the transaction; restore; manage subscription.
- `supabase/functions/purchases` (new): `/verify` fetches the transaction from Apple's App Store Server API,
  checks the bundle and account, records it and sets the plan; `/notifications` handles App Store Server
  Notifications V2 by re-fetching from Apple; `/refresh`.
- `_shared/entitlements.ts` (new) with 9 tests: product ids, plan rules (stacked passes `[H]`), account claims
  (DD-39), the App Store Server API token.
- Migration `20261129100000_storekit_purchases.sql` (not applied): `store_transactions`; drops
  `prototype_start_plan`.
- Paywall: App Store prices, real purchase and restore, renewal terms, Terms of Use link; Profile: Restore
  purchases and Manage subscription; prototype rows only in development builds.

## 2026-11-29: founder decisions (PRD D-15) and stories

- Android follows the iOS launch; the Clear-out Pass is a non-renewing 30-day subscription; the eBay
  `commerce.identity.readonly` scope is approved.
- Stories: S-60 c3, S-34 c6, S-61 (review, duplicate guard, no extra confirm) and S-62 (development only, P2)
  rewritten; new S-64 (manual listing tools, R-45) and S-65 (draft checks and disclosures, R-46). 65 stories.

## 2026-11-28: pre-launch compliance foundations

Baseline tagged locally as `listly-pre-compliance-2026-11-28` (not pushed).

**Product**
- The Safari extension is development-only (PRD v11, D-14). Poshmark, Mercari, Facebook Marketplace and Depop
  are posted by the seller with Listly's manual tools; eBay publishes through its API.

**App** (`listly/`)
- `app.config.js`: the extension target is compiled only with `LISTLY_BUILD=development` and
  `LISTLY_DEV_EXTENSION=1`.
- `src/build.ts`, `src/marketplaces.ts`: posting modes come from the shared registry; `fillOnMarketplace`
  refuses outside development.
- `app/haul/copy.tsx`:
  - AI disclosure and draft checks;
  - eBay review panel and "Publish to eBay";
  - manual steps, Copy item details, Save photos, Open marketplace;
  - status labels and a listing link.
- `src/photos.ts` (new, `expo-media-library`): save photos to the library, add-only access.
- `app/connections.tsx` and setup step 3: "You post these yourself"; extension sections only in extension
  builds; general disclosure, recorded on Finish setup.
- `app/checklist/[id].tsx`:
  - "This item has sold" wording;
  - "Still listed" instead of "Still live";
  - Open goes to the listing link;
  - the inventory disclosure.
- `app/(tabs)/profile.tsx`: Delete account and data, with confirmation.
- `src/backend.ts`: `acknowledgeDisclosure`, `deleteAccount`, listing links synced.

**Server** (`listly/supabase/`)
- `functions/_shared/` (new): `marketplaces.ts`, `listing-status.ts`, `listing-safeguards.ts`,
  `disclosures.ts`, `data-governance.ts`, `ebay-notifications.ts`, plus 30 tests.
- `functions/ebay`:
  - registry scopes, so `sell.fulfillment` is removed and `commerce.identity.readonly` added;
  - a server capability check and the production sign-off;
  - a publication record, duplicate guard, offer reuse and reconciliation;
  - `/preview` and `/account-deletion`;
  - the eBay user id captured on connect;
  - audit events and redacted logs.
- `functions/account` (new): account deletion.
- `migrations/20261128150000_compliance_foundations.sql` (**not applied**):
  - `items.listing_links`;
  - `marketplace_connections.account_id`;
  - `marketplace_publications`, `marketplace_events` and `disclosure_acknowledgments`, all with RLS.

**Tooling:** `npm test` (Node's built-in test runner, no new dependencies).

**Docs:** this folder; PRD v11; GO Commerce shared-services note.
