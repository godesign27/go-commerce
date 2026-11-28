---
title: Marketplace authorization register
date: 2026-11-28
status: Live register. Update it whenever an approval, term or integration changes, and bump the policy-review date in the registry.
---

# Marketplace authorization register

What Listly is allowed to do on each marketplace, and the evidence. Nothing in this table is a legal
conclusion. Nothing here was confirmed with a marketplace; no account was created and no marketplace was
contacted for this audit.

| Marketplace | Integration | Production status | Evidence held | Classification | Next step | Owner |
|---|---|---|---|---|---|---|
| eBay | Official API: Sell Inventory (publish), Sell Account (policies, opt-in), Commerce Identity (user id) | Enabled in code; refused in production until `EBAY_PRODUCTION_VERIFIED=true` | Sandbox keyset in use. Production keyset, entitlements, call limits, Growth Check and licence review not done | UNCONFIRMED; REQUIRES_MARKETPLACE_APPROVAL for production access | Founder: apply for the production keyset; complete the checklist in `APP_STORE_SUBMISSION_CHECKLIST.md` §eBay | Founder |
| eBay | Order sync (`sell.fulfillment.readonly`) | Not built (P2) | — | — | Decide when order sync is built | Eng lead |
| Poshmark | Manual assist | Enabled | The seller posts in Poshmark's own app or site | VERIFIED (Listly doesn't touch Poshmark) | — | — |
| Poshmark | Safari extension (form fill) | **Development builds only** | Terms not reviewed by counsel | FOR_COUNSEL; REQUIRES_MARKETPLACE_APPROVAL | Counsel review of the terms; ask Poshmark whether form-filling tools are allowed | Legal + founder |
| Mercari | Manual assist | Enabled | As above | VERIFIED | — | — |
| Mercari | Safari extension | **Development builds only** | Not reviewed | FOR_COUNSEL; REQUIRES_MARKETPLACE_APPROVAL | As above | Legal + founder |
| Facebook Marketplace | Manual assist | Enabled | As above | VERIFIED | — | — |
| Facebook Marketplace | Safari extension | **Development builds only** | Not reviewed. Meta's terms on automated access are the strictest of the three `[UNCONFIRMED]` | FOR_COUNSEL; REQUIRES_MARKETPLACE_APPROVAL | As above | Legal + founder |
| Depop | Manual assist | Enabled | As above | VERIFIED | — | — |
| Depop | Partner API | Not built; blocked in every build | Application submitted `[UNCONFIRMED: date, status]` | REQUIRES_MARKETPLACE_APPROVAL | Await approval; review the API terms and commercial terms; then build (PKCE, webhooks) | Founder |

**Rules:**
- An integration moves to production only when this register shows the evidence, and the registry entry
  (`authorization`, `production`, `policyReviewed`) is updated in the same change.
- Listly never markets itself as a partner of a marketplace without written approval (Depop: not a partner).
- Seller consent never stands in for marketplace authorization.
