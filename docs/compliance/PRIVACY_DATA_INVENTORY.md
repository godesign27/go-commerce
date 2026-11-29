---
title: Privacy data inventory
date: 2026-11-28
status: From the code as of this change. Use for Apple's App Privacy questionnaire and the privacy policy. Re-check before each submission.
---

# Privacy data inventory

**Rule:** Listly collects data. That the Safari extension doesn't collect browsing data doesn't make the app
"data not collected".

## What's collected, where it goes

| Data | Source | Stored | Third parties | Purpose | Linked to the seller | Retention | Status |
|---|---|---|---|---|---|---|---|
| Email address | Sign-in (email link, Apple) | Supabase Auth | Supabase (processor) | Account | Yes | Until deletion | VERIFIED |
| Apple ID identity (may be a private relay email) | Sign in with Apple | Supabase Auth | Apple, Supabase | Account | Yes | Until deletion | VERIFIED |
| Google identity | Placeholder button only; no Google SDK | — | — | — | — | — | Not collected yet (B-7) |
| Item photos | Camera, photo library | Supabase Storage, private, `{user}/{item}/` | Supabase; eBay (copies photos when the seller publishes); the AI provider once S-39 ships | Listings | Yes | Until the item or account is deleted | VERIFIED (storage); AI not yet |
| Photo location metadata | Photos | Should never be stored | — | — | — | — | Camera: `takePictureAsync` without `exif`, VERIFIED not requested. Library picks: stripping UNCONFIRMED (B-6) |
| Voice answers | Microphone | Not recorded yet (stand-in) | Speech or AI provider once built | Item facts | Yes | `[FOR_COUNSEL]`: proposal is transcribe, then delete audio | Not collected yet |
| Item facts, price, cost, bin, sales, shipping, profit | Typed or spoken | `items` | Supabase; eBay gets title, description, condition, specifics, price, photos on publish | Listings, profit | Yes | Until deletion | VERIFIED |
| Listing links | Pasted by the seller | `items.listing_links` | Supabase | Checklist | Yes | Until deletion | VERIFIED (migration not applied) |
| eBay OAuth tokens | eBay | `marketplace_connections`, AES-GCM encrypted | Supabase; eBay | Publish on the seller's tap | Yes | Until disconnect, deletion or eBay deletion notice | VERIFIED |
| eBay user id and username | eBay Identity API | `marketplace_connections` | Supabase | Deletion notices; shown on review | Yes | As above | VERIFIED (code); scope UNCONFIRMED |
| eBay listing ids, offer ids, policy names | eBay | `items.external`, `marketplace_publications`, `settings` | Supabase | Duplicate prevention, links | Yes | With item or account | VERIFIED |
| Audit events | Listly | `marketplace_events` | Supabase | Record of seller-authorized actions | Yes | `[FOR_COUNSEL]` | VERIFIED |
| Disclosure acknowledgments | Listly | `disclosure_acknowledgments` | Supabase | Record of what the seller was told | Yes | With account | VERIFIED |
| Plan and trial state | Listly, from Apple's transactions | `profiles` | Apple | Entitlements | Yes | Until deletion | VERIFIED |
| Purchase history | App Store (fetched from Apple's App Store Server API) | `store_transactions`: transaction ids, product, purchase, expiry and revocation dates, environment. No payment details | Apple, Supabase | Entitlements | Yes | With the account `[FOR_COUNSEL: whether purchase records must outlive deletion]` | VERIFIED (code); migration not applied |
| Settings (marketplaces, defaults, Keep Undo, AI notice version) | Listly | `profiles` | Supabase | App function | Yes | Until deletion | VERIFIED |
| On-device session and cache | Supabase client | AsyncStorage | — | Stay signed in | — | Until sign-out | VERIFIED |
| Analytics events (R-22) | — | Not built; no analytics SDK installed | — | — | — | — | Not collected |
| Crash and diagnostics | — | No crash SDK installed | Apple (system crash reports, if the seller opts in) | — | — | — | VERIFIED no SDK |
| Browsing data | Safari extension | Not collected; extension not in production | — | — | — | — | VERIFIED |

**Third-party SDKs in the app (package.json):** Expo modules, Supabase JS, React Native libraries. No
analytics, advertising, crash-reporting or tracking SDKs. **Tracking (ATT):** none.

## App Privacy questionnaire (draft answers, check before submission)

| Apple category | Collected | Linked to user | Used for tracking | Purpose |
|---|---|---|---|---|
| Contact info: email address | Yes | Yes | No | App functionality |
| User content: photos | Yes | Yes | No | App functionality |
| User content: other (item descriptions, facts) | Yes | Yes | No | App functionality |
| User content: audio | **Yes, once voice ships**; no in the current build | Yes | No | App functionality |
| Financial info: other (sale prices, costs, profit the seller types) | Yes | Yes | No | App functionality |
| Purchases | Yes | Yes | No | App functionality |
| Identifiers: user ID | Yes (account id) | Yes | No | App functionality |
| Usage data, diagnostics | No, until R-22 analytics ships | — | — | — |

## Deletion and disconnection (implemented)

- **Account deletion:** Profile → Delete account and data → confirmation → `account/delete` Edge Function. It
  removes photos, then the auth user, which cascades to profile, items, connections and tokens, OAuth states,
  publications, acknowledgments and events. Listings already on marketplaces stay, and the seller is told.
  A subscription must be cancelled in App Store settings, and the seller is told that too.
- **Marketplace disconnection:** Profile → Marketplaces → Disconnect eBay deletes the tokens.
- **eBay deletion notices:** see `MARKETPLACE_DATA_GOVERNANCE.md`.
- **Backups:** Supabase backups expire on the project's schedule `[TBD — eng lead: state it in the policy]`.
- **Export (R-23):** not built.

## Privacy policy outline (for counsel to write)

Who we are · what we collect (table above) · AI processing by a third-party provider, and the AI notice ·
marketplaces: what's sent to eBay when the seller publishes; nothing sent to other marketplaces · storage
and security (encryption of tokens, private photo storage) · retention · deletion and export · children
(not directed at under-13s `[FOR_COUNSEL]`) · US state privacy rights `[FOR_COUNSEL]` · contact.
