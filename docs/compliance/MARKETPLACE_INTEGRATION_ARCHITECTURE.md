---
title: Marketplace integration architecture
date: 2026-11-28
status: Implemented (registry, statuses, server checks). Order sync and Depop not built.
---

# Marketplace integration architecture

## One registry, read by the app and the server

`listly/supabase/functions/_shared/marketplaces.ts` is the single source of truth. It has no imports, so the
same file runs in the app (Metro), the Edge Functions (Deno) and the tests (Node).

Each marketplace has an ID, a name, a sell URL, a policy URL and policy-review date, a disclosure version,
and an ordered list of integrations. Each **integration** has:

| Property | Meaning |
|---|---|
| `method` | `OFFICIAL_API`, `MANUAL_ASSIST` or `AUTHORIZED_EXTENSION` |
| `authorization` | `VERIFIED`, `UNCONFIRMED`, `REQUIRES_MARKETPLACE_APPROVAL` or `NOT_AUTHORIZED` |
| `capabilities` | `createListing`, `publishListing`, `syncOrders`, `syncInventory`, `delist` |
| `scopes` | OAuth scopes, official APIs only |
| `production` | Whether it may run in a production build or deployment |
| `note` | What the seller is told |

`activeIntegration(id, build)` returns the first integration that's `allowed` in this build. **Every
marketplace keeps `MANUAL_ASSIST` last, so there's always a working route.** `can(id, capability, build)` is the
check an Edge Function makes before it acts. The eBay function calls it (via `assertCanPublish()`), so a
changed app can't switch an integration on.

### Rules in `allowed()`

- **Production:** only integrations with `production: true` and an authorization other than `NOT_AUTHORIZED` or
  `REQUIRES_MARKETPLACE_APPROVAL`.
- **Development:** the extension only if it was compiled in (`devExtension`); nothing that's waiting for
  marketplace approval (there's nothing to call yet).
- There's **no remote switch.** Production availability is fixed in code at build or deploy time. An
  unapproved integration can't be turned on after App Store review. The app doesn't include `expo-updates`;
  if it's added later, the extension check must stay on the native side (`app.config.js`).

### MVP 1 configuration

| Marketplace | Production build | Development build (`LISTLY_DEV_EXTENSION=1`) | Authorization |
|---|---|---|---|
| eBay | `OFFICIAL_API`: create and publish listings | Same | UNCONFIRMED until production checks (B-2); server also needs `EBAY_PRODUCTION_VERIFIED=true` |
| Poshmark | `MANUAL_ASSIST` | `AUTHORIZED_EXTENSION` (fills the form, never publishes) | Extension NOT_AUTHORIZED |
| Mercari | `MANUAL_ASSIST` | `AUTHORIZED_EXTENSION` | Extension NOT_AUTHORIZED |
| Facebook Marketplace | `MANUAL_ASSIST` | `AUTHORIZED_EXTENSION` | Extension NOT_AUTHORIZED |
| Depop | `MANUAL_ASSIST` | `MANUAL_ASSIST` | Partner API REQUIRES_MARKETPLACE_APPROVAL |

No marketplace can `delist` or `syncOrders` in any build (tested).

### Adding a marketplace

Add an entry to `MARKETPLACES` with `MANUAL_ASSIST` last, add its ID to the `MarketId` union and the
database `check` constraints, and add a registry test. The listing workflow (draft → review → post or
publish → confirm) doesn't change.

## Statuses

`_shared/listing-status.ts` computes one status per item per marketplace. Listly never says a listing is live
unless the seller said so or an authorized API confirmed it, and the two stay distinct.

| Status | When | Label shown |
|---|---|---|
| `draft` | Not drafted (trial lock, facts unfinished) | Not drafted yet |
| `ready` | Drafted; nothing done on this marketplace | Ready to post |
| `awaiting_confirmation` | Copied a field or opened the marketplace | Posted it? Mark it listed |
| `seller_confirmed` | Seller tapped "I posted it" | Listed (you confirmed) |
| `api_verified` | An authorized API returned a listing id (server-written `external`) | Live (confirmed by eBay) |
| `sold` | Sold on this marketplace | Sold here |
| `removal_required` | Sold elsewhere, listed here | Still listed here: remove it |
| `removed` | Seller confirmed removal | Removed (you confirmed) |

**Where the truth lives:** `items.listed_on` and `items.listing_links` are seller-written. `items.external`
and `marketplace_publications` are written only by Edge Functions, so the app can't claim API verification.

## eBay publishing flow

1. **Review** (`/ebay/preview`): connected account, title, description, photos, price, quantity 1,
   condition, item specifics, the seller's three business policies, and a fees note (eBay's fees aren't
   computed). Draft checks must pass.
2. **Publish to eBay** (`/ebay/publish`), with the disclosure version:
   - capability and production sign-off check;
   - duplicate guard (`publishDecision`): already published → returns the listing, not a second one;
     a publish started under 2 minutes ago → refused; failed or stale → retried;
   - the offer id is saved as soon as eBay returns it, so a retry reuses it;
   - if the publish response is lost, the offer is read back and the listing id reconciled.
3. **Records:** `marketplace_publications` (state, offer id, listing id, times, disclosure version) and
   `marketplace_events` (audit, redacted).

Not built: eBay order sync (P2; will use `sell.fulfillment.readonly`), revising or ending listings.

## Files

- `listly/supabase/functions/_shared/marketplaces.ts`, `listing-status.ts`, `ebay-notifications.ts`
- `listly/supabase/functions/ebay/index.ts`
- `listly/src/marketplaces.ts` (`POSTING` derived from the registry), `listly/src/build.ts`, `listly/app.config.js`
- `listly/supabase/migrations/20261128150000_compliance_foundations.sql` (not applied)
