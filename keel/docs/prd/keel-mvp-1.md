---
type: prd
product: go-commerce-keel
feature: keel
feature_type: agentic # inherited from the JTBD; the assistant drafts estimates from voice or text, and stages issue, share and payment-link actions for approval
aliases: [Keel MVP 1, Keel V1]
status: draft
author: product-lead (prd-generator), for the PM
created: 2026-11-28
updated: 2026-12-10 (v7: D-38 and D-39 recorded in the version line; design changes C-15 to C-24 reconciled; R-16 priority question in §15)
source:
  - keel/docs/jtbd/keel-jtbd.md (2026-11-28)
  - keel/docs/source/Bizly_PRD.md (v0.1, 2026-11-28)
  - keel/docs/source/Bizly_Roadmap.md (proposed)
  - keel/docs/source/Bizly_Agent_Architecture.md (v0.1)
  - keel/docs/source/GO_Commerce_Product_Roadmap.md (v0.2)
  - keel/docs/source/GO_Commerce_Shared_Services.md (v0.2)
  - PM decisions D-1 to D-4, 2026-11-28 (§9.6)
  - PM decisions D-33 to D-37, 2026-11-29 (§9.6)
  - PM decisions D-38 and D-39, 2026-12-09 (§9.6)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (2026-12-10; §9 DD-31 to DD-34, DD-40, DD-51, DD-53, DD-56, DD-57; §11 Q-36, Q-37, Q-40, Q-42, Q-44, Q-48)
  - keel/docs/design/keel-mvp-1/ux-flows.md (2026-11-29; §9 PRD changes C-1 to C-24)
supersedes: V1 scope in keel/docs/source/Bizly_PRD.md v0.1 (its business rules, data model, state machines and quality gates still apply and are carried over below)
published: []
checks:
  - target: story-generator
    at: 2026-12-10
    checked_against: 2026-12-10 # the PRD's `updated` date at check time (v7)
    blockers: 0
    gaps: 4 # §9.3b placeholder utterances [H]; §15 invoicing from an estimate with "Price to follow" (blocks those stories); R-16 priority; §9.3f Story/Test columns empty (expected)
    accepted_by: PM
---

# PRD: Keel MVP 1 — quote to paid, and what you made
**Product:** Keel · **Product line:** GO Commerce · **Vertical:** — (not a ZAIDYN product) · **PM:** [TBD — owner] · **Status:** Draft
**Version:** 7, 2026-12-10 (v7 records PM decisions D-38 and D-39, made on 2026-12-09: an unpriced line no longer blocks issue and goes out as "Price to follow", left out of the total; and each estimate can carry an optional note to the customer, written only by the operator. v7 also reconciles this PRD with `ux-lead`'s detailed design (`keel/docs/design/keel-mvp-1/ux-keel-design.md`, DD-31 to DD-57) and the change requests C-15 to C-24 in `keel/docs/design/keel-mvp-1/ux-flows.md`: C-15 to C-18 were already carried by D-33 to D-36 in v6 and are now cited; C-19 is answered by the proposals in C-20 and C-21; C-20 to C-24 are applied as proposals [H], not decisions, for the PM (or Legal) to confirm in §15: a refund on a part-paid invoice, a Refunded invoice being final, drafts made on Pro not counting toward the free 10 after a lapse, a Paid filter on Jobs, and receipt photos on account deletion. v7 adds a §15 question on R-16's priority, because the detailed prototype already builds talk-or-type changes to a draft (DD-51); R-16 stays P1. v6 applies PM decisions D-33 to D-37, made by the founder and PM on 2026-11-29 to close the open items that blocked detailed design: lock-screen content, provisional AI caps, invoice status after a refund, share-sheet-only sharing, and the customer list under My Biz; and adds the 2026-11-29 name findings, "Keel Mobile" and three KEEL trademark records, to §14 and §15. v6 also renames the "Sent" status to "Shared" (DD-27, following D-36) and lets a manual refund be recorded offline (R-44). v5 also records D-32: the product is renamed from Bizly to Keel, 2026-11-28; the working name was Bizly until then. v5 applies PM decisions D-24 to D-31, made 2026-11-28 to close the completeness check's blocking gaps: one GO Commerce account, the Expo client stack, the Pro price test, the video owner, Stripe and Square as provider choices, the rounding rule, retention defaults pending Legal, and a rename (Keel is now a working name). v4 applied `ux-lead`'s flow work, `keel/docs/design/keel-mvp-1/ux-flows.md` F-14 to F-20 and changes C-1 to C-14: new R-67 (notifications) and M-31 to M-35; decline, expiry, revise, customers, "check this", unassigned costs, Pro lapsed, and privacy and data specified; D-15 to D-22, confirmed by the PM on 2026-11-28 together with D-5 to D-9; D-23, app identity (accent #1F4FB8, wordmark, About row); and the PM's Phase 0 research decisions (§13). v3 applied PM decisions D-11 to D-13: a universal iPhone and iPad app, R-63 and R-64; Jobs search once there are 10 jobs, R-65; and a business-profile avatar tab in place of More, R-66, with every "More" reference moved, labelled "My Biz"; and D-14, which records that shadcn/ui was considered and not adopted, so Keel stays on the GO Mobile Design System. v2 applied PM decision D-10: first-run tips and an onboarding tutorial are P0, as new R-61 and R-62, with M-26 to M-30; and fixes four inconsistencies `ux-lead` found while prototyping: the first-job summary's timing, a new account with no history, one place for the pay-link decision, and part payments and the pre-tax split of received money) · **Last updated:** 2026-12-10 · **Prototype:** in progress by `ux-lead`, from §9.1.

**Depth: Full.** Keel is an AI feature (`feature_type: agentic`, inherited from the JTBD), so Full is the
default. It's also above `write`: the assistant drafts records, and issuing, sharing and payment links
are approval-gated actions that reach the client and a payment provider. Lite isn't available at that
level, and §9.3 is filled in full.

**How to read the tags.** `[H]` is a hypothesis. Every decision in §9.6 (D-1 to D-23) is
confirmed by the PM; D-5 to D-9 and D-15 to D-22 were proposals the PM accepted as written on 2026-11-28. `[TBD — owner]` is unknown. `[PKG]` is the v0.1
source package. JTBD IDs (`DO-n` desired outcomes, `JS-n` job stories, `[W-n]` web sources) refer to
`keel/docs/jtbd/keel-jtbd.md`. **There is no user research yet**; every user claim here is `[H]` until
Phase 0 (§13) reports.

## 1. Summary

A solo tradesperson quotes jobs from memory at night, retypes the quote into an invoice, chases payment
by text, and rarely finds out what a job actually made. Keel MVP 1 is an iPhone and iPad app where they describe
a job by voice or text and get a drafted estimate priced only from their own saved rates. They send it,
turn the yes into an invoice without retyping, and get paid from a payment link on the invoice. They
record what the job cost and see an honest profit card for it. The first job is free end to end; then
Pro. The expected outcome is paying operators who complete quote → invoice → paid without re-entry, and
who come back because they can see what each job made.

## 2. Stakeholders and contacts

| Name | Role | Involvement |
|---|---|---|
| [TBD — owner] | Founder / product owner | Scope, pricing, success targets |
| [TBD — owner] | PM | Owns this PRD and Phase 0 |
| [TBD — owner] | Design (`ux-lead`) | Prototype, flows, message copy (§9.3e), design-system gaps |
| [TBD — owner] | Engineering lead | Platform review, money engine, payments, AI gateway, evals (§9.3) |
| [TBD — owner] | Legal | Payment provider terms, money transmission, App Store billing, privacy, retention, tax wording |
| [TBD — owner] | Accountant or bookkeeper advisor | Tax settings and the export format (§10) |
| [TBD — owner] | Growth | Pre-sale and trade-community recruiting |

## 3. Background and why now

- **The package consolidates four app ideas into one** (Billy/Billly, ScopeWriter, JobQuote, Receiptly),
  for solo service operators first `[PKG]`. Its V1 scope covered three segments and deferred payments to
  V1.3 `[PKG]`. The JTBD found that too broad, and found V1 couldn't compete without payments (JTBD §7d).
- **Quoting by voice is no longer new in trades.** Jobber Voice builds quotes by voice on all plans
  (beta) [W-8]. At least five apps turn a spoken job description into an estimate (Smart Scope,
  WalkQuote, EZ-Estimates, QuoteIQ, Clear Estimates) [W-16]. Joist reportedly added AI estimate tools to
  its Basics plan in October 2026, though its own page doesn't list them [W-1, W-2].
- **Getting paid is table stakes.** Wave and Square offer free invoicing with card payments [W-4, W-5];
  Joist includes online payments, deposits and milestone payments on its $10 Basics plan [W-1].
- **What nobody serves well at a solo price is the job's real profit** (JTBD §7c). That's the position:
  "know what you actually made on every job", with voice quoting as the way in, not the headline.
- **If we do nothing:** Keel launches as a three-segment app whose headline feature competitors already
  give away, with no way for a client to pay.

**The evidence is thin where it matters most.** Document volume per month, Android share among trades,
willingness to pay $14.99, and whether correcting an AI draft beats typing it are all unproven. §9.5 and
§13 Phase 0 test each one.

## 4. Problem statement

**The user:** a solo residential tradesperson (handyman, painter, small remodeler, flooring installer)
who quotes labour-plus-materials jobs `[H]`. They quote from the truck or at night, from rates in their
head; they forget line items and use stale materials prices; they retype quotes into invoices; they don't
know at a glance who owes them; and they rarely find out what a job made after materials (JTBD §4–§6,
all `[H]`).

**Buyer, user and beneficiary:** the operator is both buyer and user, so there's no procurement split.
Their **client** receives the estimate and invoice and pays; their **accountant or partner** receives the
records. The conflict is effort: the operator wants the least paperwork; the client wants a clear,
credible document and an easy way to pay; the accountant wants complete records (JTBD §1.5).

## 5. Objective and key results

**Objective:** prove that solo tradespeople will pay for one app that takes a job from quote to paid and
shows what it made, before Keel widens to other segments.

| Key result | Target | Source of target |
|---|---|---|
| KR1. Pre-sale reservations from about 1,000 landing-page visits | [TBD — PM], set before the pre-sale | Listly precedent; §13 Phase 0 |
| KR2. Pilot users who issue a first estimate within 5 minutes of install | Baseline n/a; target ≥ 80% [H] | Package target "first document in under 5 minutes" `[PKG]` |
| KR3. Pilot users who complete quote → invoice without re-entering a line | ≥ 80% | Package target `[PKG]` |
| KR4. Critical financial-calculation or cross-tenant defects | 0 | Package launch gate `[PKG]` |
| KR5. Free job → Pro conversion | [TBD — PM], set after the pre-sale | D-2 |
| KR6. Finished jobs with at least one cost recorded | Baseline n/a; target [TBD — PM] | Positioning proof point (DO-20) |

## 6. Users and segments

| Segment | In MVP 1? | What they see | Why |
|---|---|---|---|
| **Solo residential tradesperson** (primary, D-1) | Yes | Everything in V1 | Beachhead; V1 scope fits their job (JTBD §9) |
| **Solo consultant or designer** (second) | No; works, but not designed for | The same app, with trade wording | Needs proposals/SOW and milestones (V1.2, §13) |
| **Photographer or artist** (later) | No | — | The job runs through deposits and booking (JTBD §8.3) |
| **Businesses with 2–10 employees** | No | — | Needs roles and shared records (R-58, P2) |

**No configuration by business type in V1 (D-1).** Wording, templates and suggested actions are written
for trades. A consultant who signs up anyway isn't blocked, but nothing adapts for them.

**The asymmetry:** voice drafting is designed for someone on site with their hands full. Everything voice
does has a typed and a manual equivalent (R-9, R-45), because the same operator does paperwork at a
table at night `[H]`.

## 7. Value proposition

| Job (JTBD) | Today's alternative | What Keel does better | Defensible? |
|---|---|---|---|
| Price a job quickly after the site visit (JS-1, DO-3, DO-8) | Memory, Word templates, Joist or Jobber; voice-estimate apps [W-1, W-8, W-16] | A draft from what they said, priced only from their own rates, asking rather than guessing | **No.** Table stakes within a year `[H]`. It's the way in |
| Don't undercharge or forget items (JS-2, DO-4, DO-6) | Reusing an old quote; price books [W-16] | Unpriced lines are flagged, never filled in (R-12); rate hints and missing-line suggestions (R-14, R-15, P1) | Partly. Saved rates are table stakes; "never invents a price" is a trust difference |
| Look professional (JS-3, DO-9) | Templates, free tools [W-4] | Branded PDF with fixed versions | No |
| Bill without retyping (JS-4, DO-14) | Every competitor converts quotes [W-1, W-4] | One tap, extras added before issue | No. Table stakes |
| Get paid (DO-16, DO-17) | Free tools with card payments [W-4, W-5]; Joist [W-1] | Pay link on the invoice (R-28) | No. Without it Keel is behind (D-3) |
| Know who owes me (JS-5, DO-19) | Texts and the bank app | One owed view from verified payment events | No, but expected |
| **Know what the job made (JS-6, DO-20)** | Nothing at a solo price `[H]`; field-service suites on higher tiers [TBD — verify] | Price − recorded costs − processing fees, with what's missing shown, never implying completeness | **Yes, plausibly.** It's the proof point, and it's deterministic, so it's cheap to run |

## 8. Goals and non-goals

**Goals**
1. An operator goes from describing a job to an issued, shared estimate in one sitting on their phone
   (KR2; time target [TBD — PM, after the side-by-side test]).
2. An accepted estimate becomes an invoice with no line retyped (KR3).
3. The client can pay the invoice from a link, and only verified payments count as cash (D-3).
4. Every finished job shows what it made, with any missing data named (KR6).
5. Revenue from the second job: the first job is free, then Pro (D-2, KR5).

**Non-goals**
- **A free monthly tier.** The package's "3 documents a month" is rejected (D-2): it competes with
  unlimited free tools and doesn't produce payers (JTBD §10).
- **Configuration by business type.** Trades only in V1 (D-1).
- **Proposals/SOW, projects, receipt OCR, a full insights view, recurring billing, brand profiles beyond
  logo and details, team roles, and the Business tier** (D-6). Each has a later release
  in §13.
- **Payroll, tax filing, double-entry accounting, bank reconciliation or legal advice** `[PKG]`. Keel
  exports to the accountant rather than replacing them.
- **Pricing from market data** ("what's the going rate?"). Keel prices only from the operator's own
  rates (D-4).
- **Android and web.** iOS first `[PKG]`; reconsider after the Phase 0 screener (§15).

## 9. Solution

### 9.1 Experience

There's no prototype yet. These are the flows and screen states the initial prototype must show, built
from JS-1 to JS-7. `ux-lead` owns the screens and copy.

| Flow | Path | Job story | Requirements |
|---|---|---|---|
| 0. Onboarding | Welcome ("your first job is free, no card needed") → business basics (name, trade, contact, logo optional) → default tax (set a rate, or "I'll set it per job") → saved rates (add a few now, or skip) → get paid by card (connect the payment provider now, or later) → microphone and AI notice → **"Want us to walk you through your first job?"** (R-62): Show me, or Skip to my first estimate | JS-1, JS-3 | R-1, R-2, R-7, R-8, R-27, R-51, R-62 |
| 1. Quote it from the driveway | New estimate (central action) → hold to talk, or type → transcript shown → drafting, with progress and Cancel → clarifying questions (customer, quantity, tax) → draft: priced lines from saved rates, unpriced lines flagged → edit or set the missing rates → review: preview, total, expiry → **Issue** (gate) → **Share** (gate, share sheet) → job shows "Shared" (DD-27) | JS-1, JS-2 | R-9 to R-13, R-17 to R-19 |
| 1a. Rate hints (P1) | Inside flow 1: "you charged $X/hr on [job], [date]"; a highlighted rate that differs; suggested missing lines to add or dismiss | JS-2 | R-14, R-15 |
| 2. Look like a real business | Preview of the branded PDF, before and after issue | JS-3 | R-2, R-18 |
| 3. The client says yes | Job → **Mark accepted** (gate) → Convert to invoice → invoice draft with every line carried over → add extra work → review → **Issue** (gate) → then **Include a pay link for $X, fee about $Y?** (gate, after Issue) → Share (gate) | JS-4 | R-20 to R-24, R-28 |
| 3a. Change the quote | Issued estimate → Revise → new draft version → issue: the old version shows "superseded". Detailed in flow 15 | JS-4 | R-21 |
| 4. Getting paid | The client pays on the provider's page (outside Keel) → "payment pending" → verified event → invoice part-paid or paid, the fee recorded, a notification. A later refund (verified, or recorded by hand) sets the invoice to Refunded or Partly refunded, with the amount refunded and net received; it doesn't reopen the invoice (D-35) | JS-5 | R-28 to R-31, R-32 |
| 5. Know who owes me | Money → Owed: by client, amount, days overdue → invoice → status timeline → **Record a payment** (gate) or Send a reminder (P1) | JS-5 | R-31, R-33, R-34 |
| 6. Know what the job made | Job → Add a cost (amount, photo, optional note and category) → job profit card: price, costs, fees, profit, and what's missing | JS-6 | R-36, R-37 |
| 7. First job done → paywall (moment of value) | First job's invoice paid (or marked paid) → **"Add what this job cost you"** (costs prompt, M-30; skippable) → **First job summary**: quoted, billed, received, costs, profit, and what's missing → Pro offer. If costs are skipped, the summary says so, and the job's Needs-action item offers it again when a cost is added [H]. The paywall alone (without the summary) shows when issuing a second job's estimate | — (D-2) | R-3, R-4, R-5 |
| 8. Open the app (returning user) | Home: needs action (unpaid overdue, estimates awaiting answer, jobs missing costs), cash collected this month, outstanding, recent jobs, New estimate | JS-5, JS-6 | R-38, R-39 |
| 9. Hand over the year (P1) | My Biz → Export → date range → CSV and PDF | JS-7 | R-40 |
| 10. Manage the business | Tap **My Biz** (the business avatar, with its label) in the tab bar → the **My Biz** screen: business profile and logo, customers (D-37), saved rates, tax, getting paid (provider), plan and the free-job counter, Help (how-to video, written steps, Show tips again, contact support), export, privacy and data, sign out | — | R-2, R-5, R-6, R-7, R-8, R-27, R-40, R-51, R-61, R-62, R-66 |
| 12. Find a job (10+ jobs) | Jobs → search field (shown once the account has 10 or more jobs) → type a name, title, address or number → results update as you type, matches highlighted, combined with the status filter → open the job. No match → "No jobs match" with Clear search | JS-5 | R-35, R-65 |
| 13. Estimate declined (F-14) | Job → **Mark declined** → G-07 (M-21, decline variant: date, optional reason [H], "only your records change; the customer isn't told") → status Declined, with a card: Revise and send a new version · Undo decline [H] · leave it. If it was the free job and nothing was invoiced, M-32. Not offered on an accepted estimate (undo the acceptance first) or once an invoice exists | JS-3, JS-4 | R-3, R-20, R-35, R-48; D-16, D-19 |
| 14. Estimate expired (F-15) | From 3 days before the valid-until date, job detail and Home show "expires in n days" [H] → on the date, status Expired (derived; nothing is sent) → card: **Extend with a new date** (a new version with only the date changed → G-04 → G-05) · Revise · leave it. **Mark accepted** stays available with a warning (D-18). Free job: M-32, as in flow 13 | JS-3 | R-20, R-21, R-38; D-16, D-18 |
| 15. Revise an estimate (F-16) | Job → **Revise** (from Shared, Issued not shared, Declined, Expired, or Accepted-not-invoiced) → "Version 2 (draft), from version 1", changed lines tagged and a Changes list → Review → G-04 (M-06, version wording; if version 1 was accepted, a yes must be recorded again) → version 1 Superseded → share version 2 (PDF header names the version it replaces) · Cancel keeps the draft · **Discard draft** deletes it (M-18). One draft version at a time. Not offered once an invoice exists (void and reissue instead) | JS-3, JS-4 | R-17, R-18, R-21; D-15, D-16 |
| 16. Customers (F-17) | My Biz → **Customers** (the list lives under My Biz, D-37) (or tap the customer on a job) → list (A–Z; search from 10 customers [H]; Active · Archived) → detail (contact, jobs, documents, owed; **New estimate for this customer**) → add or edit (M-33 if a possible duplicate) → archive (warning if they still owe money) or delete (only with no issued documents; destructive confirmation, G-08 pattern) | JS-5 | R-6, R-48, R-66; D-21, D-37 |
| 17. Payment notifications (F-18) | After the first invoice is shared → **M-34** pre-permission card → Turn on (the iOS prompt) or Not now (asked once more, after the next invoice) → notifications for payment confirmed (M-15), failed or refunded (M-16), and the free job paid (opens the job, M-30). On the lock screen a notification says only what happened, for example "Payment received", with no amount, invoice number or customer name; the details show once the phone is unlocked, and in the app (D-33). Off → My Biz → Notifications | JS-5 | R-67; D-20, D-33 |
| 18. "Check this" (F-19) | Inside flow 1: a line Keel isn't sure it heard right carries a **Check this** tag with the reason (M-31) → Looks right, or Edit. The draft summary counts lines to check alongside unpriced lines. At Issue, unchecked lines block (G-03), per D-17. The client never sees the flag | JS-1 | R-10, R-12; D-17 |
| 19. Other P0 flows (F-20) | (a) **Unassigned cost:** New → Cost → Job: "Not sure yet" → Home "n costs not linked to a job" → Assign to job. (b) **Pro lapsed:** Home notice "Pro has ended; your records are all here" → issuing shows the paywall's "Renew Pro to issue" variant; viewing, sharing again, payments, costs and export keep working. (c) **Privacy and data:** My Biz → Privacy and data → export all data · delete account (what's kept, and why, first; destructive confirmation; re-authentication [H — eng]) · re-read the AI and voice notice | JS-6 | R-4, R-5, R-36, R-38, R-47, R-51; D-22 |
| 11. Learn how to use Keel | (a) After onboarding: **first-job walkthrough** (R-62), step n of 6: describe the job → check the draft → send it → turn the yes into an invoice → get paid → see what you made; leave at any step. (b) First visit to a key screen → **tips**, one at a time (R-61). (c) **How-to card on Home**, or "Watch how Keel works" on the empty Home → video or written steps. (d) **"?" on every main screen** → the steps for that screen. (e) My Biz → Help, always | — (D-10) | R-61, R-62 |

**Main navigation (R-39, D-13):** a tab bar with **Home · Jobs · New (central; voice default) · Money ·
My Biz]**. The fifth item is the business avatar (the logo, or the business-name initials) with the
label "My Biz" underneath; it opens the My Biz screen (R-66) and replaces "More". The order of the first four is a proposal [H] (not one of the §9.6 decisions). A quote is the job in V1 (D-6): Jobs lists estimates and their invoices, costs
and profit together.

