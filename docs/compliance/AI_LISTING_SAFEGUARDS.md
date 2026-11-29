---
title: AI listing safeguards
date: 2026-11-28
status: Checks implemented and tested. The production model and speech aren't built yet (S-39).
---

# AI listing safeguards

Listly drafts listings from the seller's photos, spoken answers and typed facts. The AI must not invent
anything. These rules apply to every draft, whichever model wrote it.

## What's enforced (`listly/supabase/functions/_shared/listing-safeguards.ts`)

`checkDraft(facts, fields)` runs on every draft on the review screen (`app/haul/copy.tsx`), before the
seller can publish.

| Check | Severity | Covers (update §10) |
|---|---|---|
| Condition missing | Block | Product condition |
| Flaws, or "no flaws", missing | Block | Disclosed defects |
| A stated flaw missing from the description | Block | Preserve damage and imperfections |
| Title over the marketplace's limit | Block | — |
| "Authentic", "genuine", "certified" not said by the seller | Block | Authenticity, certifications |
| "New with tags", "brand new", "never worn" without that condition | Block | Condition |
| "Flawless", "mint", "no wear" unless the seller said no flaws | Block | Condition |
| "Made in …" | Block | Manufacturing origin |
| "Retails for", "MSRP", "originally $…" | Block | Original retail price |
| "Comes with", "includes box / tags / receipt …" | Block | Accessories |
| A brand that isn't the seller's | Block | Brand names |
| Material words (leather, cashmere, wool, silk, gold …) not said by the seller | **Warn: confirm** | Materials (may come from the photo) |
| "Vintage", "rare", "limited edition" not said by the seller | **Warn: confirm** | Product history |

The seller's own words are never flagged. Blocking issues disable **Publish to eBay** and **Fill**, and list
what to fix. Warnings show, so the seller can confirm.

**Not machine-checked yet:** measurements and model numbers (Listly uses only the seller's measurement text,
so it can't invent one). Model numbers would need a pattern list `[TBD — eng lead]`.

## What the drafts do today

`src/ai.ts` holds stand-ins. Drafts are built only from the seller's facts. Blank fields are left out
("Not given — left out of this listing"). The item name stands in for what the model will identify from the
photos, which is why material words in it ask the seller to confirm.

## Disclosure

Shown on every listing review screen (`ai-draft`, version 1):

> Your listing was drafted using AI based on the information you provided. AI can make mistakes. Please verify
> the title, description, brand, condition, dimensions, price and photographs before publishing.

## When the real model arrives (S-39)

1. Send only `gate()`-eligible data: seller facts and seller photos (`MARKETPLACE_DATA_GOVERNANCE.md`).
2. Run `checkDraft()` on the server too, before saving a draft, and in the eval set (S-42) with 100% flaw
   recall and zero unstated claims as the gate.
3. When the model is unsure of an attribute, ask the seller, mark it unverified, or leave it out. Never
   guess.
4. Log every run (R-21), with photos and audio by reference.
