---
title: App Store submission checklist
date: 2026-11-28
status: Not ready to submit. Blockers B-1 (StoreKit) and B-2 (eBay production) are open.
---

# App Store submission checklist

Guideline references are from Apple's App Store Review Guidelines as cited in the compliance update; their
current wording was **not re-read for this audit** (UNCONFIRMED). Re-read them before submission.

## Build

- [x] Production builds exclude the Safari extension: no variables → no `@bacons/apple-targets` plugin
  (checked with `npx expo config`, 2026-11-28).
- [ ] Release build made with `npx expo prebuild --clean` and no `LISTLY_*` variables. **Check the archive
  contains no `ListlySafari.appex`.**
- [ ] `prototype_start_plan()` dropped (migration), and the app's call to it removed (`src/backend.ts`
  `serverStartPlan`).
- [ ] "Add sample listings" and "Prototype build" removed from Profile.
- [ ] Google Sign-In: real or removed (B-7). Apple requires Sign in with Apple when other third-party sign-in
  is offered (4.8) `[UNCONFIRMED: current wording]`. It's there.

## 3.1 Payments (B-1: not implemented)

- [ ] App Store Connect products: Reseller plan monthly ($12.99) and yearly ($99) as an auto-renewable
  subscription group; Clear-out Pass ($6.99) as a **non-renewing subscription** of 30 days (**decided by the founder, 2026-11-29, PRD D-15**).
- [ ] Purchase library chosen and built (for example StoreKit 2 through `expo-iap` or `react-native-iap`)
  `[TBD — eng lead]`.
- [ ] Server receipt validation and App Store Server Notifications v2: renewals, expiry, refunds,
  revocation → `profiles.plan`, `plan_ends_at`.
- [ ] Restore purchases (R-3, DD-39).
- [ ] Manage subscription link (Profile).
- [ ] Paywall states price, period, auto-renewal terms, and links to Terms and Privacy.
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