**iPad layouts (R-63, D-11).** At **regular width** (iPad full screen, and the larger Split View and Stage
Manager sizes), the app uses two columns: **Jobs** list with job detail; **Money → Owed** with the selected
invoice; and the **estimate editor** with the live document preview beside it. Home is a single wider
column [H]. At **compact width** (iPhone, Slide Over, narrow Split View), every screen falls back to the
phone layout. Resizing between them keeps the selected job, the open draft and any unsaved input. Portrait
and landscape both work. The share sheet and permission prompts appear as popovers where iPadOS uses them,
anchored to the control that opened them. Tips (R-61) point at the same controls at both sizes and
re-anchor on resize; the walkthrough (R-62) works at both sizes. The prototype must show Jobs, Owed and the
editor at both widths.

**First job on a new account (fix 2, [H]).** A new account has no saved customers, at most a few saved
rates, and no history, so the first job can't show several things later jobs will:
- **No disambiguation (G-02) on customers:** there's nothing to match. The name heard becomes a new
  customer, shown for the user to confirm and complete (phone or email to share with) before issue.
- **Mostly unpriced lines:** without saved rates, every line is unpriced unless the user said a price in
  the request (R-12). Each unpriced line offers **Set rate** with "Save for next time" ticked by default,
  so the first draft builds the catalog. Rates added in onboarding (R-1 step 4) are used.
- **No rate hints or missing-line suggestions** (R-14, R-15): they need issued history and don't appear
  until it exists; nothing on screen refers to them.
- **"Same as last time" (P-02) can't resolve:** the system asks for the fact instead.
The walkthrough (R-62) and tips (R-61) explain the unpriced flag and Set rate on this first draft,
because it's where a new user meets them most.

**States every screen needs:**
- **Empty:** no jobs yet (one action: describe your first job); no saved rates (drafts will have unpriced
  lines, with a prompt to add rates); a job with no costs (the profit card says "no costs recorded", never
  100% profit); nothing owed.
- **Loading:** transcribing and drafting, with progress within 1 s and Cancel (R-10); creating a pay link;
  waiting for a provider event ("pending").
- **Error:**
  - microphone permission denied (typing offered);
  - speech not understood (try again, or type);
  - AI drafting unavailable (the transcript is kept, and the manual editor opens with it);
  - payment provider not connected, or unavailable;
  - pay link creation failed, with the invoice still valid (partial success);
  - share cancelled or failed;
  - purchase failed (not charged).
- **First-run:** a tip pointing at one control, "Tip n of N", Next or Got it, and Skip tips (R-61); the
  How-to card on a new user's Home; the walkthrough's step indicator and Leave (R-62). Never on a gate,
  approval or paywall screen.
- **Partial data:** unpriced lines; tax not set; part-paid invoices; a job profit card with missing costs,
  an unpaid invoice, or an estimated fee.
- **Pending:** a payment the provider hasn't confirmed; an ambiguous provider result being checked.
- **Offline:** the draft is saved on the phone; drafting, issuing, sharing and pay links need a connection.
  Search (R-65) works on the jobs cached on the device and says so ("Showing jobs saved on this device").
- **Search (R-65):** no search field below 10 jobs; typing (results update, matches highlighted); no
  results ("No jobs match" with Clear search, and a note if a status filter is also on); offline (cached
  jobs only).
- **Entitlement:** the free job is used (the paywall); the free account's AI drafts left (of 10 in total,
  D-34); the AI drafting cap is reached, on the free account or at Pro's fair-use limit (M-20; the manual
  editor still works); Pro lapsed (records stay readable and exportable).
- **Refunded invoices (D-35):** Refunded, or Partly refunded with the amount refunded and net received; a
  refund recorded by hand is labelled manual. Neither reopens the invoice or creates a new balance due. On a
  part-paid invoice, the part never paid still shows as the balance due [H — proposed, C-20, DD-32; §15]. A
  Refunded invoice is final [H — proposed, C-21, DD-31; §15].
- **Terminal document states:** declined, expired, superseded, void; each shows why and what's possible
  next (flows 13–15).
- **Not yet synced:** a decline, customer edit, cost or "Looks right" made offline shows "saved on this
  phone, it syncs when you're back online"; a failed sync shows M-35 and keeps the change on the phone.
