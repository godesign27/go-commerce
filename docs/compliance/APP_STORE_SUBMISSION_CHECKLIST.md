---
title: App Store submission checklist
date: 2026-11-28
status: Not ready to submit. StoreKit is built (2026-11-29) but untested; eBay production (B-2) is open.
---

# App Store submission checklist

Guideline references are from Apple's App Store Review Guidelines as cited in the compliance update; their
current wording was **not re-read for this audit** (UNCONFIRMED). Re-read them before submission.

## Build

- [x] Production builds exclude the Safari extension: no variables → no `@bacons/apple-targets` plugin
  (checked with `npx expo config`, 2026-11-28).
- [ ] Release build made with `npx expo prebuild --clean` and no `LISTLY_*` variables. **Check the archive
  contains no `ListlySafari.appex`.**
- [x] `prototype_start_plan()` dropped (migration `20261129100000_storekit_purchases.sql`, not applied yet), and
  the app's call to it removed.
- [x] "Add sample listings" and the "development build" label show only in development builds.
- [ ] Google Sign-In: real or removed (B-7). Apple requires Sign in with Apple when other third-party sign-in
  is offered (4.8) `[UNCONFIRMED: current wording]`. It's there.

## 3.1 Payments (built 2026-11-29; needs App Store Connect setup and a sandbox test)

- [ ] App Store Connect products: Reseller plan monthly ($12.99) and yearly ($99) as an auto-renewable
  subscription group; Clear-out Pass ($6.99) as a **non-renewing subscription** of 30 days (**decided by the founder, 2026-11-29, PRD D-15**).
- [ ] **Create in App Store Connect** (founder): product ids `listly.reseller.monthly`, `listly.reseller.yearly`
  (one subscription group) and `listly.clearout.30d` (non-renewing subscription); prices; review screenshot
  and notes for each; the Paid Apps agreement, tax and banking.
- [ ] **App Store Connect API key** with In-App Purchase access → Supabase secrets `APPSTORE_ISSUER_ID`,
  `APPSTORE_KEY_ID`, `APPSTORE_PRIVATE_KEY`, `APPSTORE_BUNDLE_ID`, `APPSTORE_ENV=auto`.
- [ ] **App Store Server Notifications V2** URL (production and sandbox):
  `<SUPABASE_URL>/functions/v1/purchases/notifications`; deploy with `--no-verify-jwt`.
- [x] Purchase library: StoreKit 2 through `expo-iap` 6.7.0 (`src/purchases.ts`).
- [x] Server verification: the `purchases` Edge Function fetches each transaction from Apple's App Store Server
  API (never trusts the phone), checks the bundle id, binds it to the Listly account through
  `appAccountToken`, records it in `store_transactions`, and sets `profiles.plan` and `plan_ends_at`. Renewals,
  expiry, refunds and revocations come through the notifications route. UNCONFIRMED until a sandbox test.
- [x] Restore purchases (R-3, DD-39), on the paywall and in Profile, with "belongs to another Listly account".
- [x] Manage subscription (Profile) opens Apple's subscription settings.
- [x] Paywall shows the App Store's own prices, period and auto-renewal terms, with Apple's standard Terms of
  Use link. **Privacy Policy link hidden until a URL exists (B-8).**
- [ ] Sandbox test on a device or simulator with a sandbox Apple ID: buy each product, restore, cancel and let it
  expire, refund (see the Mac verification prompt). Xcode's local `.storekit` testing won't work end to end:
  those transactions aren't on Apple's servers.
- [ ] Free listings counted per item, not per marketplace (R-1, VERIFIED in `draft_items`). **Flag:** one item
  drafted for five marketplaces uses one free listing; a failed publish uses none.
- [ ] US web checkout link: only after counsel review (3.1.1(a) and the US ruling) `[FOR_COUNSEL]`.

## 4.4 / 4.4.2 Extensions

- [x] No Safari extension in the production build (above).
- [ ] If an extension is ever submitted, it must work on Safari, do what the app description says, and not
  change third-party sites without the user's clear action `[UNCONFIRMED: current 4.4.2 wording]`.

## 5.1 Privacy

- [x] Account deletion in the app (5.1.1(v)): Profile → Delete account and data.
- [ ] Privacy policy URL, in App Store Connect and in the app (B-8).
- [ ] App Privacy answers from `PRIVACY_DATA_INVENTORY.md`.
- [x] Permission strings: camera, microphone, photo library (read and add-only save), in `app.json`.
- [ ] Microphone permission is asked even though voice is a stand-in. Ship voice, or remove the prompt, before
  submission. Apple rejects unused permissions `[UNCONFIRMED]`.
- [x] AI processing notice before the first upload (R-23, DD-38).

## 5.2.2 Third-party sites and services

- [x] eBay through its official API, with the seller's OAuth consent on eBay's own page.
- [ ] eBay production approval and API licence compliance (B-2, below).
- [x] Poshmark, Mercari, Facebook, Depop: the app only copies text and opens their sites; the seller posts.
- [x] No claim of partnership with any marketplace. **Don't use marketplace logos or names in screenshots or
  the description beyond plain compatibility statements** `[FOR_COUNSEL]`.

## eBay production (B-2)

- [ ] Production keyset approved; RuName set with the production callback.
- [ ] Scopes approved for the production keyset: `sell.inventory`, `sell.account`, `commerce.identity.readonly`
  (founder-approved for Listly's use, D-15), base scope `[UNCONFIRMED: whether each needs eBay's approval]`.
- [ ] API call limits known for Inventory, Account, Taxonomy, Identity, Notification.
- [ ] Application Growth Check, if required for these limits `[UNCONFIRMED]`.
- [ ] Marketplace Account Deletion: endpoint registered
  (`<SUPABASE_URL>/functions/v1/ebay/account-deletion`), verification token set, eBay's test notification
  passes the signature check (UNCONFIRMED until then).
- [ ] API License Agreement read against Listly's use (FOR_COUNSEL), including AI-generated content.
- [ ] Then set `EBAY_ENV=production` and `EBAY_PRODUCTION_VERIFIED=true`.

## Store listing

- [ ] Description matches the submitted build (`APP_STORE_REVIEW_NOTES.md`).
- [ ] Screenshots show only features in the build: no Safari fill.
- [ ] Terms of Service URL (B-8).
