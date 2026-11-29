---
title: App Store description and review notes (drafts)
date: 2026-11-28
status: Drafts for the founder. Match them to the build actually submitted. Nothing here is published.
---

# App Store description and review notes (drafts)

## Description (draft)

**Listly: list a whole haul from your phone.**

Photograph the things you're selling, tell Listly the brand, size, condition and any flaws, and Listly writes
a listing for each marketplace you sell on.

- **Publish to eBay** from Listly, after reviewing the listing, your price and your eBay selling policies.
- **Post anywhere else in a few taps.** For Poshmark, Mercari, Depop and Facebook Marketplace, Listly
  gets the listing ready to copy, saves the photos to your phone, and opens the marketplace so you can post it.
- **Never sell an item twice.** When something sells, Listly lists every other place you posted it, until you
  confirm you've taken it down. Listly doesn't remove listings for you.
- **Know what you made.** Enter what you paid, and Listly shows profit after fees and shipping.

Listly drafts with AI from the details you give it, and never adds a fact you didn't. Always check a listing
before you post it.

Your first 3 listings are free. Then choose the Reseller plan ($12.99 a month or $99 a year, renews
automatically) or a Clear-out Pass ($6.99 for 30 days, doesn't renew).

*Listly isn't affiliated with or endorsed by eBay, Poshmark, Mercari, Depop or Meta.* `[FOR_COUNSEL]`

## Review notes (draft)

- **Test account:** `[TBD — founder: a demo account with a sample haul]`. Sign in with email; the code arrives
  by email `[TBD — a review-safe sign-in route]`.
- **eBay:** publishing uses eBay's official Sell Inventory API with the seller's own eBay sign-in, on eBay's
  page. Listly never sees the eBay password. For review, the app is connected to eBay's **sandbox**
  `[TBD — decide: sandbox for review, or a production test account]`.
- **Other marketplaces:** Listly doesn't connect to Poshmark, Mercari, Depop or Facebook. It copies text to the
  clipboard, saves photos to the photo library, and opens the marketplace's website or app. The seller posts.
- **No browser extension** is included in this build.
- **AI:** drafts are made from the seller's own answers; a notice before the first upload explains that photos
  and answers are processed by a third-party AI provider.
- **Account deletion:** Profile → Delete account and data.
- **Purchases:** auto-renewable subscription (Reseller plan) and a non-renewing 30-day subscription (Clear-out
  Pass) `[B-1]`. Restore purchases in Profile.

## Demonstration steps (draft)

1. Sign in with the test account → Home.
2. **Start your first haul** → allow the camera (or pick photos) → photograph 2 items → check the grouping →
   answer the facts (type them).
3. Drafting → **Ready to post**: read the AI notice; switch to **Mercari** → Copy listing, Save photos,
   Open Mercari → back → **I posted it on Mercari**.
4. Switch to **eBay** → review → **Publish to eBay** (sandbox).
5. Item → **Mark sold** on eBay → the checklist lists Mercari as still listed → **I removed it**.
6. Profile → Delete account and data → confirmation (cancel).
