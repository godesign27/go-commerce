---
title: Questions for legal counsel
date: 2026-11-28
status: Open. Each item is FOR_COUNSEL. Nothing in this repository is a legal conclusion.
---

# Questions for legal counsel

## Marketplaces

1. **Safari extension (Poshmark, Mercari, Facebook Marketplace).** Do their current terms permit a
   browser extension in the seller's own logged-in browser to fill the listing form, if the seller reviews it
   and taps Post? Where does the risk fall: on the seller's account, or on Listly? What would an authorization
   from each marketplace need to say? (Extension excluded from production until answered.)
2. **eBay API Licence Agreement:**
   - Does it permit publishing AI-drafted listings for sellers?
   - Does it permit storing listing and offer ids, the seller's eBay user id and username, and an audit trail?
   - For how long, and what must happen on an account-deletion notice? (We delete the connection, and keep the
     seller's own item records.)
3. **Plain statements of compatibility.** Can the store listing name eBay, Poshmark, Mercari, Depop and
   Facebook Marketplace, and with what disclaimer? Can it use their logos? (Proposed: names only, with a
   "not affiliated" line.)
4. **Depop.** Anything to avoid before Partner API approval (we copy text and open Depop's site only).

## Apple

5. **US web checkout** for the Reseller plan (3.1.1(a) and the US ruling): allowed now, and with what wording?
6. **Clear-out Pass product type:** non-renewing subscription vs consumable. Any refund or disclosure
   requirements?
7. **Auto-renewal disclosures** on the paywall: federal and state requirements (for example California).

## Privacy

8. Retention periods: audit events, AI run logs (R-21), voice audio, backups.
9. Whether anything must be kept after account deletion (tax, purchase or audit records).
10. The privacy policy (outline in `PRIVACY_DATA_INVENTORY.md`), the AI-processing notice, and state privacy
    rights.
11. Children: the minimum age statement.

## Sellers

12. **Terms of Service outline:**
    - the seller is responsible for their listings and each marketplace's rules;
    - AI drafts may be wrong and must be checked;
    - no automatic delisting;
    - no affiliation with marketplaces;
    - subscriptions and refunds through Apple;
    - acceptable use;
    - limitation of liability;
    - governing law.
13. **Disclosures** (`SELLER_DISCLOSURES.md`): is "continue past it" enough, or is explicit agreement needed?
    Is the AI disclosure's wording adequate?
14. **Profit and CSV export:** "a record, not tax advice" wording. Trades as taxable barter (IRS Topic 420),
    already flagged in PRD §10.
