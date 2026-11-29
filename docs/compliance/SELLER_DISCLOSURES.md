---
title: Seller disclosures
date: 2026-11-28
status: Texts and versions implemented in listly/supabase/functions/_shared/disclosures.ts. Wording FOR_COUNSEL.
---

# Seller disclosures

Changing any text means raising its version in `disclosures.ts`, so sellers see it again. Recorded
acknowledgments go to `disclosure_acknowledgments` (user, disclosure, version, marketplace, time). **An
acknowledgment shows the seller was told. It isn't the marketplace's permission.**

| ID | Version | Shown | Recorded | Text |
|---|---|---|---|---|
| `general-marketplace` | 1 | Setup step 3 and Profile → Marketplaces | Yes, on Finish setup | Listly helps you prepare and manage listings across supported marketplaces. Marketplace rules and available integrations may change. You are responsible for reviewing your listings and complying with each marketplace’s selling policies. |
| `inventory` | 1 | The sold-everywhere checklist | No (always shown) | Listly does not automatically remove listings from other marketplaces when an item sells. You are responsible for updating or removing your other listings after a sale. |
| `ebay-publish` | 1 | The eBay review, beside **Publish to eBay** | Yes, with each publish (`marketplace_publications.disclosure_version`) | This will create a live listing on your connected eBay account. Review your item information, price and selling policies before publishing. |
| `ai-draft` | 1 | Every listing review screen | No (always shown) | Your listing was drafted using AI based on the information you provided. AI can make mistakes. Please verify the title, description, brand, condition, dimensions, price and photographs before publishing. |
| `safari-extension` | 1 | Before the first fill, **development builds only** | Yes, per marketplace | Listly helps fill marketplace listing forms using information and photographs you’ve provided. You remain signed in through your own Safari browser. Listly does not collect your marketplace password. You review and publish the listing yourself. Some marketplaces restrict third-party tools and automated form assistance. Using these tools may result in listing removal, account restrictions or suspension. Manual listing is available as an alternative. |

**For counsel:** whether `general-marketplace` needs an explicit "I agree" rather than continuing past it;
whether any disclosure belongs in the Terms of Service instead of, or as well as, the app; and the
consumer-law wording of `ai-draft`.