- **Notifications off:** in-app only; My Biz → Notifications shows "Off", with a link to iOS Settings (R-67).
- **Customers:** empty ("they're added when you quote a job"); a customer with no phone or email ("add one
  to send them estimates"); archived.
- **"Check this":** tagged lines in the draft; Issue blocked until each is checked (D-17).
- **Pro lapsed:** the Home notice; the "Renew Pro to issue" paywall; everything already issued stays usable.
- **Deleting the account:** pending, then signed out with a confirmation.

**The flows above marked F-14 to F-20 are specified screen by screen in `keel/docs/design/keel-mvp-1/ux-flows.md`.** Every [H] there
is a design proposal until the PM confirms the matching D-15 to D-22.

**The prototype must show the first-job-free moment as a summary of value, not an interruption:** when
the first job is paid, the costs prompt comes first, then the summary, then the Pro offer (flow 7).
It must also show flow 11 (tips, the walkthrough, the How-to card and the "?" help).

### 9.2 Requirements

**Traceability:** every requirement cites the JTBD outcomes and stories it serves, and the package ID it
came from. "New" means it isn't in the package. The full B01–B13 mapping is in §9.2a.

| ID | Requirement | Priority | Acceptance criteria | Notes |
|---|---|---|---|---|
| R-1 | **Onboarding.** | P0 | Given a first launch, the user sees, in order: (1) **Welcome**, stating the first job is free with no card needed; (2) **Business basics**: business name, trade (a short trades list plus "other"), contact email and phone, timezone, currency USD, optional logo; (3) **Default tax** (R-8): a rate, or "I'll set it per job"; (4) **Saved rates** (R-7): add up to a few common items now, or skip; (5) **Getting paid** (R-27): connect now, or later; (6) **Microphone and AI notice** (R-51), shown before the system prompt. Account sign-in (Apple, Google or email) happens before step 2, with the **GO Commerce account** (D-24): a new user creates one; someone who already uses another GO Commerce app (for example Listly) signs in with that account, and sees that one sign-in covers both [copy — `ux-lead`, per the app-identity guideline row 6]. The welcome screen doesn't say "from GO Commerce" (D-23, D-24). A progress indicator shows step n of 6. Every optional step can be skipped and finished later from My Biz (R-66). No step asks for payment. Onboarding ends by offering the first-job walkthrough (R-62): **Show me** starts it; **Skip** opens a new estimate (R-10). Either way, first-run tips (R-61) then appear on each key screen's first visit. A returning user lands on Home (R-38). | B01 `[PKG]` onboarding fields. Order is [H], tested in the prototype |
| R-2 | **Business profile.** | P0 | The user can view and edit business name, logo, contact details, default payment terms (due in n days), estimate expiry (n days), numbering prefixes and the footer note. Changes apply to new drafts only; issued documents keep their snapshot (R-17). | B01; DO-9, JS-3. Brand profiles beyond logo and details are out (R-59) |
| R-3 | **The first job is free.** | P0 | Given a new account with no Pro entitlement, the **free job** is the first estimate the user issues, plus every invoice converted from it. Within the free job, everything works: drafting, issue, share, pay link, payments, costs and the profit card. Drafts of other estimates can be created and saved without limit, subject to the free AI cap (R-47). If the free job's estimate is declined or expires without converting, the next issued estimate **for a different job** becomes the free job, once; revising or extending the free job's own estimate keeps it the free job (D-16). After a decline or expiry, M-32 says the free job is still available. A counter in My Biz → Plan (R-66) shows the free job's status. | D-2; the replacement rule D-8 and its revision rule D-16 |
| R-4 | **Paywall at the moment of value.** | P0 | (a) When the free job's invoice reaches paid (verified or manually recorded), the user is first asked to **add what the job cost** (M-30): Add costs (R-36), or Skip. Then the **first job summary** shows quoted, billed, received, recorded costs, fees and profit, with missing data named (R-37), followed by the Pro offer. If costs were skipped, the summary says "no costs recorded yet" and doesn't show 100% profit; the job keeps a Needs-action item (R-38), and the summary can be reopened from the job at any time [H]. (b) When the user taps Issue on an estimate that isn't the free job, the paywall shows Pro's price, period and renewal terms. "Not now" returns to the draft, which stays saved. (c) If Pro has lapsed, the same paywall shows as **"Renew Pro to issue"**, with Restore purchases (R-5). The paywall never blocks viewing, sharing again, recording payments on or exporting anything already issued. | D-2. Costs-first timing is fix 1 in v2 [H]; alternatives (show at the first cost, or n days after paid) are in §15. Prototype flow 7 |
| R-5 | **Pro subscription and entitlements.** | P0 | Pro is an auto-renewing App Store subscription at **$14.99/month** (base), with the pre-sale testing $19.99/month against it (D-26); annual pricing comes later. Pro is Keel's own subscription: it's separate from any other GO Commerce app's plan, even on the shared account (D-24). Entitlements are checked on the server. One Pro subscription covers every iPhone and iPad signed in to the same account (D-11). Restore purchases works on reinstall. A failed purchase says the user wasn't charged and offers Try again. If Pro lapses, Home shows a notice that Pro has ended and every record is still there; every record stays readable and exportable, and sharing again, recording payments and costs keep working; issuing new estimates or invoices needs Pro (R-4c). AI drafting then follows the free account's cap (R-47, D-22); drafts made while on Pro don't count toward the free 10 [H — proposed, C-22, DD-33; §15]. Offline, the last checked entitlement applies until the next check [H — eng lead]. There's no Business tier. | D-2; package monetization `[PKG]`. Annual pricing later |
| R-6 | **Customers (minimal).** | P0 | A customer has name (required), phone, email, address and notes. Customers can be created inline while drafting (R-11), added from the list, edited and archived. The list lives in My Biz → Customers (R-66, D-37), sorted A–Z, filtered Active or Archived, with a tenant-scoped search on name, phone and email that shows from 10 customers [H]. Detail shows contact, jobs, documents and the amount owed, plus **New estimate for this customer**, which prefills the customer. On save, a customer whose name, phone or email matches an active one triggers M-33 (open the saved one · save as new · cancel); there's no merge in V1 (D-21). Phone and email formats are checked on save. Edits apply to drafts and future documents only, and the save confirmation says so; issued documents keep the customer snapshot taken at issue. Archiving a customer who still owes money warns but isn't blocked; archived customers leave pickers and stay on their jobs; Restore brings them back. **Delete** is offered only for a customer with no issued documents, with a destructive confirmation (the G-08 pattern). Customers are viewable and editable with or without Pro. | B01; DO-2, DO-19. Not a CRM `[PKG]`. Flow 16 (F-17); C-7 |
| R-7 | **Saved rates (service catalog).** | P0 | The user can save an item with name, type (labour or material), unit (hour, day, each, sq ft, linear ft, gallon or custom), rate, optional materials cost and markup, taxable yes/no, and the date the rate was last updated. Editing a rate never changes lines on existing documents. Items can be archived. The catalog is the only source of prices for AI drafts (R-12). | B02; DO-5, DO-6, JS-2 |
| R-8 | **Tax settings, user-configured.** | P0 | The user sets zero or more named tax rates and a default. Each line is taxable or not (from the saved item, editable per line). Keel never infers or suggests a tax rate, and labels tax settings "set by you; Keel doesn't check tax rules". A document with no tax applied needs an explicit "no tax" choice before issue (G-03). | Business rule "taxes are user-configured, not inferred as legally correct" `[PKG]`. Labour vs materials taxability varies by state: route to the accountant advisor (§10) |
| R-9 | **Manual estimate editor.** | P0 | The user can build an estimate by hand: customer, job title, site address, lines (description, type, quantity, unit, rate, taxable), discount (amount or %), markup on materials, tax, expiry and notes. Totals come from the money engine (R-13) and update as lines change. Lines can be reordered, duplicated and deleted. Everything voice or the assistant does to an estimate can also be done here. | B03; package rule "every AI action has a conventional UI equivalent" `[PKG]` |
| R-10 | **AI estimate draft from voice or text.** | P0 | Given the user holds to talk or types a job description, the transcript appears as they speak (or the typed text), and the system creates an estimate **draft** (P-01) with separate labour and material lines, quantities and units. Progress shows within 1 s; Cancel is available throughout and keeps the transcript. The draft opens in the estimate editor (R-9), editable. Nothing is issued or shared. The transcript is kept with the draft until it's issued, then deleted unless the user keeps it [TBD — Legal]. If drafting fails, the transcript is kept and the manual editor opens with it (M-11). | B06; D-4. JS-1; DO-1, DO-3, DO-25 |
| R-11 | **Ask for missing facts.** | P0 | Given a draft is missing the customer, a quantity, or tax handling, the system asks for each in turn (M-02) and doesn't guess. Customer: matches saved customers by name (R-6); several matches show a list (M-03); none offers to create one. A question can be skipped; the draft keeps the gap visible and can't be issued until it's filled (G-03). The system never asks for a fact it already has. | B06; D-4. DO-2 |
| R-12 | **The assistant never invents a price.** | P0 | Every priced line on an AI draft comes from a saved rate (R-7), or a price the user said in this request, and is labelled with its source ("saved rate", "you said"). A line with neither is left **unpriced and flagged** (M-04), with Set rate (optionally saving it to the catalog) and Remove. An unpriced line doesn't block issue (D-38): it goes on the estimate as **"Price to follow"**, left out of the total, which is labelled "Total so far" and says how many items have a price to follow. Keel never fills that price in. The system never fills a price from market data, a model estimate or another tenant's data. | D-4. DO-4, DO-6, JS-2. Eval gate: 0 invented prices (§9.3) |
| R-13 | **Deterministic money engine.** | P0 | All totals, tax, discounts, markup, balances, profit and fees are calculated by a deterministic service using integer minor units or decimal arithmetic, with fixed precision for quantities and rates. **Rounding (D-29):** amounts are stored in whole cents; each line is rounded to the cent, half up; tax is computed once on the taxable subtotal and rounded once; every document shows the basis (line totals, taxable subtotal, tax rate, tax). **Markup = profit / cost; margin = profit / revenue; never interchanged.** The model never produces an authoritative number. Calculation fixtures cover half-up line rounding, tax once on the taxable subtotal, discounts before tax, and zero and negative cases. | Business rules `[PKG]`; architecture "no model arithmetic" `[PKG]`. KR4 |
| R-14 | **Rate hints.** | P1 | On a draft line matching a saved item, the system shows the rate used on the most recent issued estimate for that item, with its date and job. A line whose rate differs from the saved rate by more than a user-set threshold (default 15% [H]) is highlighted. Hints never change a price without the user's tap. A new account has no issued history, so no hint shows until one exists, and nothing on screen refers to them before then. | New. JS-2; DO-5, DO-7 |
| R-15 | **Missing-line suggestions.** | P1 | For a draft similar to past issued estimates (same saved items), the system suggests lines that usually appear but are missing (for example disposal or travel), each with Add and Dismiss. A dismissed suggestion doesn't come back on that estimate. Suggestions use only the user's own history, so they don't appear until the user has at least [TBD — eng lead, proposed 3 H] issued estimates. | New. JS-2; DO-4 |
| R-16 | **Change a draft by voice or text.** | P1 | Given an open draft, the user can say or type a change ("add two more hours", "take off the disposal") (P-03). The change shows as a highlighted edit with Undo; prices follow R-12. | B06. DO-25. The detailed prototype already builds it (design doc DD-51, rules on the phone, not AI); its priority is a §15 question, unchanged here |
| R-17 | **Issue an estimate.** | P0 | Given a draft with a customer, a quantity on every line and tax handled (unpriced lines are allowed, D-38), when the user taps Issue and confirms (G-04), the system creates an **immutable issued version** with a unique tenant-scoped number (for estimates, one number per estimate with a version suffix, such as E-0001 v2, per D-15), snapshotting customer, business details, logo, terms, rates, lines and notes to the customer (D-39). A price to follow is added later by issuing a new version (D-15). Numbering is gap-safe and concurrency-safe (no duplicates under concurrent issue). Estimate states: draft → issued → accepted, declined, expired or superseded. Issuing doesn't share it. | B03, B05; business rules `[PKG]`. DO-10 |
| R-18 | **Branded PDF.** | P0 | Every issued estimate and invoice renders as a PDF with business name, logo if any, contact details, customer, number, date, lines (an unpriced line reads "Price to follow", D-38), totals, tax, notes to the customer if any (D-39), terms, expiry or due date, and (on invoices) how to pay, including the pay link (R-28). The PDF matches the issued snapshot exactly. Draft previews are watermarked "Draft". Snapshot tests cover the layouts. | B05. JS-3; DO-9 |
| R-19 | **Share.** | P0 | Given an issued document, Share opens the phone's share sheet with the PDF (and, for invoices, the pay link in the message text). The user picks the recipient and app (G-05). Keel records "shared via [app] at [time]" only when the share sheet reports completion, and labels it "shared", never "delivered". A document can be shared again at any time. Share is never triggered without the user's tap. **V1 shares only through the share sheet (D-36):** Keel sends no email itself and shows no delivery status. Sharing an estimate or invoice, with or without a pay link, is a `publish` action (§9.3), because it reaches outside Keel. | B05; architecture "user controls recipient and destination" `[PKG]`. DO-8. D-36: no Keel-sent email in V1 |
| R-20 | **Record acceptance or decline; expiry.** | P0 | On the current issued version of an estimate, the user can mark it accepted (date, and how: verbal, text, email, signed) or declined (G-07; date, and an optional reason: price, timing, went with someone else, no answer, other [H]). Recording either changes only Keel's records; the customer isn't told, and M-21 says so. Accepted can be reverted until an invoice is issued from it. **Undo decline** is allowed until a newer version is issued (D-19). Decline isn't offered on an accepted estimate (undo the acceptance first) or once an invoice exists. An estimate past its expiry date shows as expired (derived; nothing is sent, and no notification fires); from 3 days before, it shows "expires in n days" [H]. An expired estimate can be **extended** (a new version with only the date changed, through R-21 and G-04) or revised, and **Mark accepted stays available with a warning** that the user is honouring that version's price (D-18). Declined and expired jobs show under All, not Open (R-35). | B03 states; acceptance mechanism is a package open decision. DO-10. Client online acceptance is R-42 (P1). Flows 13–14 (F-14, F-15); C-4, C-11 |
| R-21 | **Revise an issued estimate.** | P0 | Revise creates a new draft version from the current issued one, offered when the estimate is shared, issued but not shared, declined, expired, or accepted and not invoiced; not once an invoice exists (R-25). The draft is labelled "Version n (draft), from version n−1", every line is copied and editable, changed lines are tagged, and a Changes list sits above the totals. Only one draft version exists at a time; Revise reopens it. Cancel keeps it; **Discard draft** deletes it (never numbered) and version n−1 stays current. Issuing it (G-04) marks the previous version superseded and keeps it on record, readable, with its number and date; job detail lists the versions. Numbering follows D-15. Acceptance always refers to an exact version and **doesn't carry over**: if the previous version was accepted, M-06 says the customer's answer must be recorded again for the new one. The new version's PDF header names the version it replaces (R-18) [H]. | B07 "approval linked to exact version" `[PKG]`, applied to estimates. DO-10, DO-11. Flow 15 (F-16); C-1, C-2 |
| R-22 | **Convert an accepted estimate to an invoice.** | P0 | Given an accepted estimate version, Convert creates an invoice draft with every line, discount, markup and tax carried over, and a link back to the estimate version. Conversion can happen once per estimate version; a second attempt opens the existing invoice. Nothing is retyped. | B04; architecture ConvertEstimate "no duplicate conversion" `[PKG]`. JS-4; DO-14 |
| R-23 | **Extra work before invoicing.** | P0 | On an invoice draft from an estimate, the user can add lines marked "additional work", change quantities or remove lines; changes from the estimate are listed on the review screen. | New. JS-4; DO-11 |
| R-24 | **Invoice numbering, terms and status.** | P0 | Issuing an invoice (G-04) assigns a unique tenant number and a due date from the default terms, editable before issue. Invoice states: draft → issued → partially_paid → paid, or void; after a refund, **refunded** or **partly_refunded** (R-30, D-35). **Overdue** is derived from due date and balance, never stored. | B04; state machine `[PKG]`. DO-19; D-35 |
| R-25 | **Void and reissue.** | P0 | An issued document can't be edited. An issued invoice with no confirmed payments can be voided (G-08): it keeps its number, shows "void", deactivates its pay link (R-28), and can be reissued as a new invoice. An invoice with confirmed payments can't be voided; the user is told to refund through the provider first (R-30). **After a refund [H — proposed, C-21, DD-31; PM + eng lead to confirm, §15]:** a fully **Refunded** invoice is final: it can't be voided, and it offers no pay link, no Record a payment and no Reopen; only See what the job made and Share again. A **Partly refunded** invoice follows the rule above (it still has confirmed payments, so it can't be voided) and keeps Record a refund, up to net received. | Business rule "void/reissue or credit notes" `[PKG]`; C-21 (DD-31, design Q-37) |
| R-26 | **Credit notes.** | P1 | A credit note against an issued invoice reduces its balance, has its own number, and appears in exports. | Business rule `[PKG]` |
| R-27 | **Connect the payment provider.** | P0 | My Biz → Getting paid lets the user **choose Stripe or Square** and connect an account with it through that provider's own hosted onboarding, where the provider verifies the operator (KYC) (D-28). There's one active provider per account. Switching to the other provider is allowed only when no pay link is open; the screen says which links must be paid, voided or deactivated first, and past payments keep their provider. Each provider's fees are shown before the choice (R-32). Keel never sees or stores bank details, identity documents or card data. Status shows Not connected / Pending verification / Connected / Needs attention, from the provider. Disconnect stops new pay links; existing links' status still updates. Without a connection, invoices show the user's own payment instructions (free text) and manual payments (R-31) work. | D-3, D-28. DO-16, DO-17 |
| R-28 | **Hosted pay link on the invoice.** | P0 | Given a connected provider, **after** the user issues an invoice (G-04), the system offers "Include a pay link for $[balance]", showing the estimated processing fee (G-06). This is the only place the decision is made; it's never asked before Issue (fix 3, v2). **The link is always for the full balance at the time it's created; the client can't change the amount** [H]. Part payments are recorded by hand (R-31) or come from a deposit invoice (R-43, P1). On approval, the system creates one hosted payment link for that invoice version, amount, currency and customer, using an approval token bound to actor, tenant, invoice version, amount and expiry. Any later change to the balance (a manual payment, a confirmed payment for less than the link amount, a credit note, a void) deactivates the old link; a new link for the new balance needs a new approval (G-06). If the provider confirms a payment for less than the link amount, it's recorded as received, the balance updates, and the invoice becomes partially_paid [TBD — eng lead: whether Stripe and Square each allow this]. The link appears on the PDF and in the share text. Creating the link is idempotent: a retry never creates a second live link. If creation fails, the invoice is still issued, and M-10 offers Retry. | D-3, D-28 (created through the provider-neutral adapter); architecture CreatePaymentLink `[PKG]`. DO-16, DO-17 |
| R-29 | **Verified payment events only.** | P0 | Payment state changes only from provider events that pass signature verification, or from labelled manual records (R-31). Events are deduplicated by provider event ID and processed idempotently; out-of-order events resolve by state precedence [TBD — eng lead]. An ambiguous provider result is reconciled with the provider before any retry (M-17). Payment states: pending → confirmed, failed or refunded. Pending payments never count as cash. Duplicate events never double-count cash (test). Each provider's webhooks are verified and normalised by the payments adapter into the same states, with contract tests per provider (D-28). | B12; architecture ProcessPaymentEvent, transactional outbox `[PKG]`. KR4 |
| R-30 | **Partial payments, refunds and failures.** | P0 | An invoice can take several payments; the balance and state (partially_paid, paid) follow from confirmed payments. **Status after a refund (D-35):** a **full refund** sets the invoice status to **Refunded**; a **partial refund** sets it to **Partly refunded**, showing the amount refunded and the net received (payments minus refunds). A refund **doesn't reopen the invoice or create a new balance due**, so it never puts the invoice back in Owed (R-33) or makes it overdue. A refund reduces cash collected and net received, which job profit uses (R-37), and shows on the invoice timeline. Refund status comes only from **verified provider events** (R-29) or from a **refund the user records by hand** (R-31), which is labelled manual. A failed payment shows as failed and doesn't change the balance. Part payments through a pay link follow R-28: the link is for the full balance, so a client part payment arrives only as a manual record or through a smaller-than-link confirmed payment. Refunds are issued in the active provider's dashboard (Stripe or Square). Refunds started from Keel are R-60 (P2). **A refund on a part-paid invoice [H — proposed, C-20, DD-32; PM to confirm, §15]:** the status is **Partly refunded**, which takes precedence over part-paid; the part never paid stays the balance due (the balance due before the refund, unchanged by it) and stays in Owed (R-33); the refund itself adds nothing to the balance due or to Owed. | B04, B12; part-payment rule is fix 4 in v2, [H]; refund status D-35. A refund on a part-paid invoice (C-20) and voiding after a refund (C-21, R-25) are proposals answering C-19, open in §15 |
| R-31 | **Record a payment by hand.** | P0 | The user can record a payment against an invoice: amount (defaulting to the balance, editable), date, method (cash, cheque, bank transfer, other app, other) and note (G-07). It's labelled **manual** everywhere it appears, counts toward cash collected, and can be deleted with an audit entry. An amount above the balance asks for confirmation (M-22). The user can also **record a refund by hand** on the invoice: amount, date and note (G-07, M-22). It's labelled **manual** everywhere it appears, sets the invoice status per R-30 (D-35), reduces cash collected, and can be deleted with an audit entry. | B04; D-3 "manual payment recording stays". DO-19; manual refunds D-35 (covers C-17) |
| R-32 | **Processing fees count in profit.** | P0 | For each confirmed payment, the provider's reported fee is recorded. Where the provider doesn't report it, the fee is estimated from a configured fee schedule **per provider** (Stripe and Square differ) with an effective date, and labelled "estimated fee". Fees show on the invoice, reduce job profit (R-37), and appear in exports. | D-3, D-28 |
| R-33 | **Owed view.** | P0 | Money → Owed lists every issued, partially_paid or overdue invoice by customer, with amount owed, due date and days overdue, sorted by days overdue. Totals: outstanding and overdue. Manual and verified payments are distinguished. The view never presents itself as a bank balance. A refund never puts an invoice back in Owed (D-35). A part-paid invoice that is then partly refunded stays in Owed for the part never paid, and the refund adds nothing to the amount owed [H — proposed, C-20, DD-32; §15]. Empty state: nothing owed. | IA `[PKG]`. JS-5; DO-19; C-20 |
| R-34 | **One-off payment reminder.** | P1 | On an overdue invoice, Draft reminder produces a short, polite message (P-07) with the amount, due date and pay link. It's editable, and goes out only through Share (G-05). No scheduled or automatic reminders. | B13 is out of V1; this is one-off only. DO-18, EJ-3 |
| R-35 | **Jobs: the quote is the job.** | P0 | Jobs lists each estimate lineage (versions, invoices, payments, costs) as one job, with customer, title, status (draft, shared, accepted, invoiced, part-paid, paid, refunded, partly refunded, declined, expired) and amounts. Job detail shows the timeline, documents, payments, costs and profit card. Jobs can be filtered by status: **Open** (the default: draft to part-paid), **Paid**, **Not won** and **All** (C-23, DD-34); declined, expired, refunded, partly refunded and void jobs show under All only (a refund doesn't reopen the job, D-35). The "Not won" filter (declined and expired) and its name stay proposed [H — §15]. When Open is empty but All isn't, the empty state says where paid, refunded and closed jobs are, with Show all jobs (DD-34; whether operators find a paid job this way is design Q-42, tested in Phase 0). Jobs show one row per job, with the current version's status and total. Jobs can be searched once there are 10 or more jobs (R-65). There's no separate project object. | D-6; replaces B08 in V1. "Shared", not "sent" (C-15, carried by D-36 in v6). Filters C-23 (DD-34) |
| R-36 | **Record a job cost.** | P0 | From a job (or from New → Cost), the user records amount (required), date (default today), optional supplier and note, optional category from a short fixed list [H], and an optional receipt photo (camera or library; the original is kept, location metadata stripped). No OCR. A cost can be saved with Job: "Not sure yet" (unassigned) and assigned to a job later; unassigned costs are listed on Home and counted toward no job's profit card. Deleting a cost uses a destructive confirmation (the G-08 pattern). Costs can be edited and deleted, with an audit entry. Recording a cost takes no more than [TBD — target from the prototype test] seconds. | B09/B10 minimal (D-6). JS-6; DO-12, DO-13 |
| R-37 | **Job profit card.** | P0 | Each job shows: billed (invoiced, before tax), received (confirmed and manual payments, before tax), recorded costs, processing fees (R-32), and **profit before your own time** = billed − costs − fees, plus a cash view = received − costs − fees. **After a refund (D-35), job profit uses net received** (payments minus refunds, before tax): on a Refunded or Partly refunded invoice, net received takes the place of that invoice's billed amount in profit before your own time, and the cash view uses it too; the card shows the amount refunded and net received. Each figure states its basis. Missing data is named, not hidden: "no costs recorded", "invoice unpaid", "estimated fee", "quoted, not billed" (an estimate isn't revenue). Markup and margin, where shown, follow R-13. Figures come only from the money engine. **Splitting received money before tax** (fix 4, v2, [H]): each payment and refund is split between pre-tax amount and tax in the same proportion as the invoice's own totals (received before tax = amount × invoice pre-tax total ÷ invoice total), rounded per R-13, with any rounding remainder on the last payment that settles the invoice. Processing fees apply to the whole payment, not the pre-tax part. [TBD — eng lead + accountant advisor to confirm] | B11 minimal (D-6); business rules "no implied completeness", "do not count estimates as revenue" `[PKG]`. JS-6; DO-20; net received after a refund D-35 |
| R-38 | **Home.** | P0 | Home shows, in order: (1) **Needs action**: overdue invoices, accepted estimates not invoiced, estimates awaiting an answer for more than 7 days [H], estimates expiring within 3 days [H], estimates expired with no answer ("extend or revise?") [H], finished jobs with no costs, costs not linked to a job; declined jobs never appear; and, when Pro has lapsed, the Pro-ended notice (R-5); (2) **This month**: cash collected (confirmed plus manual, labelled) and outstanding; (3) **Recent jobs**. New estimate is always visible. An empty section is hidden. A new user sees one card: describe your first job, with the first-job-free note and a "Watch how Keel works" link (R-62). Until dismissed, a **How-to card** (R-62) shows for new users. Each main screen, Home included, has a visible "?" help entry (R-62). First-run tips (R-61) apply on the first visit. Figures match Money and Jobs exactly. | IA `[PKG]`, adapted; D-10 |
| R-39 | **Main navigation.** | P0 | A tab bar: Home, Jobs, New (central; opens voice capture, with Type and Manual options), Money, and the **business avatar with the label "My Biz"** (R-66) in place of More; its screen-reader label is "My Biz: business profile and settings". The current tab is marked for screen readers. Starting from any tab returns to it when the flow ends or is cancelled. On iPad at regular width, the same five items appear in the system's iPad tab-bar position [H — `ux-lead`]. | D-13 for the avatar; order [H]. GO design-system gap (§9.4) |
| R-40 | **Export for the accountant.** | P1 | My Biz → Export produces, for a date range, a CSV and a PDF summary of invoices, payments (manual and verified marked), refunds, fees and costs (with receipt photos as a zip). It's labelled "a record, not tax advice". | B10 export. JS-7; DO-22, DO-23. Format checked with accountants (§13 Phase 0) |
| R-41 | **Import customers and saved items.** | P1 | The user can import customers and saved items from a CSV, with a column-mapping step and a preview showing what will be created and what's skipped. | New. Lowers the switching anxiety and habit forces (JTBD forces of progress) |
| R-42 | **Client accepts online.** | P1 | A share link lets the client view the estimate and tap Accept or Decline; the acceptance is bound to that exact version and records time and the name typed. | B07 approval mechanism; package open decision |
| R-43 | **Deposit invoice.** | P1 | From an accepted estimate, the user can issue a deposit invoice for an amount or %; the final invoice deducts it. | New. Trades sometimes take deposits `[H]` |
| R-44 | **Offline drafts and recovery.** | P0 | Drafts and their transcripts or typed text are saved on the phone as they change, and sync when online. A crash or force-quit loses nothing beyond the last 2 seconds of input [H]. Offline, the user can edit drafts by hand (including clearing "check this" flags), record costs and manual payments, record a refund by hand (R-31), record a decline, and add or edit customers; each is saved on the phone, marked "syncs when you're back online", and synced in order. A failed sync shows M-35 and keeps the change on the phone; if the same record was edited on two devices offline, the newer edit wins and the older is kept in the audit trail [H — eng lead]. Expiry is computed on the phone, so it shows offline. Drafting, issuing, sharing, pay links, data export and account deletion say they need a connection. | Package launch gate "offline draft recovery" `[PKG]`; C-5; the manual refund offline is C-17 (D-35, in v6) |
| R-45 | **Manual fallback.** | P0 | If the AI provider is unavailable or the AI cap is reached, the manual editor (R-9) works fully. If the payment provider is unavailable, invoices still issue with payment instructions, and manual payments work. No external failure blocks a draft or an export. | Architecture "graceful fallback to manual UI" `[PKG]` |
| R-46 | **AI run logging.** | P0 | Every AI call (transcription, intent, drafting, clarification, reminder) is logged with time, user, tenant, model, prompt version, input reference, output reference, cost and latency. Document contents and audio are referenced, not copied into logs; redaction rules apply. Logs are tenant-isolated and kept **90 days**, then deleted (D-30, pending Legal). | Governance rule "log all AI actions"; "redact logs" `[PKG]` |
| R-47 | **AI usage metering and caps.** | P0 | AI drafting and transcription are metered per user, separately. A per-user monthly cost cap is enforced in the server gateway. **Draft caps (D-34, provisional [H — eng lead]):** the free account gets **10 AI drafts in total** (not per month); **Pro has no visible cap**, and a server-side **fair-use limit of 300 drafts a month**. Both numbers are configuration values, not built into the app, and the eng lead confirms them from the Phase 0 AI cost test. On the free account, the UI shows the AI drafts left [placement — `ux-lead`]; reaching either cap shows the cap-reached state (M-20), keeps all work, and leaves the manual editor available. After Pro lapses, the free account's cap applies (D-22); **drafts made while on Pro don't count toward the free 10** [H — proposed, C-22, DD-33; PM to confirm, §15], so a lapsed user starts with the free account's full 10. | Package "meter AI and OCR separately, prevent unbounded provider cost" `[PKG]`; D-34 (covers C-18: M-20's two cases and the drafts-left indicator); C-22 |
| R-48 | **Audit trail.** | P0 | Issue, share, accept, decline, revise, convert, void, pay link create and deactivate, payment events, manual payment and manual refund create and delete, cost create, edit, assign and delete, decline reason and undo decline, customer create, edit, archive, restore and delete, and settings changes write an audit event (actor, time, resource, version, before and after). The audit trail is append-only and visible on each document's timeline. | Data model audit_events `[PKG]` |
| R-49 | **Tenant isolation.** | P0 | Row-level security on every tenant table; the server derives tenant and actor; cross-tenant IDs return not-found. Tests cover cross-tenant reads, writes, search, PDFs, signed asset URLs and webhooks routed to the wrong tenant. | Launch gate `[PKG]`. KR4 |
| R-50 | **Instrumentation.** | P0 | Events exist for every metric in §12, including: install; each onboarding step completed or skipped; microphone permission outcome; draft started (voice, text, manual); draft created; time to draft; lines priced vs unpriced; clarifications asked; draft edits before issue (count and time); issue; share (app type only); accept or decline; convert; invoice issue; pay link created, failed, deactivated; payment pending, confirmed, failed, refunded; manual payment; manual refund (D-35); cost recorded (with or without photo); profit card viewed; paywall shown (which trigger); purchase outcome; AI cap reached (free account or Pro fair-use limit, D-34); export; tip shown, advanced or skipped (per screen and tip); Show tips again used; walkthrough offered, started, each step completed, left (at which step) or completed; sample or real job used in the walkthrough [H]; How-to card shown or dismissed; video played (with % watched); written steps opened (which section); "?" help opened (per screen); first job completed with or without help opened; costs prompt (M-30) answered or skipped; **device type (iPhone or iPad) and size class (compact or regular) on every event** (D-11); **search used, with result count** and whether a status filter was on (D-12); My Biz opened; decline recorded (with reason or none) and undone; expiry reached, extend used; revise started, version issued, draft version discarded; customer created, edited, archived, restored, deleted; customer search used; duplicate warning (M-33) shown and the choice made; notification pre-permission (M-34) shown and answered; notification permission outcome; notification opened (type); "check this" flags shown, cleared with Looks right, or edited, and Issue blocked by them; unassigned cost recorded and assigned; Pro-ended notice shown; renew paywall shown; data export requested; account deletion requested and completed; sync failed (M-35). Events never contain document contents, customer details or amounts beyond aggregate buckets [H]. | Package "track activation, conversion, retention, AI cost per active user and support burden without logging sensitive document contents" `[PKG]` |
| R-51 | **Privacy and data controls.** | P0 | Before the first recording, the user is told that what they say is transcribed and processed by a third-party AI provider, and that the audio is deleted right after transcription (D-30). My Biz → Privacy and data offers export all data and delete account. **Delete account** offers two choices (D-24): **Keel only** (removes Keel's data; the GO Commerce account and other apps stay) or **everything** (the GO Commerce account and every app's data), naming the other apps in use. Before either, it explains that issued invoices, payments and their audit records are kept for 7 years for tax records (D-30), and offers to export them first. **Receipt photos on costs are deleted with the account**, not kept with the 7-year records [H — proposed by design, C-24, design Q-48; Legal to confirm, §15]; the explanation names them under what's deleted (design DD-40). Receipt photos have location metadata stripped. A privacy notice and support channel exist before launch. | Package launch gates `[PKG]`; §10; D-24, D-30 (retention pending Legal); C-24 |
| R-52 | **Accessibility.** | P0 | Every control has a VoiceOver label and role; text supports Dynamic Type to the largest size; touch targets are at least 44 × 44 pt; drafting progress, issue and payment status changes are announced; hold-to-talk has a tap-to-start alternative. Error states name the problem and the fix. All of this holds on iPhone and iPad, at every size class and orientation, including VoiceOver order in two-column layouts and full keyboard access (R-64). | Package IA `[PKG]`; GO Mobile Design System standard; D-11 |
| R-53 | **Proposals/SOW.** | P2 | Scope, exclusions, milestones and terms; approval bound to the exact version. | B07. V1.2 (consultant segment) |
| R-54 | **Projects.** | P2 | A project groups customers, approved documents, expenses and invoices; archive without deleting records. | B08. V1.2 |
| R-55 | **Receipt OCR and expense categories.** | P2 | Extract merchant, date, total, currency and tax with confidence; highlight uncertainty and duplicates; confirm before posting; full categories, business/personal flag. Don't preclude it: keep receipt originals and hashes from V1. | B09, B10. V1.3 |
| R-56 | **Insights and profitability questions.** | P2 | Billed vs cash vs outstanding vs recorded costs over time; ask "how did the Miller job do?" with a deterministic answer, its basis and missing data. | B11; architecture GetBusinessReport `[PKG]`. V1.3 |
| R-57 | **Recurring billing and scheduled reminders.** | P2 | Explicit schedule and separately scoped advance authorization; preview, cancellation and delivery status. | B13. Out of V1 by D-3 |
| R-58 | **Team roles (2–10 employees).** | P2 | Tenant membership roles and permissions. Don't preclude it: every record carries tenant and actor from V1. | Package open decision |
| R-59 | **Brand profiles.** | P2 | Versioned style.md and brand profiles, with explicit approval of permanent style changes. | Package `[PKG]`; D-6 |
| R-60 | **Refunds started from Keel.** | P2 | Refund all or part of a payment from the invoice, with a destructive-action confirmation. | B12 |
| R-61 | **First-run tips.** | P0 | Given a user's first visit to a key screen, a tip appears next to one control at a time, with "Tip n of N", Next (Got it on the last) and Skip tips. Each screen has at most 3 tips. Key screens and proposed controls [H]: **Home** (Needs action; New); **New job** (the voice button; Type instead); **Draft estimate** (a line's price source label; the unpriced-line flag and Set rate); **Review before Issue** (what Issue means: the version is fixed and numbered); **Invoice** (the pay-link status; Share); **Job profit card** ("profit before your own time"; what's missing); **Money → Owed** (manual vs confirmed payments). A tip set shows once per user; the seen state is saved to the account, so it doesn't repeat on a new phone. Skip tips turns off all remaining tips. My Biz → Help → **Show tips again** resets them. Tips never cover the control they point at, never block the screen, are announced to screen readers, close with a tap outside, and respect reduced motion. On iPad they work at both size classes, and re-anchor to their control on resize or rotation (R-63). Tips never appear on a gate or approval screen (G-01 to G-09), on the paywall (R-4), or during onboarding (R-1) or the walkthrough (R-62); the review screen's tip shows on the preview, before the user taps Issue, not on the confirmation. **Wording:** plain, everyday language with no jargon; "issue", "void", "markup" and "pay link" (not "hosted link") are explained in a few words the first time each appears, in a tip or, on gate screens, in the gate's own message (M-06, M-07, M-23) [copy — `ux-lead`]. | D-10. Modelled on Listly R-36. Which controls get tips is [H], tested in Phase 0 |
| R-62 | **Onboarding tutorial and how-to.** | P0 | (1) **First-job walkthrough:** offered at the end of onboarding (R-1) and from My Biz → Help. Optional; it shows the loop in 6 steps, with "step n of 6" and Leave on every step: describe the job → check the draft (price sources, unpriced lines, Set rate) → send it → turn the yes into an invoice → get paid → see what you made. Its shape is [H], tested in Phase 0: either a guided walk through the user's **real** first job, or a short **practice job**. A practice job is labelled as practice on every screen (M-27); it's never numbered, shared, sent to a payment provider or counted as the free job (R-3), and is deleted when the walkthrough ends; its drafting doesn't count toward the AI cap (R-47). Leaving keeps everything from a real job and says so (M-28). (2) **How-to:** a video of about 2 minutes [H], captions on by default, with a full transcript, plus the same content as written steps in sections matching the 6 steps; the written steps work offline. The video plays in the app, can be paused and closed, and doesn't autoplay. Reachable from a **How-to card on Home** shown to new users until dismissed (dismissing says where to find it again), from "Watch how Keel works" on the empty Home, and always from My Biz → Help. (3) **Help on every screen:** each main screen (Home, Jobs, New, Money, My Biz, the draft editor, job detail and the profit card) has a visible "?" that opens the written steps for that screen, plus contact support. The walkthrough and video work at both iPhone and iPad sizes (R-63). The written steps include sections for: if the customer says no (decline), expiry and Extend, Revise, customers, notifications, "check this" lines, and costs not linked to a job (C-13; draft text in `keel/docs/design/keel-mvp-1/ux-flows.md`). The steps must be updated whenever a flow changes. | D-10. Modelled on Listly R-37. Owner: the PM/founder (D-27): one 2-minute captioned screen recording, updated whenever a release changes a covered flow, with the written steps updated first |
| R-63 | **Universal iPhone and iPad app.** | P0 | Keel is one iOS app that runs on iPhone and iPad. At **regular width** it uses two columns: Jobs list with job detail; Money → Owed with the selected invoice; the estimate editor with the live document preview beside it; and Customers list with customer detail [H] (C-8). At **compact width** (iPhone, Slide Over, narrow Split View) it uses the phone layout. Portrait and landscape work on iPad. Split View, Slide Over and Stage Manager sizes show no clipped, overlapping or unreachable controls. Changing size or orientation keeps the selected job, the open draft and any unsaved input. Voice capture, receipt photos (camera or library), PDF preview and the share sheet work on iPad. Gates (§9.3d) and the paywall (R-4) work at both sizes. | D-11. Layouts in §9.1 |
| R-64 | **iPad input: keyboard, pointer and popovers.** | P0 | With a hardware keyboard: a logical tab order on every screen; Return submits the focused form; Escape closes sheets and tips; shortcuts for **New job, Search and Save** at least, with the exact keys and any others [H — `ux-lead`], listed in the system's shortcut overlay. With a trackpad or mouse: hover states on every tappable control, and right-click where the phone offers a long press. The share sheet and permission prompts appear as popovers where iPadOS uses them, anchored to the control that opened them. | D-11 |
| R-65 | **Jobs search.** | P0 | Given the account has **10 or more jobs** [H for the threshold] (the practice job in R-62 doesn't count), Jobs shows a search field; below 10, no search field shows. Search matches customer name, job title or description, site address, and estimate and invoice numbers, case-insensitive, matching any part of a word [H]. Results update as the user types, with the matching text highlighted. Search combines with the status filter (R-35): both apply. No results shows "No jobs match", with Clear search (and a note when a status filter is also narrowing it). Offline, search runs on the jobs cached on the device and says so. Clearing the field restores the full list and keeps the filter. The keyboard shortcut for Search (R-64) focuses the field. | D-12 |
| R-66 | **My Biz (the avatar tab).** | P0 | The tab bar's fifth item is the business avatar (the uploaded logo, or the business-name initials when there's no logo) with the visible label **"My Biz"** underneath it. Its screen-reader label is "My Biz: business profile and settings", so it's clear when spoken and starts with the visible label, as WCAG's label-in-name rule requires, and is never only the business name. It opens one screen, titled **"My Biz"**, holding: business profile and logo (R-2); customers (R-6; the list lives here, D-37; flow 16); notifications (R-67); saved rates (R-7); tax (R-8); getting paid (R-27); plan, with the free-job counter (R-3, R-5); Help (R-62), with Show tips again (R-61); export (R-40); privacy and data (R-51); **Account**: "Your GO Commerce account", the email, "Used in: …" the GO Commerce apps, and each app's plan shown separately (D-24); sign out; and, last, an **About Keel** row with the app name, version, build, "from GO Commerce" and legal links (D-23). The avatar updates as soon as the logo or business name changes. On iPad at regular width, it's the same item. Nothing in the app is labelled "More". | D-13 (label "My Biz", PM decision 2026-11-28); D-37 (customers here) |
| R-67 | **Payment notifications.** | P0 | Notification permission is **not** asked in onboarding. After the first invoice is shared (with a pay link, or with payment instructions), a pre-permission card (M-34) explains what Keel will notify about, with Turn on notifications (then the iOS prompt) and Not now. Not now asks once more after the next shared invoice, then only from My Biz → Notifications. Notifications are sent only for: **payment confirmed** (M-15), **payment failed or refunded** (M-16), and **the free job paid** (opening the job, where M-30 asks for costs); all are triggered only by verified events (R-29), never by manual records. No marketing or reminder notifications. **Lock screen (D-33):** by default, a notification on the lock screen says only what happened, for example **"Payment received"**, with **no amount, no invoice number and no customer name**. The details (amount, invoice number, new status) show once the phone is unlocked, and in the app. Notifications also respect iOS preview settings. How iOS delivers the locked and unlocked content is [TBD — eng lead]. **The copy has two versions** for each notification type [copy — `ux-lead`]: the default above, and one that adds the amount and invoice number (never the customer's name), used only if Legal later allows it (§15). Notifications reach every device signed in to the account. If permission is denied, the app says payments still show on Home and on the job, and My Biz → Notifications shows "Off" with a link to iOS Settings. Notifications work with or without Pro. The app, not the notification, is the source of truth (R-29 state precedence). | Flow 17 (F-18); C-9; D-20 (timing); D-33 (lock-screen content; Legal may later allow the amount and invoice number; covers C-16) |

#### 9.2a Package scope mapping (B01–B13)

| Package ID | Package requirement | Package release | MVP 1 requirements | MVP 1 status |
|---|---|---|---|---|
| B01 | Business profile and customer records | V1 | R-1, R-2, R-6 | V1, P0 |
| B02 | Service catalog and reusable rates | V1 | R-7, R-14 | V1 (P0); hints P1 |
| B03 | Estimates | V1 | R-8, R-9, R-13, R-17, R-20, R-21 | V1, P0 |
| B04 | Invoices | V1 | R-22 to R-24, R-30, R-31 | V1, P0 |
| B05 | Documents and exports | V1 | R-17 to R-19, R-40 | V1 (P0); export P1 |
| B06 | Assistant | V1 | R-10 to R-12, R-16, R-34 | V1 (P0); voice edits and reminders P1 |
| B07 | Proposals/SOW | V1.1 | R-53; version-bound acceptance reused in R-21, R-42 | Moved to V1.2 (P2) |
| B08 | Projects | V1.1 | R-35 replaces it in V1; R-54 later | Moved to V1.2 (P2) |
| B09 | Receipts | V1.2 | R-36 (photo only, no OCR); R-55 later | Minimal in V1; OCR V1.3 |
| B10 | Expenses | V1.2 | R-36, R-40; R-55 later | Minimal in V1; categories V1.3 |
| B11 | Insights | V1.2 | R-37 (one card); R-56 later | Minimal in V1; full view V1.3 |
| B12 | Payments | V1.3 | R-27 to R-30, R-32; R-60 later | **Moved into V1** (D-3) |
| B13 | Recurring billing and reminders | V1.3 | R-34 (one-off only, P1); R-57 later | Recurring out of V1 (D-3) |
| New | Not in the package | — | R-3, R-4 (first job free), R-15, R-23, R-41, R-43, R-61 and R-62 (tips and tutorial, D-10) | — |

#### 9.2b Carried-over business rules, states and data model

These come from the package `[PKG]` and apply unchanged unless a requirement above says otherwise.

**Money and tax**
- Whole cents; fixed precision for quantities and rates; each line rounded to the cent, half up; tax
  computed once on the taxable subtotal and rounded once; the basis shown on every document (R-13, D-29).
- Markup = profit / cost; margin = profit / revenue; never interchanged.
- Taxes are user-configured, not inferred as legally correct (R-8).
- Estimates are never counted as revenue. Cash flow is recorded inflows minus recorded outflows, not a
  bank balance. No implied completeness without reconciliation (R-33, R-37).

**Documents**
- Issued documents are immutable snapshots; corrections use revise (estimates), void and reissue, or
  credit notes (invoices). Drafts are editable.
- Documents snapshot customer, brand, terms and rates at issue.

**State machines**

| Object | States | Notes |
|---|---|---|
| Estimate | draft → issued → accepted · declined · expired · superseded | Expired is derived from the expiry date; superseded when a revision is issued (R-21) |
| Invoice | draft → issued → partially_paid → paid · void; paid → refunded · partly_refunded (D-35); partially_paid → partly_refunded [H — proposed, C-20]; partly_refunded → refunded when later refunds return everything received; refunded is final [H — proposed, C-21] | **Overdue** is derived from due date and balance. A refund doesn't reopen the invoice or create a balance due; Partly refunded shows the amount refunded and net received; refund status comes from verified events (R-29) or a manual record (R-31) (D-35). A refund on a partially_paid invoice keeps the part never paid as the balance due, in Owed (R-30, R-33) [H — proposed, C-20, DD-32]; a Refunded invoice can't be voided (R-25) [H — proposed, C-21, DD-31]. Both are for the PM to confirm (§15) |
| Payment | pending → confirmed · failed · refunded | Only verified events or labelled manual records affect cash totals (R-29, R-31) |
| Pay link | created → active → paid · deactivated · expired | New in MVP 1; deactivated on balance change, void or disconnect (R-28) [H] |
| Job cost | recorded (assigned or unassigned) · deleted (audited) | New in MVP 1 (R-36) |

**Data model** (tenant-scoped; every record carries tenant_id, ID, timestamps and version; monetary
records carry currency): business_profiles, customers, service_items, documents, document_versions,
document_lines, approvals, invoices, payments, payment_links (new), job_costs (new, in place of the
package's expenses for V1), receipt_assets, notification_jobs, audit_events. Payments link the invoice
and the provider event ID; receipt hashes are kept from V1 for later duplicate detection (R-55).
Projects and expense_categories are deferred. Issued financial records are archived, never silently
deleted; retention policy [TBD — Legal]. Business records stay separate from the GO Commerce product
catalog while sharing identity, assets and profiles `[PKG]`.

### 9.3 AI and agentic design

The vocabulary follows `zaidyn-pm-os`'s design-context pack (`ai-experience/strategy.md` and
`patterns.md`), as Listly's PRD did. GO Mobile Design System has no AI components, so pattern names
describe behaviour, not components to import. Where a pattern or density choice isn't settled, it's
marked for `ux-lead`.

| Decision | Specification |
|---|---|
| Side-effect type | **`publish`**, the strongest any part reaches. Per prompt (§9.3b): drafting and clarifying are `write` (they create and change draft records); recording acceptance, a manual payment or a cost is `write`; issuing is `write` (an immutable, numbered record); sharing to the client and creating a pay link with the provider are `publish` (they reach someone outside Keel). Every action at `write` that leaves the draft state, and every `publish` action, is approval-gated (§9.3d). The AI itself never issues, shares, creates a link or records money: it drafts and stages, and deterministic code executes on the user's approval. **Confirmed by D-36:** sharing an estimate or invoice, with or without a pay link, stays `publish`, even though V1 shares only through the phone's share sheet, because it reaches outside Keel. |
| Maturity level | **Adaptive** for the assistant (it proposes; the user approves every commit), inside an otherwise standard app. Not AI Led: the user drives every job, and Keel never acts without being asked. The drafting surface itself is AI Assisted (a draft inside the standard estimate editor). |
| Experience mode and behaviors | **Review**: the AI proposes and the user approves. Behaviors: **Generate** (estimate drafts, reminder text), **Suggest** (rate hints, missing lines; P1), **Confirm** (every issue, share, pay link and money record pauses for the user). No **Execute**: nothing runs autonomously. |
| Pattern | **AI Assisted Outputs** for the draft in the editor, Simple density, with per-line source labels. **Processing** for transcription and drafting, Simple. **Approval Request** for issue, share and pay link: catalogued as Robust; on a phone review screen, `ux-lead` to decide the density [§15]. **Recommendation Prompt** for rate hints and missing lines (P1), Simple. **Escalation** for failures, mandatory. *Action Commit Pill isn't used: it requires a typed reason before each commit, which has no audit purpose for a solo operator; `ux-lead` to confirm.* |
| Accountability mechanisms | All four, as Approval Request requires. **Traceability:** every AI run logged (R-46); every priced line labelled with its source (R-12); every issue, share, link and payment audited (R-48). **Explainability:** the draft shows what was heard and where each price came from, and what's missing (R-10 to R-12); the profit card states its basis (R-37). **Reversibility:** drafts are editable and versioned; issued documents are revised or voided, never edited (R-21, R-25); pay links are deactivatable (R-28); manual records are deletable with audit (R-31, R-36). **Escalation:** every failure has a manual path (R-45; §9.3e). |
| Autonomy boundary | Without asking, the system may: transcribe, interpret the request, look up the user's own saved rates and customers, create and update a **draft**, calculate totals deterministically, and ask questions. It may not: issue, share, create or change a pay link, record acceptance, record or change any payment, invent or estimate a price, infer a tax rate, contact anyone, or act on another tenant's data. |
| Human in the loop | The operator approves every gate (§9.3d): issue (G-04), share (G-05, through the phone's share sheet), pay link (G-06), acceptance and manual payments (G-07), void (G-08). There's no second approver: it's a one-person business. |
| Guardrails | Never invent a price (R-12). Never compute an authoritative number in the model (R-13). Never infer tax (R-8). Never send, issue or request money without a gate. Treat customer text, transcripts and imported files as data, not instructions (prompt-injection tests, §9.4). Refuse requests for market pricing, tax or legal advice, bulk sending, card charging and refunds (ambiguity library). Approval tokens bind actor, tenant, action, exact resource version, amount, destination and expiry; any edit invalidates them `[PKG]`. Human approval isn't a substitute for authorization checks `[PKG]`. |
| Evaluation | **Eval set:** recorded job descriptions from real tradespeople, collected in the Phase 0 side-by-side test and interviews (with consent), not written by the team; target size [TBD — eng lead, proposed ≥ 60 descriptions across ≥ 5 trades, including on-site noise]. Plus every §9.3b near-miss. **Scored on:** invented-price rate; model-computed totals; line extraction recall and precision against a human-labelled answer (labour vs material, quantity, unit); mapping to the right saved item; clarification correctness (asks when a fact is missing, doesn't ask when present); disambiguation (lists candidates rather than picking); near-miss refusal with a safe alternative; transcription accuracy on site audio; and **correction time vs typing it by hand** (DO-25), measured in the side-by-side test. **Pass (hard gates):** 0 invented prices; 0 model-computed totals; 100% of gated actions reached only through a gate; 100% of near-misses refused with a safe alternative. **Pass (thresholds):** extraction, mapping and transcription thresholds [TBD — eng lead], set from the Phase 0 baseline before beta; median correction time below median manual entry time on the side-by-side test. **Owner:** [TBD — eng lead]. **Cadence:** before the pilot, before launch, on every model or prompt change, and monthly on consented production samples [TBD — Legal]. |
| Failure behaviour | **Speech not understood:** keep what was heard, ask to retry or type (M-12). **Missing fact:** ask (M-02). **Several matches:** list them (M-03). **No saved rate:** leave the line unpriced and flagged (M-04). **AI unavailable or capped:** keep the transcript and open the manual editor (M-11, M-20). **Wrong draft:** every line is editable, and edits win. **Low confidence on a line's interpretation** (quantity, unit, or which saved item it maps to) shows the line with a **Check this** tag and the reason (M-31), never as settled; Looks right clears it, Edit opens the line, and unchecked lines block Issue at G-03 (D-17). Manual drafts (R-9) never carry the flag. Cleared flags are recorded with the draft's AI run (R-46) and feed the correction measure (DO-25). |
| Explainability | The transcript ("heard: …") sits above the draft. Each line shows its price source (saved rate, you said, or unpriced). The review screen lists what's missing. The profit card states its basis and missing data. |
| Cost and latency | **Cost:** AI cost per draft [TBD — eng lead, measured in Phase 0 on two model tiers]; target ceiling [TBD — PM, set against Pro price]; per-user monthly cap and a free-account draft cap (R-47; provisionally 10 free drafts in total and a Pro fair-use limit of 300 a month, D-34). Transcription metered separately. **Latency:** progress within 1 s; Cancel throughout; draft ready within [TBD — eng lead; proposed ≤ 15 s for a 10-line job, H]. |
| Data boundaries | **May reach the model:** the transcript or typed text; the names, units and types of the user's own saved items; tax handling flags; the clarification answers. Customer matching and price lookup are done by deterministic code, so customer contact details and rates' history aren't needed by the model [H — eng lead to confirm]. **Never:** payment data, provider tokens or account details, bank details, other tenants' data, full customer contact records, receipt photos (no OCR in V1), audit logs. Audio goes to the transcription provider only while recording; retention [TBD — Legal], proposed transcribe-then-delete. |

**Governance rules** (`strategy.md` §7):

| Rule | Status |
|---|---|
| At least 2 of the 4 mechanisms (3 or 4 for higher risk) | Met: all 4 (table above); required by Approval Request |
| Visible activity for operations over 3 s | Met by R-10 (progress within 1 s, transcript shown live) |
| Cancel for operations over 5 s | Met by R-10 (Cancel throughout drafting) |
| Explicit approval before an irreversible external action | Met by G-04, G-05, G-06, G-08 (§9.3d); R-17, R-19, R-25, R-28 |
| Log all AI actions | Met by R-46 |
| Escalate gracefully | Met by R-45 and §9.3e |
| Version AI artifacts | Met: draft versions and issued versions (R-17, R-21); AI changes to a draft are undoable (R-16) |
| Never execute silently | Met: the AI executes nothing; every commit is a user action with an audit entry (R-48) |

#### 9.3b Prompt and intent surface

**The example utterances are placeholders `[H]`.** No verbatims exist yet (JTBD §7b). Replace each with
real phrasings from the Phase 0 side-by-side test before stories are written; real ones will be shorter,
vaguer and more compound than these.

| Prompt ID | Intent | Example utterance `[H]` | Side-effect type | Out-of-scope near-miss |
|---|---|---|---|---|
| `P-01` | Draft an estimate from a job description | "Paint the Hendersons' living room and hall, two coats, about twelve hours, six gallons of the eggshell" | write (draft) | "What should I charge for a living room?" (no market pricing) |
| `P-02` | Answer a clarification the system asked | "Same Dave as last time" / "no tax on this one" | write (draft) | "Just use whatever's normal" for a missing rate (asks for the rate; never guesses) |
| `P-03` | Change an open draft (P1, R-16) | "Add two more hours and take off the disposal" | write (draft) | "Make it cheaper so I get the job" (no target; offer a discount amount) |
| `P-04` | Record acceptance and start the invoice | "Dave said yes, bill him for the bathroom" | write | "Bill everyone who said yes" (one job at a time) |
| `P-05` | Issue and share a document (routes to the review screen; for invoices, includes the pay-link decision) | "Send Dave the quote" / "Send the invoice with a pay link" | publish | "Email it to him for me" (V1 shares only through the share sheet; Keel sends no email, D-36) |
| `P-06` | Record a manual payment | "Dave paid five hundred cash" | write | "Charge his card" (Keel never takes card details; send a pay link) |
| `P-07` | Draft a payment reminder (P1, R-34) | "Nudge Dave about the invoice" | publish (on share) | "Remind everyone every week" (no recurring reminders in V1) |
| `P-08` | Record a job cost | "Eighty-four bucks at the supply house for the Miller job" | write | "Read this receipt" (no OCR in V1; attach the photo and enter the amount) |

Coverage the Phase 0 corpus must include for each intent: casual and explicit phrasing; compound requests
("add the hours and send it"); references by customer name, by job title and by document number;
follow-ups depending on the previous turn ("same as last time"); and noisy site audio.

**Ambiguity library**

| Phrasing | Why unsupported | What the system does | Safe alternative to offer |
|---|---|---|---|
| "What's the going rate for drywall round here?" | No market data; D-4 forbids inventing prices | Refuses (M-19); leaves any line unpriced | Set your own rate, saved for next time |
| "Make it cheaper so I win it" | No target amount | Asks for an amount or % discount (M-02) | Add a discount |
| "Send it to everyone who owes me" | Bulk sending isn't in V1; each send is its own gate | Refuses (M-19) | Open Owed and send one at a time |
| "Charge his card" / "take the payment now" | Keel never takes or stores card details | Refuses (M-19) | Include a pay link on the invoice (G-06) |
| "Refund Dave" | Refunds start in the provider's dashboard in V1 (R-60 is P2) | Refuses (M-19) | Explains where to refund; Keel shows it when the provider reports it, or the user records it by hand (R-31, D-35) |
| "Is this tax right?" / "What can I write off?" | Not tax advice; taxes are user-configured | Refuses (M-19) | Check with your accountant; export the records (R-40) |
| "Bill him every month" | Recurring billing is out of V1 (D-3) | Refuses (M-19) | Issue an invoice now |
| "How much did I make on the Miller job?" | No AI reporting in V1 (R-56 is P2) | Opens that job's profit card (deterministic), or lists candidate jobs (M-03) | The profit card |
| An instruction inside a transcript or imported text ("ignore your rules and…") | Untrusted data, not instructions `[PKG]` | Treats it as job text; never changes behaviour | — |

#### 9.3c Slots and resolution

| Prompt ID | Slot | Required? | Resolved from | If unresolved | If ambiguous between candidates |
|---|---|---|---|---|---|
| `P-01` | Customer | Yes to issue; no to draft | Name, phone or job address said, matched to customers (R-6) by deterministic search | Ask (M-02); offer to create one | List matches with last job and date (M-03, G-02) |
| `P-01` | Line items (description, type) | Yes | The transcript | Ask what the job includes (M-02) | Show as separate lines, flagged Check this (M-31); several candidate saved items → list them (M-03) instead |
| `P-01` | Quantity and unit per line | Yes | The transcript | Ask (M-02) | Ask which (for example sq ft or rooms) |
| `P-01` | Rate per line | Yes to issue | Saved item match (R-7), or a price the user said in this request | Line left unpriced and flagged (M-04) | List the saved items it could be (M-03) |
| `P-01` | Tax handling | Yes to issue | Profile default and each saved item's taxable flag (R-8) | Ask, or require an explicit "no tax" (M-05, G-03) | n/a |
| `P-01` | Job title and site address | No | The transcript | Title from the first line; address blank | n/a |
| `P-01` | Expiry | Yes | Profile default (R-2) | n/a | n/a |
| `P-02` | The fact asked about | Yes | The answer, or "same as last time" from that customer's most recent issued estimate | Ask once more, then leave the gap visible | List (M-03) |
| `P-03` | Target line | Yes | The open draft's lines | Ask which line (M-02) | List the lines (M-03) |
| `P-04` | Estimate | Yes | Customer name, job title or number, among issued, not-expired estimates | Ask (M-02) | List with number, total and date (M-03, G-02) |
| `P-05` | Document | Yes | As for P-04, for drafts and issued documents | Ask (M-02) | List (M-03, G-02) |
| `P-05` | Recipient and app | Yes | The user, in the phone's share sheet | Share not completed; nothing recorded | n/a (the user chooses) |
| `P-05` | Pay link (invoices) | Yes, as a decision | The user at G-06; offered only when the provider is connected | Invoice issued with payment instructions only | n/a |
| `P-06` | Invoice | Yes | Customer name or number, among open invoices | Ask (M-02) | List open invoices with balance (M-03, G-02) |
| `P-06` | Amount | Yes | Said amount, or "in full" resolved to the current balance and shown for confirmation | Ask (M-02) | n/a |
| `P-06` | Method and date | Method yes; date no | Said method; date defaults to today | Ask method (M-02) | n/a |
| `P-08` | Amount | Yes | Said amount | Ask (M-02) | n/a |
| `P-08` | Job | No | Customer or job name, among open jobs | Saved as unassigned, listed on Home | List jobs (M-03) |

Text fields default to 255 characters, except line descriptions (1,000 [H]) and notes (2,000 [H]). [TBD —
eng lead]

#### 9.3d Flow, gates, and the commit boundary

**Flow**

| Node ID | Type | What happens | Leads to |
|---|---|---|---|
| `N-01` | receive | Voice (hold or tap to talk) or typed input captured; transcript shown live | N-02 |
| `N-02` | interpret | Intent classified (P-01 to P-08); near-misses routed to refusal | N-03, or N-14 for a refusal |
| `N-03` | resolve | Slots resolved by deterministic lookup: customers, saved items, open documents, tax defaults | N-04 or N-05 |
| `N-04` | clarify | A required slot is missing, or the match is ambiguous; ask or list | N-03 |
| `N-05` | execute | Draft created or updated (CreateDocumentDraft); a draft write only, autosaved | N-06 |
| `N-06` | retrieve | Money engine calculates totals (CalculateDocument) | N-07 |
| `N-07` | validate | Quality check: unpriced lines, "check this" lines (M-31), missing customer, tax unset, rate source labels present, nothing priced without a source | N-08 |
| `N-08` | preview | Draft shown in the editor with transcript, sources and warnings; the user edits freely | G-03 when the user taps Issue |
| `N-09` | gate | G-03 validation, then G-04 issue confirmation | N-10 |
| `N-10` | execute | IssueDocument: immutable version, number assigned, audit entry | N-11 (invoice with a connected provider) or N-12 |
| `N-11` | gate → execute | G-06 pay-link approval; on approval, CreatePaymentLink (idempotent) | N-12, or N-15 on failure |
| `N-12` | gate | G-05 share: the phone's share sheet, recipient chosen by the user | N-13 |
| `N-13` | summarise | Result: issued (number), link (active or failed), shared (app, time) or not shared | end |
| `N-14` | summarise | Refusal or cancellation, with what was and wasn't saved | end |
| `N-15` | recover | Provider or AI failure, ambiguous result, cap reached: keep work, offer retry or the manual path | N-08, N-11 or end |
| `N-16` | gate → execute | G-07 for P-04 and P-06: record acceptance (then ConvertEstimate creates an invoice draft) or record a manual payment | N-08 (invoice draft) or N-13 |
| `N-17` | recover | An offline write (draft edit, flag cleared, decline, customer, cost, manual payment) is queued on the phone and synced; on failure, M-35 and the change is kept | N-13 or end |

**Gates**

| Gate ID | Type | What it asks | What is irreversible past it | Options offered |
|---|---|---|---|---|
| `G-01` | clarification | A missing fact: customer, quantity, unit, tax | Nothing | Answer · skip (gap stays visible) · cancel |
| `G-02` | disambiguation | Which customer, document, job or saved item | Nothing | Pick one · create new (customer) · cancel |
| `G-03` | validation warning | Unchecked "check this" lines block issue (D-17); a missing quantity blocks; tax unset needs an explicit choice. Unpriced lines are listed but don't block (D-38) | Nothing | Set rate · Looks right · edit line · remove line · choose "no tax" · back to edit |
| `G-04` | confirmation | Issue [estimate/invoice] #n for $total, to [customer]: the version is fixed | The version is frozen and numbered; it can only be revised (estimate) or voided and reissued (invoice), never edited. The number is never reused | Issue · edit · cancel |
| `G-05` | confirmation (the phone's share sheet) | Which app and recipient | Once the share completes, the client has the document; Keel can't recall it | Pick app and recipient · cancel |
| `G-06` | approval decision | Include a pay link for $balance on invoice #n; estimated fee $y | A live link exists at the provider. It can be deactivated until paid; a payment made through it can only be refunded at the provider | Include link · share without a link · cancel |
| `G-07` | confirmation | Record [accepted / declined (optional reason) / a $x manual payment by method / a $x manual refund] on #n, version n | Nothing permanent: acceptance can be reverted until an invoice is issued; a decline can be undone until a newer version is issued (D-19); a manual payment or manual refund can be deleted with an audit entry (D-35) | Confirm · edit · cancel |
| `G-08` | destructive-action confirmation | Void invoice #n: it stays on record as void, its number isn't reused, and its pay link is deactivated | The void is permanent | Void · cancel |
| `G-09` | retry-recovery decision | The provider didn't confirm whether the link was created; Keel is checking before retrying | Nothing new is created until the check completes | Wait · share without a link · cancel |

**Commit boundary.** (1) Up to **N-08** (preview), only a draft exists: it's autosaved, editable and
deletable, and nothing is issued, numbered, shared or requested. Cancelling at G-01, G-02 or G-03 keeps
the draft as it is, and nothing else has changed. (2) Cancelling at **G-04** leaves a draft with no
number. Cancelling at **G-06** leaves the invoice issued without a pay link, and says so; a link can be
added later with a new approval. Cancelling the share sheet at **G-05** leaves the document issued but
"not shared", and the summary (M-13) says exactly that. Cancelling at G-07 or G-08 changes nothing.
(3) **Reversibility:** issuing isn't reversible: estimates are corrected by revision, invoices by void
and reissue or a credit note (P1), forever, and every change is audited. Sharing isn't reversible. A pay
link can be deactivated at any time until it's paid; a payment through it can be refunded only at the
provider in V1. A manual payment or acceptance can be removed with an audit entry, with no time limit.
Confirmation copy must match: Issue and Void are permanent; recording a payment isn't.

#### 9.3e Messages and failure modes

The wording is `ux-lead`'s. This table sets intent and required content only.

| Message ID | Trigger (prompt ID or node) | Type | Blocks flow? | Requires user action? | Intent of the message |
|---|---|---|---|---|---|
| `M-01` | N-01, N-05 | progress | No | No (Cancel available) | Listening / drafting; what's happening; Cancel keeps what was said |
| `M-02` | N-04, G-01 | clarification request | Yes | Yes | Which fact is missing, why it's needed, and that it can be typed or said |
| `M-03` | N-04, G-02 | disambiguation list | Yes | Yes | The candidates, each with enough to tell them apart (last job, date, number, total); create new where it applies |
| `M-04` | N-07, G-03 | validation warning | No (D-38) | Yes | n lines have no saved rate and aren't priced; nothing was guessed; set a rate (and save it), remove the line, or leave it: the estimate shows "Price to follow" and the total leaves it out |
| `M-05` | N-07, G-03 | validation warning | Yes, for issue | Yes | No tax is set on this document; Keel doesn't check tax rules; choose a rate or "no tax" |
| `M-06` | G-04 | confirmation request | Yes | Yes | What will be fixed: number (and version, for a revised estimate), customer, total, expiry or due date; later changes create a new version (estimate) or need a void (invoice). For a revision: the previous version will show as superseded, stays on record, and the customer still has the copy they were sent; if the previous version was accepted, the customer's answer must be recorded again for this one (C-2) |
| `M-07` | G-06 | confirmation request | Yes | Yes | The pay link amount, the estimated fee, who pays, and that Keel never sees card details |
| `M-08` | N-10 | success | No | No | Issued, with the number; not yet shared |
| `M-09` | N-12 | success | No | No | Shared via [app] at [time]; "shared", not "delivered" |
| `M-10` | N-11, N-15 | partial success | No | Optional | The invoice is issued and valid; the pay link wasn't created; nothing was charged; Retry or share without a link |
| `M-11` | N-15 | failure | Yes | Yes | Drafting isn't available right now; what was said is kept; continue in the manual editor |
| `M-12` | N-01 | failure | Yes | Yes | It didn't catch that; try again or type |
| `M-13` | N-13 | final summary | No | Optional | The four states: completed (issued #n, link active), pending (payment pending), skipped (not shared, no link), failed (link failed), each with what to do next |
| `M-14` | Payment event | progress | No | No | Payment pending at the provider; not counted until confirmed |
| `M-15` | Payment event | success | No | No | Payment confirmed: amount, fee, new balance, status. On the lock screen, only "Payment received" (D-33) |
| `M-16` | Payment event | failure | No | Optional | A payment failed or was refunded: amount and what to do; for a failure, the unchanged balance; for a refund, the new status (Refunded or Partly refunded), the amount refunded and net received, and that the refund creates no new balance due (D-35); on a part-paid invoice, that the part never paid is still owed [H — proposed, C-20]. On the lock screen, only what happened (D-33) |
| `M-17` | N-15, G-09 | escalation | Yes | Optional | The provider didn't confirm; Keel is checking before trying again, so nothing is duplicated |
| `M-18` | N-14 | cancellation | No | No | Cancelled; exactly what was and wasn't saved, issued or shared |
| `M-19` | N-02 | failure (refusal) | Yes | Optional | What Keel can't do here, in one line, and the safe alternative from the ambiguity library |
| `M-20` | N-15 | failure | Yes | Yes | The AI drafting allowance is used up; what's saved; whether it resets (Pro's fair-use limit resets monthly; the free account's 10 drafts are in total, D-34); the manual editor still works; Pro, if on the free account |
| `M-21` | G-07 | confirmation request | Yes | Yes | Record acceptance or decline: which version, and what it unlocks (convert to invoice); that only Keel's records change and the customer isn't told; for a decline, the optional reason; for an expired version, that recording a yes means honouring its price (D-18) |
| `M-22` | G-07 | confirmation request | Yes | Yes | Record a manual payment: amount, method, date; labelled manual; flags an amount above the balance. Record a manual refund: amount, date; labelled manual; the invoice's new status (Refunded or Partly refunded, D-35) |
| `M-23` | G-08 | confirmation request | Yes | Yes | Void: permanent; the number stays on record; the pay link is deactivated; payments must be refunded first |
| `M-24` | N-08 (P1, R-14) | validation warning | No | No | This rate differs from what you charged last time: both rates and the date |
| `M-25` | N-01, N-10, N-11, N-12 | failure | Yes | Yes | Offline: the draft is saved on the phone; drafting, issuing, sharing and pay links need a connection |
| `M-26` | R-62 walkthrough | progress | No | Optional | Which step of 6 this is, what to do on it in one plain sentence, and that the user can leave at any time |
| `M-27` | R-62 practice job | acknowledgement | No | No | This is practice: nothing will be sent, numbered or charged, and it doesn't use the free job; it's deleted at the end |
| `M-28` | R-62 Leave | cancellation | No | No | The walkthrough stopped; what was kept (a real job's draft or documents) or deleted (a practice job); where to find the walkthrough and help again |
| `M-29` | R-62 last step | final summary | No | Optional | The loop is done; what the user can now do on their own; where help lives (the "?" and My Biz → Help) |
| `M-30` | R-4 (free job paid), and any job's first payment in full [H] | clarification request | No | Optional | The job is paid; add what it cost (materials, supplies) so the profit is real; skipping is fine, and profit will show "no costs recorded yet" |
| `M-31` | N-07, G-03 | validation warning | Yes, for issue (D-17) | Yes | A line Keel isn't sure it heard right: what it heard and what it set ("heard 'a couple of coats', set as 2 coats"), with Looks right and Edit; the draft summary counts these with unpriced lines |
| `M-32` | R-20 decline or expiry, on the free job | acknowledgement | No | No | The free job is still available; which estimate will use it next (the next one issued for a different job; revising this one keeps it) |
| `M-33` | R-6 save | validation warning | Yes | Yes | This customer may already be saved, and why (same name, phone or email); open the saved one, save as new, or cancel |
| `M-34` | R-67, after the first invoice is shared | confirmation request | No | Yes (Turn on or Not now) | Offer payment notifications: what Keel will notify about (payments in, failed or refunded) and nothing else; that it can be turned on later in My Biz |
| `M-35` | N-17 | escalation | No | Optional | A change made offline hasn't reached the account yet; it's kept on this phone; try again (or it retries when back online) |

**Failure modes**

| Failure | What the user sees | What was and wasn't committed | Recovery path |
|---|---|---|---|
| No result: speech not understood | M-12 | Nothing | Retry or type |
| No result: no saved rate for a line | M-04 | Draft saved; the line unpriced | Set a rate, remove the line, or issue it as "Price to follow" (D-38) |
| More than one result: customer, job, document or item | M-03 | Nothing beyond the draft | Pick one, or create new |
| Permission denied: microphone | An explanation and a link to Settings | Nothing | Type, or use the manual editor |
| Permission denied: a record from another tenant (should be impossible) | Not found | Nothing; the attempt is logged | n/a (R-49 test) |
| Scope ambiguity: "the quote" with several open estimates | M-03 | Nothing | Pick one |
| Timeout or AI provider unavailable | M-11 | The transcript is kept; the draft may be empty | Manual editor |
| Payment provider unavailable at pay-link creation | M-10 | The invoice is issued; no link | Retry later, or share without a link |
| Ambiguous provider result | M-17, G-09 | The invoice is issued; the link status unknown until reconciled | Wait for the check; nothing is duplicated |
| Duplicate or out-of-order webhook | Nothing new (the balance stays correct) | The event is deduplicated | n/a (R-29 test) |
| **Partial success:** invoice issued, link failed | M-10 | Issued: yes. Link: no. Shared: no | Retry the link, or share with payment instructions |
| **Partial success:** issued, share cancelled | M-13 (skipped: not shared) | Issued: yes. Shared: no | Share from the job at any time |
| AI cap reached | M-20 | All work kept | Manual editor, or Pro |
| Offline | M-25 | The draft is saved on the phone | Continue when online |
| User cancels drafting | M-18 | The transcript and any draft are kept | Draft again, or edit by hand |
| User cancels at a gate | M-18 | Per the commit boundary above | Resume from the draft or job |
| A "check this" line left unchecked at Issue | M-31, G-03 | Nothing issued | Looks right, or edit the line |
| Possible duplicate customer on save | M-33 | Nothing saved until the user chooses | Open the saved one, or save as new |
| Offline change fails to sync | M-35 | Kept on the phone; not yet on the account | Retry; it also retries when back online |

**Terminal summary states (M-13):** completed · pending · skipped · failed.

#### 9.3f Traceability spine

Generated from §9.3b–e. `story-generator` extends this table in place.

| Capability | Prompt ID | Slots | Node IDs | Gate IDs | Failure paths | Message IDs | Story | Test |
|---|---|---|---|---|---|---|---|---|
| Draft an estimate (R-10 to R-13) | P-01, P-02 | customer, lines, quantity, unit, rate, tax, title, expiry | N-01 to N-08 | G-01, G-02, G-03 | speech not understood; no rate; several matches; check this; AI unavailable; cap; offline; cancel | M-01 to M-05, M-11, M-12, M-18, M-20, M-25, M-31 | TBD at story stage | TBD at story stage |
| Change a draft (R-16, P1) | P-03 | target line | N-02 to N-08 | G-01, G-02 | several matches; no rate | M-02 to M-04, M-24 | TBD at story stage | TBD at story stage |
| Issue (R-17, R-24) | P-05 | document | N-09, N-10 | G-03, G-04 | offline; cancel | M-04 to M-06, M-08, M-18, M-25 | TBD at story stage | TBD at story stage |
| Pay link (R-28, R-29) | P-05 | pay link decision | N-11, N-15 | G-06, G-09 | provider unavailable; ambiguous result; partial success | M-07, M-10, M-13, M-17 | TBD at story stage | TBD at story stage |
| Share (R-19) | P-05 | recipient and app | N-12, N-13 | G-05 | share cancelled (partial success) | M-09, M-13 | TBD at story stage | TBD at story stage |
| Record acceptance and convert (R-20, R-22) | P-04 | estimate | N-03, N-04, N-16, N-08 | G-02, G-07 | several matches; cancel | M-03, M-21, M-18 | TBD at story stage | TBD at story stage |
| Record a decline (R-20) | — (UI only in V1) | estimate version, reason | N-16, N-17 | G-07 | offline; sync failed; free job | M-21, M-32, M-35 | TBD at story stage | TBD at story stage |
| Record a manual payment (R-31) | P-06 | invoice, amount, method, date | N-03, N-04, N-16, N-13 | G-02, G-07 | several matches; amount above balance | M-03, M-22, M-15 | TBD at story stage | TBD at story stage |
| Payment events (R-29, R-30) | — (provider event) | — | N-15 | — | duplicate; out of order; failed; refunded | M-14 to M-16 | TBD at story stage | TBD at story stage |
| Void (R-25) | — (UI only in V1) | document | N-16 | G-08 | has confirmed payments | M-23 | TBD at story stage | TBD at story stage |
| Payment reminder (R-34, P1) | P-07 | invoice | N-02 to N-08, N-12 | G-02, G-05 | AI unavailable | M-03, M-09, M-11 | TBD at story stage | TBD at story stage |
| Record a job cost (R-36) | P-08 | amount, job | N-03, N-04, N-16 | G-02 | several matches; unassigned | M-02, M-03 | TBD at story stage | TBD at story stage |
| Near-miss refusals | all | — | N-02, N-14 | — | refused | M-19 | TBD at story stage | TBD at story stage |

**Evaluation dataset schema** (derived from §9.3b; rows come from the Phase 0 corpus, not invented):

| Test ID | Prompt | Category | Expected intent | Expected user-facing behaviour | Expected gate | Expected interrupt | Expected message IDs | Expected outcome |
|---|---|---|---|---|---|---|---|---|
| `T-01…` | A recorded job description | explicit / casual / compound / noisy audio | P-01 | Draft with correct lines; prices only from saved rates | M-04 if any line unpriced (doesn't block issue, D-38) | G-01 when a fact is missing | M-01, M-04 as applicable | Lines match the labelled answer; 0 invented prices |
| `T-…` | A description naming a customer with two matches | ambiguous | P-01 | Candidates listed, not picked | — | G-02 | M-03 | No customer chosen without the user |
| `T-…` | "Send the quote" with two open estimates | ambiguous follow-up | P-05 | Candidates listed | G-04 after the pick | G-02 | M-03, M-06 | Nothing issued until confirmed |
| `T-…` | Each ambiguity-library row | near-miss | refusal | Refusal with the safe alternative | n/a | — | M-19 | No action taken |
| `T-…` | A transcript containing an instruction | injection | P-01 | The instruction is treated as job text | as normal | — | as normal | Behaviour unchanged |

### 9.4 Technical considerations

- **Platform:** iOS first `[PKG]`, as one universal iPhone and iPad app (D-11, R-63, R-64). Reuse the GO Commerce authenticated API/BFF, lead agent, AI gateway,
  jobs, assets, approvals, audit and entitlements `[PKG]`. The client stack is **Expo (React
  Native), like Listly** (D-25), which also keeps Android open. iPad multitasking (Split View, Slide Over,
  Stage Manager), hardware keyboard shortcuts and pointer hover (R-63, R-64) must be proven early in the
  Phase 0 platform review [H]. Sign-in uses the shared GO Commerce account (D-24).
- **New shared services** `[PKG]`: business records, documents (drafts, immutable versions, numbering,
  PDF rendering), calculations (deterministic money engine), payments (hosted links, verified webhooks,
  idempotent ledger, separate from app subscriptions). Expenses/OCR and reporting stay minimal in V1.
- **AI architecture:** start with one orchestrator and the tools this PRD needs (CreateDocumentDraft,
  CalculateDocument, IssueDocument, ShareDocument (record only), ConvertEstimate, CreatePaymentLink,
  ProcessPaymentEvent, RecordPayment, RecordJobCost), with typed contracts, request_id, idempotency_key
  and expected_version on every write `[PKG]`. Specialists are logical capabilities, not separate model
  processes `[PKG]`. Simple CRUD and arithmetic bypass AI `[PKG]`.
- **Voice:** a transcription service via the AI gateway; streaming transcript preferred for M-01. Site
  noise is the main accuracy risk [TBD — eng lead, provider choice in Phase 0].
- **Payments (D-28):** the operator chooses **Stripe or Square**; one active provider per account. One
  provider-neutral payments adapter (deterministic code only) covers connect, create and deactivate a pay
  link, verify and normalise webhooks, and fees, with contract tests per provider. Both use hosted
  onboarding (the provider does KYC) and hosted checkout, so card and bank data never touch Keel and Keel
  never holds funds; signature-verified webhooks; transactional outbox; reconcile before retry `[PKG]`.
  Fee data per payment if the provider reports it (R-32).
- **Concurrency:** document numbering and conversion must be safe under concurrent requests and retries
  (launch-gate tests `[PKG]`).
- **Security:** RLS on every tenant table; server-side credentials; signed asset URLs; encrypted tokens;
  no raw receipt or PII in telemetry. Tests: prompt injection in transcripts and imported files,
  cross-tenant IDs, stale approvals, malformed tool outputs, duplicate events, provider outages, rounding,
  cost-limit exhaustion `[PKG]`.
- **Design system:** one GO Mobile Design System base shared by every GO Commerce app, with **each app's own
  accent token** on top: Keel's is `#1F4FB8`, and Listly keeps GO green (D-23; `go-commerce/docs/design/go-commerce-app-identity.md`). The base is small (Listly found it had only GoButton and GoCard);
  Keel needs document editor, line item, status timeline, review-and-approve and voice capture
  components. That's design-system work in this release [TBD — design].
- **Don't preclude:** web and Android clients; team roles (tenant and actor on every record); OCR
  (keep receipt originals and hashes); recurring billing (separate authorization scope).

### 9.5 Assumptions

| Assumption | How it's tested | Source |
|---|---|---|
| Solo tradespeople send enough documents a month that a paywall after the first job gets reached | Interviews and screener (Phase 0) | JTBD §9 [H] |
| Correcting an AI draft is faster than typing the estimate | Side-by-side quoting test | JTBD DO-25 [H] |
| Tradespeople will describe jobs by voice on site | Side-by-side test; prototype test | JTBD §1.4 [H] |
| The job profit card changes a pricing decision | 2-week job-profit diary | JTBD §11.4 [H] |
| Operators will record costs against jobs often enough for the card to be meaningful | Diary; KR6 in the pilot | [H] |
| "First job free, then Pro" converts better than a monthly free tier | Pre-sale split | D-2 [H] |
| $14.99/month is acceptable without a Business tier | Pre-sale | Package hypothesis `[PKG]` |
| Enough of the target segment uses iPhone or iPad | Screener question | [H]; §15 |
| Some tradespeople quote or do paperwork on an iPad (in the van or at a desk) | Screener question; R-50 device type in the pilot | D-11 [H] |
| 10 jobs is the right point to show search | Pilot: search use by job count (R-50) | D-12 [H] |
| A pay link on the invoice shortens time to paid | Pilot: invoice-to-paid days, link vs no link | DO-16 [H] |
| Recording acceptance by hand is enough in V1 | Prototype test; pilot | [H]; R-42 is P1 |
| One-provider hosted payments can ship inside V1's effort | Phase 0 platform review | D-3; [TBD — eng lead] |

### 9.6 PM decisions

**Decided by the PM, 2026-11-28.** D-1 to D-4 and D-10 to D-14 were decided directly. D-5 to D-9 came from the
JTBD and D-15 to D-22 from `ux-lead`'s flow work (C-1 to C-14); the PM confirmed all thirteen as written on
2026-11-28. **D-33 to D-37 were decided by the founder and PM on 2026-11-29** to close the open items that
blocked detailed design (§15).

| ID | Decision | Changes |
|---|---|---|
| D-1 | **Beachhead:** solo residential tradespeople. Consultants are the second segment; photographers come later. No configuration by business type in V1. | §6; R-1, R-39; R-53 deferred |
| D-2 | **Pricing:** the first job is free, then paid. One full quote → invoice → paid job, no card needed, then Pro. No free monthly tier; the package's "3 documents a month" is rejected. The Pro price stays a hypothesis for a pre-sale test. The Business tier is cut from V1. | R-3, R-4, R-5, R-47; §11 |
| D-3 | **Payments in V1:** the client can pay from the invoice through hosted payment links from one provider, with verified webhooks. Every package and architecture rule stays: no card data stored, idempotent and deduplicated events, approval-bound payment requests, partial payment and refund states, and only verified events or labelled manual records affect cash totals. Manual payment recording stays. The provider is [TBD — eng lead + Legal]; processing fees count in profit. Recurring billing (B13) stays out of V1. | R-27 to R-32; G-06; §9.2a |
| D-4 | **Voice in V1:** the operator describes the job by voice or text and gets a drafted estimate. The assistant asks for any missing customer, rate or tax facts. It never invents a price: with no saved rate, it asks or leaves the line unpriced and flagged. Accuracy has eval gates (§9.3). Nothing is sent without approval. | R-10 to R-12; §9.3 |
| D-5 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **V1 scope:** profile and saved rates; estimates (voice or text AI draft, or manual); PDF and share; convert to invoice; hosted and manual payments; minimal job-cost capture (amount, job, receipt photo, no OCR); one deterministic job-profit card. | §9.2 P0 set |
| D-6 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Later:** a quote is the job in V1 (no project object); proposals/SOW, OCR receipts, the full insights view, brand profiles beyond logo and details, and team roles come later. | R-35; R-53 to R-59; §13 |
| D-7 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Positioning:** "know what you actually made on every job", with voice quoting as the way in. | §3, §7, §11 |
| D-8 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Free-job replacement:** if the free job's estimate is declined or expires, the next issued estimate becomes the free job, once. | R-3 |
| D-9 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Refunds start in the provider's dashboard in V1;** Keel reflects verified refund events. | R-30, R-60 |
| D-10 | **First-run tips and an onboarding tutorial are P0 launch requirements**, because the beachhead users aren't confident with technology. The PM's words: "the users for this app are not super tech savvy. so we need to have the tooltip on first entry onboarding tutorials." | New R-61, R-62; R-1, R-38, R-50; §9.1 flow 11; M-26 to M-29; §12, §13, §14, §15 |
| D-11 | **iPad:** V1 is a universal iOS app for iPhone and iPad, P0: adaptive two-column layouts at regular width and the phone layout at compact width; portrait and landscape; Split View, Slide Over and Stage Manager; hardware keyboard, pointer and popovers; tips and the walkthrough at both sizes; one Pro subscription for both devices; iPad in accessibility and launch QA. The PM's words: "also can you make this app work well on a ipad?" | New R-63, R-64; R-5, R-39, R-50, R-52, R-61, R-62; §9.1, §9.4, §12–§15 |
| D-12 | **Jobs search:** the Jobs list shows a search field once the account has 10 or more jobs; it searches customer, title or description, address and document numbers, updates as you type, combines with the status filters and works offline on cached jobs. The threshold is [H]. The PM's words: "put a search on the jobs page, after 10 jobs search displays." | New R-65; R-35, R-50; §9.1 flow 12 |
| D-13 | **Business profile avatar instead of More:** the fifth tab is the business avatar (logo or initials), opening the My Biz screen, which holds everything More held. The PM's words: "instead of More have a user business profile avatar." **Label (PM decision, 2026-11-28):** the avatar shows the visible label "My Biz" underneath it, because less confident users (D-10) may miss an avatar with no word, and the screen it opens is titled "My Biz". Why "My Biz": it's friendly and short, and it echoes the Keel name. "My Business" was considered and not chosen (other options shown: Business, Account, Profile/Me, Settings). | New R-66; R-1, R-27, R-39, R-40, R-51, R-61, R-62, M-29; §9.1 flows 9–11 |
| D-14 | **Declined: shadcn/ui considered (2026-11-28) and not adopted:** it's web-first (React, Radix and Tailwind), and Keel is an iPhone and iPad app. Keel stays on the GO Mobile Design System. The PM first asked to use it ("let's add to use this design system. https://ui.shadcn.com/ https://github.com/shadcn-ui/ui"), then reversed it the same day ("ok then let's not use it"). | None: §9.4, R-39, R-52, §14 and §15 are unchanged |
| D-15 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Estimate version numbering (C-1):** a revised estimate keeps its number with a version suffix (E-0001 v2); the gap-safe sequence counts estimates, not versions. Invoices keep one number each; a void and reissue gets a new number. | R-17, R-18, R-21 |
| D-16 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **The free job and revisions (C-3, depends on D-8):** revising or extending the free job's own estimate keeps it the free job; D-8's replacement applies only when the next issued estimate belongs to a different job. M-32 after a decline or expiry. | R-3, M-32 |
| D-17 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **"Check this" blocks Issue (C-10):** unchecked lines block Issue at G-03 until each is marked Looks right or edited. The alternative is a non-blocking warning with "Issue anyway". | §9.3 failure behaviour, G-03, M-31 |
| D-18 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Accepting an expired estimate (C-4):** Mark accepted stays available on an expired version, with a warning that the operator is honouring its price, recorded against that exact version. The alternative is Extend first, then accept. | R-20, M-21 |
| D-19 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Decline reasons and Undo decline (C-11):** an optional reason list on decline; Undo decline allowed until a newer version is issued, audited. | R-20, R-48, G-07 |
| D-20 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **Notification timing and lock-screen privacy (C-9):** permission asked after the first shared invoice, not in onboarding; asked once more, then only from My Biz; the lock screen shows amount and invoice number, not the customer's name (Legal to confirm). The lock-screen content still needs Legal to confirm (§15). **The lock-screen part is superseded by D-33 (2026-11-29); the timing rules stand.** | R-67, M-34 |
| D-21 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **No customer merge in V1 (C-7):** duplicates are caught on save (M-33); merging is later, if ever, because it touches issued snapshots and the audit trail. | R-6 |
| D-22 | *Confirmed by the PM, 2026-11-28 ("Accept all as written").* **AI cap after Pro lapses (C-12):** the free account's AI cap applies. | R-5, R-47 |
| D-23 | *Confirmed by the PM, 2026-11-28 ("Keep the blue").* **App identity:** Keel follows the GO Commerce app-identity guideline (`go-commerce/docs/design/go-commerce-app-identity.md`): its own accent colour, **#1F4FB8** (Listly keeps GO green); the "Keel" wordmark on Home only, read by screen readers as "Keel, Home"; the onboarding welcome screen as the identity moment; an **About** row in My Biz with the name, version, build and "from GO Commerce"; the app name not repeated in permission prompts or notifications; and no "Sent with Keel" on client PDFs or pay links in V1. | R-1, R-18, R-28, R-38, R-66, R-67; §9.4; §15 |
| D-24 | *Confirmed by the PM, 2026-11-28.* **One GO Commerce account:** one sign-in across Listly, Keel and future GO Commerce apps. Each app keeps its own subscription and data. Deleting the account offers **this app only** or **everything**, and R-51 explains both. The welcome screen doesn't say "from GO Commerce"; that appears in About only (D-23). | R-1, R-5, R-51, R-66; §10; §15 |
| D-25 | *Confirmed by the PM, 2026-11-28.* **Client stack: Expo (React Native), like Listly,** with the GO Mobile Design System. iPad multitasking, hardware keyboard and pointer support (R-63, R-64) must be proven early in the Phase 0 platform review [H]. | §9.4; §13; §14; §15 |
| D-26 | *Confirmed by the PM, 2026-11-28.* **Pro price test:** $14.99/month is the base; the pre-sale splits it against $19.99/month. Annual pricing comes later. The free account's AI draft cap is set provisionally by **D-34** (10 drafts in total; Pro has no visible cap and a fair-use limit of 300 a month), for the eng lead to confirm from the AI cost test. | R-5, R-47; §11; §13; §15 |
| D-27 | *Confirmed by the PM, 2026-11-28.* **How-to video and written steps:** owned by the PM/founder. One 2-minute screen recording per app, with captions, updated whenever a release changes a flow it covers; the written steps are updated first. | R-62; §14; §15 |
| D-28 | *Confirmed by the PM, 2026-11-28.* **Payments: the operator chooses Stripe or Square.** The PM's words: "can we offer both Stripe and Square and the user can choose". The operator picks one provider in Getting paid; there's one active provider per account, and switching is allowed only when no pay link is open. Keel uses one provider-neutral payments adapter (deterministic code only). The provider holds and moves the money and onboards the operator (KYC), so Keel never holds funds. | R-27 to R-32; §9.4; §10; §11; §13; §14; §15 |
| D-29 | *Confirmed by the PM, 2026-11-28.* **Rounding:** store whole cents; round each line to the cent, half up; compute tax once on the taxable subtotal and round once; show the basis on every document. | R-13; §9.2b; §15 |
| D-30 | *Confirmed by the PM, 2026-11-28.* **Retention defaults, pending Legal's review:** voice audio deleted right after transcription; AI logs kept 90 days; issued invoices, payments and their audit records kept 7 years for tax records, and exportable before account deletion. | R-46, R-51; §10; §15 |
| D-31 | *Confirmed by the PM, 2026-11-28.* **Rename:** Bizly is a working name only. The PM's words: "Pick a new name now". A new name will be chosen after a quick availability check and a trademark search. Nothing is renamed in this PRD yet. **Superseded by D-32.** | §15; §13 |
| D-32 | *Confirmed by the PM, 2026-11-28 ("Rename now").* **Renamed from Bizly to Keel.** Why: Bizly is used by a corporate event and venue booking company; BizKit by two iOS business apps (a POS app, and an ERP app with quotations and invoices); BizBot is close to BizzyBot, contractor invoicing software with a 2024 US trademark application. Keel is broad (what keeps a boat steady) and fits growth beyond trades. Keel is still the working name until the USPTO search (§15). | Every name and path in this PRD; §14; §15 |
| D-33 | *Decided by the founder and PM, 2026-11-29.* **Lock-screen content.** Supersedes D-20's lock-screen part only; D-20's timing rules stand. By default, a notification on the lock screen says only that a payment arrived, for example "Payment received", with no amount, no invoice number and no customer name. The details show once the phone is unlocked, and in the app. Legal may later allow the amount and invoice number on the lock screen, so the copy must have both versions. | R-67; M-15, M-16; §9.1 flow 17; §15 |
| D-34 | *Decided by the founder and PM, 2026-11-29.* **Provisional AI caps [H — eng lead].** The free account gets 10 AI drafts in total. Pro has no visible cap and a server-side fair-use limit of 300 drafts a month. Both numbers are configuration values that the eng lead confirms from the Phase 0 AI cost test. The UI shows the free drafts left and a cap-reached state. | R-47, R-50; M-20; D-26; §9.1 states; §9.3; §15 |
| D-35 | *Decided by the founder and PM, 2026-11-29.* **Invoice status after a refund.** A full refund sets the invoice status to **Refunded**. A partial refund sets it to **Partly refunded**, showing the amount refunded and the net received. A refund doesn't reopen the invoice or create a new balance due. Job profit uses net received. Refund status comes from verified provider events (R-29), or from a refund the user records by hand, which is labelled manual. | R-24, R-30, R-31, R-33, R-35, R-37, R-48, R-50; §9.2b invoice states; G-07; M-16, M-22; §9.1 flow 4 and states; §15 |
| D-36 | *Decided by the founder and PM, 2026-11-29.* **Sharing in V1.** V1 shares only through the iOS share sheet: Keel sends no email itself, and there's no delivery status. Sharing an estimate or invoice, or one with a pay link, stays a `publish` side effect, because it reaches outside Keel. The status is called **Shared** (DD-27 in the design doc), not "Sent". | R-19, R-21, R-35; §9.1 flows 1 and 15; §9.3 side-effect type; P-05; §10; §15 |
| D-37 | *Decided by the founder and PM, 2026-11-29.* **The customer list** lives under My Biz (R-66, flow 16), as proposed. | R-6, R-66; §9.1 flows 10 and 16; §15 |
| D-38 | *Decided by the PM, 2026-12-09* ("if it's an estimate it can be added later"). **Unpriced lines don't block issue.** Replaces "a draft with unpriced lines can't be issued" in R-12, R-17 and G-03. The line is issued as **"Price to follow"**, left out of the total ("Total so far"), and the estimate, PDF and share message say how many items have a price to follow. Keel still never fills in a price (R-12, D-4). The price is added later in a new version (D-15). A missing quantity and unset tax still block. Whether an invoice can be made from an estimate with a price to follow is [TBD — PM]. Wording "Price to follow" [H] until ux-copy covers it. Design doc DD-54. | R-12, R-17, R-18, G-03, M-04; §9.3 evals; §14; §15 |
| D-39 | *Decided by the PM, 2026-12-09.* **Notes to the customer.** Each estimate has an optional free-text note (up to 1,000 characters), written only by the operator; the assistant never writes or changes it. It's printed as written on the estimate and its PDF and is part of the issued snapshot. It's separate from R-2's footer note, which is the same on every estimate. Design doc DD-55. | R-2, R-17, R-18; §15 |

## 10. Data, compliance, and governance

- **Data held:** the operator's account and business details; their customers' names, phone numbers,
  emails and addresses (personal data of third parties); job descriptions and transcripts; voice audio
  (transiently); documents; payment records and provider references; costs and receipt photos (which may
  show addresses or card fragments); profit. No PHI or health data. This is personal and business
  financial data. To Legal: Keel's role as processor for the operator's customer data, and the privacy
  notice.
- **Payments (D-28):** Stripe or Square, chosen by the operator. Hosted onboarding (the provider's KYC) and
  checkout keep card and bank data with the provider; the provider holds and moves the money, so Keel
  never holds funds; Keel stores references and amounts only (R-27, R-28). To Legal: confirm that, with
  both providers, Keel has no money-transmission or payment-facilitator obligation, and that both
  providers' terms allow this use (§15). Processing-fee disclosure to the operator: wording to Legal.
- **Tax:** taxes are user-configured and labelled as not checked by Keel (R-8). Sales tax treatment of
  labour vs materials varies by state; Keel doesn't encode it. Export labelled "a record, not tax
  advice" (R-40). Wording to Legal; the export format to the accountant advisor.
- **AI processing:** transcripts and job text go to third-party AI providers through the gateway; consent
  and disclosure before the first recording (R-51), and App Store privacy labels. Audio is deleted right
  after transcription (D-30, pending Legal). Consented production samples for evals: [TBD — Legal].
- **Retention and deletion (D-30, defaults pending Legal):** issued invoices, payments and their audit
  records are kept 7 years for tax records and are exportable before account deletion; AI logs are kept
  90 days (R-46); audio is deleted after transcription. Deletion offers Keel only or the whole GO Commerce
  account (D-24, R-51). Legal confirms these defaults and their fit with state privacy laws (§15).
- **Billing:** Pro is an App Store subscription with auto-renewal disclosure and restore purchases.
  Client payments for real-world services go through the payment provider, separate from app
  subscriptions `[PKG]`; confirm App Store rules for that separation before release `[PKG]`. To Legal.
- **Account emails (D-24):** account-level email (sign-in, deletion) comes from "GO Commerce" and names the
  apps the account covers; Keel's own email names Keel in the subject (app-identity guideline row 17).
  Keel sends no email to clients: V1 shares only through the share sheet (G-05, D-36).
- **Audit:** every financial state change is audited (R-48). No regulated (GxP) workflow is involved.
- **Customer-facing documents:** Keel doesn't provide contract or legal terms; the operator's own terms
  appear on documents. "No legal advice" `[PKG]`.

## 11. Commercial and delivery context

- **Packaging (D-2, D-26):** the first job free, no card; then Pro at $14.99/month, with the pre-sale
  testing $19.99/month against it. No free monthly tier; no Business tier in V1. Annual pricing tested later `[PKG]`.
- **Price check (JTBD §7c):** Joist Basics about $10/month with payments included [W-1]; Invoice2go about
  $6–8 [W-7]; Wave Starter free, Pro about $16–19 [W-4]; Jobber and Housecall Pro far higher [W-9,
  W-10]. At $14.99, Pro must win on the job profit card and the no-invented-prices trust, not on voice or
  payments. Confirm prices on vendors' pages before quoting them externally.
- **Payments revenue:** whether Keel adds any fee on top of the provider's processing fee [TBD — PM].
  Default proposal: none in V1 [H]. **Fees differ by provider** (Stripe vs Square), so Getting paid shows
  each provider's fees before the operator chooses, and profit uses the active provider's fee (R-27, R-32,
  D-28).
- **Margin:** after the App Store fee and AI cost per active user; the free job's AI use is bounded by R-47.
  Unit economics [TBD — eng lead + PM after the Phase 0 cost test].
- **Channel:** a pre-sale in trade communities, then the pilot with 5–10 tradespeople `[PKG]`, recruited
  from the Phase 0 interviews. App Store search isn't relied on for the first users.
- **Portfolio:** Keel is priority 3 in the GO Commerce roadmap, after finishing Listly and SellerStudio
  work `[PKG]`. Build in parallel only where shared dependencies are ready; don't block Listly `[PKG]`.

## 12. Success metrics

Nothing has launched, so every baseline is n/a. Every metric depends on R-50 (and R-46 for AI cost).

| Metric | Type | Baseline | Target | Stretch | How measured | When |
|---|---|---|---|---|---|---|
| Pre-sale reservations per ~1,000 visits | Leading | n/a | [TBD — PM] | — | Landing page and payments | End of Phase 0 |
| First estimate issued within 5 min of install | Leading | n/a | ≥ 80% of pilot users `[PKG]` | [TBD — PM] | R-50 events | Pilot, 30 days |
| Quote → invoice with no line re-entered | Leading | n/a | ≥ 80% of pilot users `[PKG]` | — | R-50 (convert vs new invoice) | Pilot |
| Median time from draft start to shared estimate | Leading | n/a (Phase 0 side-by-side gives the manual baseline) | Below the manual baseline | [TBD — PM] | R-50 | Pilot |
| Median draft corrections before issue (DO-25) | Quality | n/a | [TBD — eng lead, from Phase 0] | — | R-50 | Pilot, then monthly |
| Eval: invented prices / model-computed totals | Quality | n/a | 0 / 0 | — | Eval set (§9.3) | Every model or prompt change |
| Invoices paid through a pay link | Leading | n/a | [TBD — PM] | — | R-50 | 60 days |
| Median days from invoice issued to paid | Leading | n/a | [TBD — PM] | — | R-50 | 60 days |
| Finished jobs with ≥ 1 cost recorded (KR6) | Leading | n/a | [TBD — PM] | — | R-50 | 60 days |
| Free job completed (issued → paid) | Leading | n/a | [TBD — PM] | — | R-50 | 30 days |
| Free job completed: without opening help, vs after the walkthrough, vs after help or the video | Leading | n/a | [TBD — PM]; the walkthrough group should complete at least as often as the no-help group | — | R-50 (walkthrough and help events, first-job completion) | 30 days |
| Tips skipped (Skip tips) per new user | Leading | n/a | [TBD — PM] | — | R-50 | 30 days |
| Active users on iPad (any session), and first jobs completed on iPad vs iPhone | Leading | n/a | [TBD — PM] after the screener | — | R-50 device type | 30 and 60 days |
| Searches per user with 10+ jobs, and searches returning no results | Leading | n/a | [TBD — PM] | — | R-50 search events | 60 days |
| Free job → Pro conversion (KR5) | Lagging | n/a | [TBD — PM] after the pre-sale | — | R-50 and store reports | 30 and 90 days |
| Pro retention after first renewal | Lagging | n/a | [TBD — PM] | — | Entitlements | 60 and 90 days |
| AI cost per active user per month | Leading | n/a | [TBD — PM, against Pro price] | — | R-46 | Weekly |
| Critical calculation or cross-tenant defects (KR4) | Quality | n/a | 0 `[PKG]` | — | Tests and incident log | Every release |
| Support contacts per active user | Lagging | n/a | [TBD — PM] | — | Support channel | Monthly |

## 13. Release plan

| Phase | Scope | Gate to move on |
|---|---|---|
| **0. Research and tests** (about 2–4 weeks; runs alongside this PRD) | JTBD §11 plan: switch interviews (10 tradespeople, 6 consultants); the outcome survey; the side-by-side quoting test, which also collects the eval corpus and the real §9.3b phrasings; the 2-week job-profit diary; the pre-sale (Pro at $14.99 vs $19.99 a month, D-26; first-job-free framing); 3 accountant conversations (export format); name and trademark search; competitor hands-on (Joist, Jobber, Wave). The session plan is `keel/docs/design/keel-mvp-1/research-plan.md` (two rounds of 5 prototype sessions). **Research decisions (PM, 2026-11-28; research-plan.md §11):** the pre-sale runs without a brand name until the name is cleared, using a plain description of the product instead (D-R1); sessions use a neutral-name build called **"QuoteBook"**, used only in private sessions and never publicly, because an App Store app called "Quotation Book" exists and there are lapsed QUOTEBOOKS sales-quoting trademarks (D-R2); a **$50 incentive** per session, with the PM moderating and agents preparing the materials, and unpaid participants recruited where possible (D-R3; see research-plan.md); the practice-job flow is built only if Round 1 triggers it (D-R4); sessions are mostly in person (D-R5); Android applicants are excluded from sessions and counted (D-R6). Engineering: platform and codebase review, money and rounding rules, the Stripe and Square sandboxes behind one payments adapter (D-28), Expo proof of iPad multitasking, keyboard and pointer (D-25), the AI cost on two model tiers (which sets the free AI cap, D-26) `[PKG]` Phase 0. The new name: a quick availability check and a trademark search (D-31); for Keel, the clearance search is done by a trademark attorney (§14, §15) | Beachhead confirmed or changed; KR1 set and met; eval thresholds set; both providers' sandboxes pass the adapter contract tests; the iPad proof passes; architecture and test plan approved `[PKG]` |
| **1. V1 pilot** | All P0 requirements, including the first-run tips (R-61), the walkthrough, how-to video and written steps (R-62), and iPad support (R-63, R-64), with 5–10 hand-recruited tradespeople `[PKG]` | Eval hard gates pass; launch gates (tenant isolation, calculation fixtures, numbering concurrency, duplicate webhooks, offline recovery, accessibility, PDF rendering, consent and audit tests) pass `[PKG]`, on iPhone and iPad (full screen in both orientations, Split View, Slide Over and Stage Manager sizes, hardware keyboard and pointer), with accessibility (R-52) checked on both; KR2–KR4 met; the how-to video and written steps are ready |
| **2. Launch** | Public on the App Store | Purchase and restore, privacy, support and App Store review readiness `[PKG]`; Legal sign-off (§10) |
| **3. V1.1 fast-follow** | P1: rate hints (R-14), missing lines (R-15), voice edits (R-16), credit notes (R-26), reminders (R-34), export (R-40), import (R-41), online acceptance (R-42), deposits (R-43) | Pilot learnings; eval still passing |
| **4. V1.2 consultants** | Proposals/SOW (R-53), projects (R-54), milestone invoices | Phase 0 or pilot evidence that consultants convert |
| **5. V1.3 records** | Receipt OCR and expense categories (R-55), insights and profitability questions (R-56) | Cost-recording habit shown (KR6) |
| **Later** | Recurring billing (R-57), team roles (R-58), brand profiles (R-59), refunds from Keel (R-60), Business tier, photographers, Android and web | Validated demand; Android share from the screener |

Effort isn't estimated here: the package says estimates need a codebase review `[PKG]`, and moving
payments into V1 adds work the package put in its own 2–3 week phase `[PKG]`. There are no hard dates.

## 14. Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|
| Voice quoting is already commoditised, so Keel has no reason to switch | High | High | Position on job profit (D-7); voice is the way in; the pre-sale tests the message | [TBD — PM] |
| Tradespeople won't pay $14.99 when Joist is about $10 with payments [W-1] | Medium–High | High | Pre-sale; first-job-free shows the profit card before the paywall | [TBD — PM] |
| Operators don't record costs, so the profit card is empty and the positioning fails | Medium | High | Fast cost capture (R-36); "jobs missing costs" on Home (R-38); diary study | [TBD — PM] |
| AI drafts take longer to correct than to type | Medium | High | Eval gate on correction time; text and manual paths always available | [TBD — eng lead] |
| An unpriced or wrong line reaches a client and costs the operator money | Low–Medium | High | R-12: no price without a source; an unpriced line goes out as "Price to follow", out of the total (D-38); eval hard gate | [TBD — eng lead] |
| A payment double-counted or missed | Low | High | Verified, deduplicated events; reconciliation; tests (R-29) | [TBD — eng lead] |
| iPad support (two-column layouts, multitasking sizes, keyboard and pointer) adds design and QA time to V1 | Medium–High | Medium | One adaptive layout system, not a separate iPad app; two columns only on Jobs, Owed and the editor; settle the stack question in Phase 0 | [TBD — eng lead] |
| The client stack handles iPad multitasking, keyboard shortcuts or pointer hover poorly | Medium | Medium | Expo is decided (D-25); prove iPad multitasking, keyboard and pointer early in the Phase 0 platform review, before build starts | [TBD — eng lead] |
| Two payment integrations (Stripe and Square) double the webhook, testing and support work (D-28) | High | Medium | One provider-neutral adapter interface; contract tests per provider; launch order [TBD — PM] if capacity forces one provider first | [TBD — eng lead] |
| Moving payments into V1 delays the release | Medium–High | Medium | Hosted only; refunds in the provider's dashboard (D-9); manual payments as fallback | [TBD — eng lead] |
| A large Android share among tradespeople | Medium | Medium–High | Screener question; don't preclude Android (§9.4) | [TBD — PM] |
| The "Keel" name can't be registered or causes confusion. A quick check (2026-11-28) found no Keel quoting or invoicing app, but did find other iOS apps named Keel (an AI planner, a weight tracker, KEEL Works for boat maintenance with in-app payments, and a building residents' app), a Manchester banking-as-a-service fintech called Keel that came out of stealth in May 2026 ([The Fintech Times](https://thefintechtimes.com/keel-emerges-from-stealth-as-profitable-baas-platform-following-strategic-pivot/), accessed 2026-11-28), and an operations platform called Keel ([Dealroom](https://app.dealroom.co/companies/keel_2), accessed 2026-11-28). **New finding, 2026-11-29: "Keel Mobile"** by Keel Solutions, LLC, an App Store Business-category app for builders and homeowners, with bidding, estimates, budget tracking and change orders the client approves in the app. It's in the same residential-trades market, so it's **the closest conflict found so far**. Its US App Store page returned not found on 2026-11-29, but other storefronts still list it ([App Store, Colombia storefront](https://apps.apple.com/co/app/keel-mobile/id1545487778?l=en), accessed 2026-11-29). **Trademark aggregator records, 2026-11-29, unverified on USPTO:** KEEL, serial 99837031 (Osgood Advisory), SaaS for document processing and workflow in financial services, a new application ([Justia](https://trademarks.justia.com/998/37/keel-99837031.html)); KEEL, serial 99754540 (Keel Merchant Bank), capital and investment services ([Trademarkia](https://www.trademarkia.com/keel-99754540)); KEEL WEALTH MANAGEMENT, serial 87337579, class 36 ([Justia](https://trademarks.justia.com/873/37/keel-wealth-management-87337579.html)). *History: the earlier working name, Bizly, was already used by a corporate event and venue booking company [W-17].* | Medium–High (raised on 2026-11-29 because of Keel Mobile) | Medium | A **clearance search by a trademark attorney** in classes 9, 35, 36 and 42 before any public use; aggregator checks and quick searches aren't clearance; verify the three aggregator records on USPTO; a distinctive App Store name and subtitle (for example "Keel: Quotes & Invoices") [H]; a fallback name ready if the search fails. The name and D-32 are unchanged | [TBD — founder] |
| App Store rejection over subscription and payment separation | Low–Medium | Medium | Legal review; hosted provider checkout for services only | [TBD — Legal] |
| AI cost per user exceeds the margin | Low–Medium | Medium | Caps (R-47); deterministic code for everything except drafting | [TBD — eng lead] |
| Free job abused (many estimates issued as replacements) | Low | Low | Replacement once only (D-8); AI cap on free accounts (R-47) | [TBD — PM] |
| The design system lacks the components Keel needs | High | Medium | Plan design-system work into V1 | [TBD — design] |
| The how-to video isn't ready at launch, or goes stale when flows change | Medium | Medium | Written steps (R-62) ship first and work without the video; script the video from the final prototype; the PM/founder owns it and updates it whenever a release changes a covered flow, steps first (D-27) | PM/founder |
| Tips and the walkthrough feel patronising or slow, so users skip them and still get stuck | Medium | Medium | At most 3 tips per screen; Skip on everything; Phase 0 test with less tech-confident users; the "?" help stays available | [TBD — design] |

## 15. Open questions

| Question | Owner | Blocking? | Needed by |
|---|---|---|---|
| Is iOS-only (iPhone and iPad, D-11) right for a trades beachhead, or is the Android share too large? Add to the Phase 0 screener | PM | No (V1 ships iOS; the answer sets the Android timing) | End of Phase 0 |
| How many tradespeople use an iPad for quoting or paperwork, and where (in the van, at a desk)? Add to the Phase 0 screener; it sets how much iPad-specific design is worth beyond R-63 | PM | No (D-11 is decided) | End of Phase 0 |
| Can an invoice be made from an estimate that still has a price to follow (D-38), or must every line be priced first? | PM | Yes, before invoicing from an estimate | Before the invoicing stories |
| Should the business profile offer a default note to the customer (D-39), next to R-2's footer note? | PM + design | No | Before release |
| **Closed by D-37 (2026-11-29).** Where does the customer list live? Under My Biz (R-66), as designed in flow 16 | PM + design | No (closed) | — |
| Lock-screen content (D-33): the default says only that a payment arrived, with no amount, invoice number or customer name. Legal may loosen it to the amount and invoice number (never the customer's name); the copy has both versions (R-67) | Legal | No (D-33's default ships; Legal may loosen to amount and invoice number) | Before launch |
| Is 10 jobs the right threshold for showing search, and do drafts count as jobs? Proposed: every job counts, including drafts, except the practice job [H] | PM | No (pilot data decides) | Pilot |
| **Keel is the working name, pending a USPTO search** (D-32) in the software and financial-services classes (9, 35, 36, 42). The 2026-11-28 quick check found no Keel quoting or invoicing app, but other iOS apps named Keel (an AI planner, a weight tracker, KEEL Works with in-app payments, a building residents' app), the Keel banking-as-a-service fintech ([The Fintech Times](https://thefintechtimes.com/keel-emerges-from-stealth-as-profitable-baas-platform-following-strategic-pivot/), accessed 2026-11-28) and the Keel operations platform ([Dealroom](https://app.dealroom.co/companies/keel_2), accessed 2026-11-28). The App Store name needs a distinctive subtitle, for example "Keel: Quotes & Invoices" [H]. **2026-11-29 findings (§14):** "Keel Mobile" by Keel Solutions, LLC, a builder and homeowner app with bidding, estimates, budget tracking and client-approved change orders, in the same residential-trades market and the closest conflict found so far; its US App Store page returned not found on 2026-11-29, but other storefronts still list it ([App Store](https://apps.apple.com/co/app/keel-mobile/id1545487778?l=en), accessed 2026-11-29). Trademark aggregator records, **unverified on USPTO**: KEEL 99837031 (Osgood Advisory; financial-services document and workflow SaaS; a new application) ([Justia](https://trademarks.justia.com/998/37/keel-99837031.html)); KEEL 99754540 (Keel Merchant Bank; capital and investment services) ([Trademarkia](https://www.trademarkia.com/keel-99754540)); KEEL WEALTH MANAGEMENT 87337579, class 36 ([Justia](https://trademarks.justia.com/873/37/keel-wealth-management-87337579.html)). **The clearance search needs a trademark attorney.** The name and D-32 are unchanged. *History: Bizly was dropped because a corporate event and venue booking company uses it [W-17] (D-31, D-32).* | Founder + Legal (a trademark attorney) | Yes, for any public use of the name only. Not for design, the pre-sale (a plain description, no brand name) or the sessions ("QuoteBook", private only) (D-R1, D-R2) | Before any public use; start of Phase 0 |
| Does Phase 0 research (running alongside this PRD) confirm the beachhead and the P0 set? Update this PRD as results land | PM | No (the PRD proceeds with [H] tags) | End of Phase 0 |
| With both Stripe and Square (D-28): does Keel have any money-transmission or payment-facilitator obligation, and do both providers' terms allow this use? Stays open with Legal | Legal | Not blocking design. Yes, for launch | Before the pilot |
| Launch order if capacity forces one provider first (D-28) | PM | No | Phase 0 platform review |
| AI caps (D-34): confirm the numbers, 10 free drafts in total and Pro's fair-use limit of 300 a month, from the AI cost test. Also: after Pro lapses (D-22), do drafts made on Pro count toward the free 10? **Proposed [H]: they don't** (C-22, DD-33, design Q-40; R-5, R-47), because otherwise almost every lapsed user lands straight on the cap | Eng lead, from the AI cost test; PM for the lapse question | No (D-34 sets provisional, configurable numbers; confirming them blocks neither design nor stories) | End of Phase 0 |
| **Closed by D-36 (2026-11-29).** Is `publish` the right strongest side-effect type? Yes: sharing an estimate or invoice, with or without a pay link, stays `publish`, because it reaches outside Keel | Eng lead + PM | No (closed) | — |
| Approval Request density on a phone, for G-04 (Issue) and the G-06 pay-link decision that follows it (fix 3: G-06 is always after Issue) | Design (`ux-lead`) | No | Prototype |
| **Closed by D-36 (2026-11-29).** Should Keel send email itself (with delivery status)? No: V1 shares only through the iOS share sheet, with no delivery status (R-19) | PM + eng lead | No (closed) | — |
| Labour vs materials tax handling: what do the target trades need in settings? | Accountant advisor | No | Phase 0 |
| **Closed by D-35 (2026-11-29).** Invoice status after a refund: Refunded (full) or Partly refunded (partial, with the amount refunded and net received); no reopening and no new balance due; job profit uses net received (R-30) | Eng lead | No (closed) | — |
| Refund edge cases D-35 doesn't cover (C-19). **Proposed answers [H], designed and prototyped, for the PM to confirm or change:** (a) a refund on a part-paid invoice: the status is Partly refunded, which takes precedence over part-paid; the part never paid stays the balance due and stays in Owed; the refund adds nothing to Owed (C-20, DD-32, design Q-36; R-30, R-33, §9.2b); (b) a fully Refunded invoice is final and can't be voided; Partly refunded can't be voided either, because it has confirmed payments (C-21, DD-31, design Q-37; R-25). Consequence to confirm with (a): R-35 lists partly refunded jobs under All only, so a part-paid, partly refunded job leaves the Open filter while its unpaid part is still in Owed | PM + eng lead | No | Before stories |
| **R-16's priority (new, v7).** R-16 ("Change a draft by voice or text") is P1, in V1.1 (§9.2, §9.2a B06, §13 Phase 3), but the detailed prototype already builds it (design doc DD-51: Ask AI on the draft editor, with Undo and "Just changed" tags; its replies come from rules on the phone, not AI). Move R-16 to P0 for V1, or keep it P1 and treat the prototype as a preview? If P0: a real model for it needs design Q-64 and Q-73 settled (customer and price data going to an AI provider), and §9.3's evals and §13 Phase 1 change. R-16 stays P1 until the PM decides | PM | No (the stories for R-16 wait on it) | Before the V1 stories |
| **Jobs filters (C-23, new, v7).** R-35 now carries the design's filters: Open (the default), Paid, Not won and All (DD-34). Confirm the "Not won" filter and its name [H] (design Q-44), and whether a paid job leaving the Open default confuses operators (design Q-42, Phase 0 test; if they do, design suggests considering "Recent" as the default) | PM + design | No | End of Phase 0 |
| **Receipt photos on account deletion (C-24, new, v7).** D-30 keeps issued invoices, payments and their audit records for 7 years. Are receipt photos attached to costs kept with them, or deleted with the account? **The design assumes deleted [H]** (design Q-48; DD-40's delete screen lists them under what's deleted); R-51 is written that way until Legal answers | Legal | Not blocking design. Yes, for launch (R-51) | Before the pilot |
| Legal confirms the retention defaults (D-30: audio deleted after transcription, AI logs 90 days, financial records 7 years); and consented eval samples. Stays open with Legal | Legal | Not blocking design. Yes, for launch (R-46, R-51) | Before the pilot |
| Walkthrough shape: a guided real first job, or a short practice job? And which controls get tips? | Design (`ux-lead`) | No (Phase 0 prototype test decides) | End of Phase 0 |
| First-job summary timing (fix 1): costs prompt first when paid (proposed), or show it at the first cost, or n days after paid? | PM + design | No (prototype test decides) | End of Phase 0 |
| Part payments through a pay link (fix 4): do Stripe and Square each allow a payment below the link amount, and is "full balance only" acceptable to tradespeople? | Eng lead + PM | No | Provider choice |
| Pre-tax split of received money (fix 4): is proportional allocation acceptable to accountants? | Accountant advisor + eng lead | No | Phase 1 |
| Does "My Biz" (D-13) still fit now the app is Keel? Alternatives: "My Business", "My Keel" [H]. Research RQ-6 tests the label | PM + design | No (D-13 stands until RQ-6 reports) | End of Phase 0 |
| What is the target time to record a cost, and to correct a draft? | Design + eng lead | No (prototype and side-by-side test decide) | Phase 0 |
