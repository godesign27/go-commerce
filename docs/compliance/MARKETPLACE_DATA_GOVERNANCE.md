---
title: Marketplace data governance
date: 2026-11-28
status: Rules implemented in listly/supabase/functions/_shared/data-governance.ts. Retention periods FOR_COUNSEL.
---

# Marketplace data governance

## Data origins

Every value Listly handles has one origin. Seller-originated and marketplace-derived data stay distinguishable
throughout the system.

| Origin | Examples in Listly | Stored where | AI processing | Shared GO services |
|---|---|---|---|---|
| `SELLER_PROVIDED` | Facts, price, cost, bin, listing links the seller pastes | `items` | Drafting and fact extraction only | No |
| `SELLER_PHOTO` | Item photos | Storage `item-photos/{user}/…` | Grouping and drafting only | No |
| `AI_GENERATED` | Draft titles and descriptions | Built on the phone today (stand-in) | Drafting | No |
| `MARKETPLACE_LISTING` | eBay offer id, listing id, URL, category, policy names | `items.external`, `marketplace_publications`, `marketplace_connections.settings` | **No** | **No** |
| `MARKETPLACE_ORDER` | eBay orders (not collected in MVP 1) | — | **No** | **No** |
| `BUYER_PERSONAL` | Buyer names, emails, phones, addresses (never stored) | — | **No** | **No** |
| `CREDENTIAL` | OAuth tokens, keys, sessions | Encrypted in `marketplace_connections`; Supabase auth | **No** | **No** |
| `RESTRICTED_API` | Anything an API licence restricts further | — | **No** | **No** |

## The eligibility gate

`eligible(data, purpose)` and `gate(items, purpose)` must run before anything reaches an AI provider or a shared
GO Commerce agent. Purposes: `draft_listing`, `group_photos`, `extract_facts`, `analytics`, `shared_memory`,
`model_training`, `pricing_intelligence`, `cross_app_sharing`.

- **Never allowed in MVP 1, for any origin:** `model_training`, `shared_memory`, `pricing_intelligence`,
  `cross_app_sharing`. Changing that needs a founder decision, counsel review, and each marketplace's terms.
- Marketplace-derived, buyer and credential data are refused for **every** purpose.
- `redact()` strips bearer tokens, eBay tokens and key-shaped values from log text. The eBay and account Edge
  Functions run every error log and audit detail through it.

**Status:** the gate is written and tested (`npm test`). Nothing calls an AI provider yet (`src/ai.ts` holds
stand-ins), so it has nothing to guard. The AI gateway (S-39) must call it. **Recommended for GO Commerce:**
move `data-governance.ts` into the shared services layer as-is (it has no imports), so every future app
inherits the same rules.

## Provenance for marketplace-derived records

| Record | Source | Owner | Purpose | Retention | Deletion |
|---|---|---|---|---|---|
| eBay connection (tokens, account id, username, settings) | eBay OAuth, Identity, Account APIs | The seller | Publish on the seller's tap; honour deletion notices | Until disconnect, account deletion or an eBay deletion notice | Row deleted |
| `marketplace_publications` | eBay Inventory API | The seller | Duplicate prevention, retry, record of authorization | With the item or account `[FOR_COUNSEL]` | Cascades |
| `marketplace_events` | Listly | The seller | Audit of seller-authorized actions | With the account `[FOR_COUNSEL: a fixed period may be required]` | Cascades |
| `items.external.ebay` | eBay Inventory API | The seller | Show the live listing; checklist link | With the item | With the item |

## Future eBay order sync (P2, not built)

Keep only: order id, listing id, SKU, amount, currency, date, quantity, status. **Don't store** buyer names,
emails, phones, shipping addresses, payment details or raw API responses. Use `sell.fulfillment.readonly`.
Retention follows eBay's API licence and counsel's advice. Indefinite retention isn't the default.

## eBay account deletion notices

`/ebay/account-deletion` answers eBay's challenge and verifies each notice's signature against eBay's public
key. It then deletes the connection (tokens, account id, username, settings) for that eBay user id, and
writes an audit event for the Listly account. Items stay with the Listly seller, because they're
seller-provided, `[FOR_COUNSEL: confirm that's enough under eBay's licence]`. The details follow eBay's
documentation as understood, and are UNCONFIRMED until checked against eBay's live test notification.
