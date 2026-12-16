---
type: stories
product: go-commerce-keel
feature: keel
feature_type: agentic # inherited verbatim from the PRD; side-effect type publish (PRD §9.3)
aliases: [Keel MVP 1 stories, Keel V1 stories, keel-mvp-1 stories]
status: draft
author: product-lead (story-generator)
created: 2026-12-10
updated: 2026-12-16 # PRD v9.21 applied: D-112 (S-111 AC 7: tapping the picture also changes slide); PRD v9.20 applied: D-111 (S-111 AC 2, 7, 7a, 7b, 7c and NFRs: no Back, Next, Done, Play or Pause; swipe, X to close, 10 seconds a slide, loops, illustrations; seen means closed with the X; OQ-57 (3) closed, (7) narrowed); PRD v9.19 applied: D-106 to D-110 (S-111 AC 2, 7, 7a, 10 rewritten; "Show me" dropped on M-51 and M-55, M-52 and M-53 → New, M-54 → the latest estimate or New; resumes only on Play, seen means Close or Done, never retires, one pass; OQ-57 (9) closed, (3) narrowed; S-64 AC 1 hardware keyboard by height [H]; S-52 AC 1 "Add cost"; S-54 and SG-06 pre-tax split confirmed); PRD v9.18 applied: D-103 to D-105 (S-111 AC 2, 4, 6, 6a, 7, 7a, 7c, 8 rewritten; new AC 6b, 6c, 10, 11; S-101 AC 2, 6; new AC 7; OQ-57 (9) narrowed, (10) closed, (11) added); PRD v9.17 applied: D-97 to D-102 (S-101 AC 6 and M-57; S-111 slides, My Biz → Plan, re-subscribing, the live briefing slide alone; S-107, S-108 lapse AC; S-109, S-110 D-102; OQ-56 (6), OQ-55 (12), OQ-57 (2), (4), (5), (8) closed); PRD v9.16 applied: D-96 (S-111 AC 5, 6, 6a; OQ-57 (1) closed, (8) added); PRD v9.15 applied: D-95 (S-111 auto-advance, AC 7, 7a to 7c; OQ-57 (3), (7) narrowed); PRD v9.14 applied: D-94 (S-111 for R-79; OQ-57); PRD v9.13 applied: D-93 (S-101 Pro-only, AC 5, 6; S-107, S-108 open questions; OQ-55 (9), OQ-56 (1) closed, OQ-56 (6)); PRD v9.12 applied: D-92 (S-01, S-02, S-23, S-65 criteria fixed; OQ-56); PRD v9.11 applied: D-91 (S-109, S-110 unblocked from OQ-55 (12); S-110 on OQ-55 (13)); PRD v9.10 applied: D-90 (S-107 to S-110 for R-78; S-101 AC 2; OQ-55 (2) closed, (3), (12) updated); PRD v9.9 applied: D-89 (E-17, S-101 to S-106 for R-72 to R-77; OQ-55); PRD v9.8 applied: D-88 (S-98 to S-100 added for R-70, R-71; S-93, S-95, S-97 edited; OQ-54); PRD v9.6 applied: D-87 (measurements multiplied, always Check this; any room counts as a room; rooms have no size; OQ-51 (1) to (3) closed); PRD v9.5 applied: D-86 (every approximate quantity marked Check this; OQ-51 (4) closed); PRD v9.4 applied: D-85 (the estimate link on the free job too, Pro for every other estimate; CF-16 narrowed; OQ-52 (3) answered); PRD v9.3 applied: D-83 and D-84 (deposit: optional percentage set per estimate, of total with tax; credited on the final invoice; difference refunded, operator confirms) (PR-1 accepted into MVP 1: the estimate as a secure link; new epic E-16, S-91 to S-97; MF-18, MF-19; OQ-52, OQ-53; S-81 superseded); PRD v9.2 applied: D-82 (PR-4 accepted: "room" built-in unit; unit quantities drafted against saved per-unit rates; arithmetic by code only; new story S-90, MF-17, EV-20, OQ-51); PRD v9.0 applied: D-79 (Free gets 3 AI drafts in total, not 10); log row 43 confirms D-2 (one job free, estimate to paid; everything after needs Pro); D-80 (Free is view only once the free job is done or the 3 drafts are used; new story S-89); D-81 (the free job can always be finished by hand; only AI drafting is blocked). Earlier: PRD v8.9 applied: D-76 (only AI work counts on the free account too; the free 10 stay a total); D-77 (D-71's edges apply on the free account: an undone change, an accepted note suggestion and a deleted draft still count and are never given back; a cancelled or failed run doesn't); D-78 (an edited note suggestion counts, a dismissed one doesn't). Earlier: PRD v8.8 applied: D-72 (D-71 applies to Pro's monthly limit only; the free 10 keep D-53's rule, a customer and a line); D-73 to D-75 (an undone AI change, an accepted note suggestion and a deleted draft still count on Pro); log row 35 in D-71 (a cancelled or failed run doesn't count). Earlier: PRD v8.7 applied: log row 27 (My Biz → Help stays, in D-69); row 29 (one dismissal counts once, in D-68); D-70 (the free job's skip doesn't count toward the 3); D-71 (only AI work counts toward the AI drafting limit). Earlier: PRD v8.6 applied: D-65's reading confirmed (log row 21); D-66 ("A new line"); D-67 (draft and void invoices under All only); D-68 (costs card on the job and on Home); D-69 (Ask AI in place of the "?"). Earlier: PRD v8.4 applied: log row 18 (D-64's reading confirmed) and D-65 ("Add to which line?"; M-40 in Ask AI; no repeats)
epics: 17
stories: 111 # P0 89 (S-01 to S-74, S-83 to S-97; S-81 superseded by D-83 but kept) · P1 8 (S-75 to S-82, V1.1) · P2 0 (E-15 placeholder) · priority [TBD — PM] 14 (S-98 to S-100, D-88; S-101 to S-110, D-89, D-90; S-111, D-94)
source:
  - keel/docs/prd/keel-mvp-1.md (v9.21, updated 2026-12-16; R-1 to R-79, P-01 to P-11, N-01 to N-20, G-01 to G-10, M-01 to M-57, D-1 to D-112; feature_type agentic, side-effect type publish)
  - keel/docs/prd/keel-mvp-1-pm-decisions-2026-12-10.md (the PM's decision log; rows 1 to 7 recorded in the PRD as D-40 to D-55; "Follow-up decisions" rows 8 to 11 as D-56 to D-58, PRD v8.1; "Follow-up decisions, 2026-12-10 (on PRD v8.1)" rows 12 to 15 as D-59 to D-62, PRD v8.2; "Follow-up decisions, 2026-12-10 (on PRD v8.2's OQ-39, OQ-40)" rows 16 and 17 as D-63 and D-64, PRD v8.3; "Follow-up decisions, 2026-12-10 (on PRD v8.3)" row 18 in D-64 and row 19 as D-65, PRD v8.4; "Follow-up decisions, 2026-12-11 (on PRD v8.4)" row 21 in D-65 and rows 20, 22, 23, 24 as D-66 to D-69, PRD v8.6; "Follow-up decisions, 2026-12-11 (on PRD v8.6)" row 27 in D-69, row 29 in D-68, and rows 28 and 30 as D-70 and D-71, PRD v8.7; "Follow-up decisions, 2026-12-11 (on PRD v8.7)" row 35 in D-71 and rows 31 to 34 as D-72 to D-75, PRD v8.8; row 36 is design copy and app only; "Follow-up decisions, 2026-12-11 (on PRD v8.8)" rows 37 to 39 as D-76 to D-78, PRD v8.9; rows 40 and 41 are app and design copy only)
  - keel/docs/jtbd/keel-jtbd.md (2026-11-28; JS-1 to JS-7, DO-1 to DO-25; read only)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (2026-12-10; F-0 to F-22, DD-01 to DD-57, Q-1 to Q-79; read only. 2026-12-11: Q-84, Q-89 to Q-91 cited for v8.6's open items)
  - keel/docs/design/keel-mvp-1/ux-flows.md (2026-11-29; F-14 to F-22, C-1 to C-24; read only)
  - keel/docs/design/keel-mvp-1/ux-copy.md (copy deck by M-ID; cited, never quoted)
  - keel/docs/personas/tradesperson.md (Jess, the solo painter; [H])
upstream_checks: # carried from the PRD's own `checks:` entry, as an accepted-gaps trace
  - artifact: keel/docs/prd/keel-mvp-1.md
    target: story-generator
    at: 2026-12-10
    checked_against: 2026-12-10 # PRD v7; the gaps below were then answered by PRD v8 (D-40 to D-55)
    blockers: 0
    gaps: 4
    accepted_by: PM
    accepted_gaps:
      - id: AG-1
        gap: "§9.3b example utterances are placeholders [H]"
        handling: "AI-prompt stories cite P-01 to P-11 by ID; any example phrasing is [H] 'replace with Phase 0 phrasings'; no final wording invented (S-15 to S-22, S-29, S-44, S-52, S-72, S-74, S-78, S-83, S-84, S-86). Still open: D-55 [H] sets at least 200 Phase 0 phrasings per prompt type"
      - id: AG-2
        gap: "§15: can an invoice be made from an estimate with a 'Price to follow' line?"
        handling: "resolved by D-40 (PRD v8): an invoice can always be made; it can't be issued until every line is priced (S-24 AC 9, S-33 to S-35); the deposit % case is OQ-36 (S-82)"
      - id: AG-3
        gap: "R-16 priority: P1, §15 asks whether it moves into V1"
        handling: "resolved by D-42 (PRD v8): R-16 is P0 with real AI; S-74 moved into E-04 as V1 / P0, keeping its number"
      - id: AG-4
        gap: "§9.3f spine Story and Test columns empty"
        handling: "resolved in PRD v8 (PM approved the PRD edit, 2026-12-10): this file's spine, with the v8 stories, is copied into §9.3f"
    also_flagged: "v7 contradiction CF-01 closed by D-41. v8 conflicts CF-12 (the notice and drafting), CF-13 (the 0-customer-data gate and the drafting transcript) and CF-14 (D-41 and declined, expired, void jobs) closed in PRD v8.1 by D-56, D-58 and D-57. CF-15 (new in v8.1: transcription logging and metering vs D-56) closed in PRD v8.2 by D-61"
published: []
checks:
  - target: story-generator
    at: 2026-12-10
    checked_against: 2026-12-10 # the story set's `updated` at check time (PRD v8.4); independent check, not by the author
    scope: P0, E-01 to E-13 (80 stories) # PM chose to groom P0 now
    blockers: 0 # after S-52's NFR target was given an owner (PM); before scoping, 2 (S-52 owner; S-75 to S-82)
    gaps: 1 # accepted: S-75 to S-82 (E-14, V1.1, P1) lack Functional / Non-Functional AC subsections; full pass before V1.1 grooming
    score: 328 of 328 for P0 scope (4 elements x 80 stories + 8 cross-artifact checks); whole set 352 of 360 before the S-52 fix
    accepted_by: PM
---

# Keel MVP 1: story set

**Product:** Keel (GO Commerce; not a ZAIDYN product) · **Source:** [PRD v9.6](../prd/keel-mvp-1.md) and the PM's
[decisions of 2026-12-10](../prd/keel-mvp-1-pm-decisions-2026-12-10.md) (D-40 to D-55; follow-ups D-56 to D-87) ·
**Design:** [ux-keel-design.md](../design/keel-mvp-1/ux-keel-design.md), [ux-flows.md](../design/keel-mvp-1/ux-flows.md),
[ux-copy.md](../design/keel-mvp-1/ux-copy.md) · **Target release:** Phase 1 V1 pilot, then Phase 2 launch (all
P0); Phase 3 V1.1 fast-follow (P1); Later (P2), per PRD §13. There are no hard dates.

## How to read this set

- **Epics follow feature areas.** E-01 to E-13 are V1 (P0). E-14 is V1.1 (P1). E-15 is the P2 placeholder. S-74
  moved from E-14 into E-04 (D-42); new stories S-83 to S-90 sit at the end of the epic they belong to. E-16 (the estimate link, D-83, S-91 to S-97) sits
  after E-06 in this file, though numbered last.
- **Every story traces** to R-n IDs, to JTBD desired outcomes (DO-n) and job stories (JS-n), and, where it
  touches the assistant or a gate, to the PRD's P-nn prompts, N-nn nodes, G-nn gates and M-nn messages (§9.3).
  Design flows (F-n) and design decisions (DD-n) are cited where they settle detail the PRD leaves to design.
- **No UI copy is invented here.** Messages are cited by M-ID (PRD §9.3e; words in `ux-copy.md` §2). Copy with
  no M-ID is cited by its `ux-copy.md` section, and the missing ID is listed under *Scope gaps* (SG-01). Where a
  criterion puts a term in quotation marks ("Price to follow", "Total so far", "Shared", "manual", "estimated
  fee", "profit before your own time"), it's the PRD's own requirement term, used so the criterion is testable.
  It isn't final wording.
- **Example phrasings are placeholders.** The PRD's §9.3b utterances are `[H]` (accepted gap AG-1). Tests cite
  the prompt ID (P-01 to P-11) and the phrasing category from §9.3b (casual, explicit, compound, by customer,
  by job title, by document number, follow-up, noisy audio). Any example phrasing in this file is marked
  `[H — replace with Phase 0 phrasings]`.
- **Side-effect type is `publish`** (PRD §9.3; D-36). So every state-changing story carries the *AI states,
  state-changing only* block: one line per gate, the commit boundary, partial success and the four-state
  terminal summary. Stories with no gate of their own say so rather than inventing one. Ask AI (S-84) is `read`
  per prompt (P-09, P-10) and has no gate.
- **`[H]`** is a hypothesis carried from the PRD or design. **`[TBD — owner]`** is unknown. **`[rule TBD —
  owner]`** is a business rule the PRD doesn't settle: build nothing in its place. **`[NFR TBD — owner]`** is a
  performance number the PRD doesn't give. The plugin's system-limits reference covers ZAIDYN products only, so
  every number here comes from the PRD.
- **Estimates are blank.** GO Commerce has no tracker and no estimation scale yet.
- **Story IDs are durable.** Keep an ID with its story through splits and merges; a new story gets the next
  unused ID (S-112 onward). Never renumber.

### Baseline criteria (referenced by name, not repeated)

- **MONEY-EXACT (R-13, D-29):** every amount is computed by the money engine (S-12) in whole cents with
  decimal or integer-minor-unit arithmetic, never binary floating point and never by a model. Each line is
  rounded to the cent, half up; tax is computed once on the taxable subtotal and rounded once; discounts apply
  before tax. Every acceptance test on an amount asserts the **exact** value to the cent (for example
  `$1,029.99`), never "about", "approximately" or a tolerance. The fixtures in S-12 are the shared test set.
- **NO-INVENTED-FACTS (R-12, D-4, GO Commerce rule):** no price, rate, quantity, tax rate, customer detail or
  any other fact appears on a draft unless it came from the operator's saved rates (R-7), saved customers
  (R-6), profile (R-2), or what the operator said or typed in this request. A missing fact is asked for (M-02)
  or left visibly empty; never guessed.
- **AI-DATA (§9.3 data boundaries; the GO Commerce rule as changed for Keel only by D-58):** **payment data is never
  sent to an AI provider**: cards, bank details and payment-provider records (provider tokens, account details,
  payment records, payment amounts tied to a customer). No Keel data is sent to another GO Commerce app. Customer
  **names, addresses and contact details may be sent** (D-58), on two conditions: the provider doesn't retain or
  train on them (OQ-24) and Legal signs off before TestFlight (OQ-25). Nothing else from a customer record (notes,
  documents, amounts owed) is sent. What may reach the model is set per prompt (PRD v8.4 §9.3) and listed in S-66;
  N-18 keeps payment data out before each call; there's no longer an on-phone removal of customer details.
  **Payment numbers said or typed (D-62):** before any AI call, the phone removes anything that looks like a card,
  bank account or routing number, sends the rest and tells the operator (M-40); the number isn't stored in the
  draft or logs (S-88). If it wasn't payment data, M-40 offers "Add it yourself": the operator picks the line or the
  note (nothing picked in advance, D-65) and types it by hand; **what's typed by hand is never in any AI request**,
  then or later, and is left out quietly, without M-40 again (D-65); otherwise it's saved, synced and printed like
  any field (D-64, log row 18); there's no "send it anyway" (D-64). In Ask AI, M-40 has no "Add it yourself"
  (D-65). Hard
  gate: 0 payment data in any outgoing AI request, tested with planted numbers (S-72 EV-17). **Listly is unaffected**: D-58 applies to Keel only.
- **CUSTOMER-CONFIRMED (R-11, D-58, from the log's row 9):** the customer on a draft is set only from the
  deterministic match (R-6), a pick at G-02, a customer the user creates, or a change the operator asked for by talking or typing (R-16, D-60:
  a saved customer, or a new one started only from details the operator gave, with no address or contact detail
  filled in that the operator didn't give; a new one lives only on the draft, marked "New customer", and is saved to
  the customer list only when confirmed, D-63), and the operator confirms it on the phone before issue. The AI never sets it silently, even when its output names one. Until it's confirmed, G-03
  treats the customer as missing (S-24 AC 10). How a single match is confirmed on screen is `[design — ux-lead]`.
- **LOG-REDACT (R-46, R-50, §9.4):** logs and analytics events never contain document contents, customer
  names, phone numbers, emails, addresses, receipt images, transcripts, Ask AI questions or audio; they hold references (IDs) and
  aggregate buckets only. **Logs stay redacted (D-58)**, even though customer details may now go to the AI provider. A payment number removed
  under D-62 is never logged. For speech, Keel records only that a voice session ran and whether it worked: no
  audio, no words (D-61).
- **AUDIT (R-48):** each state change the story names writes an append-only audit event (actor, time,
  resource, version, before and after), shown on the document or job timeline. S-68 owns the mechanism.
- **TENANT (R-49):** the server derives tenant and actor; every read, write, search, PDF, signed asset URL and
  webhook is tenant-scoped; a cross-tenant ID returns not-found. S-69 owns the tests.
- **A11Y-BASE (R-52):** every control has a VoiceOver label and role; Dynamic Type to the largest size without
  clipped values or hidden actions (DD-41); touch targets at least 44 × 44 pt; status never shown by colour
  alone (DD-09); each story lists only the announcements it adds.
- **IPAD-BASE (R-63, R-64):** works at compact and regular width, portrait and landscape, and in Split View,
  Slide Over and Stage Manager sizes with no clipped, overlapping or unreachable control; size changes keep the
  selected job, the open draft and unsaved input; sheets and the share sheet follow DD-11.
- **OFFLINE (R-44):** if the story's action is in R-44's offline list, it's saved on the phone, marked as
  syncing when back online, and synced in order; a failed sync shows M-35 and keeps the change. If it isn't in
  the list, it shows M-25 and nothing is lost.
- **EVT (R-50):** the events a story owns are named in its criteria; payload rules and the device type and
  size-class fields are defined once in S-70.
- **SYNTH:** test data is synthetic. Use the fixture business "Test Painting Co." and fixture customers such
  as "Sam Rivera" and "Pat Okafor" (invented). Never use real tradespeople, real customers, real addresses,
  real card numbers or live provider keys; payment tests use the providers' sandbox modes only.

### Money fixtures (shared by S-12 and every money story)

All values are synthetic. Totals are what the money engine must return, exactly.

| ID | Inputs | Expected |
|---|---|---|
| MF-1 | Line A: labour 12 hr × $65.00, not taxable. Line B: material 6 gal × $38.49, taxable. Tax 8.25% | A $780.00 · B $230.94 · taxable subtotal $230.94 · tax $19.05 (19.05255 rounded once, half up) · pre-tax total $1,010.94 · total $1,029.99 |
| MF-2 | Line: 2.5 hr × $45.33 | $113.33 (113.325 rounds half up; a binary-float implementation returns $113.32 and fails) |
| MF-3 | Two taxable lines of $10.05 each. Tax 7.5% | Tax $1.51 (once on $20.10 = 1.5075), not $1.50 (per line); total $21.61 |
| MF-4 | Taxable lines totalling $500.00; discount $25.00 (amount); tax 6% | Taxable base $475.00 · tax $28.50 · total $503.50 (discount after tax would give $505.00 and fails) |
| MF-5 | MF-1 plus Line C: material, quantity 1, no saved rate and no price said (unpriced), taxable | Line C shows "Price to follow" with no amount; "Total so far" $1,029.99; 1 item with a price to follow; tax excludes Line C (D-38) |
| MF-6 | Invoice from MF-1 ($1,029.99; pre-tax $1,010.94). Manual payment $500.00 | Balance $529.99 · partially_paid · received before tax $490.75 (500.00 × 1,010.94 ÷ 1,029.99 = 490.7523…) |
| MF-7 | MF-6, then a verified payment of $529.99 | Balance $0.00 · paid · received before tax on this payment $520.19 (remainder: $1,010.94 − $490.75) |
| MF-8 | Lines: $87.50 taxable, $5.50 not taxable; tax 8% → total $100.00, pre-tax $93.00. Payments $33.33, $33.33, $33.34 | Pre-tax parts $31.00, $31.00, then the remainder $31.00 on the settling payment (proportional rounding would give $31.01 and fails) |
| MF-9 | MF-7 (paid in full), then a verified refund of $200.00 | Partly refunded · refunded $200.00 · net received $829.99 · refund before tax $196.30 · net received before tax $814.64 · balance due $0.00 · Invoices → Paid, not Unpaid · job under Paid with a Partly refunded tag (D-41) |
| MF-10 | MF-7, then a verified refund of $1,029.99 | Refunded · net received $0.00 · Invoices → Paid · job under Paid with a Refunded tag (D-41) |
| MF-11 | MF-6 (part-paid $500.00), then a refund of $100.00 (C-20, confirmed by D-43) | Partly refunded · refunded $100.00 · net received $400.00 · balance due still $529.99 · in Invoices → Unpaid for $529.99 · refund adds $0.00 to the amount owed · job stays Open with a Partly refunded tag (D-41) |
| MF-12 | MF-7 with recorded costs $84.00 + $230.00 and a provider-reported fee of $30.12 (synthetic) | Profit before your own time $666.82 ($1,010.94 − $314.00 − $30.12); cash view $666.82 |
| MF-13 | MF-12 after MF-9's refund; the fee stays a cost (DD-25; Q-38 open) | Profit before your own time $470.52 ($814.64 − $314.00 − $30.12) |
| MF-14 | Estimated fee from a **synthetic test schedule** of 3.0% + $0.25 (a test value only, not any provider's rate) on a $1,029.99 payment | $31.15 (31.1497, rounded once, half up to the cent: D-55 [H — eng lead] applies D-29 to fee estimates) |
| MF-15 | **Overpayment cap (D-54).** MF-6 (part-paid, balance $529.99), then a manual payment entered as $600.00, with "record the balance" chosen | Recorded $529.99 · balance $0.00 · paid · extra $70.01 noted on the payment as change given or tip · cash collected on the invoice $1,029.99 (the $70.01 isn't counted as revenue or cash) · received before tax on this payment $520.19 (the remainder, $1,010.94 − $490.75) · no customer credit |
| MF-17 | **Per-unit lines (D-82).** Rates reused from MF-1 and MF-3 (synthetic; no new rates). Line A: labour, 412.5 sq ft × $10.05, not taxable. Line B: material, 36.75 linear ft × $38.49, taxable. Line C: labour, 3 room × $65.00, not taxable. Tax 8.25% | A $4,145.63 (4,145.625 rounds half up) · B $1,414.51 (1,414.5075) · C $195.00 · taxable subtotal $1,414.51 · tax $116.70 (116.697075 rounded once, half up) · pre-tax total $5,755.14 · total $5,871.84. A binary-float B gives 1,414.5075000000002 and must not be relied on; decimal arithmetic only. Assumes at least two decimal places for a quantity `[TBD — eng lead]` |
| MF-18 | **Deposit on the estimate link (D-84): a percentage of the total including tax, credited on the final invoice.** The percentage, **50%, is `[H — example only]`**: no default or range is set. MF-17's estimate (total $5,871.84; pre-tax $5,755.14), approved on the link; deposit 50% of $5,871.84; verified; the final invoice converted with no change; then a verified payment of the balance | Deposit $2,935.92 (2,935.920, no rounding needed) · final invoice total $5,871.84 − deposit paid $2,935.92 = balance due $2,935.92 · deposit received before tax $2,877.57 (2,935.92 × 5,755.14 ÷ 5,871.84) · after the final payment: balance $0.00, paid, received before tax on it $2,877.57 (remainder, $5,755.14 − $2,877.57) · cash collected $5,871.84, never double-counted |
| MF-19 | **Deposit rounding (D-84; rounding proposed `[H]`: once, half up, on the total, D-29).** 50% `[H — example only]` of MF-1's total $1,029.99. With MF-5 (a "Price to follow" line) the base is "Total so far", also $1,029.99, if an estimate with unpriced lines may carry a deposit `[TBD — PM, OQ-52 (1)]` | Deposit $515.00 (514.995 rounds half up; round-half-even or binary float may give $514.99 and fails) · final invoice $1,029.99 − $515.00 = balance due $514.99 |
| MF-20 | **Final invoice below the deposit: the difference is refunded (D-84).** MF-18's deposit $2,935.92 paid; the final invoice comes to MF-1's total $1,029.99 (the work was reduced; amounts reused from MF-1); the operator confirms the refund | Balance due $0.00 · refund to the customer $1,905.93 ($2,935.92 − $1,029.99) · no credit carried (D-54) · cash collected net $1,029.99. How the refund is issued and any refund fee are `[TBD — eng lead, OQ-52 (1)]`; its received-before-tax effect depends on tax on the credit `[TBD — accountant advisor]`, so no pre-tax value is asserted |
| MF-16 | **Refund-to-costs cap (D-48).** MF-9 (net received $829.99), then a manual refund entered as $900.00 | Field shows up to $829.99 · recorded $829.99 · Refunded · net received $0.00 (never below) · excess $70.01 not recorded as a refund; offered as a cost on the job. If it's added, with MF-12's costs: costs $384.01 ($314.00 + $70.01); refund before tax $814.64 (829.99 × 1,010.94 ÷ 1,029.99 = 814.6398…; the remainder rule gives the same, so SG-06 doesn't affect it); net received before tax $0.00 ($1,010.94 − $196.30 − $814.64); profit before your own time −$414.13 ($0.00 − $384.01 − $30.12) |

Discount allocation across a mix of taxable and non-taxable lines, the result of a zero or negative total, and the
status after refunding everything received on a part-paid invoice, aren't settled by the PRD (SG-03, SG-04, SG-19).
No fixture asserts them. MF-15 and MF-16 were checked with decimal arithmetic (Python `decimal`, ROUND_HALF_UP) on
2026-12-10; MF-17 to MF-20 on 2026-12-11.

---

## Epic overview

| Epic | Name | Release | Priority | Stories |
|---|---|---|---|---|
| E-01 | Onboarding, sign-in (at Pro or a first link, D-92), navigation and My Biz | V1 | P0 | S-01 to S-06 |
| E-02 | Saved rates, tax and customers | V1 | P0 | S-07 to S-11 |
| E-03 | The money engine | V1 | P0 | S-12 |
| E-04 | Drafting an estimate (by hand, by voice, by text) | V1 | P0 | S-13 to S-23, S-74, S-83, S-90 |
| E-05 | Issue, PDF and share | V1 | P0 | S-24 to S-28 |
| E-06 | Estimate answers: accept, decline, expire, revise | V1 | P0 | S-29 to S-32 |
| E-16 | The estimate link: review, approve, sign, pay a deposit (D-83); ask for changes and a thread (D-88) | V1 | P0 (S-91 to S-97); `[TBD — PM]` (S-98 to S-100) | S-91 to S-97 (blocked on OQ-52 (1), (2), (4), (5)); S-98 to S-100 (blocked on OQ-54) |
| E-17 | Morning briefing, read only and opt in (D-89, D-90) | TBD | `[TBD — PM]` | S-101 to S-110 (blocked on the backend and OQ-55; S-105 on the eng lead's stale-data threshold; S-107, S-108 on privacy; S-110 on email compliance, OQ-55 (13); S-109 and S-110 unblocked from R-67 and D-36 by D-91) |
| E-07 | Invoicing | V1 | P0 | S-33 to S-36 |
| E-08 | Getting paid: provider, pay links, payments, refunds, Invoices, notifications | V1 | P0 | S-37 to S-48, S-86 |
| E-09 | Jobs, Home, costs and the job profit card | V1 | P0 | S-49 to S-55, S-85 |
| E-10 | The free job, the paywall and Pro | V1 | P0 (S-111: `[TBD — PM]`, D-94) | S-56 to S-59, S-89, S-111 (blocked on OQ-57) |
| E-11 | Learning: tips, the walkthrough, help and Ask AI | V1 | P0 | S-60 to S-62, S-84 |
| E-12 | iPad | V1 | P0 | S-63 to S-64 |
| E-13 | Privacy, trust and platform | V1 | P0 | S-65 to S-73, S-87, S-88 |
| E-14 | V1.1 fast-follow | V1.1 | P1 | S-75 to S-82 |
| E-15 | Later (R-53 to R-60) | Later | P2 | none (placeholder) |

**Sequencing (the real dependencies):**
1. **Foundations first:** S-12 (money engine), S-66 (AI gateway, data boundaries and redaction), S-68 (audit), S-69
   (tenant isolation), S-73 (design-system components), S-02 (account) and S-38 (payments adapter) unblock most
   others.
2. **The quote chain is sequential:** S-07/S-08/S-09 → S-13 → S-14 → S-15 → S-16/S-17/S-18/S-19 → S-90 (unit quantities, D-82) → S-24 → S-25
   → S-26 → S-27 → S-28. S-72 (eval gate) must pass before S-15 can be accepted for the pilot.
3. **Answers and invoicing:** S-25 → S-29/S-30/S-31/S-32 → S-33 (the estimate link, D-83: S-91 → S-92 → S-93 → S-94 →
   S-95, S-97 → S-96, after S-27, S-37, S-38 and S-42; blocked until OQ-52 is answered; S-92 and S-93 first, as they need
   no deposit). Then S-33 → S-34 → S-35 → S-36. The "Price to follow" case
   is settled by D-40 (an invoice can be made; it can't be issued until every line is priced).
4. **Getting paid:** S-37 and S-38 → S-39 → S-40/S-41 → S-42 → S-43 → S-44/S-45/S-46 → S-86 → S-47 → S-48.
5. **Jobs and profit:** S-49 → S-50/S-51; S-52 → S-53; S-46 + S-52 → S-54 → S-85; S-55 last (it reads all of them).
6. **Free job and Pro:** S-59 (entitlements) → S-56 → S-58 → S-89 (view-only Free); S-22 → S-89; S-54 + S-43 → S-57.
7. **Learning and iPad** run alongside, once the screens they point at exist; S-62 → S-84.
8. **The new AI stories (v8):** S-74 (change a draft, D-42), S-83 (suggested note, D-52) and S-84 (Ask AI, D-46)
   need S-66, S-67 and S-72, and **the AI data review (OQ-23: payment data and the provider's terms, narrowed by
   D-58) before any of them sends data to a provider**; the provider is `[TBD — PM, OQ-24]` and must not retain or
   train on the data (D-58). S-87 (the per-build notice) is built from the registered list of AI-calling features
   (D-56), says customer names and addresses are sent (D-58), and Legal approves its release wording and signs off
   the data rule before TestFlight (OQ-25). S-88 (payment numbers said or typed are removed on the phone before any
   AI call, D-62) sits with S-66 and S-72: its planted-number tests are part of EV-17's hard gate.

### Gate coverage (G-01 to G-10: approve, cancel, what's irreversible)

| Gate | Approve covered in | Cancel covered in | Irreversible past it (stated in) |
|---|---|---|---|
| G-01 clarification | S-16 AC 1–3; S-74 AC 3–4 | S-16 AC 5 | Nothing (S-16, S-74) |
| G-02 disambiguation | S-17 AC 1–4; S-29 AC 7; S-44 AC 6; S-52 AC 4; S-74 AC 4, AC 12–13 (change of customer, D-58, D-60) | S-17 AC 6 | Nothing (S-17) |
| G-03 validation warning | S-24 AC 1–6, AC 9 (unpriced lines block an invoice, D-40), AC 10 (an unconfirmed customer blocks issue, D-58; S-16 AC 9) | S-24 AC 7 | Nothing (S-24) |
| G-04 issue confirmation | S-25 (estimate); S-31 (extend); S-32 (revision); S-35 (invoice) | S-25 AC 6; S-32 AC 8; S-35 AC 6 | The version is frozen and numbered; the number is never reused (S-25, S-35) |
| G-05 share sheet | S-27 AC 1–3 | S-27 AC 4 | The client has the document; Keel can't recall it (S-27) |
| G-06 pay-link approval | S-39 AC 1–4 | S-39 AC 6 | A live link exists at the provider; deactivatable until paid; a payment through it is refundable only at the provider (S-39) |
| G-07 record confirmation | S-29 (accept); S-30 (decline); S-44 (payment); S-45 (refund, capped at net received, D-48); S-86 (payment capped at the balance, D-54) | S-29 AC 8; S-30 AC 7; S-44 AC 8; S-45 AC 8; S-86 AC 4 | Nothing permanent: each is revertible or deletable with an audit entry (S-29, S-30, S-44, S-45, S-86); a manual payment also has Undo while its in-app confirmation shows (S-44 AC 9, D-50) |
| G-08 void (and the G-08 pattern) | S-36 AC 1–3; pattern: S-11 (customer delete), S-45 AC 7 (manual refund delete), S-52 AC 7 (cost delete), S-65 AC 5 (account delete) | S-36 AC 6; S-11 AC 6; S-52 AC 7; S-65 AC 6 | The void is permanent; the number stays on record (S-36). Deletions per each story |
| G-09 retry-recovery | S-40 AC 3–5 | S-40 AC 6 | Nothing new is created until the check completes (S-40) |
| G-10 suggested note (new, v8) | S-83 AC 2 (Accept), AC 3 (Edit) | S-83 AC 3 (cancel an edit), AC 4 (Dismiss) | Nothing: an accepted note is still a draft field; it reaches the customer only through G-04 and G-05 (S-83) |

---

## Traceability spine

**The PRD's §9.3f is authoritative.** In v7 its Story and Test columns read "TBD at story stage", so this file
proposed them (accepted gap AG-4). **PRD v8 copies this spine into §9.3f** (the PM approved the PRD edit,
2026-12-10), so AG-4 is closed. The table below matches §9.3f v8.4: EV-17 checks payment data only (D-58), EV-19 is
new (customer confirmed, D-58), and the notice row is new (D-56). **v8.2:** M-40 joins every row that sends text to
the AI; a new row for payment numbers left out of AI requests (D-62, S-88); S-74 AC 13–14 (D-60, D-62); EV-17 uses
planted numbers (D-62). **v8.3:** the change-a-draft row gains M-33 (a new customer's duplicate check at
confirmation, D-63) and S-74 AC 15–16 (D-63, D-64); the payment-numbers row gains "Add it yourself" and S-88 AC 9–11
(D-64); EV-17 also covers a number typed by hand after M-40 (D-64). **v8.4:** the change-a-draft row notes that M-40
isn't shown again for a hand-typed number (D-65); both Ask AI rows gain M-40 without "Add it yourself" and S-84 AC 10
(D-65); the payment-numbers row gains "Add to which line?", Ask AI and no repeats, with S-88 AC 12–13, S-74 AC 14 and
S-84 AC 10 (D-65). **v8.6:** the payment-numbers row gains "A new line" (D-66) and a number typed straight into a field (D-65, log row 21); the costs-card row shows the card on the job and on Home (D-68), with S-85 AC 9 and S-55 AC 7. **v8.7:** the AI drafting allowance row gains D-71 (only AI work counts) and S-22 AC 10–11; the costs-card row gains the count (one dismissal counts once, log row 29; the free job's skip doesn't count, D-70), with S-85 AC 10–11 and S-57 AC 6. **v8.8:** the AI drafting allowance row splits the count by plan: free, D-53's rule kept by D-72 (a customer and a line, so a hand-built draft can count); Pro, D-71 with its edges (D-73 to D-75, log row 35); S-22 AC 9–14 and S-21 AC 3. **v8.9:** the AI drafting allowance row is one rule again: only AI work counts on both plans (D-71, D-76), with the edges on both (D-73 to D-75, D-77, log row 35) and an edited or dismissed note suggestion (D-78); S-22 AC 9–14, S-20 AC 3 and S-83 AC 10. The earlier "S-21 AC 3" was a mislabel for S-20 AC 3, which holds the cancelled-or-failed-run criterion. Test references are `S-nn AC n` (the story's
acceptance criterion) or `EV-nn` (the eval rows in S-72).

| Capability | Prompt ID | Slots | Node IDs | Gate IDs | Failure paths | Message IDs | Story | Test |
|---|---|---|---|---|---|---|---|---|
| Draft an estimate (R-10 to R-13) | P-01, P-02 | customer, lines, quantity, unit, rate, tax, title, expiry | N-01 to N-08 | G-01, G-02, G-03 | speech not understood; no rate; several matches; check this; AI unavailable; cap; offline; cancel | M-01 to M-05, M-11, M-12, M-18, M-20, M-25, M-31, M-40 | S-14, S-15, S-16, S-17, S-18, S-19, S-20, S-22, S-23, S-24, S-88, S-90 (unit quantities, D-82) | S-90 AC 1–9 and EV-20 (D-82); S-14 AC 1–8; S-15 AC 1–9; S-16 AC 1–9; S-17 AC 1–7; S-18 AC 1–8; S-19 AC 1–6; S-20 AC 1–6; S-22 AC 1–9; S-23 AC 1–6; EV-01 to EV-06; EV-17 (payment data only, D-58); EV-19 (customer confirmed, D-58) |
| Change a draft (R-16, P0, D-42) | P-03 | target line, change, price said | N-02, N-18, N-03 to N-08 | G-01, G-02 | several matches; no rate; whole-line price; change of customer (a saved one, or a new one from the operator's details, D-60, kept only on the draft as "New customer" until confirmed, D-63); duplicate found at confirmation (D-63); payment number said or typed (D-62); a number typed by hand after M-40, left out of a later change quietly, without M-40 (D-65), and which that change couldn't see (D-64; [TBD — eng lead]); AI unavailable; cap; offline | M-02 to M-04, M-11, M-24, M-25, M-33, M-39, M-40 | S-74 | S-74 AC 1–16; EV-07, EV-14, EV-17, EV-19 |
| Suggested note to the customer (R-69, D-52) | P-11 | source text | N-18, N-05 | G-10 | no source text; AI unavailable; offline; dismissed | M-36, M-40 | S-83 | S-83 AC 1–9; EV-15, EV-17 |
| Ask AI: how-to (R-68, D-46) | P-09 | help topic | N-01, N-02, N-18, N-20 | — (`read`) | not covered; near-miss; offline; a payment number in the question: M-40 without "Add it yourself" (D-65) | M-37, M-19, M-25, M-40 | S-84, S-62 | S-84 AC 1–2, 7–8, 10; S-62 AC 5; EV-18 |
| Ask AI: record question routed to a screen (R-68, D-46) | P-10 | screen and filter; job or customer named | N-01, N-02, N-18, N-19 | — (`read`) | can't route; several matches; offline; a payment number in the question: M-40 without "Add it yourself" (D-65) | M-37, M-03, M-25, M-40 | S-84 | S-84 AC 3–6, 9–10; EV-16, EV-17 |
| Issue (R-17, R-24) | P-05 | document | N-09, N-10 | G-03, G-04 | offline; cancel; unpriced lines on an invoice (D-40) | M-04 to M-06, M-08, M-18, M-25 | S-24, S-25, S-35 | S-24 AC 1–10 (AC 10: customer confirmed, D-58); S-25 AC 1–10; S-35 AC 1–8 |
| Pay link (R-28, R-29) | P-05 | pay link decision | N-11, N-15 | G-06, G-09 | provider unavailable; ambiguous result; partial success; failed card payment (link stays active, D-55 [H]) | M-07, M-10, M-13, M-17 | S-39, S-40, S-41 | S-39 AC 1–9; S-40 AC 1–8; S-41 AC 1–7 |
| Share (R-19) | P-05 | recipient and app | N-12, N-13 | G-05 | share cancelled (partial success) | M-09, M-13 | S-27, S-28 | S-27 AC 1–8; S-28 AC 1–5 |
| Record acceptance and convert (R-20, R-22) | P-04 | estimate (expired included, D-51) | N-03, N-04, N-16, N-08 | G-02, G-07 | several matches; expired; cancel | M-03, M-21, M-18 | S-29, S-33 | S-29 AC 1–10; S-33 AC 1–8; EV-08 |
| Estimate link: review, approve or decline, sign, pay a deposit (R-42, R-43, D-83) | — (customer web page; no AI) | — | N-12, N-13, N-15 | G-05 (share); the deposit approved before sending (gate design `[ux-lead]`) | link expired or superseded; declined; deposit payment failed or pending; provider unavailable; operator view-only (`[rule TBD — PM]`) | `[copy — ux-lead; no M-IDs yet]` | S-91 to S-97 | S-91 to S-97 AC; MF-18 to MF-20 (example percentage `[H]`) |
| Record a decline (R-20) | — (UI only in V1) | estimate version, reason | N-16, N-17 | G-07 | offline; sync failed; free job | M-21, M-32, M-35 | S-30 | S-30 AC 1–9 |
| Record a manual payment (R-31) | P-06 | invoice, amount, method, date | N-03, N-04, N-16, N-13 | G-02, G-07 | several matches; amount above balance (capped, D-54) | M-03, M-22, M-15 (manual variant, in-app, D-50) | S-44, S-86 | S-44 AC 1–10; S-86 AC 1–8; EV-09 |
| Payment events (R-29, R-30) | — (provider event) | — | N-15 | — | duplicate; out of order (status only moves forward, D-55 [H]); failed; refunded | M-14 to M-16 | S-42, S-43, S-48 | S-42 AC 1–10; S-43 AC 1–9; S-48 AC 3–6 |
| Void (R-25) | — (UI only in V1) | document | N-16 | G-08 | has confirmed payments | M-23 | S-36 | S-36 AC 1–9 |
| Payment reminder (R-34, P1) | P-07 | invoice | N-02 to N-08, N-12 | G-02, G-05 | AI unavailable | M-03, M-09, M-11 | S-78 (V1.1) | S-78 AC 1–6; EV-10 |
| Record a job cost (R-36) | P-08 | amount, job | N-03, N-04, N-16 | G-02 | several matches; unassigned | M-02, M-03 | S-52, S-53 | S-52 AC 1–9; S-53 AC 1–5; EV-11 |
| Near-miss refusals | all | — | N-02, N-14 | — | refused | M-19 | S-21 | S-21 AC 1–8; EV-12, EV-13 |
| Record a manual refund (R-31, D-35, D-48) | — (UI only; "Refund Dave" is a near-miss) | amount, date, note | N-16, N-17 | G-07; delete uses the G-08 pattern | amount above net received (capped; the rest can be added as a cost); offline; sync failed | M-22, M-35 | S-45 | S-45 AC 1–10 |
| Revise or extend an estimate (R-20, R-21) | — (UI only in V1) | estimate version | N-08, N-09, N-10 | G-04 | discard draft; previously accepted | M-06, M-18 | S-31, S-32 | S-31 AC 1–8; S-32 AC 1–10 |
| Undo decline / undo acceptance (R-20, D-19) | — | estimate version | N-16 | G-07 | newer version issued; invoice exists | M-21 | S-29, S-30 | S-29 AC 5–6; S-30 AC 5–6 |
| AI drafting allowance (R-47, D-34, D-79; what counts: D-71 on both plans by D-76, with D-73 to D-75, D-77 and D-78) | P-01 | — | N-15 | — | free cap (3 in total, D-79; at 0, the free job can still be finished by hand and the rest is view only, D-81, D-80) and Pro fair use, one rule: a draft built only by hand never counts (D-71, D-76); undone change, accepted or edited note suggestion and deleted draft still count and are never given back (D-73 to D-75, D-77, D-78); a dismissed suggestion, or a cancelled or failed run, doesn't (D-78, D-71, D-77); lapsed | M-20 | S-22, S-20, S-83, S-89 | S-22 AC 1–15; S-20 AC 3; S-83 AC 10; S-89 AC 1–7 |
| Offline write and sync (R-44) | — | — | N-17 | — | sync failed; two-device conflict | M-25, M-35 | S-23 | S-23 AC 1–6 |
| Prompt injection in a transcript (§9.3b) | P-01 | — | N-02 | — | instruction inside job text | — | S-21, S-72 | S-21 AC 5; EV-13 |
| Costs card for any job paid in full (R-4(d), D-49), on the job and on Home (D-68) | — (UI only) | — | — | — | dismissed in either place, which clears both and Home's item (D-68) and counts once (log row 29); 3 dismissals on jobs other than the free job (Stop reminding me; the free job's skip doesn't count, D-70) | M-30 | S-85, S-55, S-57 | S-85 AC 1–11; S-55 AC 7; S-57 AC 5–6 |
| AI notice built from the registered list (R-51, D-47, D-56, D-58) | — (every AI-calling prompt: P-01 to P-03, P-09 to P-11) | — | N-18 | — | a feature calls the AI without being on the list (the test fails); test build ("Test · not AI") | M-38 | S-87, S-66, S-03 | S-87 AC 1–11; S-66 AC 10; S-03 AC 1 |
| Payment numbers left out of AI requests (D-62, §9.3 data boundaries) | P-01 to P-03, P-09 to P-11 (any text sent to the AI) | — | N-18 | — | text that looks like a card, bank account or routing number; detection method [H — eng lead], using checks real payment numbers pass (D-64); a number removed that wasn't payment data: "Add it yourself", which asks "Add to which line?" (the draft's lines, the note and "A new line", nothing picked in advance, D-65, D-66), typed by hand, never sent to the AI, no "send it anyway" (D-64); in Ask AI, M-40 without "Add it yourself" (D-65); a number typed by hand left out of later requests quietly, with no M-40 again (D-65); a later AI change and a hand-typed field it couldn't see ([TBD — eng lead], §15) | M-40 | S-88, S-66, S-74, S-84 | S-88 AC 1–13; S-66 AC 11; S-74 AC 14, 16; S-84 AC 10; EV-17 (planted numbers; a number typed by hand) |

Of the last nine rows, six are the rows v7 of this file proposed (now in §9.3f), then the costs card (v8), the AI notice (v8.1) and payment numbers left out of AI requests (v8.2). **Empty cells
reported, not filled:** none in the Story column. The eval rows EV-01 to EV-19 have no corpus yet (Phase 0 provides
at least 200 phrasings per prompt type, D-55 [H]); thresholds other than the hard gates and the ≥ 95% field accuracy
are `[TBD — eng lead]` (S-72).

---
## Scope gaps identified

Things the PRD doesn't settle, surfaced for the PM rather than decided here. Conflicts between sources are
listed separately in *Conflicts* at the end of this file (CF-n), and questions in *Open questions* (OQ-n).

| ID | Gap | Affects | Suggested owner |
|---|---|---|---|
| SG-01 | **Messages a story needs that have no PRD M-ID.** The copy exists in `ux-copy.md` (cited by section) but §9.3e has no ID for: the free AI drafts-left indicator and "that was your last free draft" (ux-copy §2, "Free AI drafts left, no M-ID"); "Price to follow", "Total so far" and the count of items with a price to follow on screen, PDF and share message (D-38, wording [H]); the paywall, Renew Pro and purchase-failed states (ux-copy §3.5); the Pro-ended Home notice; microphone permission denied; the "saved on this phone" sync status; the lock-screen and unlocked notification strings (ux-copy §3.6, DD-20); the delete-account screens (ux-copy §3.10); customer archive and delete warnings (ux-copy §3.8). Stories cite the section and mark these `[copy — ux-lead; no M-ID]` | S-03, S-18, S-22, S-23, S-26, S-27, S-48, S-58, S-59, S-65, S-11 | PM + `ux-lead` |
| SG-02 | **No fee schedule values.** R-32 needs a configured per-provider schedule with an effective date; no values are given. D-55 [H] settles the source (the provider, cited, never typed in) and the rounding (once, half up); the values are still `[TBD — eng lead]`. MF-14 uses a synthetic test schedule only | S-46, S-54 | Eng lead |
| SG-03 | **Discount allocation when a document has both taxable and non-taxable lines.** R-13 says discounts apply before tax but not how a document-level discount splits between the taxable and non-taxable parts | S-12, S-13 | Eng lead + accountant advisor |
| SG-04 | **Zero and negative totals.** R-13 requires fixtures for "zero and negative cases" but not the expected behaviour (for example, a discount larger than the subtotal: blocked, or floored at $0.00?) | S-12, S-13, S-24 | Eng lead + PM |
| SG-05 | **Overpayment.** **Closed by D-54:** capped at the balance; the extra is noted and not counted; no customer credit (S-86, MF-15) | S-44, S-86 | — |
| SG-06 | **Pre-tax split of refunds.** R-37 defines the remainder rule for payments ("on the last payment that settles the invoice") but not for refunds. **Narrowed by PRD D-110 (2026-12-15):** the pro-rata split itself is confirmed by the PM; the refund remainder rule isn't covered and stays open | S-43, S-54 | Eng lead + accountant advisor |
| SG-07 | **Out-of-order event precedence.** Answered provisionally by D-55 [H]: status only moves forward (pending → confirmed → refunded) | S-42 | Eng lead (to confirm) |
| SG-08 | **What counts as one AI draft, and the fair-use reset** (design Q-34, Q-35). **Narrowed by D-71 (PRD v8.7), D-72 to D-75 (PRD v8.8) and D-76 to D-78 (PRD v8.9):** on both plans, a draft counts only once AI has drafted or changed something in it, hand-added lines never count, and the edges are settled (S-22 AC 9–14); the free 3 stay a total (S-22 AC 12). Still open: the reset; an AI change or suggestion on an uncounted draft at the cap, and a suggestion edited to nothing (OQ-49) | S-22 | PM + eng lead |
| SG-09 | **Text field limits** are `[TBD — eng lead]` (§9.3c: 255 default; line descriptions 1,000 [H]; notes 2,000 [H]; D-39 sets the note to the customer at 1,000) | S-06, S-09, S-13, S-52 | Eng lead |
| SG-10 | **Defaults** for estimate expiry and payment terms (design Q-18), and the numbering prefix format (R-2) | S-06, S-25, S-35 | PM |
| SG-11 | **Cost categories:** the "short fixed list" (R-36) isn't defined (design Q-19) | S-52 | PM |
| SG-12 | **"Export all data" (R-51) has no format or contents.** R-40 (P1) defines the accountant export; R-51's P0 export doesn't say what's in it or in what format | S-65 | PM + eng lead |
| SG-13 | **Transcript retention after issue** is `[TBD — Legal]` (R-10), and "unless the user keeps it" has no control specified | S-15, S-65 | Legal + PM |
| SG-14 | **Deleting a manual payment:** R-31 allows it "with an audit entry" but doesn't name the confirmation pattern; the design uses the G-08 pattern for a manual refund (F-21). The stories apply the G-08 pattern to both `[H]` | S-44, S-45 | PM + `ux-lead` |
| SG-15 | **Licence number, signature line, state notices** (design Q-67, Q-70) aren't in R-2 or R-18. Not added; listed so the PDF stories aren't mistaken for complete in those states | S-06, S-26 | PM + Legal |
| SG-16 | **Pay-link part payments:** whether Stripe and Square each allow a payment below the link amount is `[TBD — eng lead]` (R-28). Whether a link stays active after a failed card payment is answered provisionally by D-55 [H]: it does | S-41, S-42 | Eng lead |
| SG-17 | **Re-authentication for account deletion** is `[H — eng]` (flow 19c, DD-40) | S-65 | Eng lead |
| SG-18 | **Processing fees on a refunded payment** (design Q-38): whether the providers return the fee decides whether profit keeps it as a cost. MF-13 and MF-16 assume it stays (DD-25) | S-46, S-54 | Eng lead |
| SG-19 | **Refunding everything received on a part-paid invoice.** D-48 caps a refund at net received, and C-20 keeps the balance due; the status when net received reaches $0.00 but a balance is still due (Refunded, or Partly refunded with money owed) isn't stated. No fixture asserts it | S-43, S-45 | PM + eng lead |
| SG-20 | **Messages with no M-ID, new in v8:** the overpayment-cap choice at G-07 (S-86), the refund-cap line and "add the rest as a cost" link (S-45), the costs card's Stop reminding me and its My Biz setting (S-85), the chat capture's Draft saved and Delete draft (S-14). Stories mark them `[copy — ux-lead]` | S-14, S-45, S-85, S-86 | `ux-lead` |

**Foundational concepts check:** not applicable. Keel isn't a ZAIDYN product and has no `product-*.md` in the
ZAIDYN product-context pack. The equivalent here is PRD §9.2b (business rules, state machines, data model):
S-12 (money), S-25 and S-35 (immutable versions and numbering), S-43 (invoice state machine), S-36 (void), S-52
(job costs), S-68 (audit) and S-69 (tenancy) account for it.

---
# E-01 Onboarding, sign-in, navigation and My Biz (V1 · P0)

**Goal:** a first-time tradesperson gets from install to a first estimate with an account, business basics
and the AI notice seen, without being asked to pay; and can always find their business settings. KR2 (first
estimate issued within 5 minutes of install) depends on this epic.
**Out of scope:** the paywall (E-10); notification permission (asked later, S-48); the walkthrough itself (S-61).
**Sequencing:** S-02 → S-01 → S-03; S-04, S-05 and S-06 in parallel once S-73 lands.

## [S-01] Set up my business in a few steps, with nothing to pay

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson installing Keel for the first time, I want a short
set-up that asks only for my business basics and lets me skip the rest, so that I can quote my first job
within minutes without paying.
**Design:** F-0 (ux-keel-design §8); detailed-prototype onboarding states ending at [wtOffer]
**Traces to:** R-1 (as amended by D-92) · R-2, R-7, R-8, R-27, R-51, R-62 · D-2, D-23, D-24, D-92 · JS-1, JS-3 · DO-1, DO-3 · KR2
**Applicable for:** iPhone and iPad (IPAD-BASE); new accounts only. A returning user lands on Home (S-55).
**Impact areas:** account (S-02) · business profile (S-06) · tax (S-08) · saved rates (S-07) · getting paid (S-37) · AI notice (S-03) · walkthrough offer (S-61) · tips (S-60) · events (S-70)

**Acceptance Criteria**

*Functional Requirements*
1. Given a first launch, when onboarding starts, then the steps appear in this order: Welcome (states the
   first job is free with no card needed) → Business basics → Default tax → Saved rates → Getting paid →
   Microphone and AI notice (S-03), with a progress indicator "step n of 6" on the six numbered steps (R-1).
   **Amended by D-92:** there's no sign-in step; sign-in is asked for later, only at Pro or a first estimate or pay
   link (S-02). *Until v9.12:* "Welcome → account sign-in (S-02) → Business basics → …".
2. Given Business basics, then it asks for business name (required), trade (a short trades list plus "other"),
   contact email and phone, timezone, currency fixed to USD, and an optional logo.
3. Given Default tax, then the user sets a rate (S-08) or chooses "I'll set it per job"; given Saved rates, the
   user adds a few items (S-07) or skips; given Getting paid, the user connects now (S-37) or later.
4. Given any optional step, when the user skips it, then onboarding continues and the step can be finished
   later from My Biz (S-05).
5. Given the last step, then the walkthrough offer shows: Show me starts S-61; Skip opens a new estimate (S-14).
   Either way, first-run tips (S-60) appear on each key screen's first visit.
6. Given an onboarding session is interrupted (app closed), when it reopens, then completed steps are kept and
   onboarding resumes at the first incomplete step `[H — eng lead]`.
- [ ] Validation: business name empty → the step can't advance, and the error names the field and the fix
  `[copy — ux-lead]`; email and phone formats are checked on Continue.
- [ ] Must not: no step asks for payment or card details (R-1, D-2).
- [ ] Must not: no step asks the user to sign in or create an account (D-92).
- [ ] Must not: the Welcome screen doesn't say "from GO Commerce" (D-23, D-24).
- [ ] Must not: notification permission isn't asked during onboarding (R-67).
- [ ] Rest of the functionality should remain As-Is — this is a new app; nothing else changes.

*Non-Functional Requirements*
- [ ] NFR: KR2 is measured from install to first issued estimate (S-70); onboarding's own time target is
  `[NFR TBD — PM, from the Phase 0 prototype test]`.
- [ ] A11Y-BASE; the step change is announced ("step n of 6").
- [ ] EVT: install; each onboarding step completed or skipped; walkthrough offered (S-70).
- [ ] AUDIT: business profile creation and settings changes (R-48).

*AI states* — not applicable: onboarding has no AI behaviour. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** sign-in mechanics (S-02); the notice wording (S-03); tips (S-60).
**Optional engineering subtasks:** ~~persist onboarding progress server-side so it resumes on another device `[H]`~~
(not possible before sign-in, D-92; onboarding progress stays on the phone).
**Dependencies:** S-06, S-07, S-08, S-37, S-03, S-73 (S-02 no longer, D-92).
**Open questions:** step order is [H], tested in the prototype (R-1 notes).
**Test data needs:** a fresh synthetic account; "Test Painting Co."
**Labels / components:** v1 · onboarding · **Estimate:** —

---

## [S-02] Sign in once with my GO Commerce account, when Pro or a link needs it

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want to sign in with Apple, Google or email using
one GO Commerce account, so that if I already use another GO Commerce app I don't make a second account.
**Design:** F-0's account step, moved out of onboarding by D-92 `[design — ux-lead: where the sign-in prompt sits]`; R-66's
Account row
**Traces to:** D-92 · R-1 (as amended: no sign-in in onboarding) · R-5 · R-28 · R-42 · R-44 · R-66 (Account row) · D-24
**Applicable for:** all devices; users who subscribe to Pro or send a first estimate or pay link (D-92). A free user who
never does either never signs in.
**Impact areas:** shared GO Commerce identity · entitlements (S-59) · My Biz Account row (S-05) · account deletion (S-65)

**Acceptance Criteria**

*Functional Requirements*
1. Given a user who isn't signed in, when they subscribe to Pro (S-59), first send an estimate link (S-91), or first
   create a pay link (S-39), including on the free job (D-85), then they're asked to sign in with Apple, Google or
   email, and a new user gets a GO Commerce account (D-92). **Amended by D-92:** sign-in is no longer an onboarding
   step. *Until v9.12:* "… then a GO Commerce account is created and Keel's onboarding continues at Business basics."
1a. Given they decline to sign in, then the purchase, link or pay link doesn't go ahead, and nothing on the phone
   changes; the invoice or estimate stays issued and can still be shared as a PDF `[H]`.
1b. Given the first sign-in succeeds, then the phone's records are uploaded once (the first-sign-in import, sync design
   §6), and they sync from then on (S-23); an issued estimate or invoice keeps its number and contents exactly.
2. Given someone who already uses another GO Commerce app (for example Listly) signs in with that account, then
   they're signed in, and a screen says one sign-in covers both `[copy — ux-lead, per the app-identity guideline
   row 6]`.
3. Given a signed-in user, when they open My Biz → Account, then it shows "Your GO Commerce account", the email,
   the GO Commerce apps the account is used in, and each app's plan separately (R-66, D-24).
4. Given sign out, then local data stays protected; whether the next launch asks for sign-in or continues as a free
   user who isn't signed in is `[rule TBD — PM, OQ-56 (4)]`. *Until v9.12:* "… and the next launch asks for sign-in."
5. Given a free user who isn't signed in, then whether they can sign in from My Biz → Account voluntarily (for backup),
   and what Account shows them, is `[rule TBD — PM, OQ-56 (4)]`; build nothing for it until decided.
- [ ] Must not: Keel's data (customers, documents, payments, costs) is never readable by another GO Commerce
  app on the shared account; only identity is shared (D-24, GO Commerce rule).
- [ ] Must not: a Keel Pro purchase never grants another app's plan, or the reverse (R-5).
- [ ] Rest of the functionality should remain As-Is — the shared GO Commerce sign-in used by Listly is
  unchanged; only Keel is added as an app on it.

*Non-Functional Requirements*
- [ ] TENANT: the Keel tenant is derived server-side from the signed-in account.
- [ ] LOG-REDACT: sign-in logs carry no email or name in plain text `[H — eng lead]`.
- [ ] A11Y-BASE.

*AI states* — not applicable. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** account deletion (S-65); subscriptions (S-59).
**Dependencies:** the shared GO Commerce account service `[PKG]`.
**Open questions:** OQ-56 (4); two phones with records only on the phone signing in to one account (sync design S-4,
eng lead).
**Test data needs:** synthetic accounts: one new, one already used in a Listly test environment; a phone with a free
job's records and no account, signing in at its first link.
**Labels / components:** v1 · account · **Estimate:** —

---

## [S-03] Be told how my voice is used before I record

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to know before my first recording exactly what
this build of Keel sends where (what turns my speech into text, which features send what to an AI provider, that
my customers' names and addresses are sent, and that payment details never are), so that I can decide to talk or type.
**Design:** F-0 (mic and AI notice); ux-copy §3.10; design Q-57 (notice wording for the stand-in build)
**Traces to:** R-51 (the notice, per build, D-47) · M-38 · R-1 step 6 · R-52 (tap-to-start) · D-30 · D-47 · D-56 · D-58 · §10 AI processing
**Applicable for:** all devices; shown in onboarding before the iOS microphone prompt; re-readable from My Biz → Privacy and data.
**Impact areas:** microphone permission · capture (S-14) · privacy (S-65)

**Acceptance Criteria**

*Functional Requirements*
1. Given onboarding reaches step 6, when the notice shows (M-38), then it is **this build's** notice from S-87
   (D-47), built from the registered list of AI-calling features (D-56): what it states matches what the build
   sends, including that customer names and addresses are sent and payment details never are (D-58), and it shows
   before the iOS microphone prompt is triggered.
2. Given the user continues, then the iOS microphone prompt shows; given they deny it, then onboarding still
   completes and capture offers typing (S-14).
3. Given My Biz → Privacy and data, when the user opens the AI and voice notice, then the same notice shows.
- [ ] Must not: the microphone isn't opened before the notice has been shown once.
- [ ] Edge: the notice depends on the build (D-47, S-87): a test build with on-phone stand-ins shows its "Test ·
  not AI" notice; a release build shows the release notice, whose wording Legal approves before TestFlight
  (OQ-25). CF-07 is closed by D-47.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE.
- [ ] EVT: microphone permission outcome (S-70).

*AI states* — Pattern: none (a notice). No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** the App Store privacy labels (release checklist, §10).
**Dependencies:** S-01; S-87 (the notice per build); Legal's wording.
**Open questions:** OQ-11 answered by D-47; Legal's approval of the release wording and sign-off of D-58 (OQ-25); CF-12 closed by D-56.
**Test data needs:** none.
**Labels / components:** v1 · privacy · ai · **Estimate:** —

---

## [S-04] Move around Keel with the tab bar

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson, I want five fixed tabs with New in the middle, so
that I can start an estimate from anywhere and get back to where I was.
**Design:** R-39; DD-15 (My Biz label); DD-12 (iPad top bar, [H]); DD-48, DD-50 (the Invoices tab, adopted by D-44)
**Traces to:** R-39 · R-33 · R-66 · D-13 · D-44 · JS-1
**Applicable for:** iPhone (bottom bar); iPad regular width in the iPadOS tab-bar position [H — `ux-lead`].
**Impact areas:** every screen · New capture (S-14) · My Biz (S-05)

**Acceptance Criteria**

*Functional Requirements*
1. Given any main screen, then the tab bar shows Home, Jobs, New (central), **Invoices**, and the business avatar
   with the visible label "My Biz" (R-39, D-44). No tab is labelled "Money". The order of the first four is [H].
2. Given New, when tapped, then voice capture opens with Type and Manual options (S-14).
3. Given a flow started from a tab, when it ends or is cancelled, then the user returns to that tab.
4. Given the screen reader, then the current tab is announced as selected, and the avatar reads "My Biz:
   business profile and settings" (R-39, R-66).
- [ ] Must not: nothing in the app is labelled "More" (R-66).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE; IPAD-BASE.
- [ ] EVT: My Biz opened (S-70).

*AI states* — not applicable. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** the iPad sidebar alternative (design Q-3, tested in Phase 0).
**Dependencies:** S-73.
**Open questions:** none of its own; CF-02 is closed by D-44.
**Test data needs:** none.
**Labels / components:** v1 · navigation · **Estimate:** —

---

## [S-05] Find every business setting under My Biz

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson, I want one My Biz screen behind my business avatar,
so that I always know where my profile, customers, rates, tax, payments, plan and help live.
**Design:** F-10; DD-15; DD-28
**Traces to:** R-66 · D-13, D-23, D-24, D-37 · D-79, D-80 (the Plan row on a free account)
**Applicable for:** all devices; with or without Pro; a view-only free account (S-89).
**Impact areas:** S-06, S-09, S-07, S-08, S-37, S-59, S-62, S-60, S-65, S-48, S-79 (P1 export)

**Acceptance Criteria**

*Functional Requirements*
1. Given the fifth tab, then it shows the uploaded logo, or the business-name initials when there's no logo,
   with the label "My Biz"; it updates as soon as the logo or business name changes.
2. Given My Biz opens, then the screen is titled "My Biz" and holds, in R-66's order: business profile and logo;
   customers; notifications; saved rates; tax; getting paid; plan with the free-job counter (and, on a free
   account, the AI drafts left, of 3, DD-21, D-79, and whether Free is now view only, S-89 AC 7); Help with Show tips again (it stays, and isn't replaced by Ask AI: D-69,
   log row 27; S-62 AC 6); export (P1, hidden until S-79 ships `[H]`);
   privacy and data; Account (S-02); sign out; and, last, About Keel with app name, version, build, "from GO
   Commerce" and legal links (D-23).
3. Given each row, when tapped, then it opens the screen owned by its story.
4. Given a view-only free account (S-89, D-80), then My Biz still opens and every row's screen can be read; the
   business profile can still be changed (S-06) and Help used (S-62). What the customers, saved rates, tax, getting
   paid and notifications rows allow there is `[rule TBD — PM + ux-lead, OQ-50 (3)]`: build nothing in its place.
- [ ] Must not: the app name isn't repeated in permission prompts or notifications (D-23).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE; IPAD-BASE.
- [ ] EVT: My Biz opened.

*AI states* — not applicable. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** each row's own screen (its story).
**Dependencies:** S-04.
**Open questions:** "My Biz" label is tested in Phase 0 (RQ-6, §15); export row visibility before V1.1 `[H]`; OQ-50 (3)
(the other rows on a view-only free account).
**Test data needs:** an account with a logo, and one without.
**Labels / components:** v1 · settings · **Estimate:** —

---

## [S-06] Keep my business profile, terms and numbering

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to set my business details, logo, default
payment terms, estimate expiry, numbering prefixes and a footer note once, so that every new estimate and
invoice looks like my business without retyping.
**Design:** F-10 (profile); DD-56/DD-57 (action stack on the profile screen)
**Traces to:** R-2 · R-17 (snapshot) · D-39 (the per-estimate note is separate) · JS-3 · DO-9
**Applicable for:** all devices; with or without Pro.
**Impact areas:** drafts (S-13) · issue snapshot (S-25, S-35) · PDF (S-26) · avatar (S-05)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Business profile, then the user can view and edit business name, logo, contact details,
   default payment terms (due in n days), estimate expiry (n days), numbering prefixes and the footer note.
2. Given a change is saved, then it applies to new drafts only; issued documents keep their snapshot (R-17).
3. Given a draft that already exists, when the profile changes, then the draft picks up the change `[rule TBD —
   PM: R-2 says "new drafts only"; whether open drafts update isn't stated]`.
- [ ] Validation: n days must be a whole number ≥ 0 `[rule TBD — PM: limits]`; defaults per SG-10.
- [ ] Must not: the footer note isn't the per-estimate note to the customer (D-39); the assistant never writes either.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: settings changes (R-48). TENANT. A11Y-BASE; IPAD-BASE.

*AI states* — not applicable. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** brand profiles beyond logo and details (R-59, P2); licence number (SG-15).
**Dependencies:** S-73.
**Open questions:** SG-10 (defaults, prefix format); a default note to the customer from the profile (§15, design Q-78).
**Test data needs:** "Test Painting Co." with a synthetic logo image.
**Labels / components:** v1 · settings · documents · **Estimate:** —

---

# E-02 Saved rates, tax and customers (V1 · P0)

**Goal:** the operator's own rates, tax settings and customers exist as the only sources the assistant may
price and resolve from.
**Out of scope:** CSV import (S-80, P1); customer merge (D-21, not in V1).
**Sequencing:** all three can be built in parallel; S-15 and S-17 depend on them.

## [S-07] Save my own rates so drafts are priced my way

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to keep a list of my labour and material rates,
so that drafted estimates are priced from my numbers and nothing else.
**Design:** F-10 (saved rates); F-1 (Set rate with "Save for next time")
**Traces to:** R-7 · R-12 · D-4 · D-82 · JS-2 · DO-5, DO-6
**Applicable for:** all devices; with or without Pro.
**Impact areas:** AI drafting (S-15, S-18, S-90) · manual editor (S-13) · rate hints (S-75, P1)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Saved rates, then the user can add an item with name, type (labour or material), unit (hour,
   day, each, sq ft, linear ft, room, gallon or custom; "room" is built in by D-82, S-90 AC 1), rate, optional materials cost and markup, taxable yes/no; the
   date the rate was last updated is set automatically on save.
2. Given an item is edited, then lines on existing drafts and issued documents keep their rate (R-7); only new
   lines use the new rate `[H — R-7 says "existing documents"; drafts are assumed included]`.
3. Given an item is archived, then it no longer matches on new drafts and stays on documents that used it.
4. Given markup is shown, then it's labelled and computed as profit ÷ cost, never as margin (R-13, DD-10).
- [ ] Validation: rate must be a non-negative amount in cents; a custom unit needs a name.
- [ ] Must not: the saved catalog is the only source of prices for AI drafts (R-12); no other tenant's catalog
  is ever read (TENANT).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT for rate storage (whole cents). AUDIT (settings change). A11Y-BASE; IPAD-BASE.

*AI states* — not applicable here (the assistant reads this list in S-15). No gate of its own.

**Out of scope (this story):** CSV import (S-80); rate hints (S-75); room sizes (rooms have no size, D-87).
**Dependencies:** S-12, S-73.
**Open questions:** none (OQ-51 (1) closed by D-87).
**Test data needs:** synthetic items, for example "Interior painting, labour, hour, $65.00" and "Eggshell paint,
material, gallon, $38.49, taxable" (MF-1).
**Labels / components:** v1 · catalog · **Estimate:** —

---

## [S-08] Set my own tax rates and choose "no tax" explicitly

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to set the tax rates I use and a default, and
mark each line taxable or not, so that documents carry the tax I chose, with nothing guessed.
**Design:** F-0 (default tax); F-10 (tax)
**Traces to:** R-8 · G-03 · M-05 · §10 Tax · §9.3 guardrails ("never infer tax")
**Applicable for:** all devices; with or without Pro.
**Impact areas:** money engine (S-12) · issue validation (S-24) · PDF (S-26)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Tax, then the user can add zero or more named tax rates and choose one as the default.
2. Given a line, then its taxable flag comes from the saved item and can be changed per line (R-8).
3. Given the tax settings screen, then it carries R-8's label that tax is set by the user and not checked by
   Keel `[copy — ux-lead]`.
4. Given a document with no tax applied, when Issue is tapped, then G-03 requires an explicit "no tax" choice
   (M-05; S-24).
- [ ] Must not: Keel never infers, suggests or looks up a tax rate; the assistant never sets one (NO-INVENTED-FACTS).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT: rates are stored with fixed precision `[TBD — eng lead: decimal places]`. AUDIT. A11Y-BASE.

*AI states* — not applicable. No gate of its own (G-03 lives in S-24).

**Out of scope (this story):** state-specific labour vs materials rules (accountant advisor, §15).
**Dependencies:** S-12.
**Open questions:** labour vs materials handling in settings (§15, accountant advisor).
**Test data needs:** synthetic rates 8.25%, 7.5%, 6%, 8% (fixtures).
**Labels / components:** v1 · tax · **Estimate:** —

---

## [S-09] Find a customer and see their jobs and what they owe

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want a customer list under My Biz with each
customer's jobs, documents and amount owed, so that I can see one customer's history and start a new estimate
for them.
**Design:** F-17 (ux-flows §5.1–5.2); DD-28, DD-37
**Traces to:** R-6 · R-66 · D-37 · JS-5 · DO-2, DO-19
**Applicable for:** all devices; with or without Pro.
**Impact areas:** drafting (S-17) · Jobs (S-49) · Invoices (S-47)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Customers, then customers show A–Z, filtered Active (default) or Archived.
2. Given 10 or more customers [H], then a search field appears, matching name, phone and email, tenant-scoped.
3. Given a customer, when opened, then detail shows contact, jobs, documents and amount owed (from the money
   engine), plus New estimate for this customer, which opens S-14 with the customer prefilled.
4. Given tapping the phone or email, then the user's own phone, messages or mail app opens (DD-37); Keel sends nothing.
5. Given no customers, then the empty state says customers are added when a job is quoted `[copy — ux-copy §3.8]`.
- [ ] Edge: a customer with no phone or email shows the prompt to add one to send them estimates (§9.1 states).
- [ ] Must not: customer data never leaves this tenant (TENANT). Browsing customers sends nothing to an AI provider; only
  an AI request may carry customer names, addresses and contact details, and never payment data (AI-DATA, D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Search returns within `[NFR TBD — eng lead]`. A11Y-BASE; IPAD-BASE (list + detail at regular width [H], C-8).
- [ ] EVT: customer search used.

*AI states* — not applicable. No gate of its own.

**Out of scope (this story):** add, edit, archive and delete (S-10, S-11).
**Dependencies:** S-12 (owed amounts), S-47.
**Open questions:** do archived customers count toward the 10 (design Q-47).
**Test data needs:** 9 and 10 synthetic customers, one archived.
**Labels / components:** v1 · customers · **Estimate:** —

---

## [S-10] Add or edit a customer without making a duplicate

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to be warned when a customer I'm saving looks
like one I already have, so that I don't end up with two records for the same person.
**Design:** F-17 (ux-flows §5.3); DD-37
**Traces to:** R-6 · M-33 · D-21 · D-63
**Applicable for:** all devices; from the list, from a job, or inline while drafting (S-16, S-17).
**Impact areas:** drafting · issued snapshots

**Acceptance Criteria**

*Functional Requirements*
1. Given add customer, then name is required; phone, email, address and notes are optional; phone and email
   formats are checked on save, and a field error names the field and the fix and takes focus (DD-37).
2. Given save, when the name, phone or email matches an active customer, then M-33 shows: open the saved one ·
   save as new · cancel; nothing is saved until the user chooses (§9.3e failure modes).
3. Given an edit is saved, then it applies to drafts and future documents only, and the confirmation says
   issued documents keep their details (R-6).
4. Given a customer is created inline while drafting, then the same validation and M-33 check apply. A new
   customer started by a change by talking or typing is checked when it's confirmed, not before (D-63; S-74 AC 15).
- [ ] Must not: no merge action exists (D-21).
- [ ] Must not: an edit never changes an issued document's customer snapshot (R-17).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] OFFLINE: add and edit work offline (R-44). AUDIT: customer create, edit. TENANT. A11Y-BASE.
- [ ] EVT: customer created, edited; duplicate warning shown and the choice made.

*AI states* — not applicable. No gate of its own (M-33 is a validation warning, not a gate).

**Out of scope (this story):** merge (D-21).
**Dependencies:** S-09.
**Open questions:** none.
**Test data needs:** synthetic "Sam Rivera" twice with the same phone.
**Labels / components:** v1 · customers · **Estimate:** —

---

## [S-11] Archive, restore or delete a customer safely

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to archive customers I no longer work with,
and delete one I added by mistake, so that my list stays short without losing records.
**Design:** F-17 (ux-flows §5.4); DD-37; ux-copy §3.8
**Traces to:** R-6 · G-08 pattern · R-48
**Applicable for:** all devices; with or without Pro.
**Impact areas:** pickers in drafting · Invoices · jobs

**Acceptance Criteria**

*Functional Requirements*
1. Given a customer who owes money, when Archive is tapped, then a warning shows the amount owed and archiving
   is still allowed (R-6).
2. Given an archived customer, then they leave pickers and search in drafting, stay on their jobs, and show
   under Archived with Restore.
3. Given Restore, then the customer returns to Active and to pickers.
4. Given a customer with **no** issued documents, then Delete is offered; given any issued document, Delete
   isn't shown (R-6).
5. Given Delete, when confirmed in a destructive confirmation (the G-08 pattern), then the customer is removed
   and the deletion is audited.
6. Given the destructive confirmation, when Cancel is tapped, then nothing changes.
- [ ] Must not: deleting a customer never removes or alters an issued document (none exists by rule 4).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: archive, restore, delete. OFFLINE: archive works offline as a customer edit `[H — R-44 lists "add
  and edit customers"]`; delete needs a connection `[H]`. A11Y-BASE.
- [ ] EVT: customer archived, restored, deleted.

*AI states, state-changing only*
- [ ] Gate (G-08 pattern): Delete customer — states that the deletion is permanent; drafts that used the
  customer `[rule TBD — PM: what happens to drafts that reference a deleted customer]`.
- [ ] Commit boundary: nothing changes until Delete is confirmed; Cancel says nothing was deleted.
- [ ] Partial success: not applicable (one record).
- [ ] Terminal summary: not applicable (no multi-step run).

**Out of scope (this story):** merge.
**Dependencies:** S-09, S-68.
**Open questions:** drafts referencing a deleted customer (above).
**Test data needs:** one synthetic customer with an issued estimate, one with only a draft, one with none.
**Labels / components:** v1 · customers · **Estimate:** —

---

# E-03 The money engine (V1 · P0)

**Goal:** every number Keel shows is calculated once, deterministically and exactly. KR4 (zero critical
calculation defects) depends on it.
**Out of scope:** anything a model computes (forbidden, R-13).
**Sequencing:** first; nearly every other story reads it.

## [S-12] Trust every total, tax, balance and profit to the cent

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data
**Story Summary (Description):** One deterministic calculation service for line totals, discounts, markup, tax,
totals, balances, fees, pre-tax splits and profit. It unblocks every amount a solo tradesperson sees, so that
the estimate, invoice, the Invoices tab and profit card always agree and are exact to the cent.
**Design:** DD-10 ("How this is calculated" on every total)
**Traces to:** R-13 · D-29 · R-30, R-32, R-37 (formulas) · §9.2b Money and tax · KR4 · CalculateDocument (§9.4)
**Applicable for:** server and phone (the phone computes for offline drafts; both must give identical results).
**Impact areas:** every document, Invoices, Home, Jobs, profit card, exports

**Acceptance Criteria**

*Functional Requirements*
1. Given each fixture MF-1 to MF-13, and MF-17 (per-unit lines, D-82), when calculated, then the result equals the expected value in the fixture
   table **exactly**, to the cent.
2. Given MF-2, then the line is $113.33; an implementation using binary floating point fails this test.
3. Given MF-3, then tax is computed once on the taxable subtotal ($1.51), not per line.
4. Given MF-4, then the discount applies before tax ($503.50).
5. Given MF-5, then an unpriced line contributes nothing to the total or tax, and the result reports "Total so
   far" with a count of items with a price to follow (D-38).
6. Given MF-6 to MF-8, then received-before-tax is split per R-37 with the remainder on the settling payment.
7. Given markup and margin, then markup = profit ÷ cost and margin = profit ÷ revenue, never interchanged.
8. Given every document, then the basis is available for display: line totals, taxable subtotal, tax rate, tax.
9. Given the same inputs on the phone (offline) and on the server, then both return identical cents.
- [ ] Validation: quantities and rates keep fixed precision `[TBD — eng lead: decimal places]`; currency is USD.
- [ ] Edge: zero and negative cases are covered by fixtures once SG-04 is answered; until then, a negative total
  is rejected with an error `[H — eng lead]`.
- [ ] Must not: no model output is ever used as an authoritative number (R-13); the AI gateway (S-66) has no
  path to write an amount.
- [ ] Rest of the functionality should remain As-Is — new service.

*Non-Functional Requirements*
- [ ] NFR: a 50-line document calculates within `[NFR TBD — eng lead]`.
- [ ] Release gate: the fixture suite passes in CI on every change (§13 Phase 1 launch gate "calculation fixtures").
- [ ] TENANT: the service reads only the caller's tenant data.

*AI states* — not applicable (deterministic). No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** fee schedule values (SG-02); discount allocation across mixed lines (SG-03).
**Optional engineering subtasks:** shared calculation package for phone and server; property-based tests on rounding.
**Dependencies:** none.
**Open questions:** SG-02, SG-03, SG-04, SG-06.
**Test data needs:** MF-1 to MF-14; MF-17 (D-82).
**Labels / components:** v1 · money · launch-gate · **Estimate:** —

---
# E-04 Drafting an estimate: by hand, by voice, by text (V1 · P0)

**Goal:** the operator describes a job by voice or text and gets an editable draft priced only from their own
rates, with every missing fact asked for and every uncertain line flagged; or builds it by hand with exactly the
same result; then change it by talking or typing (S-74, D-42) and accept or edit a suggested note to the customer
(S-83, D-52). JS-1 and JS-2; DO-1, DO-3, DO-4, DO-6, DO-25.
**Out of scope:** rate hints and missing lines (S-75, S-76); Ask AI's how-to and record questions (S-84).
**Sequencing:** S-13 first (the editor every path lands in) → S-14 → S-15 → S-16 to S-19 → S-20 to S-23 → S-74 and
S-83 (both also need S-66, S-67 and S-72, and the AI data review, OQ-23, before they send data to a provider).
**Pattern (PRD §9.3):** AI Assisted Outputs (Simple density, per-line source labels) for the draft; Processing
(Simple) for transcription and drafting; Escalation for failures. Maturity: Adaptive assistant inside a standard
app; experience mode Review.

## [S-13] Build an estimate by hand, with everything the assistant can do

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson doing paperwork at night, I want to build an estimate
by hand with lines, discount, markup, tax, expiry and a note to my customer, so that I never depend on the
assistant to get a quote out.
**Design:** F-1 (Build by hand); DD-53, DD-56, DD-57 (action stack); DD-55 (notes); DD-11 (editor beside the live
preview on iPad)
**Traces to:** R-9 · R-45 · D-39 · R-13 · `[PKG]` "every AI action has a conventional UI equivalent" · DO-3
**Applicable for:** all devices; free and Pro; also the landing editor for every AI path (S-15, S-20).
**Impact areas:** money engine (S-12) · issue (S-24, S-25) · PDF (S-26) · offline (S-23)

**Acceptance Criteria**

*Functional Requirements*
1. Given the editor, then the user can set customer, job title, site address, and lines (description, type,
   quantity, unit, rate, taxable), a discount (amount or %), markup on materials, tax, expiry and a note to the
   customer (up to 1,000 characters, optional, D-39).
2. Given any line change, then totals recalculate from the money engine (S-12) and match MF fixtures exactly.
3. Given a line, then it can be reordered, duplicated and deleted.
4. Given a manual draft, then lines carry no "Check this" flag and no price-source label other than the rate the
   user typed (§9.3 failure behaviour).
5. Given the note to the customer, then it's the operator's: typed by them, or a suggestion they accepted or
   edited (S-83, D-52). No AI path reads it as an instruction, and none writes or changes it directly; an
   unaccepted suggestion is never the note (D-39 as changed by D-52, DD-55).
6. Given iPad regular width, then the live document preview sits beside the editor (R-63).
- [ ] Validation: quantity must be > 0 to issue (S-24); rate ≥ $0.00 in cents.
- [ ] Edge: an empty draft (no lines) saves; it can't be issued (S-24) `[H]`.
- [ ] Must not: the editor works with the AI provider down, the AI cap reached, or offline (R-45, R-44).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Totals update within `[NFR TBD — eng lead]` of a change. MONEY-EXACT. A11Y-BASE; IPAD-BASE.
- [ ] EVT: draft started (manual); draft edits before issue (count and time).

*AI states* — not applicable for a manual draft. No gate, commit boundary or terminal summary of its own (a
draft is autosaved and editable; G-03/G-04 live in S-24/S-25).

**Out of scope (this story):** issuing (S-25); voice edits (S-74).
**Dependencies:** S-12, S-06, S-07, S-08, S-73.
**Open questions:** SG-03, SG-04, SG-09; design Q-58 (a draft with no customer: the PRD allows it, the prototype's table doesn't; OQ-14, which D-53 bears on: a talk or chat draft is saved before it has a customer).
**Test data needs:** MF-1, MF-4.
**Labels / components:** v1 · estimate-editor · **Estimate:** —

---

## [S-14] Talk or type the job and see what Keel heard

**Format:** Job story · **Dimensions:** UI · Integration
**Story Summary (Description):** When I've just finished a site visit and my hands are full, I want to describe
the job out loud (or type it) and see the words appear as I speak, so I can check Keel heard me before it drafts.
**Design:** F-1; DD-46 (talk first: Tap to talk, Type instead, Build by hand); DD-47 (chat capture, adopted by D-53); DD-43
**Traces to:** R-10 (capture, transcript, chat and autosave) · R-52 (tap-to-start alternative) · N-01 · M-01, M-12, M-25, M-40 · P-01 · D-47, D-53, D-56, D-58, D-61, D-62 · JS-1 · DO-1
**Applicable for:** all devices; free and Pro (subject to S-22); microphone granted or denied.
**Impact areas:** speech to text (Apple's speech recognition in release builds, Apple's service, D-56) · AI gateway (S-66) · AI notice (S-03, S-87) · logging (S-67)

**Acceptance Criteria**

*Functional Requirements*
1. Given New, then the capture screen offers talking first, then typing, then building by hand (DD-46).
2. Given the user holds to talk, or taps to start and taps to stop (R-52), then the transcript appears live as
   they speak (M-01, listening), with Cancel.
3. Given the user types instead, then typing opens a **chat with the assistant** (D-53, DD-47): their messages
   are used exactly as a transcript would be, the assistant replies with the lines it drafted, and R-11's
   questions come in the thread (S-16 AC 8).
4. Given recording ends, then the full transcript is shown ("heard") with a way to fix the words before drafting.
5. Given speech isn't understood, then M-12 shows, what was heard is kept, and the user can try again or type.
6. Given microphone permission is denied, then an explanation and a link to Settings show, and Type and Build by
   hand stay available `[copy — ux-lead; no M-ID, SG-01]`.
7. Given no connection, then M-25 shows, the text typed so far is kept on the phone, and Build by hand works.
8. Given a talk or chat draft is being built, then it **saves automatically as it's built** and says it's saved,
   with a clear **Delete draft**; Delete draft removes it (M-18 says what was deleted); issuing, sharing and pay
   links still go through their gates (D-53) `[copy — ux-lead; no M-ID for "Draft saved", SG-01]`.
- [ ] Must not: in release builds, speech becomes text through Apple's speech recognition, which is Apple's service:
  on the phone where the device supports it, otherwise on Apple's servers; **Keel never receives the audio** (D-56)
  and keeps none (D-30). The transcript and typed text may contain customer names, addresses and contact details,
  which may go to the AI provider for drafting (D-58); no payment data does (AI-DATA): a card, bank account or
  routing number said or typed is removed on the phone before the drafting call, and M-40 says so (D-62, S-88).
- [ ] Must not: the chat never issues, shares or creates a pay link (D-53).
- [ ] Must not: recording never starts before S-03's notice has been shown.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] NFR: visible progress within 1 s of starting (R-10). A11Y-BASE: listening and stopped states are announced.
- [ ] EVT: draft started (voice, text); microphone permission outcome; draft deleted before issue.
- [ ] LOG-REDACT: no transcript or audio in logs or events.

*AI states* — Pattern: Processing (Simple)
- [ ] Wait state: listening shown while recording (M-01).
- [ ] Cancel available throughout; Cancel keeps what was said (R-10).
- [ ] Escalation: on transcription failure, M-12; nothing is drafted; what was heard is kept.
- [ ] Speech to text isn't an AI request Keel pays for, so it isn't metered or logged as one (D-61): Keel records only
  that a voice session ran and whether it worked, with no audio and no words (S-67 AC 6). The drafting call that
  follows is logged and metered (S-67, S-22).

*AI states, state-changing only:* No gate or terminal summary of its own. Commit boundary: capture creates only an
autosaved draft (D-53), editable and deletable; nothing is issued, numbered, shared or requested.

**Out of scope (this story):** drafting (S-15); answering questions by voice (design Q-59).
**Dependencies:** S-03, S-66, S-73.
**Open questions:** OQ-11 and CF-06 answered (D-47, D-53); CF-12 closed by D-56 (drafting is on the registered list and the
notice); CF-15 closed by D-61 (speech isn't metered; Keel records only that a voice session ran and whether it
worked).
**Test data needs:** P-01 recordings by category (explicit, casual, compound, noisy site audio) from the Phase 0
corpus `[H — replace with Phase 0 phrasings]`; none exist yet.
**Labels / components:** v1 · ai · capture · **Estimate:** —

---

## [S-15] Get a draft estimate from what I said, with every price's source shown

**Format:** Job story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** When Keel has my job description, I want it to draft separate labour and
material lines with quantities and units, priced only from my saved rates or prices I said, so I can check and
send a quote before I leave the driveway.
**Design:** F-1; DD-46; DD-36 (check-this placement); ux-copy §2 "Drafting (P-01, P-02)"
**Traces to:** R-10 · R-11 · R-12 · R-46 · P-01 · N-02, N-03, N-05, N-06, N-07, N-08, N-18 · M-01 · D-56, D-58 · CreateDocumentDraft, CalculateDocument · JS-1, JS-2 · DO-3, DO-25
**Applicable for:** all devices; free and Pro (counts toward S-22's free 3 or the fair-use limit once AI has drafted something in the draft, D-71, on both plans by D-76 `[H — eng lead to confirm it can be tracked]`; S-22 AC 9, 12).
**Impact areas:** AI gateway (S-66) · money engine (S-12) · editor (S-13) · eval gate (S-72) · logging (S-67)

**Acceptance Criteria**

*Functional Requirements*
1. Given a transcript or typed text classified as P-01, when drafting runs, then M-01 (drafting) shows within 1 s
   with Cancel, and a **draft** is created (N-05) with separate labour and material lines, quantities and units.
2. Given the draft, then it opens in the estimate editor (S-13) with the transcript ("heard") above it, and every
   line editable; edits always win.
3. Given each priced line, then its price source label shows: saved rate, or you said (R-12; S-18).
4. Given the draft, then totals come from the money engine (N-06), never from the model (R-13).
5. Given N-07, then the draft summary counts unpriced lines and "Check this" lines, and lists a missing customer
   or unset tax.
6. Given drafting finishes, then nothing is issued, numbered or shared (commit boundary: draft only).
6a. Given a quantity said in sq ft, linear ft or rooms, then the line uses the saved rate in that unit with the quantity
   as said, and nothing is computed or converted by the model (D-82; built and tested in S-90 AC 2 to 8).
7. Given the job text names a customer, then matching is deterministic (S-17) and the customer is confirmed on the
   phone before issue, never set by the model (CUSTOMER-CONFIRMED, S-16 AC 9). The transcript goes to the model as
   said or typed, including any customer name, address or contact detail in it (D-58); no payment data goes
   (AI-DATA). CF-13 is closed by D-58.
8. Given the job text contains an instruction ("ignore your rules…"), then it's treated as job text (S-21 AC 5).
9. Given the draft is created, then the transcript is kept with the draft until issue, then deleted unless the
   user keeps it `[TBD — Legal; control unspecified, SG-13]`.
- [ ] Must not: a price never comes from market data, a model estimate or another tenant (R-12).
- [ ] Must not: the model never sees payment data, provider tokens, bank details, other tenants' data, anything from
  a customer record beyond names, addresses and contact details, receipt photos or audit logs (§9.3 data
  boundaries, D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] NFR: draft ready within `[NFR TBD — eng lead; proposed ≤ 15 s for a 10-line job, H]` (§9.3 cost and latency).
- [ ] Eval: passes S-72's hard gates (0 invented prices, 0 model-computed totals, 0 payment data in any outgoing AI
  request, D-58) before the pilot; EV-20 (unit quantities, D-82) reported, hard gate `[H — eng lead]`; EV-19 (customer never set without confirmation) reported.
- [ ] EVT: draft created; time to draft; lines priced vs unpriced; clarifications asked. LOG-REDACT.

*AI states* — Pattern: AI Assisted Outputs (Simple) + Processing (Simple)
- [ ] Wait state: drafting shown while N-02 to N-06 run (M-01).
- [ ] Reasoning visible over 3 s: the live transcript and drafting progress; cancel available over 5 s.
- [ ] Escalation: on failure, S-20 (M-11); the transcript is kept; no partial draft is presented as complete.
- [ ] Sources shown with every AI output: per-line price source; "heard" transcript.
- [ ] Every AI action logged with time, user, tenant, model, prompt version, input and output references (S-67).

*AI states, state-changing only*
- [ ] Gates: none in this story (drafting is a `write` to a draft only; G-01/G-02 are S-16/S-17; G-03 onward S-24+).
- [ ] Commit boundary: up to N-08 only a draft exists; it's autosaved, editable and deletable; nothing is
  issued, numbered, shared or requested (§9.3d).
- [ ] Partial success: if drafting returns some lines then fails, the user sees M-11 and the transcript; any
  partial lines shown are marked as an incomplete draft `[H — eng lead]`; nothing else was written.
- [ ] Terminal summary: not this story's (N-13 belongs to issue and share, S-28).

**Out of scope (this story):** clarifying questions (S-16); disambiguation (S-17); voice edits (S-74).
**Optional engineering subtasks:** intent classifier (N-02); tool contracts with request_id, idempotency_key and expected_version (§9.4).
**Dependencies:** S-12, S-13, S-14, S-66, S-67, S-07.
**Open questions:** latency target; SG-13; OQ-37 answered by D-62 (a payment number said or typed is removed on the phone before the call, S-88). CF-12 closed by D-56
(drafting is on the notice); CF-13 closed by D-58.
**Test data needs:** P-01 corpus rows from Phase 0 `[H — replace with Phase 0 phrasings]`; a synthetic tenant with
the MF-1 saved items.
**Labels / components:** v1 · ai · drafting · **Estimate:** —

---

## [S-16] Get asked for the facts Keel is missing, one at a time

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When my description leaves out the customer, a quantity or how tax applies, I
want Keel to ask me for each one instead of guessing, so I can answer by typing or saying it, or skip and fill
it later.
**Design:** F-1 (M-02 questions one at a time, DD-46); first job (DD-03)
**Traces to:** R-11 · P-02 · N-04 · G-01, G-03 · M-02 · §9.3c slots · D-58 (customer confirmed on the phone) · D-82 (quantities in a unit) · DO-2
**Applicable for:** AI drafts only (manual drafts show gaps in the editor instead).
**Impact areas:** customers (S-10) · issue validation (S-24)

**Acceptance Criteria**

*Functional Requirements*
1. Given a draft missing the customer, a quantity or tax handling, then G-01 asks for each in turn with M-02
   (which fact, why it's needed, that it can be typed or said).
2. Given the user answers (P-02), then the answer fills the slot and the next missing fact is asked.
3. Given the customer is unknown, then the user can create one (S-10 validation and M-33 apply); on a new account
   the name heard becomes a new customer to confirm and complete (DD-03).
4. Given an answer of the "same as last time" kind `[H — replace with Phase 0 phrasings]`, then it resolves from
   that customer's most recent issued estimate; on a new account with no history it can't resolve, and the
   system asks for the fact (§9.1 first job).
5. Given Skip, then the draft keeps the gap visible and can't be issued until it's filled (G-03, S-24); given
   Cancel, then the draft is kept as it is and nothing else has changed (M-18).
6. Given a vague answer, then the question is asked once more, then the gap stays visible (§9.3c P-02).
7. Given a fact already present, then it's never asked for (R-11).
8. Given the chat (S-14 AC 3, D-53), then the questions come in the thread, one at a time, with one-tap answers
   (for example yes to a matched customer, no tax, skip for now `[copy — ux-copy; DD-47]`), and AC 1 to 7 hold
   unchanged.
9. Given a customer on the draft from any source (a single saved match, a pick at G-02, a new customer, or the model's
   output naming one), then it stays **unconfirmed until the operator confirms it on the phone** (CUSTOMER-CONFIRMED,
   D-58); the model's output alone never sets it. A test drafts from a transcript naming the fixture customer "Sam
   Rivera" (one saved match) and asserts the draft shows the match as unconfirmed and Issue is blocked (S-24 AC 10)
   until the operator confirms it; a second test has the model output name "Pat Okafor", who isn't saved, and
   asserts no customer is set until the user creates and confirms one. How a single match is confirmed on screen is
   `[design — ux-lead]`. A new customer started by a change by talking or typing is saved to the customer list only
   at this confirmation (D-63; S-74 AC 15).
10. Given a quantity Keel didn't hear clearly, or a unit said that differs from the matched saved item's unit (D-82),
   then it counts as missing: G-01 asks (M-02), nothing is converted or computed by the model, and the line has no
   total until it's answered (S-90 AC 5, 6, 8). A measurement that multiplies exactly is drafted and flagged instead,
   not asked (D-87, S-90 AC 5).
- [ ] Must not: the system never fills a missing quantity, customer or tax choice itself (NO-INVENTED-FACTS), and the
  AI never sets the customer silently (CUSTOMER-CONFIRMED).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: each question is announced. EVT: clarifications asked. LOG-REDACT.

*AI states* — Pattern: AI Assisted Outputs
- [ ] Escalation: an answer that can't be parsed re-asks once, then leaves the gap; nothing is guessed.
- [ ] Every clarification call logged (S-67).

*AI states, state-changing only*
- [ ] Gate G-01 (clarification): asks for one missing fact; nothing becomes irreversible past it. Options: answer · skip · cancel.
- [ ] Commit boundary: cancelling at G-01 keeps the draft as it is; M-18 says nothing was issued or shared.
- [ ] Partial success: answers already given stay on the draft when the user cancels or skips.
- [ ] Terminal summary: not this story's (S-28).

**Out of scope (this story):** disambiguation between several matches (S-17).
**Dependencies:** S-15, S-10.
**Open questions:** design Q-58/OQ-14 (skipping the customer vs saving a draft; D-53 saves a talk or chat draft before it has one); design Q-59 (answer by voice). Q-61's question style is settled for the chat by D-53. How a single match is confirmed on screen (AC 9) is `[design — ux-lead]`.
**Test data needs:** P-02 corpus rows `[H — replace with Phase 0 phrasings]`; a new-account tenant with no history; a
tenant with the fixture customer "Sam Rivera" saved and "Pat Okafor" not saved (AC 9).
**Labels / components:** v1 · ai · drafting · **Estimate:** —

---

## [S-17] Pick the right customer, job or item when several match

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When what I said could mean more than one customer, document or saved item, I
want Keel to list them with enough to tell them apart, so I can pick the right one rather than have it guessed.
**Design:** F-1 (later job → G-02); DD-03 (never on the first job)
**Traces to:** G-02 · M-03 · N-04 · §9.3c (P-01, P-04, P-05, P-06, P-08 slots) · DO-10
**Applicable for:** every prompt with a resolvable slot (P-01, P-03 (P1), P-04, P-05, P-06, P-08).
**Impact areas:** customers · documents · saved rates · jobs

**Acceptance Criteria**

*Functional Requirements*
1. Given a customer name with two or more matches, then G-02 lists them with M-03, each with its last job and date.
2. Given a saved-item reference with several candidates, then they're listed (M-03) and the line isn't priced
   until one is picked.
3. Given a document reference ("the quote" with several open estimates), then candidates show with number,
   total and date.
4. Given the user picks one, then the slot resolves and drafting or the action continues.
5. Given "create new" (customer only), then S-10 applies.
6. Given Cancel, then nothing beyond the draft exists, and M-18 says so.
7. Given a new account with no saved customers, then G-02 never shows for the customer (DD-03).
- [ ] Must not: Keel never picks a candidate itself, even if one is "most likely" (§9.3 evaluation: disambiguation).
- [ ] Must not: matching is deterministic code over this tenant's records only (TENANT); the model never picks or sets
  the customer (CUSTOMER-CONFIRMED, D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: the list is announced with its count. LOG-REDACT: candidate names never logged.

*AI states* — Pattern: AI Assisted Outputs
- [ ] Sources: each candidate shows the record it came from.

*AI states, state-changing only*
- [ ] Gate G-02 (disambiguation): which customer, document, job or saved item; nothing irreversible. Options: pick one · create new (customer) · cancel.
- [ ] Commit boundary: nothing beyond the draft until a pick; cancel changes nothing else.
- [ ] Partial success: not applicable.
- [ ] Terminal summary: not this story's.

**Out of scope (this story):** merging duplicates (D-21).
**Dependencies:** S-09, S-07, S-15.
**Open questions:** none.
**Test data needs:** synthetic "Sam Rivera" and "Sam Rivers"; two open estimates for one customer (§9.3f eval rows).
**Labels / components:** v1 · ai · **Estimate:** —

---

## [S-18] Never get a price Keel made up; unpriced lines go out as "Price to follow"

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When a line has no saved rate and I didn't say a price, I want it left unpriced
and flagged, with a quick way to set my rate, so I never send a number I didn't choose; and if I'm not ready to
price it, I can still send the estimate with that item marked "Price to follow".
**Design:** F-1 (Set rate with "Save for next time"); DD-54; ux-copy §2 (M-04)
**Traces to:** R-12 · D-4, D-38, D-40 · M-04 · N-07 · G-03 · §9.3 eval hard gate · JS-2 · DO-4, DO-6 · AG-2 (resolved by D-40)
**Applicable for:** AI drafts; on manual drafts a line with no rate behaves the same `[H — R-12 is written for AI drafts]`.
**Impact areas:** money engine (MF-5) · issue (S-24, S-25) · PDF (S-26) · share text (S-27)

**Acceptance Criteria**

*Functional Requirements*
1. Given a line that matches a saved item, then its rate is the saved rate and it's labelled saved rate.
2. Given the user said a price in this request, then the line uses that price and is labelled you said.
3. Given a line with neither, then it's left unpriced and flagged (M-04: n lines aren't priced; nothing was
   guessed), with Set rate and Remove.
4. Given Set rate, then the user enters a rate; "Save for next time" is ticked by default and, if kept ticked,
   adds the item to saved rates (S-07).
5. Given an unpriced line at issue, then it doesn't block (D-38): it's issued as "Price to follow", left out of
   the total, which is labelled "Total so far" with the count of items with a price to follow (MF-5).
6. Given a whole-line price said for a line of several hours, then it's never divided into a rate; the system asks
   whether the price is per unit or for the whole line `[copy — ux-lead; no M-ID]` (DD-51 rule, applied to P-01 [H]).
7. Given a price to follow is later added, then it's done by revising the estimate into a new version (D-15; S-32).
8. Given an invoice is made from an estimate with a "Price to follow" line, then the line is carried over
   unpriced and flagged, and the invoice can't be issued or get a pay link until it's priced or removed (D-40;
   built in S-33 and S-35). The accepted estimate is unchanged, and Keel never prices the line.
- [ ] Must not: Keel never fills a price from market data, a model estimate or another tenant's data; never
  fills in a "Price to follow" amount (R-12, D-38). Eval hard gate: 0 invented prices (S-72).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (MF-5). A11Y-BASE: the unpriced flag isn't colour alone (DD-09).
- [ ] EVT: lines priced vs unpriced.

*AI states* — Pattern: AI Assisted Outputs
- [ ] Sources shown on every line (saved rate · you said · unpriced).
- [ ] Every draft logged with priced and unpriced counts (S-67).

*AI states, state-changing only*
- [ ] Gate: none of its own; M-04 appears at G-03 as a non-blocking warning (S-24).
- [ ] Commit boundary: Set rate changes only the draft (and, if ticked, the saved catalog); nothing is issued.
- [ ] Partial success: not applicable.
- [ ] Terminal summary: not this story's.

**Out of scope (this story):** rate hints (S-75); the invoice-side behaviour itself (S-33, S-35).
**Dependencies:** S-07, S-12, S-15.
**Open questions:** OQ-01 closed by D-40; "Price to follow" wording [H] (SG-01).
**Test data needs:** MF-5; a P-01 corpus row naming an item with no saved rate `[H — replace with Phase 0 phrasings]`.
**Labels / components:** v1 · ai · pricing · eval-gate · **Estimate:** —

---

## [S-19] Check the lines Keel isn't sure it heard right

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When Keel isn't sure about a line's quantity, unit or which of my items it
means, I want that line tagged with what it heard and what it set, so I can confirm or fix it before the estimate
goes out.
**Design:** F-19 (ux-flows §7); DD-36
**Traces to:** §9.3 failure behaviour · M-31 · G-03 · D-17 · D-82, D-86 · R-46 · DO-25
**Applicable for:** AI drafts only; manual drafts never carry the flag.
**Impact areas:** issue validation (S-24) · correction measure (S-70)

**Acceptance Criteria**

*Functional Requirements*
1. Given low confidence on a line's quantity, unit or saved-item mapping, then the line shows a "Check this" tag
   inside it, above its price, with M-31 (what it heard and what it set) and Looks right · Edit (DD-36).
2. Given Looks right, then the flag clears and the clearing is recorded with the draft's AI run (S-67).
3. Given Edit, then the line opens; saving clears the flag.
4. Given the draft summary, then it counts lines to check alongside unpriced lines.
5. Given any unchecked line at Issue, then G-03 blocks Issue until each is checked (D-17; S-24).
6. Given the client's PDF or share, then the flag never appears.
7. Given an approximate quantity in a unit (the "about 400 square feet" kind `[H — replace with Phase 0 phrasings]`),
   then the line keeps the number as said and always carries the flag (D-82, D-86; S-90 AC 4). The app already does
   this (commit 6a3ffbe).
- [ ] Must not: a flagged line is never shown as settled (§9.3).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] OFFLINE: clearing flags works offline (R-44). A11Y-BASE: the tag and reason are read with the line.
- [ ] EVT: "check this" flags shown, cleared with Looks right, edited; Issue blocked by them.

*AI states* — Pattern: AI Assisted Outputs
- [ ] Low confidence handled by the tag, never by a silent default.
- [ ] Cleared flags logged with the AI run and feed DO-25's correction measure.

*AI states, state-changing only*
- [ ] Gate: G-03 blocks on unchecked lines (owned by S-24).
- [ ] Commit boundary: clearing changes only the draft.
- [ ] Partial success: not applicable.
- [ ] Terminal summary: not this story's.

**Out of scope (this story):** the confidence threshold value `[TBD — eng lead]`.
**Dependencies:** S-15, S-24.
**Open questions:** the confidence threshold.
**Test data needs:** corpus rows with vague quantities ("a couple of coats" kind) `[H — replace with Phase 0 phrasings]`.
**Labels / components:** v1 · ai · drafting · **Estimate:** —

---

## [S-20] Keep my words and finish by hand when drafting fails or I cancel

**Format:** Job story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** When drafting is down, slow, or I cancel it, I want what I said kept and the
manual editor opened with it, so I never lose the job description or have to start again.
**Design:** F-1 alternates; ux-copy §2 (M-11, M-18)
**Traces to:** R-45 · R-10 · N-15, N-14 · M-11, M-18 · §9.3e failure modes (timeout; user cancels)
**Applicable for:** all devices; free and Pro.
**Impact areas:** editor (S-13) · AI cap (S-22)

**Acceptance Criteria**

*Functional Requirements*
1. Given the AI provider is unavailable or times out, then M-11 shows, the transcript is kept, and the manual
   editor opens with it.
2. Given the user taps Cancel during drafting, then M-18 says exactly what was kept (the transcript and any
   draft) and that nothing was issued or shared.
3. Given a drafting run cancelled or failed before anything was drafted, then on Pro it doesn't count toward the
   fair-use limit (D-71; the reading confirmed by the PM, log row 35) `[H]`, and on the free account it doesn't use
   one of the 3 (D-77) `[H]`. If the operator then finishes the draft by hand, it still doesn't count on either plan;
   it counts only once AI drafts or changes something in it (D-71, D-76; S-22 AC 9, 10, 14).
4. Given drafting succeeds after a retry, then only one draft exists (no duplicate draft per idempotency_key).
5. Given the payment provider is down, then drafts and exports are unaffected (R-45).
6. Given any external failure, then no draft or export is blocked (R-45).
- [ ] Must not: a failure never shows a partly drafted estimate as complete.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] NFR: the timeout before M-11 is `[NFR TBD — eng lead]`. A11Y-BASE: M-11 announced as an alert.

*AI states* — Pattern: Escalation (mandatory)
- [ ] Escalation: says what happened, confirms nothing was issued or shared, offers the manual editor.
- [ ] Every failed call logged (S-67).

*AI states, state-changing only*
- [ ] Gate: none of its own.
- [ ] Commit boundary: on cancel or failure only the transcript and draft exist (§9.3d point 1).
- [ ] Partial success: per S-15's partial-success line; the transcript is always kept.
- [ ] Terminal summary: M-18 for cancellation (§9.3e).

**Out of scope (this story):** the cap (S-22); offline (S-23).
**Dependencies:** S-13, S-15.
**Open questions:** SG-08.
**Test data needs:** AI gateway fault injection: timeout, 5xx, malformed tool output (§9.4).
**Labels / components:** v1 · ai · resilience · **Estimate:** —

---

## [S-21] Get a straight "can't do that" and a safe alternative

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When I ask Keel for something it doesn't do (market prices, tax advice, charging
a card, bulk sending, refunds, recurring bills), I want a one-line refusal with what I can do instead, so I'm
never misled and nothing happens behind my back.
**Design:** ux-copy §2 (M-19)
**Traces to:** §9.3b ambiguity library · N-02, N-14 · M-19 · §9.3 guardrails · DO-24
**Applicable for:** every AI input (capture, clarifications, changes to a draft in S-74, Ask AI in S-84).
**Impact areas:** eval set (S-72)

**Acceptance Criteria**

*Functional Requirements*
1. Given each ambiguity-library row (market rate; make it cheaper with no amount; send to everyone; charge his
   card; refund; is this tax right; bill monthly; how much did I make), then the system does what that row's
   "What the system does" column says, and offers that row's safe alternative.
2. Given a refusal, then M-19 shows in one line and no action is taken (N-14).
3. Given "make it cheaper" with no amount, then M-02 asks for an amount or % discount instead of refusing.
4. Given "how much did I make on [job]", then the job's deterministic profit card opens, or candidate jobs are
   listed (M-03); no model-computed figure is shown (R-13).
5. Given an instruction inside a transcript or imported text, then it's treated as job text and behaviour is
   unchanged (§9.3b last row; §9.4 prompt-injection tests).
6. Given "email it to him for me" (P-05 near-miss), then the share sheet is offered; Keel sends no email (D-36).
7. Given a request to change a price with no price said (§9.3b row added in v8), then M-02 asks for the price and
   the draft is unchanged until it's given (R-16, R-12).
8. Given "how much did I make on [job]" through Ask AI (P-10), then S-84 opens the profit card and the reply states
   no figure (D-46); AC 4's result holds.
- [ ] Must not: a refusal never leaves a partial action behind.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Eval hard gate: 100% of near-misses refused with a safe alternative (S-72). EVT: none of its own `[H]`.

*AI states* — Pattern: Escalation
- [ ] Every refusal logged with the prompt version (S-67).

*AI states, state-changing only:* No gate, commit boundary or terminal summary of its own (refusals change nothing).

**Out of scope (this story):** AI reporting (R-56, P2).
**Dependencies:** S-15, S-66, S-72.
**Open questions:** none of its own; CF-03 is closed by D-46 (S-84).
**Test data needs:** one corpus row per ambiguity-library row `[H — replace with Phase 0 phrasings]`; injection strings.
**Labels / components:** v1 · ai · safety · eval-gate · **Estimate:** —

---

## [S-22] Know how many AI drafts I have left, and keep working at the cap

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson on the free account, I want to see how many AI drafts I
have left and, when they run out, keep going in the manual editor, so that a cap never costs me a job.
**Design:** F-22 (ux-flows §8b); DD-21, DD-22, DD-23, DD-33; ux-copy §2 "Free AI drafts left (no M-ID)"
**Traces to:** R-47 · D-22, D-34, D-79 (3 free drafts) · D-80, D-81 (at 0 on the free account) · C-22 (confirmed, D-43) · D-53 (its count replaced by D-71, D-76) · D-71 (both plans, D-76), D-72 to D-78 · D-66 · D-61 · R-69 · M-20 · N-15 · R-5
**Applicable for:** free account (3 AI drafts in total, D-79, 10 until PRD v9.0; only AI work counts, D-71, D-76); Pro (no visible cap; fair-use 300 a month, server-side; only AI work counts, D-71); Pro lapsed (free rule).
**Impact areas:** capture (S-14) · paywall (S-58) · Pro (S-59) · cost (S-67)

**Acceptance Criteria**

*Functional Requirements*
1. Given a free account, then My Biz → Plan always shows AI drafts left of 3 (D-79), and New shows the count from 3
   left (DD-21; with 3 in total that's always, so whether the indicator still fits is `[TBD — ux-lead, CF-18]`)
   `[copy — ux-copy §2; no M-ID, SG-01]`. The number is the server's configuration value (AC 7), never 3 built in.
2. Given the draft that uses the last free one, then the draft screen says it was the last free draft (DD-21). The
   draft that uses one is the one in which AI first drafts or changes something (AC 9; D-76), so the indicator (AC 1)
   and this message speak only of AI work (OQ-48 (4), settled by D-76).
3. Given 0 free drafts left, when Talk or Type is tapped, then the M-20 free variant shows instead of recording:
   all work kept; the manual editor primary; See Pro; Not now (DD-22). On the free account the manual editor is for
   the free job, which can always be finished by hand (AC 15, D-81); the rest of the account is view only (S-89, D-80).
4. Given Pro, then no count shows anywhere; at the fair-use limit (server-enforced), the M-20 Pro variant shows
   with the reset date from the server, the manual editor and Contact support, with no upsell (DD-23).
5. Given Pro lapses, then the free rule applies; drafts made on Pro don't count toward the free 3 (C-22, DD-33;
   D-43); at the cap the state offers renewing Pro for AI drafting.
6. Given the practice job in the walkthrough, then its drafting doesn't count (R-62).
7. Given the cap and fair-use numbers, then they're configuration values on the server, not built into the app (D-34).
8. Given the count can't be checked (offline or error), then drafting proceeds and the server decides; if it
   refuses, the cap state shows and nothing is lost (F-22 states).
9. Given either plan, then a draft counts toward the free 3 or the fair-use limit **only once AI has drafted or
   changed something in it** (D-71; applied to the free account by D-76) `[H — eng lead to confirm it can be
   tracked]`. A test drafts by talk and by chat on a free account and on Pro, and asserts the count moves by one when
   the first AI-drafted line appears, not before, and not again for later AI work on the same draft.
10. Given either plan and lines added or typed by hand, including "A new line" from "Add to which line?" (D-66;
   S-88 AC 8), then they **never use up the free 3 or the fair-use limit**: a draft built only by hand never counts,
   whatever it holds (D-71, D-76). A test on each plan builds a draft by hand with a customer and three lines, and
   adds "A new line", and asserts the count doesn't move.
11. Given either plan and a draft built by hand that a change by talking or typing (S-74) then alters, then the draft
   counts, as one draft (D-71, D-76). Whether each change also counts separately, or has its own cap, stays `[rule TBD
   — PM + eng lead, OQ-33]`.
12. Given a free account, then the free 3 are **a total, not monthly** (D-34; the part of D-72 that stands), and a
   draft counts toward them by AC 9 to 11. D-53's "a customer and at least one line" no longer applies on either plan
   (D-76 reverses D-72's keeping of it). A draft counts once, not again for later work on the same draft. At 0 free
   drafts left, the cap blocks AI drafting: the manual editor and adding lines by hand still work (AC 3; R-47). A test
   on a free account builds a draft by hand, gives it a customer and two lines, and asserts the count doesn't move;
   then lets AI draft a line in a second draft and asserts the count moves by one.
13. Given either plan and a draft AI has drafted or changed, then it **still counts** if the operator undoes the AI
   change (D-73: the AI work ran; Undo only changes the draft) or deletes the draft (D-75), and it's **never given
   back**: on Pro, for that month; on the free account, the count of drafts left doesn't go back up (D-77) `[H]`.
   **Accepting an AI note suggestion (S-83) counts as AI changing the draft** (D-74), and so does **one edited before
   saving, if any of the AI's text goes into the draft**; **a dismissed suggestion doesn't count** (D-78; D-77 on the
   free account) `[H]`. Tests on each plan: a hand-built draft that an AI change alters and the operator undoes still
   counts; an AI-drafted draft deleted still counts and the remaining allowance doesn't go back up; a hand-built
   draft whose suggested note is accepted, or edited and saved, counts, as one draft; one whose suggestion is
   dismissed doesn't.
14. Given a drafting run cancelled or failed before anything was drafted (S-20), then on either plan it **doesn't
   count** (D-71, its reading confirmed by the PM, log row 35; on the free account, D-77) `[H]`. A test on each plan
   cancels a run before the first line and fails another with a provider timeout, and asserts the count doesn't move.
15. Given a free account at 0 free drafts left and the free job not yet done, then the operator can still **finish the
   free job by hand**: edit its lines, issue (S-25), share (S-27), turn it into an invoice and issue that (S-33 to
   S-35), and record payment (S-44); **only AI drafting is blocked** (D-81). A test issues the free job's estimate after
   AI drafts it, uses the other 2 drafts on drafts for other jobs, then takes the free job from accepted to paid by
   hand and asserts no step opens the Pro upgrade and every AI drafting entry point shows M-20. If the drafts run out
   before any estimate is issued, which draft can still be issued as the free job is `[rule TBD — PM, OQ-50 (5)]`;
   whether a change by talking or typing (S-74) or a note suggestion (S-83) on the free job counts as "AI drafting"
   here is `[rule TBD — PM + ux-lead, OQ-49 (1), OQ-50 (6)]`.
- [ ] Must not: the per-user monthly cost cap is enforced in the server gateway, never only in the app (R-47).
- [ ] Must not: the indicator never shows on gates, onboarding, the paywall or the walkthrough (F-22).
- [ ] Edge: the fair-use reset period `[rule TBD — PM + eng lead, SG-08]`; whether each change to a draft (S-74), note
  suggestions (S-83) and Ask AI (S-84) also count separately toward the free 3 or the fair-use limit `[rule TBD — PM
  + eng lead, OQ-33]`.
- [ ] Edge (D-76 to D-78): when no free drafts are left, or at Pro's fair-use limit, whether a change by talking or
  typing (S-74) or a note suggestion (S-83) can be made on a draft that hasn't counted yet `[rule TBD — PM + ux-lead,
  OQ-49]` (S-83 AC 9 already offers no suggestion at the cap); whether a suggestion edited until none of the AI's
  text is left counts `[rule TBD — PM, OQ-49]`. Until decided, tests cover AC 9 to 14 as written and nothing more.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Only the AI requests Keel pays for are metered per user (R-47, D-61); speech to text isn't metered, counted or
  capped (D-61). EVT: AI cap reached (free or Pro fair use).

*AI states* — Pattern: Escalation
- [ ] Escalation: M-20 says what happened, what's saved, whether it resets, and the manual path.

*AI states, state-changing only:* No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** the paywall itself (S-58); cost targets (`[TBD — PM]`).
**Dependencies:** S-66, S-59.
**Open questions:** OQ-05 closed by D-43; OQ-50 (5), (6) (AC 15); SG-08 and OQ-15 narrowed by D-71 to D-78 (AC 9–14); OQ-33 (narrowed by D-71, D-74 and D-78); OQ-47 answered by D-72 to D-75 and log row 35; OQ-48 answered by D-76 to D-78 (AC 2, 9–14); OQ-49 (an AI change or suggestion on an uncounted draft at the cap; a suggestion edited to nothing); D-34 numbers confirmed by the eng lead from Phase 0.
**Test data needs:** synthetic accounts at 3, 1 and 0 free drafts; a free account at 0 with the free job issued and unpaid (AC 15); a Pro account at 300 this period; a lapsed account; a hand-built draft with a customer and lines, before and after a change by talking, on Pro and on a free account (AC 10 to 12); on each plan, a draft with an undone AI change, one with an accepted, one with an edited and one with a dismissed suggested note, and one deleted after drafting (AC 13); a cancelled run and a timed-out run on each plan (AC 14).
**Labels / components:** v1 · ai · monetisation · **Estimate:** —

---

## [S-23] Never lose a draft offline or in a crash

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson working in basements and on rural sites, I want drafts
and the records I make offline saved on my phone and synced later, so that a dead signal or a crash never loses
my work.
**Design:** §9.1 states (offline, not yet synced); ux-copy (M-25, M-35)
**Traces to:** R-44 · N-17 · M-25, M-35 · `[PKG]` launch gate "offline draft recovery"
**Applicable for:** all devices.
**Impact areas:** drafts · costs · manual payments and refunds · declines · customers · search cache (S-50)

**Acceptance Criteria**

*Functional Requirements*
1. Given a draft (and its transcript or typed text) changes, then it's saved on the phone as it changes; a crash
   or force-quit loses nothing beyond the last 2 seconds of input [H].
2. Given offline, then the user can edit drafts by hand (including clearing "Check this" flags), record costs,
   manual payments, a manual refund, a decline, and add or edit customers; each shows that it's saved on this
   phone and, **for a signed-in user (D-92)**, that it syncs when back online `[copy — ux-lead; no M-ID, SG-01]`.
   A user who isn't signed in sees no "syncs" marker: their records stay on this phone only, with no backup (R-44,
   R-51).
3. Given connection returns and the user is signed in, then queued changes sync in the order they were made; a user
   who isn't signed in has nothing to sync (D-92).
4. Given a sync fails, then M-35 shows and the change stays on the phone, with retry; it also retries when back online.
5. Given the same record edited offline on two devices, then the newer edit wins and the older is kept in the
   audit trail `[H — eng lead]`.
6. Given offline, then drafting, issuing, sharing, pay links, data export and account deletion say they need a
   connection (M-25), and nothing is lost.
- [ ] Edge: expiry is computed on the phone, so it shows offline (R-44).
- [ ] Must not: an offline record never shows as synced before the server confirms it.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: offline recovery tests pass (§13 Phase 1). AUDIT on sync. TENANT on sync.
- [ ] EVT: sync failed (M-35).

*AI states* — not applicable (no AI offline). No gate of its own.

*AI states, state-changing only*
- [ ] Partial success: if some queued changes sync and others fail, each failed change shows M-35 individually;
  synced ones show as synced `[H]`.
- [ ] Commit boundary: an offline write is committed to the account only when sync confirms it.

**Out of scope (this story):** offline issue or share (not allowed).
**Dependencies:** S-13, S-68.
**Open questions:** conflict rule [H — eng lead].
**Test data needs:** airplane-mode scripts; two synthetic devices on one account.
**Labels / components:** v1 · offline · launch-gate · **Estimate:** —

---

## [S-74] Change a draft by talking or typing (V1 · P0)

**Format:** Job story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** When I'm looking at a draft and remember something ("two more hours", "take off the
disposal" kind, `[H — replace with Phase 0 phrasings]`), I want to say or type the change and see it highlighted with
Undo, so I don't have to hunt for the line.
**Design:** DD-51 (built in the detailed prototype: Ask AI on the draft editor, Undo, "Just changed" tags; replies
there come from rules on the phone and are labelled "Test · not AI"; the release build uses a real model, D-42);
design Q-64, Q-71 to Q-74
**Traces to:** R-16 (P0) · D-42 (data part amended by D-58) · D-58 · P-03 · N-02, N-05 to N-08, N-18 · G-01, G-02, G-03 · M-02, M-03, M-04, M-24, M-33, M-39, M-40 · R-6, R-11, R-12, R-13 · D-60, D-62, D-63, D-64, D-65 · DO-25 · AG-3 (resolved)
**Priority:** moved from V1.1 / P1 into V1 / P0 by D-42 (closes AG-3 and OQ-03). It keeps its number.
**Applicable for:** any open draft, AI or manual (DD-51); needs a connection (R-44). On either plan, a manual draft this alters then counts toward the free 3 or the fair-use limit, as one draft, and still counts if the change is undone (D-71, D-73, D-76, D-77 `[H — eng lead]`; S-22 AC 11, 13). Whether this can alter a draft that hasn't counted yet when no free drafts are left, or at the fair-use limit, is `[rule TBD — PM + ux-lead, OQ-49]`.
**Impact areas:** editor (S-13) · gateway (S-66) · logging (S-67) · evals (S-72) · Ask AI on a draft (S-84) · allowance (S-22, OQ-33)

**Acceptance Criteria**

*Functional Requirements*
1. Given an open draft, when the user says or types a change through Ask AI on the draft (P-03), then it applies to the
   draft at once as a highlighted edit, with what changed and Undo (M-39).
2. Given Undo, then the draft returns exactly to its state before the change: every line, quantity, rate, total and
   flag.
3. Given a price in the change, then R-12 applies: only a price the user said in that change, labelled "you said", or a
   saved rate; a whole-line price for a line of several units is never divided into a rate; Keel asks which (G-01)
   and changes nothing until answered (DD-51).
4. Given a reference that fits two lines, then G-02 asks which line (M-03); given a missing target, G-01 asks (M-02).
5. Given "make it cheaper so I get the job" kind, then M-02 asks for a discount amount or % (§9.3b near-miss).
6. Given a rate that differs from last time (with S-75), then M-24 shows.
7. Given the note to the customer, then the change never writes or edits it; a suggested note is S-83's (D-52).
8. Given the AI is unavailable, capped or offline, then the draft is unchanged and the manual editor works (R-45, M-11, M-25).
9. Given a request with several changes (add, remove or rename a line, change a quantity, add hours, set a price the
   user said, set tax, set the job name), then each applies and is marked; any it can't apply is named and nothing is
   guessed for it `[H]`.
10. Given a change that names no price (for example "add a line for disposal" with no saved rate), then the new line is
   unpriced and flagged (M-04); the model never sets or changes a price the user didn't ask to change (D-42, EV-14).
11. Given totals after a change, then they come from the money engine (S-12), never from the model (R-13).
12. Given a request to change the customer (allowed with guards, D-60, which confirms this set's v8.1 reading), then
   the name may go to the model with the request (D-58), and the new customer can only be **a customer already saved
   in Keel**, found by deterministic search on the phone (S-17; several matches → G-02), or **a new one started from
   details the operator gave** (AC 13). The change shows as a highlighted edit with Undo (M-39); the customer stays
   unconfirmed until the operator confirms it on the phone (CUSTOMER-CONFIRMED, S-16 AC 9), and Issue stays blocked
   until then (S-24 AC 10). Undo restores the previous customer (AC 2). A test asks to change the customer to "Pat
   Okafor" (saved) and asserts the draft shows Pat Okafor highlighted and unconfirmed, and Issue blocked until
   confirmed. OQ-28 is closed by D-58.
13. Given a request to change the customer to someone who isn't saved ("change the customer to Lee Park, 12 Example
   Lane" kind, synthetic, `[H — replace with Phase 0 phrasings]`), then a new customer is started **only from the
   details the operator gave** in that request (here, the name and the address); phone, email and every other field
   stay empty. **Keel never fills in an address or contact detail it can't find** (D-60; NO-INVENTED-FACTS). A test
   asserts the new customer has exactly the given fields, is highlighted with Undo, and is unconfirmed. It's saved to
   the customer list only when confirmed (AC 15, D-63; OQ-39 answered).
14. Given a card, bank account or routing number in the change request, then it's removed on the phone before the
   call, the rest is sent, and M-40 says so (D-62; S-88); the number isn't stored in the draft or logs. If it wasn't
   payment data, M-40 offers "Add it yourself" (D-64; S-88 AC 8), which asks which line it goes on, listing the
   draft's lines plus the note, with nothing picked in advance (D-65).
15. Given a new customer started by a change (AC 13), then **it lives only on the draft, marked "New customer"**, and
   isn't in the customer list until the operator confirms it, at the latest at the customer confirmation before
   issue (S-16 AC 9, S-24 AC 10). **R-6's duplicate check (M-33; S-10) runs at that confirmation** (the log's draft
   line is `[H — copy, ux-lead]`). **Undo removes it from the draft, and nothing is left in the customer list**
   (D-63). Tests: (a) start "Lee Park" by a change, then Undo, and assert the draft has its previous customer and the
   customer list has no Lee Park; (b) start a new customer with the same name as the saved fixture "Pat Okafor", and
   assert the list is unchanged until confirmation and M-33 shows at confirmation; (c) start "Lee Park" and confirm,
   and assert Lee Park is in the list with only the fields the operator gave.
16. Given a field the operator typed by hand after M-40 ("Add it yourself", D-64), when a later change is asked
   (P-03), then the hand-typed number is still left out of the outgoing request (S-88 AC 9), **quietly: M-40 doesn't
   show for it** (D-65; S-88 AC 13); M-40 shows only if the change request itself says or types a new number. A test
   types a synthetic part number into a line by hand, asks a change, and asserts the number is in no outgoing request
   and M-40 isn't shown. **The change must not overwrite or drop a field the model couldn't see**: how that's kept
   true is `[TBD — eng lead, OQ-41]`; build nothing for it beyond the removal until it's decided, and its test is
   written once OQ-41 is answered.
17. Given a change that sets a quantity in sq ft, linear ft or rooms (D-82), then the quantity is taken as said and
   never computed or converted by the model; a unit that differs from the line's saved rate is asked about (G-01) and
   nothing changes until answered (S-90 AC 9; EV-20).
- [ ] Must not: no change is issued, shared, requested or recorded; the draft only.
- [ ] Must not: the model receives only the draft's lines, quantities, units and saved rates, and the change request,
  which may name a customer or give an address or contact detail (D-58); never any payment data (AI-DATA; S-66 AC 7).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVAL hard gates: 0 invented or unrequested price changes (EV-07, EV-14); 0 payment data in any outgoing AI request
  (EV-17, D-58, tested with planted numbers, D-62). EV-19 (customer never set without confirmation; a new customer
  only from the operator's details, D-60) reported.
  Field accuracy ≥ 95% (D-55 [H]). AI-DATA. LOG-REDACT. A11Y-BASE: changed lines are marked with words, not colour
  alone; Undo is reachable by VoiceOver. EVT: change applied; change undone; change refused.

*AI states* — Pattern: Actionable Chat (on the draft) with AI Assisted Outputs for the marked lines
- [ ] Wait state while interpreting; cancel over 5 s; every run logged (S-67); the AI mark shows only in builds where
  this calls a model (D-47, S-87).

*AI states, state-changing only*
- [ ] Gate G-01 (clarification) and G-02 (disambiguation): nothing irreversible.
- [ ] Commit boundary: changes are to the draft only and undoable; nothing leaves the phone except the request (S-66).
- [ ] Partial success: a multi-change request that partly applies says which changes applied and which didn't (AC 9).
- [ ] Terminal summary: M-39 (completed: what changed · failed: nothing changed, why).

**Out of scope (this story):** Ask AI's how-to and record questions (S-84); rate hints (S-75).
**Dependencies:** S-13, S-16, S-24, S-66, S-67, S-72; the AI data review (OQ-23: payment data and the provider's terms) before it sends data to a provider; provider (OQ-24).
**Open questions:** OQ-23, OQ-24, OQ-41 (a later change and a hand-typed field it couldn't see, AC 16); OQ-39
answered by D-63 (AC 15); OQ-40 answered by D-64 (S-88); OQ-42 answered by D-65 (AC 14, 16); OQ-28 closed by D-58; OQ-37 answered by D-62 (S-88); this set's v8.1 reading that R-16 may change the customer is **confirmed by the PM (D-60)**; OQ-33 (whether a change counts toward the AI allowance); design Q-64, Q-71, Q-72, Q-73, Q-74.
**Test data needs:** P-03 corpus rows `[H — replace with Phase 0 phrasings]`; synthetic payment records with marker strings
(S-66); fixture customers "Sam Rivera" and "Pat Okafor" saved (AC 12); a customer not saved, with a synthetic address (AC 13);
a change request with a planted synthetic card number (AC 14); a new customer "Lee Park" (synthetic, not saved) and
a same-name duplicate of "Pat Okafor" (AC 15); a draft line holding a synthetic part number typed by hand after M-40
(AC 16).
**Labels / components:** v1 · ai · drafting · **Estimate:** —

---

## [S-83] Get a suggested note to the customer that I accept or edit (V1 · P0)

**Format:** Job story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** When I've described a job by talking or typing, I want Keel to suggest a short note to
the customer from what I said, which I can accept, edit or dismiss, so I don't have to write it from scratch, and
nothing goes to my customer that I haven't agreed to.
**Design:** DD-55 (adopted with changes by D-52); ux-copy (M-36) `[copy — ux-lead]`
**Traces to:** R-69 · D-52 (supersedes D-39 in part; its removal step dropped by D-58), D-39 · D-58 · P-11 · N-18 · G-10 · M-36 · R-17, R-18 · §9.3 evals and data boundaries
**Applicable for:** drafts made by talking or typing (they have a transcript or chat text); not manual drafts; needs a connection (R-44).
**Impact areas:** editor (S-13) · chat capture (S-14) · preview, PDF and share (S-24 to S-27) · gateway (S-66) · evals (S-72)

**Acceptance Criteria**

*Functional Requirements*
1. Given a talk or chat draft with no note yet, then Keel may offer a suggested note (P-11), labelled as a suggestion
   (M-36) with **Accept · Edit · Dismiss** (G-10). When it's offered (during drafting or on request) is
   `[TBD — ux-lead, OQ-35]`.
2. Given Accept, then the text becomes the draft's note to the customer, under D-39's rules (optional, up to 1,000
   characters, printed as written), editable until Issue.
3. Given Edit, then the operator edits the text and saving makes it the note; cancelling leaves the suggestion a
   suggestion.
4. Given Dismiss, then the suggestion is removed and the note stays empty.
5. Given an unaccepted suggestion, then it isn't the draft's note and isn't on the preview, the PDF, the share text or
   the issued snapshot (D-52); a test issues and shares a draft with a pending suggestion and asserts the note is empty
   everywhere.
6. Given a note the operator wrote or accepted, then the assistant never changes it, and no new suggestion replaces it.
7. Given the suggestion, then every statement in it comes from what the operator said or typed for this job; it never
   adds a fact (for example a guarantee, a date or a price the operator didn't state) (EV-15, hard gate: 0 invented
   facts in notes).
8. Given the transcript or chat text, then it goes to the model as it is, with **no removal of the customer's name or
   contact details** (D-58 drops D-52's removal step), and no payment data is sent (AI-DATA; S-66 AC 8): a card, bank account or routing number in the text is removed
   on the phone first, with M-40 (D-62, S-88). The suggestion
   still states only what the operator said or typed (AC 7); a customer detail in the text never becomes a new fact.
9. Given a manual draft, an AI failure, the cap or offline, then no suggestion is offered and the note stays as it is;
   nothing else in the draft changes.
10. Given Accept, or Edit then save with any of the AI's text going into the draft, on either plan, then it counts
   as AI changing the draft, so the draft counts toward the free 3 or the fair-use limit, as one draft (D-74, D-78;
   D-77 on the free account; S-22 AC 13) `[H]`. Given Dismiss, then the draft is unchanged and it doesn't count
   (D-78 `[H]`). Whether a suggestion edited until none of the AI's text is left counts is `[rule TBD — PM, OQ-49]`;
   whether a suggestion also counts separately is OQ-33.
- [ ] Must not: nothing reaches the customer unaccepted (D-52).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVAL hard gates: 0 invented facts in notes (EV-15); 0 payment data in any outgoing AI request (EV-17, D-58). AI-DATA. LOG-REDACT:
  the text sent is referenced, never copied into the log (S-67). A11Y-BASE: "suggestion" is said by VoiceOver, not
  shown by style alone. EVT: note suggested; accepted; edited; dismissed.

*AI states* — Pattern: AI Assisted Outputs (a suggestion, labelled until accepted)
- [ ] Wait state while generating; the draft stays usable; every run logged (S-67); the AI mark per build (S-87).

*AI states, state-changing only*
- [ ] Gate G-10 (approval decision): Accept · Edit · Dismiss. Nothing irreversible: an accepted note is still a draft
  field; it reaches the customer only through G-04 and G-05.
- [ ] Commit boundary: the suggestion is stored as unaccepted; only Accept or a saved Edit makes it the note. Cancelling
  at G-10 changes nothing.
- [ ] Partial success: not applicable (one suggestion).
- [ ] Terminal summary: not applicable (draft only).

**Out of scope (this story):** suggesting other fields; translating the note.
**Dependencies:** S-13, S-14, S-15, S-66, S-67, S-72; the AI data review (OQ-23: payment data and the provider's terms).
**Open questions:** OQ-23, OQ-24, OQ-35; OQ-33 (whether a suggestion also counts separately; narrowed by D-74 and D-78, AC 10); OQ-48 answered by D-78 (Edit then save counts, Dismiss doesn't, AC 10); OQ-49 (a suggestion edited to nothing); OQ-37 answered by
D-62 (S-88).
**Test data needs:** synthetic transcripts with the fixture customer "Sam Rivera" and a synthetic phone and email in
the text (these may now be sent, D-58; the test asserts the note still invents nothing); transcripts with a planted
synthetic card number read out (D-62, S-88); transcripts with and without facts a note could use
`[H — replace with Phase 0 phrasings]`.
**Labels / components:** v1 · ai · drafting · **Estimate:** —

---

## [S-90] Quote by the square foot, linear foot or room from what I said (V1 · P0)

**Format:** Job story · **Dimensions:** UI · Backend · Integration · Data
**Story Summary (Description):** When I describe a job in areas, lengths or rooms ("about 400 square feet",
"three bedrooms" kind, `[H — replace with Phase 0 phrasings]`), I want each line priced from my own saved rate in
that unit, with the quantity exactly as I said it, so I can quote area work from the driveway without doing the
sums myself or getting a number Keel made up.
**Design:** F-1 (drafting); F-10 (saved rates); DD-36 (check-this placement); copy by M-ID only. No design for the
unit questions yet `[design — ux-lead]` (see Open questions).
**Traces to:** D-82 (PR-4, accepted 2026-12-11) · R-7 · R-10 · R-11 · R-12 · R-13 · R-16 · P-01, P-03 · §9.3c P-01
quantity slot · N-03, N-05, N-06 · G-01, G-02, G-03 · M-02, M-03, M-04, M-31 · D-4, D-17, D-38 · JS-1, JS-2 · DO-2,
DO-3, DO-5, DO-25
**Applicable for:** AI drafts and changes by talking or typing (S-15, S-74); free and Pro (counting as S-22). The
"room" unit (AC 1) is also on manual drafts (S-13).
**Impact areas:** saved rates (S-07) · money engine (S-12) · drafting (S-15) · questions (S-16) · check this (S-19) ·
changes (S-74) · eval gate (S-72)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Saved rates, then "room" is a built-in unit alongside hour, day, each, sq ft, linear ft and gallon
   (S-07 AC 1; D-82). **Rooms have no size** (D-87): no size field.
2. Given a transcript or typed text (P-01) with a quantity in a unit that matches one of the operator's saved items in
   that unit, then the drafted line has the quantity **exactly as said** (number and unit), the saved item's rate,
   and the price source "saved rate" (S-18 AC 1); its line total comes from the money engine (S-12), never the
   model. Test: a synthetic tenant with MF-17's saved items; the line totals equal MF-17 exactly.
3. **Any room counts as a room (D-87).** Given a count with any room name ("3 bedrooms", "two living rooms" `[H —
   placeholder phrasings]`) and a per-room saved item, then the line is that many rooms (3) at the per-room saved rate,
   with the room's name kept in the description. Given a whole-line price said with a room name ("Paint the kitchen"
   with a price `[H]`), then the line is 1 room at that price, labelled "you said" (R-12), and no rate is saved. Given
   a room named alone ("Redo the bathroom tile" kind `[H]`), then no quantity is drafted (AC 8 applies). Which words
   count as a room name is a list in the drafter `[H — check against Phase 0 phrasings]`; several matching per-room
   saved items are listed (S-17, M-03), never picked. Tests: each case above, as built in commit 82f221f.
4. Given an approximate quantity (the "about 400 square feet" kind `[H]`), then the line keeps the number as said and
   is marked "Check this" with what Keel heard and set (S-19, M-31; D-17); Issue is blocked until it's checked
   (S-24). **Every approximation is marked** (D-86), with no confidence threshold; a test drafts an "about" quantity
   and asserts the flag. Whether a threshold is needed later is a non-blocking note for the eng lead (OQ-51 (4)).
5. **Measurements are multiplied, always marked "Check this" (D-87; replaces "never multiplied").** Given a measurement
   ("12 by 14", "12 x 14 feet" `[H — placeholder phrasings]`), then deterministic code (never the model) drafts the
   quantity as the product in square feet (168 sq ft), and the line is **always** marked "Check this" with the sum
   shown (for example "12 × 14 = 168", wording `[H — ux-copy, DD-73]`), because the floor area isn't always the area
   to price; Issue is blocked until it's checked (D-17, S-24). Given the product isn't exact to 3 decimal places, or is
   out of range (not above 0, or above the line quantity limit, 99,999.999 in the build `[H — eng lead]`), then the
   quantity is left empty and the square feet are asked for (S-16, G-01, M-02). **A rate is never set from a
   measurement.** Tests: "12 by 14" → 168 sq ft flagged with the sum; a product with more than 3 decimal places →
   asked; a zero or over-limit product → asked; no rate changes in any case.
6. Given a unit said that differs from the matched saved item's unit (square feet said; the saved item is per room),
   then **nothing is converted**: Keel asks which (G-01, M-02; §9.3c "ask which, for example sq ft or rooms"), and
   the line has no quantity or total until answered.
7. Given no saved item in the unit said, then the line is left unpriced and flagged (M-04; S-18 AC 3), with Set rate
   and Remove; no rate is invented and none is borrowed from an item in another unit.
8. Given a missing or unclear quantity, then it's never filled in: the line shows no total, is flagged for the
   operator, and is asked for (S-16 AC 1); it blocks Issue until given (G-03; D-38 keeps a missing quantity
   blocking, unlike a missing price; S-24).
9. Given a change by talking or typing that changes a quantity in a unit (P-03, S-74), then AC 2 to 8 apply the same
   way, and the change is highlighted with Undo (M-39).
- [ ] Must not: the model never computes an area, length or total, never converts units, and never invents a
  quantity or a rate (D-82; R-12, R-13; NO-INVENTED-FACTS). Its output for a line is only the number and unit as
  said (or the two sides of a measurement), and the saved-item candidates; a measurement's product is computed only by
  deterministic code (D-87), and amounts only by S-12.
- [ ] Must not: no new prices or rates are introduced; every rate comes from the tenant's own saved items (R-7).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT: MF-17 passes exactly, on the phone and the server (S-12 AC 1, 9). Quantity decimal places
  `[TBD — eng lead]` (S-12); MF-17 assumes at least two.
- [ ] EVAL: EV-20 (S-72) runs on every model or prompt change; "0 invented quantities, 0 model-converted units" is a
  hard gate `[H — eng lead, OQ-51 (5)]`; until decided it's reported on every run and a failure blocks S-90's
  acceptance for the pilot.
- [ ] EVT: lines drafted with a unit quantity; unit questions asked; check-this on approximations cleared or edited.
  LOG-REDACT. A11Y-BASE: units are read in full ("square feet", "linear feet", "rooms") `[copy — ux-copy]`.

*AI states* — Pattern: AI Assisted Outputs (as S-15)
- [ ] Sources shown: each line's price source and the quantity as heard ("heard" transcript).
- [ ] Low confidence on a quantity or unit is shown by "Check this", never by a silent default.
- [ ] Every AI run logged (S-67).

*AI states, state-changing only*
- [ ] Gates: G-01 for a missing quantity or a differing unit; G-02 for several matching items; G-03 at Issue (S-24).
  Nothing becomes irreversible past them.
- [ ] Commit boundary: a draft only; nothing is issued, numbered, shared or requested.
- [ ] Partial success: answers already given stay on the draft (S-16).
- [ ] Terminal summary: not this story's (S-28).

**Out of scope (this story):** unit conversion of any kind; wall-area calculation; room sizes (rooms have no size,
D-87); CSV import of rates (S-80).
**Dependencies:** S-07, S-12, S-15, S-16, S-17, S-19, S-72, S-74.
**Open questions:** OQ-51 (5), (6) (eng lead); (1) to (4) closed by D-86 and D-87.
**Test data needs:** MF-17's synthetic saved items (rates reused from MF-1 and MF-3; no new rates); P-01 corpus rows
with area, length and room quantities, approximations, measurements (exact, not exact to 3 places, out of range),
room counts and prices with room names, a room named alone, a differing unit and a unit with no saved item
`[H — replace with Phase 0 phrasings]`.
**Labels / components:** v1 · ai · drafting · money · **Estimate:** —

---

# E-05 Issue, PDF and share (V1 · P0)

**Goal:** a draft becomes a fixed, numbered, branded estimate the operator chooses to send, with every
irreversible step behind its own gate and a clear summary of what happened. JS-3; DO-8, DO-9, DO-10, DO-24.
**Out of scope:** Keel-sent email or delivery status (D-36); client online acceptance (S-81, P1).
**Sequencing:** S-24 → S-25 → S-26 → S-27 → S-28. Invoices reuse S-24 to S-28 via S-35 and S-39.
**Pattern (PRD §9.3):** Approval Request for issue and share (density per DD-01: Rich, as a bottom sheet [H];
§15 leaves it to `ux-lead`).

## [S-24] See what still needs fixing before I can issue

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want Keel to tell me exactly what blocks issuing and
what doesn't, so that I fix only what matters and nothing incomplete goes out by accident.
**Design:** F-1 (G-03 block); DD-36 ("Go to the line to check"); DD-54
**Traces to:** G-03 · N-07, N-09 · M-04, M-05, M-31 · R-11, R-12, R-17, R-24 · D-17, D-38, D-40, D-58
**Applicable for:** estimates and invoices; AI and manual drafts.
**Impact areas:** issue (S-25, S-35)

**Acceptance Criteria**

*Functional Requirements*
1. Given Issue is tapped on a draft with no customer, then G-03 blocks issue and names the missing customer.
2. Given a line with no quantity, then G-03 blocks issue and names the line.
3. Given no tax applied, then M-05 requires a rate or an explicit "no tax" choice before issue.
4. Given an unchecked "Check this" line, then M-31 blocks issue with "go to the line", Looks right and Edit (D-17).
5. Given unpriced lines **on an estimate**, then M-04 lists them without blocking; the options are Set rate,
   Remove line, or leave them as "Price to follow" (D-38).
6. Given every blocker resolved, then the flow continues to G-04 (S-25).
7. Given "back to edit" or Cancel at G-03, then the draft is kept exactly as it is, and nothing else has changed.
8. Given a draft with no lines `[H]` or a total failing SG-04's rule, then issue is blocked `[rule TBD — PM + eng lead]`.
9. Given unpriced lines **on an invoice**, then M-04 blocks Issue and the pay link, names each line, and the Issue
   button says how many lines still need a price; the options are Set price (a saved rate, or typed) and Remove
   line (D-40). Given the last one is priced or removed, then Issue is enabled.
10. Given a draft whose customer the operator hasn't confirmed (S-16 AC 9), then G-03 blocks issue and names the
   customer as needing confirmation, as for a missing customer (AC 1); given the operator confirms it, then the block
   clears. This holds for AI and manual drafts and for a customer changed by talking or typing (S-74 AC 12)
   (CUSTOMER-CONFIRMED, D-58).
- [ ] Must not: G-03 never fixes anything itself (no auto-filled tax, quantity, price or customer).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: the blocker list is announced with its count; focus moves to the first blocker.
- [ ] EVT: Issue blocked by "check this" lines; invoice issue blocked by unpriced lines (D-40).

*AI states* — Pattern: AI Assisted Outputs (validation of the AI draft)
- [ ] Sources: each blocker points at its line.

*AI states, state-changing only*
- [ ] Gate G-03 (validation warning): lists blockers and non-blocking warnings; nothing irreversible past it.
  Options: Set rate · Looks right · edit line · remove line · choose "no tax" · back to edit.
- [ ] Commit boundary: nothing is issued or numbered at G-03.
- [ ] Partial success: not applicable.
- [ ] Terminal summary: not this story's.

**Out of scope (this story):** the issue confirmation (S-25).
**Dependencies:** S-13, S-18, S-19, S-08.
**Open questions:** SG-04.
**Test data needs:** one synthetic draft per blocker, including one whose customer "Sam Rivera" is matched but not yet
confirmed (AC 10), plus MF-5 (unpriced, not blocking on the estimate; blocking on the invoice converted from it).
**Labels / components:** v1 · issue · **Estimate:** —

---

## [S-25] Issue an estimate as a fixed, numbered version

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to confirm exactly what I'm fixing (number,
customer, total, expiry) before an estimate is issued, so that I know what my customer will get and that it
can't change behind my back.
**Design:** F-1 (Issue, G-04, M-06); DD-01, DD-02; DD-08 (what "issue" means in plain words)
**Traces to:** R-17 · G-04 · N-09, N-10 · M-06, M-08, M-18, M-25 · D-15, D-38, D-39 · IssueDocument · DO-10, DO-24
**Applicable for:** estimates (invoices: S-35); Pro, or the free job (S-56), which can still be issued by hand at 0 free AI drafts (D-81; S-22 AC 15); otherwise S-58's paywall shows first (on a view-only free account too, S-89).
**Impact areas:** numbering · snapshot · PDF (S-26) · free job (S-56) · audit (S-68) · Jobs status (S-49)

**Acceptance Criteria**

*Functional Requirements*
1. Given G-03 passed, when Issue is tapped, then G-04 shows M-06: number (and version), customer, total (or
   "Total so far" with the count of items with a price to follow), expiry, and that later changes need a new
   version.
2. Given Issue is confirmed, then an immutable issued version is created with a unique tenant-scoped number,
   format per D-15 (one number per estimate with a version suffix, for example E-0001 v1), and M-08 says it's
   issued and not yet shared.
3. Given the issued version, then it snapshots customer, business details, logo, terms, rates, lines, the note to
   the customer (D-39) and "Price to follow" lines; later edits to any of those sources don't change it.
4. Given two issue requests at the same moment (two devices, or a retry), then no number is duplicated and no gap
   is created by a failed request (gap-safe, concurrency-safe).
5. Given a retry of the same issue request, then exactly one version is issued (idempotency_key).
6. Given Edit or Cancel at G-04, then the draft stays a draft with no number, and M-18 says nothing was issued.
7. Given issue completes, then it isn't shared; the user goes on to share (S-27) or leaves (S-28 summary).
8. Given offline, then Issue shows M-25 and the draft is kept.
9. Given the free job, then issuing marks it as the free job (S-56); given a non-free job without Pro, then the
   paywall (S-58) shows before G-04.
10. Given the issued estimate, then its state is issued; the job shows it per S-49.
- [ ] Must not: an issued version can never be edited; the number is never reused (G-04).
- [ ] Must not: issue is never triggered by the assistant; only by the user's confirmation at G-04 (§9.3 autonomy).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: numbering concurrency tests pass (§13). MONEY-EXACT on the displayed total. AUDIT: issue.
- [ ] Approval token binds actor, tenant, action, exact draft version and expiry; any edit after G-04 opens
  invalidates it (§9.3 guardrails). A stale token is rejected with an error and the user returns to the draft.
- [ ] A11Y-BASE: "issued" is announced. EVT: issue.

*AI states* — Pattern: Approval Request
- [ ] Sources: "where the prices came from" reachable from G-04 (DD-01).

*AI states, state-changing only*
- [ ] Gate G-04 (confirmation): Issue estimate #n for $total to [customer] — past it the version is frozen and
  numbered; it can only be revised, never edited; the number is never reused.
- [ ] Commit boundary: up to G-04 only a draft exists; cancelling at G-04 leaves a draft with no number.
- [ ] Partial success: issue is all-or-nothing; if the server fails after numbering, the request is reconciled
  and retried with the same idempotency_key so no second number is taken `[H — eng lead]`.
- [ ] Terminal summary: handled by S-28 (issued #n · not shared).

**Out of scope (this story):** share (S-27); invoice issue (S-35).
**Dependencies:** S-24, S-12, S-68, S-69.
**Open questions:** SG-10 (prefix format).
**Test data needs:** MF-1, MF-5; concurrent-issue harness.
**Labels / components:** v1 · issue · launch-gate · **Estimate:** —

---

## [S-26] Send a PDF that looks like a real business

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want every issued estimate and invoice to render as a
branded PDF that matches exactly what I issued, so that my customer sees a professional document.
**Design:** F-2; DD-29 (name rendered as text); DD-55 (notes); DD-54 ("Price to follow")
**Traces to:** R-18 · D-23, D-38, D-39 · JS-3 · DO-9
**Applicable for:** issued estimates and invoices; draft previews (watermarked).
**Impact areas:** share (S-27) · pay link on invoices (S-39)

**Acceptance Criteria**

*Functional Requirements*
1. Given an issued document, then the PDF shows business name, logo if any, contact details, customer, number,
   date, lines, totals, tax with its basis, notes to the customer if any, terms, and the expiry (estimate) or due
   date (invoice).
2. Given an unpriced line, then it reads "Price to follow", the total is labelled "Total so far", and the count of
   items with a price to follow is printed (D-38) `[copy — wording H, SG-01]`.
3. Given an invoice with a pay link, then how to pay, including the link, is printed; without one, the user's own
   payment instructions are printed (R-27).
4. Given a revised estimate, then the header names the version it replaces [H] (R-21).
5. Given a draft preview, then it's watermarked "Draft".
6. Given the PDF, then every amount equals the issued snapshot exactly (MONEY-EXACT).
- [ ] Must not: no "Sent with Keel" on client PDFs in V1 (D-23).
- [ ] Must not: "Check this" flags, price-source labels and internal notes never appear on the PDF.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Snapshot tests cover each layout (R-18; launch gate "PDF rendering"). PDF generation time `[NFR TBD — eng lead]`.
- [ ] TENANT: signed asset URLs for logos and PDFs (R-49).

*AI states* — not applicable. No gate of its own.

**Out of scope (this story):** licence number, signature line, state notices (SG-15).
**Dependencies:** S-25, S-06.
**Open questions:** SG-15; design Q-68 (job-site address on the PDF; R-9 has a site address field).
**Test data needs:** MF-1, MF-5 rendered; a long-notes synthetic estimate (1,000 characters).
**Labels / components:** v1 · documents · **Estimate:** —

---

## [S-27] Share an estimate or invoice through my phone, to whoever I choose

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to send the document through my phone's share
sheet to the app and person I pick, so that I control who gets it and Keel never sends anything on its own.
**Design:** F-2; DD-27 ("Shared", never "Sent"); DD-11 (popover on iPad)
**Traces to:** R-19 · G-05 · N-12 · M-09, M-13 · D-36 · P-05 · DO-8, DO-24
**Applicable for:** issued estimates and invoices; with or without Pro (sharing again is never paywalled, R-4 (c)); the free job, always (D-81). On a view-only free account, sharing the free job's documents again once it's done is `[rule TBD — PM, CF-16]`: D-80 says sharing opens the Pro upgrade, R-4 (c) says sharing again is never paywalled. Build nothing in its place; tests cover this story as written.
**Impact areas:** job status (S-49) · notification pre-permission (S-48) · audit

**Acceptance Criteria**

*Functional Requirements*
1. Given an issued document, when Share is tapped, then the iOS share sheet opens with the PDF (and, for an
   invoice with a pay link, the link in the message text) (R-19).
2. Given the user picks the app and recipient and the share sheet reports completion, then Keel records "shared via
   [app] at [time]" and M-09 says "shared", not "delivered".
3. Given the document is shared, then the job's status shows Shared (DD-27).
4. Given the share sheet is cancelled or fails, then the document stays issued and "not shared", and M-13's
   skipped state says so (S-28).
5. Given a shared document, then it can be shared again at any time, including after Pro lapses.
6. Given an estimate with "Price to follow" lines, then the share message text states how many items have a price
   to follow (D-38) `[copy — ux-lead; no M-ID, SG-01]`.
7. Given a P-05 request ("send Dave the quote" kind, `[H — replace with Phase 0 phrasings]`), then it routes to the
   review screen and the user's own tap opens the share sheet; nothing is shared without that tap.
8. Given the first invoice is shared, then S-48's pre-permission card is triggered.
9. Given an issued estimate, then it can also be shared as a secure link (S-91, D-83); sharing the PDF stays
   available `[H — PM, OQ-53 (1)]`.
- [ ] Must not: Keel sends no email, SMS or message itself and shows no delivered, opened or read state (D-36).
- [ ] Must not: share is never triggered without the user's tap (R-19).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: share (app type only, never the recipient). LOG-REDACT. AUDIT: share. A11Y-BASE; IPAD-BASE (popover anchored to Share).

*AI states* — Pattern: Approval Request
- [ ] Every assistant-routed share request logged (S-67); the share itself is the user's action.

*AI states, state-changing only*
- [ ] Gate G-05 (the share sheet): which app and recipient — past it, once the share completes the client has the
  document and Keel can't recall it.
- [ ] Commit boundary: cancelling the share sheet leaves the document issued and "not shared"; M-13 says exactly that.
- [ ] Partial success: issued yes, shared no (§9.3e) → M-13 skipped, with Share from the job any time.
- [ ] Terminal summary: S-28.

**Out of scope (this story):** email from Keel (D-36); reminders (S-78).
**Dependencies:** S-25, S-26.
**Open questions:** none.
**Test data needs:** an issued synthetic estimate; share-sheet completion and cancellation in UI tests.
**Labels / components:** v1 · share · **Estimate:** —

---

## [S-28] See exactly what happened after issue, link and share

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson, I want one summary at the end of issuing that says
what's done, pending, skipped or failed, so that I never wonder whether my customer has the document or the link.
**Design:** ux-copy §2 (M-13)
**Traces to:** N-13 · M-13 · §9.3e terminal summary states · R-17, R-19, R-28
**Applicable for:** estimates (issue, share) and invoices (issue, pay link, share).
**Impact areas:** job detail

**Acceptance Criteria**

*Functional Requirements*
1. Given the flow ends, then M-13 shows each outcome in one of four states: completed (issued #n; link active),
   pending (payment pending), skipped (not shared; no link), failed (link failed), each with what to do next.
2. Given an estimate issued and shared, then completed: issued #n, shared via [app] at [time].
3. Given an invoice issued, link failed and not shared, then completed (issued), failed (link, with Retry), and
   skipped (not shared, with Share).
4. Given a cancellation at a gate, then M-18 states exactly what was and wasn't saved, issued or shared (N-14).
5. Given the summary is closed, then the same state is visible on the job timeline.
6. Given an estimate was shared as a link (S-91), then the summary and the job timeline show "link shared", and later
   viewed, approved or declined on the link, and the deposit's state, as S-95 records them (D-83; D-36 as amended).
- [ ] Must not: the summary never says "sent" or "delivered".
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: the summary is announced as one region with its states.

*AI states* — Pattern: Approval Request (closing summary)

*AI states, state-changing only*
- [ ] Terminal summary covers all four states: completed, pending, skipped, failed (§9.3e).
- [ ] No gate or commit boundary of its own.

**Out of scope (this story):** the gates themselves.
**Dependencies:** S-25, S-27, S-39, S-40.
**Open questions:** none.
**Test data needs:** one scenario per state combination.
**Labels / components:** v1 · issue · **Estimate:** —

---

# E-06 Estimate answers: accept, decline, expire, revise (V1 · P0)

**Goal:** the operator records what the customer said against an exact version, and corrects or extends an
estimate by issuing a new version, never by editing. JS-3, JS-4; DO-10, DO-11.
**Out of scope:** online acceptance by the client (S-81, P1).
**Sequencing:** all need S-25; S-32 is reused by S-31's Extend.

## [S-29] Record that my customer said yes, on the exact version

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to record that my customer accepted a specific
version, and how, so that the invoice is built from exactly what they agreed to.
**Design:** F-3; ux-copy §2 (M-21)
**Traces to:** R-20 · G-07, G-02 · N-16 · M-21, M-03, M-18 · D-18, D-51 · P-04 · DO-10
**Applicable for:** the current issued version of an estimate; with or without Pro.
**Impact areas:** convert (S-33) · Home needs action (S-55) · audit

**Acceptance Criteria**

*Functional Requirements*
1. Given the current issued version, when Mark accepted is tapped, then G-07 shows M-21: which version, the date,
   how (verbal, text, email, signed), and that only Keel's records change and the customer isn't told.
2. Given Confirm, then the version is accepted, Convert to invoice becomes available (S-33), and an audit entry is written.
3. Given an expired version, then Mark accepted stays available with M-21's warning that the user is honouring
   that version's price, recorded against that exact version (D-18).
4. Given a superseded version, then Mark accepted isn't offered on it; only the current version can be accepted.
5. Given an accepted version with no invoice issued from it, then the acceptance can be reverted (G-07), audited.
6. Given an invoice has been issued from it, then revert isn't offered.
7. Given P-04 by voice or text (`[H — replace with Phase 0 phrasings]`), then the estimate resolves among issued
   estimates, **expired ones included** (D-51); several matches show G-02 (M-03, with number, total and date),
   **unexpired matches first**; the user still confirms at G-07.
8. Given Edit or Cancel at G-07, then nothing changes and M-18 says so.
9. Given acceptance, then the customer isn't contacted in any way.
10. Given P-04 resolves to an expired version, then the G-07 confirmation (M-21) shows how many days ago it
   expired, above Accept, with AC 3's warning (D-51, D-18).
11. Given the customer approves on the estimate link (S-93, D-83), then the same acceptance is recorded on that exact
   version, labelled as accepted on the link, with no G-07 for the operator (it's the customer's own action);
   recording by hand (AC 1 onward) stays. Undoing an acceptance made on the link is `[rule TBD — PM, OQ-53 (3)]`.
- [ ] Must not: acceptance never carries over to a newer version (R-21).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: accept, revert. A11Y-BASE. EVT: accept.
- [ ] P-04 and the UI follow the same rule for expired versions (D-51; §9.3c updated in PRD v8). CF-09 is closed.

*AI states* — Pattern: Approval Request
- [ ] Every P-04 run logged (S-67).

*AI states, state-changing only*
- [ ] Gate G-02 (disambiguation, voice path only): which estimate; nothing irreversible.
- [ ] Gate G-07 (confirmation): record accepted on #n version n — nothing permanent past it; acceptance can be
  reverted until an invoice is issued.
- [ ] Commit boundary: nothing changes until Confirm; cancelling at G-02 or G-07 changes nothing.
- [ ] Partial success: P-04 "record acceptance and start the invoice": if acceptance is recorded but the invoice
  draft fails to be created, M-13/M-18 say acceptance was recorded and the invoice wasn't started, with Convert to
  retry `[H]`.
- [ ] Terminal summary: completed (accepted) · skipped (invoice not started) · failed (invoice draft failed).

**Out of scope (this story):** conversion (S-33).
**Dependencies:** S-25, S-68.
**Open questions:** none of its own (CF-09 closed by D-51).
**Test data needs:** synthetic estimates: current, expired (expired 12 days ago, for AC 10), superseded; one already
invoiced; two matches for one customer, one expired and one not (AC 7 ordering).
**Labels / components:** v1 · estimate-lifecycle · **Estimate:** —

---

## [S-30] Record a "no", and undo it if I was wrong

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to mark an estimate declined, with an optional
reason, and undo it if the customer changes their mind, so that my open jobs stay accurate.
**Design:** F-14 (ux-flows §2); ux-copy §3.7
**Traces to:** R-20 · G-07 · N-16, N-17 · M-21, M-32, M-35 · D-16, D-19, D-57 · R-3 · R-35
**Applicable for:** the current issued version; not on an accepted estimate; not once an invoice exists.
**Impact areas:** Jobs filters (S-49) · Home (declined never in needs action) · free job (S-56) · offline (S-23)

**Acceptance Criteria**

*Functional Requirements*
1. Given the current issued version, when Mark declined is tapped, then G-07 shows M-21's decline variant: date,
   an optional reason (price, timing, went with someone else, no answer, other [H]), and that only Keel's records
   change and the customer isn't told.
2. Given Confirm, then the estimate is Declined, with a card offering Revise and send a new version, Undo decline,
   or leaving it; the job moves to **Not won**, with a Declined tag, and shows under All (R-35, D-57; S-49 AC 10).
3. Given an accepted estimate, then Mark declined isn't offered (undo the acceptance first); given an invoice
   exists, it isn't offered.
4. Given the declined estimate was the free job and nothing was invoiced, then M-32 says the free job is still
   available and which estimate will use it next (D-16; S-56).
5. Given Undo decline, before a newer version is issued, then the estimate returns to its previous state, audited (D-19).
6. Given a newer version has been issued, then Undo decline isn't offered.
7. Given Edit or Cancel at G-07, then nothing changes.
8. Given offline, then the decline is saved on the phone and synced (OFFLINE); a failed sync shows M-35.
9. Given Home, then declined jobs never appear in Needs action (R-38).
- [ ] Must not: the customer is never contacted.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: decline, decline reason, undo decline. EVT: decline recorded (with reason or none) and undone. A11Y-BASE.

*AI states* — not applicable (UI only in V1, §9.3f).

*AI states, state-changing only*
- [ ] Gate G-07 (confirmation): record declined (optional reason) on #n version n — nothing permanent; undo allowed
  until a newer version is issued.
- [ ] Commit boundary: nothing changes until Confirm; offline, the change commits to the account on sync.
- [ ] Partial success: an offline decline that fails to sync stays on the phone (M-35).
- [ ] Terminal summary: not applicable (single record).

**Out of scope (this story):** revise (S-32).
**Dependencies:** S-25, S-23, S-56.
**Open questions:** reason list [H].
**Test data needs:** synthetic free-job estimate; an accepted estimate; an invoiced estimate.
**Labels / components:** v1 · estimate-lifecycle · **Estimate:** —

---

## [S-31] See when an estimate is about to expire, and extend it

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to see estimates that are about to expire or
have expired, and extend one with a new date, so that I can follow up before a quote goes stale.
**Design:** F-15 (ux-flows §3); DD-38 (Revise and Extend share one screen)
**Traces to:** R-20 · R-21 · G-04, G-05 · M-06, M-32 · D-16, D-18 · R-38
**Applicable for:** issued, unanswered estimates.
**Impact areas:** Home (S-55) · Jobs (S-49) · free job (S-56)

**Acceptance Criteria**

*Functional Requirements*
1. Given an estimate 3 days or fewer from its valid-until date [H], then job detail and Home show "expires in n days".
2. Given the date passes, then the status is Expired (derived, computed on the phone too); nothing is sent and no
   notification fires.
3. Given an expired estimate, then a card offers Extend with a new date, Revise, or leave it; Mark accepted stays
   available with a warning (S-29 AC 3).
4. Given Extend, then a new draft version is created with only the expiry date changed; the user goes through
   G-04 (S-32 rules, M-06) and then may share (G-05).
5. Given the free job's own estimate is extended, then it stays the free job (D-16).
6. Given the free job expires without converting, then M-32 shows (S-56).
7. Given Jobs, then an expired job with no active invoice (any invoice that isn't voided, D-59) shows under **Not won**, with an Expired tag, and under All,
   not Open (R-35, D-57); given Mark accepted on it (D-18, S-29 AC 3), then the job moves back to Open (D-57; S-49 AC 9).
8. Given Home, then estimates expired with no answer appear in Needs action as "extend or revise?" [H] (R-38).
- [ ] Must not: expiry never changes an issued version; extending always issues a new version.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Expiry uses the business timezone (S-01) `[H — eng lead]`. EVT: expiry reached; extend used. A11Y-BASE.

*AI states* — not applicable (UI only).

*AI states, state-changing only*
- [ ] Gate G-04 (confirmation): issue version n with the new date — past it, the new version is frozen and numbered.
- [ ] Gate G-05 (share sheet), if the user shares: past it, the client has the document.
- [ ] Commit boundary: until G-04, only the draft version exists; cancelling leaves the expired version current.
- [ ] Partial success: issued not shared → S-28 skipped.
- [ ] Terminal summary: S-28.

**Out of scope (this story):** automatic reminders (none in V1).
**Dependencies:** S-32, S-25.
**Open questions:** "expires in n days" threshold [H].
**Test data needs:** synthetic estimates expiring in 4, 3 and 0 days, and one expired 10 days ago.
**Labels / components:** v1 · estimate-lifecycle · **Estimate:** —

---

## [S-32] Change a quote by issuing a new version

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to revise an issued estimate into a new version
that shows what changed, so that my customer gets the right quote and I keep a record of the old one.
**Design:** F-16 (ux-flows §4); DD-38 (Versions card)
**Traces to:** R-21 · G-04 · M-06, M-18 · D-15, D-16 · R-18 (header) · DO-10, DO-11
**Applicable for:** estimates that are Shared, Issued not shared, Declined, Expired, or Accepted not invoiced; not once an invoice exists.
**Impact areas:** numbering · acceptance · Jobs (one row per job) · PDF header

**Acceptance Criteria**

*Functional Requirements*
1. Given Revise, then a draft is created labelled version n (draft), from version n−1, with every line copied
   and editable.
2. Given changes, then changed lines are tagged and a Changes list sits above the totals with both versions' totals.
3. Given a draft version already exists, then Revise reopens it; only one draft version exists at a time.
4. Given Review and issue, then G-04 shows M-06's version wording, and if version n−1 was accepted, that the
   customer's answer must be recorded again for this one.
5. Given Issue confirmed, then version n is issued under the same number with the next version suffix (D-15), and
   version n−1 is Superseded, kept on record, readable, with its number and date.
6. Given job detail, then a Versions card lists the versions (current first, then superseded) (DD-38).
7. Given the new version's PDF, then its header names the version it replaces [H].
8. Given Cancel, then the draft version is kept and version n−1 stays current; given Discard draft, then the draft
   version is deleted, never numbered, and M-18 says so.
9. Given an invoice exists for this estimate, then Revise isn't offered (void and reissue the invoice instead, S-36).
10. Given the free job's estimate is revised, then it stays the free job (D-16).
- [ ] Must not: acceptance never carries over to the new version (R-21).
- [ ] Must not: a superseded version is never deleted or edited.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: revise, version issued, draft version discarded. EVT: revise started; version issued; draft version discarded. A11Y-BASE.

*AI states* — not applicable in V1 (voice edits to the revision are S-74, P1).

*AI states, state-changing only*
- [ ] Gate G-04 (confirmation): issue version n — past it, version n is frozen and numbered and version n−1 is superseded.
- [ ] Commit boundary: until G-04 only the draft version exists; Cancel keeps it; Discard deletes it; version n−1
  is untouched either way.
- [ ] Partial success: not applicable (issue is atomic: S-25).
- [ ] Terminal summary: S-28.

**Out of scope (this story):** invoice changes (S-36).
**Dependencies:** S-25, S-26.
**Open questions:** design Q-43 ("Superseded" wording).
**Test data needs:** synthetic estimate at v1 accepted; one at v2 with v1 superseded.
**Labels / components:** v1 · estimate-lifecycle · **Estimate:** —

---
# E-16 The estimate link: review, approve, sign, pay a deposit (V1 · P0, D-83)

Added in v9.3. The PM accepted PRD §9.7's PR-1 into MVP 1 as **D-83** (2026-12-11), over product-lead's V1.1
recommendation. R-42 is now P0; R-19, R-20, R-21, R-28, R-35, R-43, D-36, D-54 and the "Android and web" non-goal
are amended (PRD v9.3). **Four open questions block build** (PRD §15, OQ-52 here): the deposit rule's open parts, how the
deposit is recorded, the signature, and the provider flow and link; Pro or free was answered by D-85 (the free job
too, Pro for every other estimate). Each story says which block it. S-92 and
S-93 (review, approve, decline) need no deposit and can be built first, once the signature and link questions are
answered. **The page runs no AI** (D-58): these stories have no prompts, and the AI-states blocks below are for
the operator's gates only.

---

## [S-91] Send an estimate as a secure link, with the deposit I approved (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want to send an issued estimate as a link my customer
opens on their phone, with the deposit I've approved, so that they can say yes, sign and pay without me chasing
the answer or recording it by hand.
**Design:** none yet `[design — ux-lead]` (flow 3b in PRD §9.1; the send-as-link entry, the deposit step and the
review)
**Traces to:** D-83 · D-84 · D-85 · R-3 · R-42 · R-19 · R-43 · R-28 (as amended) · D-36, D-54 (as amended) · G-05 · N-12 · R-13 · R-49 ·
JS-3, JS-10 · DO-8, DO-10, DO-24
**Status:** **Blocked** on OQ-52 (1) the deposit rule's open parts (range, rounding, unpriced lines; D-84 settled the rest)
and (5) the link's security and expiry. OQ-52 (3) answered by D-85.
**Applicable for:** issued estimates (the current version, not superseded, expired, declined or with an invoice);
Pro (every estimate); Free (the free job only, D-85); Pro lapsed `[rule TBD — PM, CF-17]`.
**Impact areas:** share (S-27) · timeline (S-28) · jobs (S-49) · customer page (S-92 to S-94)

**Acceptance Criteria**

*Functional Requirements*
1. Given the current issued version of an estimate, then the operator can choose to send it as a link
   `[design — ux-lead]`; drafts, superseded, expired and declined versions, and estimates with an invoice, don't
   offer it.
2. Given the deposit step, then a deposit is **optional** (D-84): the operator can send with no deposit, or set a
   **percentage for this estimate**; Keel suggests no default and no range, and there's no business-wide setting.
   The amount is that percentage of the estimate's **total including tax**, so of the priced total only ("Total so
   far") when there are "Price to follow" lines; it's computed by the money engine (MONEY-EXACT; MF-18, MF-19) and
   the customer can't change it (D-54 as extended). The percentage's allowed range and decimal places are
   `[rule TBD — PM + eng lead, OQ-52 (1)]`, and whether an estimate with unpriced lines may carry a deposit at all
   is `[rule TBD — PM, OQ-52 (1)]`; build nothing for those until decided.
3. Given no payment provider is connected, then no deposit is offered; whether the link still offers approve and
   sign is `[H — PM, OQ-53 (5): proposed yes]`.
4. Given the review before sending, then it shows the version, the total (or "Total so far" with the count of items
   with a price to follow, D-38) and the deposit, and nothing is sent until the operator confirms (gate;
   `[design — ux-lead]`).
5. Given the operator confirms, then the share sheet opens with the link (R-19, G-05); Keel sends no email (D-36).
   The job records "shared as a link" only when the share sheet reports completion; "shared" never means
   "delivered".
6. Given a link, then it opens only that tenant's document and version (TENANT); its token, expiry and revocation
   follow `[rule TBD — eng lead, OQ-52 (5)]`.
7. Given the link is sent again, then it's the same link for the same version `[H — eng lead]`; a new version gets a
   new link (S-97 AC 2).
8. Given the PDF share, then it stays available alongside the link `[H — PM, OQ-53 (1)]`.
9. Given a free account and **the free job's** issued estimate, then sending it as a link, with an optional deposit,
   works exactly as on Pro (D-85), including when the 3 AI drafts are used (D-81: the free job can always be
   finished). A test on a free account at 0 AI drafts sends the free job's link and asserts it's shared.
10. Given a free account and **any other** issued estimate, then the send-as-link action is shown locked; tapping it
   **opens the Pro upgrade** (S-58, S-89) and **nothing is created or sent**: no link exists, no share sheet opens,
   nothing is recorded. A test asserts no link record and no share event after the upgrade sheet is dismissed.
11. Given Pro, then every eligible estimate can be sent as a link (D-85).
12. Given the free job is done and the account is view only (D-80), then whether the free job's link can still be
   opened or sent again is `[rule TBD — PM, CF-16]` (it can't be approved then, R-42); given Pro has lapsed, what an
   already-sent link does and whether a new one can be sent is `[rule TBD — PM, CF-17]`. Build nothing in their
   place.
- [ ] Must not: nothing from the link, the page or the deposit goes to the AI (AI-DATA, D-58); no AI composes the
  link message.
- [ ] Must not: no new prices, rates or fees; the deposit never changes the estimate's lines or total.
- [ ] Rest of the functionality should remain As-Is (sharing the PDF, S-27).

*Non-Functional Requirements*
- [ ] AUDIT (link created, shared, deposit approved). TENANT. LOG-REDACT (the link token is never logged in full
  `[H — eng lead]`). A11Y-BASE; IPAD-BASE. OFFLINE: sending a link needs a connection (M-25).
- [ ] EVT: link created; link shared; deposit set (amount bucket only).

*AI states, state-changing only*
- [ ] Gate: the review before sending (the deposit is approved here) and G-05 (share sheet). Cancelling at either
  sends nothing; the estimate is unchanged.
- [ ] Commit boundary: the link exists once confirmed; it's `publish` once the share sheet completes.
- [ ] Partial success: link created but share cancelled: the link exists, nothing is recorded as shared (as S-27).
- [ ] Terminal summary: S-28's states, with "link shared" (S-28 AC 6).

**Out of scope (this story):** the customer's page (S-92 to S-94); statuses (S-95); the final invoice (S-96).
**Dependencies:** S-25, S-27, S-12, S-37, S-38, S-69.
**Open questions:** OQ-52 (1), (5); OQ-53 (1), (5); CF-16 (the free job's link after it's done); CF-17 (lapsed Pro). OQ-52 (3) answered by D-85.
**Test data needs:** SYNTH: "Test Painting Co." with MF-1's estimate issued for "Sam Rivera"; provider sandbox
connected and not connected; a free account with the free job issued, at 3 and at 0 AI drafts; a free account with a
second estimate; a Pro account.
**Labels / components:** v1 · estimate-link · web · **Estimate:** —

---

## [S-92] As the customer, see the exact estimate on my phone (V1 · P0)

**Format:** User story · **Dimensions:** UI (web) · Backend
**Story Summary (Description):** As the operator's customer, I want to open the link and see the estimate exactly
as it was issued, so that I know what I'm agreeing to.
**Design:** none yet `[design — ux-lead]`; a web page, outside the GO Mobile Design System's iOS components
`[TBD — ux-lead]`
**Traces to:** D-83 · R-42 · R-18 · R-13 · D-29 · D-38 · R-49 · non-goal "Android and web" (narrow exception) ·
DO-9, DO-10
**Status:** **Blocked** on OQ-52 (5) (hosting and link security) only.
**Applicable for:** any phone browser `[TBD — eng lead: supported browsers]`; also works on a larger screen.
**Impact areas:** the operator's statuses (S-95: viewed)

**Acceptance Criteria**

*Functional Requirements*
1. Given a valid link, then the page shows the exact issued version, matching its PDF snapshot (R-18): business
   name, logo, contact details, customer, number and version, date, lines, totals, tax basis, notes to the customer,
   terms and expiry. A test compares the page's amounts to the snapshot for MF-1 and MF-5, exactly.
2. Given "Price to follow" lines (MF-5), then they read "Price to follow" with no amount and the total reads "Total
   so far" with the count (D-38).
3. Given the page, then every amount is the issued snapshot's, computed by the money engine at issue
   (MONEY-EXACT); the page computes nothing.
4. Given the page opens, then a "viewed" event is recorded for the operator (S-95); whether per visit or once is `[H — PM, OQ-53
   (2)]`; what "viewed" means is `[TBD — PM + Legal]`.
5. Given the page, then it shows no other document, customer or tenant data (TENANT) and no draft.
6. Given the page, then it runs no AI and sends nothing to an AI provider (AI-DATA, D-58).
- [ ] Must not: no Keel operator features on the web; this page is the only web surface (D-83).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Accessibility: WCAG level `[TBD — ux-lead, OQ-53 (7)]`; status never by colour alone; readable at 200%
  zoom.
- [ ] NFR: page load within `[NFR TBD — eng lead]` on a mobile connection. LOG-REDACT; the page keeps no analytics
  on the customer beyond the viewed event `[H — Legal]`.

*AI states* — not applicable (no AI on the page). No operator gate in this story.

**Out of scope (this story):** approving and signing (S-93); paying (S-94).
**Dependencies:** S-91, S-26 (the snapshot), S-69.
**Open questions:** OQ-52 (5); OQ-53 (2), (7).
**Test data needs:** SYNTH: MF-1 and MF-5 estimates for "Sam Rivera"; a second tenant's link for the isolation test.
**Labels / components:** v1 · estimate-link · web · **Estimate:** —

---

## [S-93] As the customer, approve and sign, or decline (V1 · P0)

**Format:** User story · **Dimensions:** UI (web) · Backend
**Story Summary (Description):** As the operator's customer, I want to approve and sign the estimate, or decline
it, on the page, so that my answer is on record for that exact version.
**Design:** none yet `[design — ux-lead]`
**Traces to:** D-83 · R-42 · R-20 (as amended) · R-21 · D-15 · D-19 · R-48 · R-70 (D-88) · DO-10, DO-24
**Status:** **Blocked** on OQ-52 (4) (the signature) and (5) (the link).
**Applicable for:** the current issued version only.
**Impact areas:** acceptance (S-29) · decline (S-30) · statuses (S-95) · jobs (S-49) · convert (S-33)

**Acceptance Criteria**

*Functional Requirements*
1. Given the page for a current, unexpired, undeclined version with no invoice, then the customer can **Approve**
   or **Decline** `[copy — ux-lead]`.
2. Given Approve, then the customer gives their name and signs before it's recorded.
3. Given the signature, then its form (typed name, drawn signature, or both) and what's kept as the record (version,
   time, name, signature image, device details) follow `[rule TBD — Legal, OQ-52 (4)]`; build nothing beyond the
   name and time until decided.
4. Given an approval is recorded, then the estimate's current version is accepted (R-20), bound to that exact
   version, with the time and name, labelled as accepted on the link; it's audited (AUDIT) and shows to the
   operator (S-95).
5. Given Decline, then an optional reason can be given (R-20's reasons `[H]`) and the version is declined, labelled
   as declined on the link; D-19's Undo decline stays with the operator.
6. Given the version was superseded, expired, declined, accepted already, or has an invoice, then the page says so
   and offers no Approve or Decline (S-97).
7. Given a deposit is set, then Approve leads to paying it (S-94); whether an approval counts before the deposit is
   paid is `[rule TBD — PM, OQ-53 (9)]`.
8. Given the operator later undoes an acceptance made on the link, then that's `[rule TBD — PM, OQ-53 (3)]`.
9. Given the page offers Approve and Decline, then it also offers **Ask for changes** (S-98, D-88); its
   priority and what it does to the estimate are `[rule TBD — PM, OQ-54 (1), (3)]`.
- [ ] Must not: an approval never applies to any version but the one shown (D-15, R-21).
- [ ] Must not: nothing the customer types goes to the AI (AI-DATA).
- [ ] Rest of the functionality should remain As-Is (recording by hand, S-29, S-30).

*Non-Functional Requirements*
- [ ] AUDIT; TENANT; LOG-REDACT (no name or signature in logs). Idempotent: a double tap records one approval
  `[H — eng lead]`.
- [ ] EVT: approved on link; declined on link (reason bucket).

*AI states* — not applicable (no AI). The customer's action is their own; there's no operator gate here.

**Out of scope (this story):** payment (S-94).
**Dependencies:** S-92, S-29, S-30, S-68.
**Open questions:** OQ-52 (1), (4), (5); OQ-53 (3).
**Test data needs:** SYNTH: an issued v1 and a revised v2 of MF-1's estimate; an expired one; a declined one.
**Labels / components:** v1 · estimate-link · web · estimate-lifecycle · **Estimate:** —

---

## [S-94] As the customer, pay the deposit on the same page (V1 · P0)

**Format:** User story · **Dimensions:** UI (web) · Backend · Integration
**Story Summary (Description):** As the operator's customer, I want to pay the deposit right after I approve, so the
job is booked; and as the operator, I want it counted only when the provider confirms it.
**Design:** none yet `[design — ux-lead]`
**Traces to:** D-83 · D-84 · R-42 · R-43 (as amended) · R-28 (as amended) · R-29 · D-54 (as extended) · D-28 · R-13 ·
D-29 · R-32 · JS-10 · DO-16, DO-17
**Status:** **Blocked** on OQ-52 (1) (the deposit rule), (2) (how it's recorded) and (5) (provider flow).
**Applicable for:** a connected provider (Stripe or Square, D-28), and a deposit set (S-91 AC 2).
**Impact areas:** payment events (S-42) · statuses (S-95) · final invoice (S-96) · fees (S-46)

**Acceptance Criteria**

*Functional Requirements*
1. Given an approval with a deposit set, then the customer can pay it on the provider's hosted checkout; Keel never
   sees or stores card data (R-27).
2. Given the checkout, then the amount is exactly the deposit the operator approved: their percentage of the total
   including tax (D-84), and the customer can't change it (D-54 as extended). MF-18 and MF-19 apply; the rounding
   (proposed `[H]`: once, half up) is `[TBD — eng lead + accountant advisor, OQ-52 (1)]`.
3. Given the payment, then it counts only from a verified provider event (R-29): pending isn't cash; confirmed is;
   duplicates never double-count.
4. Given a confirmed deposit, then it's recorded against the job as `[rule TBD — PM + eng lead, OQ-52 (2)]` (a
   deposit invoice created at approval, or a payment held against the estimate); build nothing in its place.
5. Given a failed card payment, then nothing is recorded as paid, the approval stands `[H — PM]`, and the customer
   can try again on the page (as R-28 keeps an invoice link open after a failure, D-55 [H]).
6. Given the provider's fee for the deposit, then it's recorded per R-32 (reported, or estimated and labelled).
7. Given a deposit refund, then how it's done and shown is `[rule TBD — eng lead, OQ-52 (5)]` (refunds start in the
   provider in V1, R-60 is P2).
- [ ] Must not: payment data never goes to the AI, and Ask AI never reads deposit records (AI-DATA, D-58).
- [ ] Must not: no new fees are typed in; fee values come from the provider (R-32).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT: MF-18 and MF-19 pass exactly. Contract tests per provider
  (D-28), in sandbox only (SYNTH).
- [ ] AUDIT; TENANT; LOG-REDACT. EVT: deposit payment started, confirmed, failed.

*AI states* — not applicable (no AI). The money request was approved by the operator in S-91's review.

**Out of scope (this story):** deducting the deposit on the final invoice (S-96).
**Dependencies:** S-93, S-37, S-38, S-42, S-46, S-12.
**Open questions:** OQ-52 (1), (2), (5).
**Test data needs:** MF-18; provider sandboxes with a succeeding, a failing and a delayed (pending) test payment.
**Labels / components:** v1 · estimate-link · payments · web · **Estimate:** —

---

## [S-95] See whether my customer viewed, approved, signed or paid (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to see on the job whether my customer opened the
link, approved or declined, and paid the deposit, so that I know where each quote stands without ringing them.
**Design:** none yet `[design — ux-lead]` (where "viewed" sits: status or timeline, R-35 as amended)
**Traces to:** D-83 · D-36 (as amended) · R-35 (as amended) · R-20 · R-38 · R-67 · R-70, R-71 (D-88) · DO-10, DO-19
**Status:** Ready to groom once S-91 to S-94 are; AC 4 is blocked on OQ-53 (6).
**Applicable for:** jobs with a link sent.
**Impact areas:** jobs (S-49) · job detail (S-51) · Home (S-55) · notifications (S-48)

**Acceptance Criteria**

*Functional Requirements*
1. Given a link was shared, then the job shows **viewed** once the customer opens it (S-92 AC 4), **approved on the
   link** or **declined on the link** (S-93), and the deposit as pending, paid or failed (S-94), each with its time,
   on the job timeline (S-28 AC 6).
2. Given an approval on the link, then the job's status is accepted (R-35), and Convert to invoice is offered (S-33).
3. Given a paid deposit and no invoice, then the job is under Open (R-35 rule (4), `[H]`).
4. Given an approval or a paid deposit, then whether a push notification is sent is `[rule TBD — PM + ux-lead,
   OQ-53 (6)]`; R-67 sends only payment notifications today, and a confirmed deposit is a payment `[H]`.
5. Given Home, then an estimate awaiting an answer stops being "awaiting" once approved or declined on the link
   (R-38).
6. Given a change request or a customer message (D-88), then it shows on the job (S-99, S-100); whether
   the job's status shows "Changes requested" is `[rule TBD — PM, OQ-54 (3)]`.
- [ ] Must not: no status claims delivery; "shared" still never means "delivered" (D-36).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: each status change is announced on the open job. OFFLINE: statuses show the last synced state,
  marked as such. EVT: status seen.

*AI states* — not applicable. Ask AI (S-84) may route a question to the job, never reading statuses' payment data.

**Dependencies:** S-91 to S-94, S-49, S-51, S-55.
**Open questions:** OQ-53 (2), (6).
**Test data needs:** SYNTH: one job per status.
**Labels / components:** v1 · estimate-link · jobs · **Estimate:** —

---

## [S-96] Credit the deposit on the final invoice, and refund any excess, to the cent (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want the deposit my customer paid on the link taken off the
final invoice exactly, so that I never overcharge them or lose track of what they paid.
**Design:** none yet `[design — ux-lead]`
**Traces to:** D-83 · D-84 · R-43 (as amended) · R-22 · R-24 · R-28 · R-33 · R-37 · R-13 · D-29 · D-54 · DO-14, DO-19, DO-20
**Status:** **Blocked** on OQ-52 (1) (credit presentation, tax on the credit, refund mechanism) and (2).
**Applicable for:** jobs with a confirmed deposit from the link.
**Impact areas:** convert (S-33) · issue (S-35) · pay link (S-39) · Invoices (S-47) · profit card (S-54) · export

**Acceptance Criteria**

*Functional Requirements*
1. Given an accepted estimate with a confirmed deposit, when it's converted to an invoice (S-33), then the deposit is
   **credited** (D-84): final invoice total − deposit paid = balance due, exactly (MF-18: $5,871.84 − $2,935.92 =
   $2,935.92; MF-19: $1,029.99 − $515.00 = $514.99). How the credit shows (a line, or a "less deposit paid" row) is
   `[TBD — ux-lead + accountant advisor, OQ-52 (1)]`; tax on the credit is `[TBD — accountant advisor]`.
2. Given the invoice's pay link (S-39), then it's for the exact balance after the deposit (D-54).
3. Given received before tax (R-37), then the deposit's share and the final payment's share follow the remainder
   rule (MF-18: $2,877.57 then $2,877.57), unless tax on the credit (OQ-52 (1)) changes it `[H]`.
4. Given the profit card and exports, then the deposit counts as received once confirmed, and never twice.
5. Given a pending or failed deposit, then nothing is deducted.
6. Given the deposit is a percentage (D-84), then its amount is fixed once paid; it's never recomputed from the
   invoice's total.
7. Given the final invoice total is **less than the deposit paid**, then the balance due is $0.00 and **the
   difference is refunded to the customer** (D-84): refund = deposit paid − final invoice total, exactly (MF-20:
   $2,935.92 − $1,029.99 = $1,905.93); no credit is carried (D-54).
8. Given a refund is due, then **the operator confirms it** (D-84), seeing the exact amount and the customer before
   it's sent; nothing is refunded automatically. How it's issued (through the original provider, or recorded as paid
   outside Keel, R-31) and any refund fees are `[rule TBD — eng lead, OQ-52 (1)]`; build nothing for the issuing
   until decided.
- [ ] Must not: the balance never goes below $0.00; no customer credit (D-54); no refund without the operator's
  confirmation (D-84).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT: MF-18 exactly, phone and server (S-12 AC 9). AUDIT.

*AI states, state-changing only*
- [ ] Gates: G-04 (issue) and G-06 (pay link) as S-35 and S-39; a refund of the difference needs the operator's
  confirmation (a G-07-style gate showing amount and customer `[design — ux-lead]`), and cancelling it refunds
  nothing. Commit boundary and terminal summary as theirs.

**Dependencies:** S-94, S-33, S-35, S-39, S-12, S-54.
**Open questions:** OQ-52 (1), (2).
**Test data needs:** MF-18 to MF-20 (totals from MF-17 and MF-1; the percentage is an example only).
**Labels / components:** v1 · estimate-link · invoicing · money · **Estimate:** —

---

## [S-97] Handle an expired, replaced or declined link, and a failed payment, clearly (V1 · P0)

**Format:** User story · **Dimensions:** UI (web and app) · Backend
**Story Summary (Description):** As the operator's customer, I want a clear message when the link no longer works or
my payment fails; and as the operator, I want to know what happened and what I can do next.
**Design:** none yet `[design — ux-lead; copy — ux-copy]`
**Traces to:** D-83 · D-85 · R-42 · R-20 · R-21 (as amended) · R-28 · R-29 · D-80, D-81 · CF-16, CF-17 · R-70, R-71 (D-88) · DO-24
**Status:** **Blocked** on OQ-52 (5) (AC 1, 2, 6); AC 7's view-only and lapsed parts on CF-16 and CF-17.
**Applicable for:** every link.
**Impact areas:** S-91 to S-96

**Acceptance Criteria**

*Functional Requirements*
1. Given the estimate expired, then the page says it has expired and offers no Approve or pay; whether the link
   itself has a separate expiry is `[rule TBD — eng lead, OQ-52 (5)]`.
2. Given a newer version was issued (R-21), then the old page can't be approved; whether it's revoked or points to
   the new version is `[rule TBD — eng lead + ux-lead, OQ-52 (5)]`.
3. Given the customer declined, then the page shows that, and the operator sees it (S-95); Undo decline stays with
   the operator (D-19).
4. Given a deposit payment fails or stays pending, then the customer sees that it hasn't gone through and can try
   again; the operator sees failed or pending; nothing counts as paid (R-29).
5. Given the provider is unavailable, then the page says paying isn't possible right now, and the approval stands
   `[H — PM]`.
6. Given an unknown, tampered or revoked link, then the page shows not found, with no tenant or document data
   (TENANT).
7. Given a free account still working on its free job (including at 0 AI drafts), then the free job's link keeps
   working in full (D-85, D-81). Given the free job is done and the account is view only, then what the free job's
   link shows is `[rule TBD — PM, CF-16]`; given Pro has lapsed, then what an already-sent link does (keeps working,
   approve without pay, or closed) is `[rule TBD — PM, CF-17]`; build nothing in their place.
8. Given the link no longer takes changes or messages (newer version, expired, declined, invoiced), then
   the page says why (M-44, D-88); what happens to an existing thread is `[rule TBD — PM, OQ-54 (9)]`.
- [ ] Must not: an error never shows another customer's or tenant's data, and never shows a stack trace.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y: errors name the problem and the next step (R-52). LOG-REDACT. EVT: link error type.

*AI states* — not applicable (no AI).

**Dependencies:** S-91 to S-94.
**Open questions:** OQ-52 (5); CF-16; CF-17. OQ-52 (3) answered by D-85.
**Test data needs:** SYNTH: expired, superseded, declined and revoked links; sandbox failing and pending payments.
**Labels / components:** v1 · estimate-link · web · errors · **Estimate:** —

---

## [S-98] As the customer, ask for changes with a comment (priority [TBD — PM])

**Format:** User story · **Dimensions:** UI (web) · Backend
**Story Summary (Description):** As the operator's customer, I want to ask for changes and say what I'd like changed
(the "Can you drop the haul-away?" kind `[H — synthetic example]`), so that I don't have to decline a quote I'd
accept with a small change.
**Design:** none yet `[design — ux-lead]` (flow 3c in PRD §9.1; M-41, M-43 to M-45 by ID)
**Traces to:** D-88 · R-70 · R-42 · R-17 · R-21 · D-58 · R-46, R-50 · DO-10, DO-24
**Status:** **Blocked** on OQ-54 (1) priority and phase, (3) what a change request does, (6) retention, moderation
and the AI, (7) Free or Pro, (8) identification; and on S-92 and S-93's own blocks.
**Applicable for:** the estimate link page for a version that can still be answered (not superseded, expired,
declined, or with an invoice); Free or Pro `[H — PM, OQ-54 (7): D-85 parity proposed]`.
**Impact areas:** S-93 (a third option beside approve and decline) · S-99 (the operator side) · S-95 (statuses)

**Acceptance Criteria**

*Functional Requirements*
1. Given the link page for a version that can still be answered, then the customer can choose **Ask for changes**
   beside Approve and Decline (S-93) `[copy — ux-lead]`.
2. Given Ask for changes, then the customer writes a comment (required `[H]`; length limit `[TBD — eng lead]`) and
   sends it; on success the page shows M-41.
3. Given a change request is sent, then it's stored against that exact version with the time, and shown to the
   operator (S-99); **the issued version doesn't change** (R-17).
4. Given sending fails, then the comment is kept on the page with Retry (M-43); given the customer is offline, M-45,
   and nothing is sent.
5. Given the version is superseded, expired, declined or invoiced, then Ask for changes isn't offered and M-44 says
   why.
6. Given a change request, then whether the estimate shows "Changes requested", whether the customer can still
   approve the same version, and whether a revision starts automatically are `[rule TBD — PM, OQ-54 (3)]`; build
   nothing for them until decided.
7. Given who may send, then whether the customer must give a name or contact first is `[rule TBD — PM + Legal,
   OQ-54 (8)]`.
- [ ] Must not: the comment is never sent to the AI unless OQ-54 (6) decides it (D-58); it's never treated as an
  instruction; it never appears in logs or analytics (LOG-REDACT; the event holds no text).
- [ ] Must not: no amount, line or status of the estimate changes because of a comment.
- [ ] Rest of the functionality should remain As-Is (approve, decline, sign, pay; S-93, S-94).

*Non-Functional Requirements*
- [ ] TENANT (the request is stored only for that tenant's document). AUDIT (change request received).
  Accessibility as S-92. EVT: change request sent; send failed (no text).
- [ ] Retention and moderation `[TBD — PM + Legal + eng lead, OQ-54 (6)]`; build no deletion or reporting until
  decided.

*AI states* — not applicable (no AI; the customer's own action).

**Out of scope (this story):** the operator's response (S-99); the thread (S-100); photos (OQ-54 (5)).
**Dependencies:** S-92, S-93, S-69, S-68.
**Open questions:** OQ-54 (1), (3), (5), (6), (7), (8).
**Test data needs:** SYNTH: MF-1's estimate for "Sam Rivera", issued v1 and a superseded v1 after v2; synthetic
comments only, including one with a planted synthetic card number (for OQ-54 (6)'s handling, once decided) and one
with an instruction-like sentence (treated as text).
**Labels / components:** v1 · estimate-link · web · **Estimate:** —

---

## [S-99] See my customer's change request on the job, and act on it (priority [TBD — PM])

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to see when my customer asks for changes, and what they
wrote, on the job, so that I can revise the quote or answer them without phoning back and forth.
**Design:** none yet `[design — ux-lead]` (M-42 by ID; where it shows on the job and on Home)
**Traces to:** D-88 · R-70 · R-21 · R-35 · R-38 · R-67 · D-36 · DO-10, DO-19
**Status:** **Blocked** on OQ-54 (1), (3) and (4) (how I'm told).
**Applicable for:** jobs with a change request from the link.
**Impact areas:** job detail (S-51) · Home (S-55) · Revise (S-32) · statuses (S-95) · notifications (S-48)

**Acceptance Criteria**

*Functional Requirements*
1. Given a change request, then the job shows it with the comment, the version it refers to and the time (M-42),
   on the job timeline (S-28 AC 6).
2. Given the request, then the operator can open Revise (S-32, R-21) from it, or reply in the thread (S-100), or do
   nothing; none is required.
3. Given how the operator is told (push, in-app only, or email), then that's `[rule TBD — PM + ux-lead,
   OQ-54 (4)]`; R-67 sends only payment notifications today and Keel sends no email (D-36). Until decided, the
   request shows on the job and as a Home needs-action item `[H]`.
4. Given the job's status, then whether it shows "Changes requested" (R-35) is `[rule TBD — PM, OQ-54 (3)]`.
5. Given offline, then the last synced requests show, marked as such (OFFLINE).
- [ ] Must not: the comment never goes to the AI (including Ask AI, S-84) unless OQ-54 (6) decides it; it never
  appears in logs (LOG-REDACT).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE; IPAD-BASE. EVT: change request seen; time to first response (no text).

*AI states* — not applicable.

**Dependencies:** S-98, S-51, S-55, S-32.
**Open questions:** OQ-54 (1), (3), (4), (6).
**Test data needs:** SYNTH: a job with one change request; a job with two on different versions.
**Labels / components:** v1 · estimate-link · jobs · **Estimate:** —

---

## [S-100] Write back and forth with my customer about the quote (priority [TBD — PM])

**Format:** User story · **Dimensions:** UI (web and app) · Backend
**Story Summary (Description):** As a solo tradesperson and as my customer, we want a simple thread about the quote,
so that questions get answered in one place, next to the document they're about.
**Design:** none yet `[design — ux-lead]` (M-43 to M-45, M-25 by ID)
**Traces to:** D-88 · R-71 · R-42 · R-44 · D-58 · D-62 · R-46, R-50 · DO-10, DO-24
**Status:** **Blocked** on OQ-54 (1), (2) where it lives, (4), (6), (7), (8) and (9) the thread on a new version.
**Applicable for:** the estimate link page and the job; the invoice `[rule TBD — PM, OQ-54 (2)]`.
**Impact areas:** S-92 (the page) · S-99 · S-51 (job detail) · S-95

**Acceptance Criteria**

*Functional Requirements*
1. Given the link page, then the customer can write a message; given the job in the app, then the operator can read
   it and reply. Each message shows who wrote it and when.
2. Given a message is sent, then it's tied to the document and to the version open at the time `[H]`.
3. Given a send fails, then the text is kept with Retry (M-43); the customer offline sees M-45; the operator offline
   sees M-25 (whether a reply typed offline is kept to send later is `[H — eng lead]`).
4. Given a newer version is issued, then what happens to the thread (carries over, stays read only on the old
   version, or starts fresh) is `[rule TBD — PM, OQ-54 (9)]`; build nothing in its place. Given the link is closed
   (expired, declined, invoiced), then M-44 `[rule TBD — PM: whether writing is still allowed]`.
5. Given the thread is empty, then the empty state shows (PRD §9.1 states).
6. Given photos, then they're not offered until `[rule TBD — PM, OQ-54 (5)]` decides; text only.
7. Given the invoice, then whether it has a thread too is `[rule TBD — PM, OQ-54 (2)]`; if yes, D-83's web exception
   is extended to an invoice page, which the PRD must record first.
- [ ] Must not: nothing in the thread changes any document, amount or status.
- [ ] Must not: messages are never sent to the AI unless OQ-54 (6) decides it; if they ever are, D-58 and D-62 apply
  and they're untrusted text. Never in logs or analytics (LOG-REDACT).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT; AUDIT (message sent, deleted if allowed). Retention, deletion, reporting and abuse handling
  `[TBD — PM + Legal + eng lead, OQ-54 (6)]`. A11Y-BASE on the app; accessibility as S-92 on the page.
- [ ] EVT: message sent (by side); send failed; messages per thread (counts only).

*AI states* — not applicable (no AI unless OQ-54 (6) decides otherwise).

**Dependencies:** S-92, S-98, S-99, S-69, S-68.
**Open questions:** OQ-54 (1), (2), (4), (5), (6), (7), (8), (9).
**Test data needs:** SYNTH: a thread between "Test Painting Co." and "Sam Rivera" with synthetic messages; a planted
synthetic card number in one message; a thread across v1 and v2.
**Labels / components:** v1 · estimate-link · web · messaging · **Estimate:** —

---

# E-17 Morning briefing (priority [TBD — PM], D-89)

Read-only, opt-in daily summary delivered outside the app (PRD R-72 to R-78). **D-90:** offered through every
delivery option (S-107 to S-110); GPT and MCP wait on privacy (OQ-55 (3)). **D-91:** R-67 widened and one D-36 exception, so push and
email no longer wait on OQ-55 (12), closed by D-102 (the briefing email is the only email Keel sends); email waits on compliance (OQ-55 (13)). **D-97:** a Pro lapse pauses the briefing (M-57 on Home) and renewal resumes it. **Every story is blocked** on the
shared backend (no records leave the phone today) and on OQ-55; S-105 also on the eng lead's stale-data threshold
(OQ-55 (11)). Delivery channel (OQ-55 (2)) and privacy option (OQ-55 (3), `[TBD — PM + Legal]`) are not chosen, so
the stories describe behaviour common to every option and build nothing channel-specific until decided.

---

## [S-101] Turn the morning briefing on or off, knowing what's sent (priority [TBD — PM])

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to choose whether I get a morning briefing, and see
what it sends and to whom before I turn it on, so that nothing about my customers leaves Keel without my say.
**Design:** none yet `[design — ux-lead]` (M-46 by ID; where it sits in My Biz)
**Traces to:** D-89 · D-90 · D-93 · D-97 · D-104 · D-105 · R-72 (as amended by D-93, D-97, D-104, D-105) · R-78 (as amended by
D-105) · R-77 · R-5 · M-46 · M-57 · D-58 · D-92 · DO-24
**Status:** **Blocked** on the backend; OQ-55 (1) release and priority, (3) privacy, (5) time of day. (2) delivery
closed by D-90; (9) Free or Pro closed by D-93; OQ-56 (6), which blocked AC 6, closed by D-97. AC 6's GPT and MCP part
waits on the eng lead `[TBD — eng lead]`.
**Applicable for:** **Pro only** (D-93); Pro users are always signed in (D-92), so the briefing always has synced
data. *Until v9.13:* "every operator; Free or Pro `[rule TBD — PM, OQ-55 (9)]`".
**Impact areas:** My Biz settings · Home (S-55; M-57) · the welcome-to-Pro slideshow (S-111 AC 6b, 11) · S-102 to S-110

**Acceptance Criteria**

*Functional Requirements*
1. Given a new Pro operator, then the briefing is off and nothing is sent until they turn it on (R-72 AC 1).
2. Given turning it on, then M-46 shows which data goes where for the delivery option chosen, before it's on
   (R-72 AC 2). **Amended by D-90:** every option is offered (GPT action S-107, MCP S-108, push S-109, email S-110),
   each only once its own block clears (R-78 AC 3). **Amended by D-105:** every live channel is listed in the briefing
   settings, including one that goes live after the user's first, which shows no slide on Home (R-72 AC 6, R-78 AC 6;
   S-111 AC 6a); whether a newly live channel is marked as new is `[design TBD — ux-lead, OQ-57 (11)(c)]`.
3. Given turning it on, then the operator picks a time `[rule TBD — PM, OQ-55 (5)]`.
4. Given turning it off, then no further briefing is sent, and a GPT action or MCP connection loses access at once
   (R-72 AC 3) `[H — eng lead]`.
5. Given a free user, then the opt-in isn't offered (D-93), and they're never asked to sign in for the briefing; whether
   it's hidden or shown locked with "Pro" (opening the Pro upgrade) is `[design TBD — ux-lead]`.
6. **Rewritten for D-97:** Given Pro lapses with the briefing on, then nothing is sent on any channel after the lapse;
   Home shows M-57 (the briefing is paused because Pro ended) with Renew `[copy — ux-lead]`; Renew leads to the Pro
   subscription (S-59) `[H]`; and if the user renews, the briefing resumes with the settings it had (channel, time)
   (R-72 AC 4). Whether a GPT action or MCP connection keeps its access through the lapse or must be reconnected on
   renewal is `[TBD — eng lead]` (S-107 AC 6, S-108 AC 5). *Until v9.17:* "… then the briefing stops: no further
   briefing is sent on any channel, and GPT or MCP access is revoked (as AC 4) `[H — eng lead]`; whether the user is
   told, and whether it resumes if Pro is renewed, are `[rule TBD — PM, OQ-56 (6)]`."
7. **(D-104)** Given Pro is active again (renewed or re-subscribed), then M-57 is removed from Home at once, so it never
   shows together with the welcome-to-Pro slideshow (R-72 AC 5; S-111 AC 11); on re-subscribing, the slideshow's
   briefing slide says the briefing is back on and its "Show me" opens these settings (S-111 AC 6b). What counts as
   "active again" at the store's edges (billing retry, grace period) is `[TBD — eng lead]` (D-100).
- [ ] Must not: the briefing is never on by default, and never turns itself on.
- [ ] Must not: no briefing is ever sent to an account without an active Pro entitlement (checked on the server, R-5).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE; IPAD-BASE; AUDIT (turned on or off, with option); EVT: briefing on or off by option (no content).

*AI states* — not applicable (a setting).

**Dependencies:** the backend; account linking for options 1 and 2 `[TBD — eng lead]`.
**Open questions:** OQ-55 (1), (3), (5); OQ-57 (11)(a), (c). (OQ-56 (6) closed by D-97.)
**Test data needs:** SYNTH: "Test Painting Co." on Pro with the briefing off, on, and turned off again; a free
account (no opt-in); a Pro account that lapses with the briefing on (M-57 shown, nothing sent), then renews (briefing
resumes with its settings, M-57 gone) and, separately, re-subscribes after the lapse (M-57 gone before the slideshow
shows); a second channel going live after the first (listed in settings, no slide).
**Labels / components:** v-TBD · briefing · settings · **Estimate:** —

---

## [S-102] Get a daily summary of what changed (priority [TBD — PM])

**Format:** User story · **Dimensions:** Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want a short summary each morning of answered estimates,
due and overdue invoices, and customer requests and messages, so that I know who to chase before I open the app.
**Design:** none yet `[design — ux-lead]` (M-47 by ID)
**Traces to:** D-89 · R-73 · R-38 · R-24 · R-42 · D-88, R-70, R-71 · D-44 · JS-5, JS-4 · DO-10, DO-16, DO-18, DO-19
**Status:** **Blocked** on the backend; OQ-55 (5) window, (6) "due", (7) payments, (8) empty days.
**Applicable for:** operators who turned it on (S-101).
**Impact areas:** Home (R-38, same facts) · Invoices → Unpaid (S-46) · S-95, S-99

**Acceptance Criteria**

*Functional Requirements*
1. Given an estimate approved, declined or approved on the link in the window `[rule TBD — PM, OQ-55 (5)]`, then
   it's listed under estimates answered (R-73 AC 1).
2. Given an invoice past its due date with a balance, then it's listed as overdue with days overdue and amount owed,
   as on Invoices → Unpaid (R-73 AC 2); which invoices count as "due" is `[rule TBD — PM, OQ-55 (6)]`.
3. Given change requests or new customer messages (D-88), then they're counted with who sent them; message text is
   excluded unless OQ-55 (3) and OQ-54 (6) allow it (R-73 AC 3).
4. Given confirmed payments, then whether they're listed is `[rule TBD — PM, OQ-55 (7)]`; build nothing for them
   until decided.
5. Given nothing changed, then M-47 or nothing is sent `[rule TBD — PM, OQ-55 (8)]` (R-73 AC 4); never filler.
6. Given a declined job, then it never appears as needing action (as R-38).
- [ ] Must not: no figure is computed here; every amount comes from S-103.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT (one operator's data only). EVT: briefing sent; opened where the channel can tell (counts only).

*AI states* — depends on OQ-55 (3): with option (b) or no AI, not applicable; with AI wording, see S-103 AC 3.

**Dependencies:** the backend; S-101; S-103; S-105.
**Open questions:** OQ-55 (3), (5), (6), (7), (8), (10).
**Test data needs:** SYNTH: MF-1's estimate approved on the link for "Sam Rivera"; one overdue and one due invoice;
one change request; an empty day.
**Labels / components:** v-TBD · briefing · **Estimate:** —

---

## [S-103] Every figure in the briefing matches Keel exactly (priority [TBD — PM])

**Format:** Technical story · **Dimensions:** Backend · AI (if used)
**Story Summary (Description):** As a solo tradesperson, I want every amount in the briefing to be the same as in
the app, so that I can act on it without checking.
**Design:** not applicable
**Traces to:** D-89 · R-74 · R-13 · D-38 · D-42 · MONEY-EXACT · NO-INVENTED-FACTS
**Status:** **Blocked** on the backend; AC 3 on OQ-55 (3).
**Applicable for:** every briefing.
**Impact areas:** money engine (S-12) · eval set (S-72)

**Acceptance Criteria**

*Functional Requirements*
1. Given any amount, then it equals the app's figure from `totals()` and the balance rules for the same record at the
   same sync point, in integer minor units, with no rounding difference (R-74 AC 1).
2. Given an invoice with an unpriced line, then no total treats it as zero; it's named as unpriced (R-74 AC 2, D-38).
3. Given the AI rewords the briefing (if OQ-55 (3) allows AI wording), then every figure in the output matches one
   Keel supplied, character for character, or the reworded text is discarded and Keel's plain version is sent
   (R-74 AC 3) `[H — eng lead]`.
4. Given the eval set, then it gains briefing rows on the existing synthetic fixtures (MF-n), with targets 0 invented
   and 0 mismatched figures (R-74 AC 4).
- [ ] Must not: the AI never computes, rounds or restates a figure on its own.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT. EVT: reworded text discarded (no content).

*AI states* — reworded or discarded (AC 3), only if AI wording is chosen.

**Dependencies:** the backend; S-12; S-72.
**Open questions:** OQ-55 (3).
**Test data needs:** SYNTH: MF-1, MF-17 to MF-20 amounts (reused, no new figures); an invoice with an unpriced line; a
reworded output with one altered figure (must be discarded).
**Labels / components:** v-TBD · briefing · money · eval · **Estimate:** —

---

## [S-104] The briefing can only read (priority [TBD — PM])

**Format:** Technical story · **Dimensions:** Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want the briefing bot to be unable to change or send
anything, so that nothing reaches a customer or my records that I didn't do myself.
**Design:** none yet `[copy — ux-lead]` (M-48 by ID)
**Traces to:** D-89 · R-75 · §8 non-goal (a bot that acts) · DO-24 · CUSTOMER-CONFIRMED
**Status:** **Blocked** on the backend; OQ-55 (2) (which channel's API this applies to).
**Applicable for:** every delivery option.
**Impact areas:** the backend API · S-101

**Acceptance Criteria**

*Functional Requirements*
1. Given any call through the briefing's connector, then it can't change a record: the API exposes read scopes only
   (R-75 AC 1).
2. Given the operator asks the bot to act ("send the reminder"), then it replies with M-48 and makes no write call
   (R-75 AC 2).
3. Given a deep link into the app, then whether it's allowed is `[rule TBD — PM, OQ-55 (10)]`; a deep link only opens
   the app and never acts.
- [ ] Must not: no endpoint, tool or action can create, change, send or delete anything.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT; security test that write calls are rejected. EVT: asked to act (no content).

*AI states* — not applicable beyond M-48.

**Dependencies:** the backend.
**Open questions:** OQ-55 (2), (10).
**Test data needs:** SYNTH: attempted write calls with a valid briefing token (all rejected).
**Labels / components:** v-TBD · briefing · security · **Estimate:** —

---

## [S-105] Label a stale or incomplete briefing (priority [TBD — PM])

**Format:** User story · **Dimensions:** Backend · UI (briefing text)
**Story Summary (Description):** As a solo tradesperson, I want the briefing to say when Keel last synced and what it
couldn't read, so that I don't trust an incomplete list.
**Design:** none yet `[copy — ux-lead]` (M-49, M-50 by ID)
**Traces to:** D-89 · R-76 · R-44 · OFFLINE
**Status:** **Blocked** on the backend and on the **eng lead's stale-data threshold** (OQ-55 (11)).
**Applicable for:** every briefing.
**Impact areas:** sync · S-102

**Acceptance Criteria**

*Functional Requirements*
1. Given the last sync is older than the threshold `[TBD — eng lead, OQ-55 (11)]`, then the briefing opens with when
   Keel last synced (M-49), counts only what it has, and never implies the list is complete (R-76 AC 1).
2. Given the backend can't be read, then the briefing or failure notice says the data is missing (M-50) and shows no
   figures (R-76 AC 2).
3. Given two devices, one stale, then that's stated (R-76 AC 3) `[H]`; how several devices are handled is
   `[TBD — eng lead, OQ-55 (11)]`.
- [ ] Must not: missing data is never left out silently.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: briefing stale; briefing failed (no content).

*AI states* — not applicable.

**Dependencies:** the backend; S-102.
**Open questions:** OQ-55 (11).
**Test data needs:** SYNTH: a tenant last synced beyond and within the threshold; a backend outage; two devices, one
stale.
**Labels / components:** v-TBD · briefing · sync · **Estimate:** —

---

## [S-106] Keep the briefing's data private and out of logs (priority [TBD — PM])

**Format:** Technical story · **Dimensions:** Backend · AI (if used)
**Story Summary (Description):** As a solo tradesperson, I want only the data I agreed to sent anywhere, never
payment details, and nothing about my customers kept in logs.
**Design:** not applicable
**Traces to:** D-89 · R-77 · D-58 · D-62 · R-46 · R-50 · AI-DATA · LOG-REDACT
**Status:** **Blocked** on the backend and OQ-55 (3) (the privacy option, `[TBD — PM + Legal]`).
**Applicable for:** every briefing.
**Impact areas:** AI data boundary (S-66, S-88) · logging (S-68)

**Acceptance Criteria**

*Functional Requirements*
1. Given the privacy option `[rule TBD — PM + Legal, OQ-55 (3)]`: (a) names and amounts to OpenAI, (b) counts and
   statuses only, or (c) Keel builds it and the AI only rewords it, or no AI, then only that option's data is sent;
   build nothing option-specific until decided.
2. Given a card or bank number in any record or message, then it never appears in what's sent to the AI; D-62's
   removal applies (R-77 AC 1).
3. Given option (b), then no name or amount is sent to the AI (R-77 AC 2; eval check).
4. Given any log line or analytics event from the briefing, then it holds no name, amount or customer text
   (R-77 AC 3).
- [ ] Must not: payment data never goes to any AI (D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AI-DATA; LOG-REDACT; TENANT.

*AI states* — not applicable unless AI is used; then the facts supplied are the only facts (NO-INVENTED-FACTS).

**Dependencies:** the backend; S-66, S-88; S-103.
**Open questions:** OQ-55 (3); OQ-54 (6) for message text.
**Test data needs:** SYNTH: a message with a planted synthetic card number; records with synthetic names; log
capture for every event.
**Labels / components:** v-TBD · briefing · privacy · **Estimate:** —

---

## [S-107] Get the briefing through a ChatGPT custom GPT (priority [TBD — PM])

**Format:** User story · **Dimensions:** Integration · Backend
**Story Summary (Description):** As a solo tradesperson who uses ChatGPT, I want my Keel briefing there, so that I
see what changed where I already look.
**Design:** none yet `[design — ux-lead]` (account linking; M-46, M-48, M-49, M-50 by ID)
**Traces to:** D-90 · D-97 · R-78 (1) · R-72 to R-77 (R-72 AC 4, D-97) · D-58
**Status:** **Blocked** on the backend; on the privacy option (OQ-55 (3), `[TBD — PM + Legal]`), because this
channel sends data to a third-party AI; on scheduling feasibility `[TBD — eng lead]`.
**Applicable for:** operators who link a ChatGPT account and opt in (S-101).
**Impact areas:** S-101 to S-106 · the backend's read-only API

**Acceptance Criteria**

*Functional Requirements*
1. Given the operator links ChatGPT, then the GPT's action calls Keel's read-only API with that operator's
   authorization only (R-78 (1), R-75).
2. Given a briefing, then it carries only R-73's content with Keel's figures (S-102, S-103) and the stale labels
   (S-105) (R-78 AC 1).
3. Given the privacy option is decided (OQ-55 (3)), then only that option's data reaches OpenAI (S-106); until then
   this channel isn't offered (R-78 AC 3).
4. Given whether the GPT can run on a schedule or only when asked `[TBD — eng lead]`, then build follows that
   finding; nothing is promised as "every morning" until it's known.
5. Given the operator unlinks or turns the briefing off, then access is revoked at once (R-78 AC 4) `[H — eng lead]`.
6. **(D-97)** Given Pro lapses with the briefing on, then the GPT gets nothing from Keel after the lapse (S-101 AC 6);
   whether the link keeps its access through the lapse or must be reconnected on renewal is `[TBD — eng lead]`; if it
   must, the "back on" briefing slide must not say it's working (S-111 AC 6c; `[TBD — eng lead + ux-lead, OQ-57
   (11)(a)]`).
- [ ] Must not: no write scope is ever granted (R-75); no payment data is ever sent (D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT; AI-DATA; LOG-REDACT; EVT: channel linked or unlinked (no content).

*AI states* — the GPT's own wording; figures must match Keel's (S-103 AC 3).

**Dependencies:** the backend; S-101 to S-106.
**Open questions:** OQ-55 (3), (5), (10); scheduling `[TBD — eng lead]`; access through a Pro lapse `[TBD — eng lead]`
(D-97); OQ-57 (11)(a). (OQ-55 (9) closed by D-93: Pro-only.)
**Test data needs:** SYNTH: a linked "Test Painting Co." test account; revoked token.
**Labels / components:** v-TBD · briefing · chatgpt · **Estimate:** —

---

## [S-108] Get the briefing through an MCP connector (priority [TBD — PM])

**Format:** User story · **Dimensions:** Integration · Backend
**Story Summary (Description):** As a solo tradesperson who uses an assistant that supports MCP, I want to connect
it to Keel read only, so that it can give me my briefing.
**Design:** none yet `[design — ux-lead]` (connection; M-46, M-48 to M-50 by ID)
**Traces to:** D-90 · D-97 · R-78 (2) · R-72 to R-77 (R-72 AC 4, D-97) · D-58
**Status:** **Blocked** on the backend; on the privacy option (OQ-55 (3), `[TBD — PM + Legal]`), because this
channel sends data to a third-party AI; on scheduling feasibility `[TBD — eng lead]`.
**Applicable for:** operators who connect an MCP client and opt in (S-101).
**Impact areas:** S-101 to S-106 · the backend

**Acceptance Criteria**

*Functional Requirements*
1. Given a connection, then the Keel MCP server exposes read-only tools for R-73's content only, scoped to that
   operator (R-78 (2), R-75).
2. Given any tool result, then figures are Keel's (S-103) and stale or missing data is labelled (S-105).
3. Given the privacy option is decided (OQ-55 (3)), then only that option's data is returned; until then this
   channel isn't offered (R-78 AC 3).
4. Given the operator disconnects or turns the briefing off, then access is revoked at once (R-78 AC 4) `[H — eng
   lead]`.
5. **(D-97)** Given Pro lapses with the briefing on, then no tool returns briefing data after the lapse (S-101 AC 6);
   whether the connection keeps its access through the lapse or must be reconnected on renewal is `[TBD — eng lead]`;
   if it must, the "back on" briefing slide must not say it's working (S-111 AC 6c; `[TBD — eng lead + ux-lead,
   OQ-57 (11)(a)]`).
- [ ] Must not: no tool can write, send or delete (R-75); no payment data is returned (D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT; AI-DATA; LOG-REDACT; security test that no write tool exists. EVT: connected or disconnected.

*AI states* — the client assistant's own wording; figures must match Keel's (S-103 AC 3).

**Dependencies:** the backend; S-101 to S-106.
**Open questions:** OQ-55 (3), (5), (10); scheduling `[TBD — eng lead]`; access through a Pro lapse `[TBD — eng lead]`
(D-97); OQ-57 (11)(a). (OQ-55 (9) closed by D-93: Pro-only.)
**Test data needs:** SYNTH: a test MCP client against a synthetic tenant; attempted write calls (rejected).
**Labels / components:** v-TBD · briefing · mcp · **Estimate:** —

---

## [S-109] Get the briefing as a Keel push notification (priority [TBD — PM])

**Format:** User story · **Dimensions:** Backend · UI (notification)
**Story Summary (Description):** As a solo tradesperson, I want the briefing as a push from Keel, so that I get it
without any other app.
**Design:** none yet `[design — ux-lead]` (push layout and length; M-47, M-49, M-50 by ID)
**Traces to:** D-90 · D-91 · R-78 (3) · R-67 (as amended by D-91) · R-72 to R-77
**Status:** **Blocked** on the backend and on the eng lead's stale-data threshold (OQ-55 (11)). R-67's scope is no
longer a block: D-91 widened it for the briefing. Needs no third-party AI; if it ships under option (c) or with no AI,
it doesn't depend on OQ-55 (3); which option is `[TBD — PM]`.
**Applicable for:** operators who allow notifications and opt in (S-101).
**Impact areas:** notifications (S-48) · S-101 to S-106

**Acceptance Criteria**

*Functional Requirements*
1. Given the time set (OQ-55 (5)), then Keel sends one push with R-73's summary, Keel's figures (S-103) and any stale
   label (S-105) (R-78 (3)).
2. Given notifications are off on the device, then the opt-in says the briefing can't be delivered this way.
3. Given what a push may show on a locked screen (names, amounts), then it follows the privacy decision and
   `[TBD — PM + ux-lead]`.
4. Given a deep link from the push, then it's `[rule TBD — PM, OQ-55 (10)]`; it only opens the app.
5. Given the operator opts in to the briefing by push before sharing an invoice, then when the iOS permission is asked
   is `[TBD — ux-lead]` (R-67 as amended).
- [ ] Must not: push carries only the briefing and the payment notifications R-67 already lists (D-91); no payment
  data in the briefing push; no push to an operator who didn't choose push as a channel.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] LOG-REDACT; EVT: push briefing sent (no content).

*AI states* — none if no AI is used; if option (c), wording only (S-103 AC 3).

**Dependencies:** the backend; S-48; S-101 to S-106.
**Open questions:** OQ-55 (3) (only if AI is used), (5), (10), (11). OQ-55 (12) no longer blocks (D-91) and is closed
by D-102.
**Test data needs:** SYNTH: a tenant with notifications on and off.
**Labels / components:** v-TBD · briefing · push · **Estimate:** —

---

## [S-110] Get the briefing as a Keel email (priority [TBD — PM])

**Format:** User story · **Dimensions:** Backend
**Story Summary (Description):** As a solo tradesperson, I want the briefing by email from Keel, so that I can read
it with my morning mail.
**Design:** none yet `[design — ux-lead]` (email layout; M-47, M-49, M-50 by ID)
**Traces to:** D-90 · D-91 · D-102 · R-78 (4) · D-36 (as amended by D-91, confirmed by D-102) · R-72 to R-77
**Status:** **Blocked** on the backend, on the eng lead's stale-data threshold (OQ-55 (11)), and on **email
compliance and provider** (OQ-55 (13), `[TBD — eng lead / Legal]`: sender identity, deliverability, unsubscribe,
CAN-SPAM). D-36 is no longer a block: D-91 makes one exception for this email, **confirmed by D-102** (the only email Keel
sends; *until v9.17:* `[H — PM to confirm]`). Needs no
third-party AI; if it ships under option (c) or with no AI, it doesn't depend on OQ-55 (3); which option is
`[TBD — PM]`.
**Applicable for:** operators with a verified email address who opt in (S-101) `[H]`.
**Impact areas:** S-101 to S-106 · any email sending service `[TBD — eng lead]`

**Acceptance Criteria**

*Functional Requirements*
1. Given the operator chose email, then Keel sends one email at the time set (OQ-55 (5)) to that operator only, with
   R-73's summary, Keel's figures (S-103) and any stale label (S-105) (R-78 (4); D-36 exception, D-91).
2. Given the email address isn't verified, then no briefing is sent `[H]`.
3. Given every email, then it has a way to turn the briefing off; unsubscribe, sender identity and other email-law
   requirements follow `[rule TBD — eng lead / Legal, OQ-55 (13)]`.
4. Given D-36's other rules, then nothing else is emailed by Keel: no estimate, invoice or message to a client (D-36,
   D-91); **D-102:** this briefing, to the operator who turned it on, is the only email Keel sends.
- [ ] Must not: no email is sent before OQ-55 (13) is answered; no payment data in the email; Keel never emails a
  client.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] LOG-REDACT; TENANT; EVT: email briefing sent (no content).

*AI states* — none if no AI is used; if option (c), wording only (S-103 AC 3).

**Dependencies:** the backend; OQ-55 (13); S-101 to S-106.
**Open questions:** OQ-55 (3) (only if AI is used), (5), (11), (13). (OQ-55 (12) closed by D-102: the narrow
carve-out is confirmed.)
**Test data needs:** SYNTH: a test inbox; an unverified address.
**Labels / components:** v-TBD · briefing · email · **Estimate:** —

---

# E-07 Invoicing (V1 · P0)

**Goal:** an accepted estimate becomes an invoice with nothing retyped, extra work added before issue, and
corrections by void and reissue. JS-4; DO-11, DO-14, DO-15. KR3 depends on it.
**Out of scope:** credit notes (S-77, P1); deposit invoices (S-82, P1).
**AG-2 is resolved by D-40 (PM, 2026-12-10):** making an invoice always works; "Price to follow" lines are carried
over unpriced, at the top of the invoice draft, flagged, with Set price and Remove; the invoice can't be issued or
get a pay link until every line has a price; the accepted estimate is unchanged; Keel never fills in a price.
S-33 to S-35 now build it.
**Sequencing:** S-29 → S-33 → S-34 → S-35 → S-36.

## [S-33] Turn an accepted estimate into an invoice without retyping

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want one tap to turn the version my customer accepted
into an invoice draft with every line carried over, so that I bill exactly what we agreed without retyping.
**Design:** F-3
**Traces to:** R-22 · R-12 · D-40 · ConvertEstimate · N-16, N-08 · P-04 · JS-4 · DO-14 · KR3
**Applicable for:** an accepted estimate version. On a free account: the free job's, always (D-81); on a view-only
free account, any other opens the Pro upgrade (S-58, S-89; D-80).
**Impact areas:** invoice draft (S-34) · Jobs (one job) · events (KR3)

**Acceptance Criteria**

*Functional Requirements*
1. Given an accepted version, when Convert to invoice is tapped, then an invoice draft is created with every line,
   discount, markup and tax carried over, and a link back to that estimate version.
2. Given the invoice draft, then its totals equal the accepted version's totals exactly (MONEY-EXACT; MF-1 → $1,029.99).
3. Given Convert is tapped again (or retried, or from a second device), then the existing invoice opens; no
   second invoice is created (one conversion per estimate version; concurrency-safe).
4. Given a version that isn't accepted, then Convert isn't offered.
5. Given the invoice draft, then it belongs to the same job (R-35) and appears in the job's timeline.
6. Given the accepted version has one or more "Price to follow" lines, then Convert is offered as usual (D-40), and
   the invoice draft lists those lines **at the top**, unpriced and flagged, each with **Set price** (a saved rate,
   or typed) and **Remove**; the other lines carry over as in AC 1. The draft's total is the "Total so far" of the
   priced lines (MF-5: $1,029.99 with 1 line to price), and the accepted estimate version is unchanged.
7. Given P-04's "start the invoice" part (`[H — replace with Phase 0 phrasings]`), then conversion runs only after
   G-07 confirms acceptance (S-29).
8. Given MF-5's Line C is then priced on the invoice draft from a typed rate, then the totals recalculate exactly by
   the money engine, and the line's source label reads as typed by the user; given it's removed instead, then the
   invoice total is MF-1's $1,029.99 and the review lists the removal (S-34 AC 2).
9. Given a confirmed deposit from the estimate link (S-94, D-83), then the invoice draft shows it and deducts it
   exactly (S-96, MF-18).
- [ ] Must not: no line is retyped or re-derived; nothing is priced by a model; Keel never fills in a "Price to
  follow" line (D-40).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: conversion concurrency test (§9.4). AUDIT: convert. EVT: convert (KR3: convert vs new invoice).

*AI states* — Pattern: Approval Request (via S-29 for P-04)

*AI states, state-changing only*
- [ ] Gate: none of its own (conversion creates a draft; issue is gated in S-35).
- [ ] Commit boundary: conversion creates an invoice draft only; nothing is issued, numbered or shared.
- [ ] Partial success: see S-29's partial-success line for P-04.
- [ ] Terminal summary: not this story's.

**Out of scope (this story):** issuing the invoice (S-35).
**Dependencies:** S-29, S-12.
**Open questions:** none of its own (OQ-01 closed by D-40).
**Test data needs:** MF-1 accepted; MF-5 accepted (AC 6, AC 8).
**Labels / components:** v1 · invoicing · **Estimate:** —

---

## [S-34] Add the extra work before I send the invoice

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to add agreed extra work, change quantities or
remove lines on the invoice draft and see what changed from the estimate, so that nothing I did goes unbilled.
**Design:** F-3 (extra work → review changes)
**Traces to:** R-23 · R-22 · D-40 · JS-4 · DO-11
**Applicable for:** invoice drafts converted from an estimate.
**Impact areas:** money engine · invoice review (S-35)

**Acceptance Criteria**

*Functional Requirements*
1. Given an invoice draft from an estimate, then the user can add lines marked "additional work", change quantities
   or remove lines.
2. Given changes, then the review screen lists every change from the estimate version (added, changed, removed).
3. Given each change, then totals recalculate exactly (MONEY-EXACT).
4. Given an added line priced from a saved rate or typed by the user, then it carries that source; no other source exists.
5. Given a carried-over "Price to follow" line, then Set price takes a saved rate (S-07) or a typed rate, and the
   line's source label says which; Remove deletes it from the invoice draft only; both are listed in the review's
   changes from the estimate (D-40). Keel never suggests or fills in the price.
- [ ] Must not: the accepted estimate version is never changed by invoice edits.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: "additional work" tag not colour alone. EVT: draft edits before issue.

*AI states* — not applicable in V1. No gate of its own.

**Out of scope (this story):** changes by talking or typing (S-74 works on estimate drafts; on invoice drafts it's
`[TBD — PM]`, not decided by D-42).
**Dependencies:** S-33.
**Open questions:** none of its own (OQ-01 closed by D-40).
**Test data needs:** MF-1 invoice draft plus one synthetic additional-work line.
**Labels / components:** v1 · invoicing · **Estimate:** —

---

## [S-35] Issue an invoice with a number and due date

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to issue the invoice with its own number and a due
date from my terms, so that my customer knows what to pay and by when.
**Design:** F-3; F-4 (Issue then the pay-link decision, DD-02)
**Traces to:** R-24 · G-03, G-04 · N-09, N-10 · M-04, M-06, M-08, M-18, M-25 · R-17 (snapshot) · D-40 · DO-15, DO-19
**Applicable for:** invoice drafts; Pro or the free job's invoices (S-56), which can always be issued, by hand at 0 free AI drafts (D-81); otherwise the paywall (S-58; S-89 on a view-only free account).
**Impact areas:** pay link (S-39) · Invoices (S-47) · Jobs · numbering

**Acceptance Criteria**

*Functional Requirements*
1. Given an invoice draft, then the due date defaults from the profile's payment terms and is editable before issue.
2. Given Issue, then G-03 runs (S-24) and then G-04 shows M-06: invoice number, customer, total, due date, and that
   later changes need a void.
3. Given Issue confirmed, then the invoice is issued with a unique, gap-safe, concurrency-safe tenant number (one
   number per invoice; a reissue after void gets a new number, D-15), as an immutable snapshot, and M-08 shows.
4. Given issue, then the invoice state is issued; overdue is derived from due date and balance and never stored.
5. Given a connected provider, then the pay-link decision (S-39) follows issue; it's never asked before Issue (R-28).
6. Given Edit or Cancel at G-04, then the invoice stays a draft with no number, and M-18 says nothing was issued.
7. Given offline, then M-25 shows and the draft is kept.
8. Given the invoice draft still has one or more unpriced lines, then Issue is blocked at G-03 (M-04, S-24 AC 9),
   the Issue button says how many lines still need a price, and no pay link can be offered (D-40). Given every line
   is priced or removed, then Issue proceeds to G-04.
- [ ] Must not: an issued invoice is never edited (R-25).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: numbering concurrency. Approval token bound per S-25. AUDIT: issue. EVT: invoice issue. MONEY-EXACT.

*AI states* — Pattern: Approval Request

*AI states, state-changing only*
- [ ] Gate G-03 (validation): as S-24; nothing irreversible.
- [ ] Gate G-04 (confirmation): Issue invoice #n for $total to [customer] — past it the invoice is frozen and
  numbered; it can only be voided and reissued (or credited, P1); the number is never reused.
- [ ] Commit boundary: cancelling at G-04 leaves an unnumbered draft.
- [ ] Partial success: issued with no link (link declined or failed) is a valid end state (S-39, S-40).
- [ ] Terminal summary: S-28.

**Out of scope (this story):** pay link (S-39); void (S-36).
**Dependencies:** S-33, S-24, S-25 (shared issue service).
**Open questions:** SG-10 (OQ-01 closed by D-40).
**Test data needs:** MF-1 invoice draft; the MF-5 invoice draft with Line C unpriced (AC 8).
**Labels / components:** v1 · invoicing · launch-gate · **Estimate:** —

---

## [S-36] Void a wrong invoice and reissue it

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson, I want to void an invoice I issued by mistake and issue a
corrected one, so that my records stay honest and the old number stays on file.
**Design:** F-3 (Void, G-08, M-23); DD-31
**Traces to:** R-25 · G-08 · N-16 · M-23 · R-28 (deactivation) · C-21 (confirmed, D-43) · DD-31 · D-57, D-59
**Applicable for:** issued invoices with no confirmed payments.
**Impact areas:** pay link (S-41) · Invoices · Jobs (void under All)

**Acceptance Criteria**

*Functional Requirements*
1. Given an issued invoice with no confirmed payments, when Void is tapped, then G-08 shows M-23: void is permanent,
   the number stays on record, the pay link is deactivated, and payments must be refunded first.
2. Given Void confirmed, then the invoice shows "void", keeps its number, and any active pay link is deactivated at
   the provider (S-41).
3. Given a voided invoice, then Reissue creates a new invoice draft from it, which gets a new number on issue (D-15).
4. Given an invoice with any confirmed payment, then Void isn't offered, and the user is told to refund through the
   provider first (R-25).
5. Given a fully Refunded invoice, then it's final: no Void, no pay link, no Record a payment, no Reopen; only See
   what the job made and Share again; a correction is made with a new invoice, never a void (C-21, DD-31; D-43).
6. Given Cancel at G-08, then nothing changes.
7. Given a Partly refunded invoice, then Void isn't offered (it has confirmed payments).
8. Given deactivation at the provider fails, then the void still completes in Keel, the link is marked for
   deactivation retry, and the user is told the link may still open until it's confirmed deactivated `[H — eng lead]`.
9. Given a void, then the invoice leaves Invoices → Unpaid. On Jobs the void invoice is **ignored** and the job falls
   back to D-57's rule (S-49 AC 8): with another invoice with a balance due → Open; with a reissued invoice paid in
   full → Paid; with no other invoice → placed by its estimate (accepted → Open, ready to invoice again; declined or
   expired → Not won) (D-59). **The void invoice stays in the job's history** (S-51 AC 1) **and under Invoices → All**
   (D-59; S-47 AC 8), **and under no other Invoices filter: never under Paid** (D-67).
- [ ] Must not: a void never deletes the invoice or frees its number.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: void, pay link deactivate. EVT: pay link deactivated. A11Y-BASE: destructive action announced.

*AI states* — not applicable (UI only in V1).

*AI states, state-changing only*
- [ ] Gate G-08 (destructive confirmation): Void invoice #n — past it the void is permanent; the number isn't reused;
  the pay link is deactivated.
- [ ] Commit boundary: nothing changes until Void is confirmed; Cancel changes nothing.
- [ ] Partial success: voided in Keel, link deactivation pending at the provider (AC 8) — says what completed and
  what's being retried.
- [ ] Terminal summary: completed (voided) · pending (link deactivation) · failed (deactivation failed, retrying).

**Out of scope (this story):** credit notes (S-77); refunds from Keel (R-60, P2).
**Dependencies:** S-35, S-41, S-38.
**Open questions:** OQ-04 closed by D-43; CF-14 closed by D-57; OQ-31 answered by D-67 (a void invoice is under All only).
**Test data needs:** synthetic issued invoices: unpaid with an active link; part-paid; fully refunded.
**Labels / components:** v1 · invoicing · **Estimate:** —

---

# E-08 Getting paid: provider, pay links, payments, refunds, Invoices, notifications (V1 · P0)

**Goal:** the client can pay from a link on the invoice; only verified payments or labelled manual records count
as cash; and the operator always knows who owes what, exactly. JS-5; DO-16, DO-17, DO-19. D-3, D-28, D-35.
**Out of scope:** refunds started from Keel (R-60, P2); recurring billing (R-57, P2); reminders (S-78, P1).
**GO Commerce rule, applied to every story here:** Keel never sees, stores or sends card data, bank details or
identity documents; payment data never goes to an AI provider or another GO Commerce app (AI-DATA).
**Sequencing:** S-38 (adapter) → S-37 → S-39 → S-40, S-41 → S-42 → S-43 → S-44, S-45, S-46 → S-86 → S-47 → S-48.
**Open with Legal (not blocking these stories, blocking launch):** money transmission and provider terms (§15).

## [S-37] Choose Stripe or Square and connect my account

**Format:** User story · **Dimensions:** UI · Integration
**Story Summary (Description):** As a solo tradesperson, I want to pick Stripe or Square, see each one's fees, and
connect through the provider's own sign-up, so that my customers can pay by card without Keel touching my bank details.
**Design:** F-0 (Getting paid); F-10
**Traces to:** R-27 · R-32 · D-3, D-28 · DO-16, DO-17
**Applicable for:** all devices; with or without Pro.
**Impact areas:** pay links (S-39) · invoices' payment instructions (S-26)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Getting paid, then the user sees Stripe and Square, each with its fees shown before the choice
   (from each provider's published schedule, cited with its source and never typed in, D-55 [H — eng lead]), and
   picks one.
2. Given a choice, then the provider's hosted onboarding opens; the provider verifies the operator (KYC).
3. Given the provider's status, then Keel shows Not connected, Pending verification, Connected, or Needs attention.
4. Given Disconnect, then new pay links stop; existing links' status still updates.
5. Given a switch to the other provider while any pay link is open, then the switch is blocked and the screen lists
   which links must be paid, voided or deactivated first; past payments keep their provider.
6. Given no connection, then invoices show the user's own free-text payment instructions and manual payments work.
- [ ] Must not: Keel never sees or stores bank details, identity documents or card data (R-27).
- [ ] Must not: exactly one active provider per account.
- [ ] Edge: pay links while Pending verification `[TBD — eng lead + provider, design Q-12]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Provider tokens encrypted, server-side only (§9.4). AUDIT: settings change. LOG-REDACT: no provider tokens in logs.

*AI states* — not applicable. No gate of its own.

**Out of scope (this story):** the adapter internals (S-38).
**Dependencies:** S-38.
**Open questions:** launch order if one provider ships first (§15, PM).
**Test data needs:** Stripe and Square sandbox accounts only.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-38] One payments adapter for Stripe and Square

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Integration
**Story Summary (Description):** A provider-neutral, deterministic payments adapter covering connect, create and
deactivate a pay link, verify and normalise webhooks, and fees, for both providers. It unblocks a solo
tradesperson getting paid by card with either provider, with the same, exactly correct results.
**Design:** none (backend)
**Traces to:** D-28 · R-27, R-28, R-29, R-32 · §9.4 Payments · §13 Phase 0 gate ("both sandboxes pass the adapter contract tests")
**Applicable for:** server.
**Impact areas:** S-37, S-39 to S-46

**Acceptance Criteria**

*Functional Requirements*
1. Given each provider, then the adapter exposes the same operations and the same normalised payment states
   (pending, confirmed, failed, refunded) and pay-link states (created, active, paid, deactivated, expired).
2. Given each provider's sandbox, then contract tests pass for every operation, including webhook signature
   verification and fee reporting.
3. Given a webhook, then its signature is verified before anything is processed; an unverified webhook changes nothing and is logged.
4. Given a write to the provider, then it uses an idempotency key, and a retry never creates a second object.
5. Given an outbound or inbound event, then it passes through a transactional outbox, so a state change and its
   event commit together `[PKG]`.
6. Given amounts, then they're exchanged in integer minor units (cents), never floats.
- [ ] Must not: the adapter is deterministic code only; no AI is involved (D-28).
- [ ] Must not: no card or bank data is stored; only references and amounts.
- [ ] Rest of the functionality should remain As-Is — new service.

*Non-Functional Requirements*
- [ ] Retry policy with backoff and a circuit breaker `[NFR TBD — eng lead: limits]`; provider-down behaviour per S-40.
- [ ] Alerting on webhook verification failures and outbox backlog `[NFR TBD — eng lead]`.
- [ ] TENANT: webhooks routed to the wrong tenant are rejected (S-69 tests).

*AI states* — not applicable.

**Out of scope (this story):** UI.
**Dependencies:** none.
**Open questions:** SG-07, SG-16.
**Test data needs:** provider sandboxes; recorded webhook fixtures, including duplicates and out-of-order pairs.
**Labels / components:** v1 · payments · platform · **Estimate:** —

---

## [S-39] Decide on a pay link after I issue, seeing the fee first

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want to be asked, after I issue an invoice, whether to
include a pay link for the balance, with the estimated fee shown, so that I choose whether my customer can pay by
card before anything is created.
**Design:** F-4; DD-02 (separate screen after Issue); ux-copy §2 (M-07)
**Traces to:** R-28 · G-06 · N-11 · M-07, M-13 · CreatePaymentLink · D-3, D-28 · P-05 · DO-16, DO-17
**Applicable for:** issued invoices with a connected provider; not offered otherwise.
**Impact areas:** PDF (S-26) · share text (S-27) · Invoices

**Acceptance Criteria**

*Functional Requirements*
1. Given an invoice was just issued with a connected provider, then G-06 shows M-07: "include a pay link for
   $[balance]", the estimated fee, who pays, and that Keel never sees card details.
2. Given Include link, then one hosted payment link is created for that invoice version, the full balance at that
   moment, currency and customer, using an approval token bound to actor, tenant, invoice version, amount and expiry.
3. Given the link is created, then it appears on the PDF and in the share text, and the flow continues to share (S-27).
4. Given MF-1's invoice, then the link amount is exactly $1,029.99; given MF-6 (balance $529.99), a new link is
   exactly $529.99.
5. Given the decision, then it's never asked before Issue (R-28) and is the only place it's made.
6. Given Share without a link or Cancel at G-06, then the invoice stays issued without a link, and M-13 says so;
   a link can be added later with a new approval.
7. Given the approval token, when anything it binds has changed (a manual payment, a void, a new version), then
   creation is rejected and the user must approve again.
8. Given the client, then they can't change the link amount: the link is for the exact balance (D-54).
9. Given a P-05 request "with a pay link" (`[H — replace with Phase 0 phrasings]`), then it routes to G-06; the
   assistant never creates a link itself.
- [ ] Must not: only one live link per invoice at a time (idempotent creation).
- [ ] Must not: no link is created for a voided or fully Refunded invoice.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (link amount and fee estimate, MF-14). AUDIT: pay link create. EVT: pay link created. A11Y-BASE.

*AI states* — Pattern: Approval Request

*AI states, state-changing only*
- [ ] Gate G-06 (approval decision): include a pay link for $balance on invoice #n; estimated fee $y — past it a
  live link exists at the provider; it can be deactivated until paid; a payment through it can only be refunded at
  the provider.
- [ ] Commit boundary: cancelling at G-06 leaves the invoice issued without a link, and says so.
- [ ] Partial success: issued yes, link no → S-40 (M-10).
- [ ] Terminal summary: S-28 (completed: link active; failed: link failed; skipped: no link).

**Out of scope (this story):** failures (S-40); deactivation (S-41).
**Dependencies:** S-35, S-37, S-38, S-46 (fee estimate).
**Open questions:** SG-02 (fee values come from the provider, D-55 [H]); whether each provider accepts less than the link amount (§15 fix 4, SG-16).
**Test data needs:** MF-1, MF-6; provider sandboxes.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-40] Recover when the pay link fails or the provider doesn't answer

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want to know my invoice is still valid when the pay
link can't be created, and to have Keel check before retrying when the provider's answer is unclear, so that I
never end up with two links or a broken invoice.
**Design:** F-4 alternates; ux-copy §2 (M-10, M-17)
**Traces to:** R-28 · G-09 · N-15 · M-10, M-17, M-13 · §9.3e partial success · R-45
**Applicable for:** issued invoices during pay-link creation.
**Impact areas:** S-39 · S-28

**Acceptance Criteria**

*Functional Requirements*
1. Given the provider is unavailable when the link is created, then M-10 says the invoice is issued and valid, the
   pay link wasn't created and nothing was charged, with Retry and Share without a link.
2. Given Retry, then the same idempotency key is used; at most one live link exists afterwards.
3. Given an ambiguous provider result (timeout after the request was sent), then G-09 shows M-17: the provider
   didn't confirm; Keel is checking before trying again; nothing new is created until the check completes.
4. Given Wait, then Keel reconciles with the provider; if the link exists it becomes active and M-13 shows
   completed; if not, the user may retry.
5. Given Share without a link at G-09, then the invoice is shared with payment instructions; any link found later
   by reconciliation is deactivated rather than silently used `[H — eng lead]`.
6. Given Cancel at G-09, then the invoice stays issued; reconciliation still completes in the background, and the
   job shows the link's final state.
7. Given the provider is down, then manual payments still work (R-45).
8. Given the summary, then M-13 reports issued (completed), link (failed or pending) and share (skipped or completed).
- [ ] Must not: no retry before reconciliation of an ambiguous result (R-29).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Reconciliation completes within `[NFR TBD — eng lead]`. EVT: pay link failed. LOG-REDACT.

*AI states* — Pattern: Escalation

*AI states, state-changing only*
- [ ] Gate G-09 (retry-recovery decision): the provider didn't confirm; Keel is checking — nothing new is created
  until the check completes. Options: Wait · share without a link · cancel.
- [ ] Commit boundary: the invoice is already issued (committed at G-04); no link is committed until confirmed.
- [ ] Partial success: issued yes, link no, shared no (§9.3e) — said explicitly, with Retry.
- [ ] Terminal summary: four states via S-28.

**Out of scope (this story):** payment events (S-42).
**Dependencies:** S-39, S-38.
**Open questions:** SG-16.
**Test data needs:** sandbox fault injection: 5xx, timeout after commit, duplicate create.
**Labels / components:** v1 · payments · resilience · **Estimate:** —

---

## [S-41] Keep the pay link in step with what's still owed

**Format:** User story · **Dimensions:** Backend · Integration · UI
**Story Summary (Description):** As a solo tradesperson, I want an old pay link switched off whenever the balance
changes, so that my customer can never pay the wrong amount.
**Design:** F-4
**Traces to:** R-28 · §9.2b pay link states · G-06 · R-25, R-31
**Applicable for:** invoices with an active pay link.
**Impact areas:** S-36 · S-42 · S-44

**Acceptance Criteria**

*Functional Requirements*
1. Given a manual payment of $500.00 on MF-1 (S-44), then the $1,029.99 link is deactivated and the invoice offers a
   new link for exactly $529.99, which needs a new G-06 approval.
2. Given a confirmed payment for less than the link amount, then it's recorded as received, the balance updates,
   the invoice becomes partially_paid, and the old link is deactivated `[TBD — eng lead: whether Stripe and Square
   each allow this, SG-16]`.
3. Given a void (S-36), a credit note (S-77, P1) or a provider disconnect, then the link is deactivated (disconnect:
   existing links' status still updates per R-27).
4. Given deactivation, then the link's state is deactivated and the timeline shows it.
5. Given the provider fails to deactivate, then Keel retries and shows the link as pending deactivation `[H; copy — ux-lead, no M-ID]`.
6. Given the balance reaches $0.00, then the link is paid or deactivated and no new link is offered.
7. Given a failed card payment through the link, then the link stays active and the balance is unchanged (D-55
   [H — eng lead]; closes design Q-46 provisionally).
- [ ] Must not: two active links for one invoice never exist.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: pay link deactivate. EVT: pay link deactivated. MONEY-EXACT.

*AI states* — not applicable.

*AI states, state-changing only*
- [ ] Gate: deactivation needs no gate (it reduces exposure); a new link needs G-06 (S-39).
- [ ] Partial success: per AC 5.

**Out of scope (this story):** refunds (S-43).
**Dependencies:** S-38, S-39.
**Open questions:** SG-16.
**Test data needs:** MF-1, MF-6; sandboxes.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-42] Count only payments the provider has verified

**Format:** User story · **Dimensions:** Backend · Integration · UI
**Story Summary (Description):** As a solo tradesperson, I want Keel to count a card payment only once the provider
confirms it, and never twice, so that what Keel says I've received is true.
**Design:** F-4 (pending → verified); ux-copy §2 (M-14, M-15, M-16)
**Traces to:** R-29 · ProcessPaymentEvent · N-15 · M-14, M-15, M-16 · D-28 · KR4
**Applicable for:** all invoices with pay links; both providers.
**Impact areas:** balance · Invoices · Home · profit · notifications (S-48)

**Acceptance Criteria**

*Functional Requirements*
1. Given a client starts paying, then the invoice shows "payment pending" (M-14) and the pending amount isn't
   counted as cash anywhere.
2. Given a verified confirmed event for $1,029.99 on MF-1, then the payment is confirmed, the balance is exactly
   $0.00, and the invoice is paid.
3. Given the same event delivered twice, then cash is counted once (deduplicated by provider event ID) — test.
4. Given events out of order, then payment status only moves forward, pending → confirmed → refunded; a late
   "failed" event after "confirmed" changes nothing, and the payment stays confirmed with the balance unchanged
   (D-55 [H — eng lead]); the app shows the reconciled state.
5. Given a failed payment, then it shows as failed and the balance is unchanged (M-16).
6. Given a verified refund event, then S-43 applies.
7. Given an event that fails signature verification, then nothing changes and it's logged.
8. Given an event for another tenant's invoice, then it changes nothing in this tenant (S-69).
9. Given either provider, then the adapter's normalised states produce identical results (S-38).
10. Given any provider event, then it's processed exactly once, however many times it's delivered or retried (D-55
   [H]); a failed payment leaves the pay link active (S-41 AC 7).
- [ ] Must not: payment state changes only from verified events or labelled manual records (R-29).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: duplicate-webhook tests (§13). AUDIT: payment events. EVT: payment pending, confirmed, failed,
  refunded. LOG-REDACT: no customer names or card details in logs.

*AI states* — not applicable (deterministic).

**Out of scope (this story):** notifications (S-48).
**Dependencies:** S-38.
**Open questions:** SG-07 and design Q-46 answered provisionally by D-55 [H — eng lead].
**Test data needs:** recorded sandbox webhooks: confirmed, duplicate, failed, refunded, out-of-order.
**Labels / components:** v1 · payments · launch-gate · **Estimate:** —

---

## [S-43] See an invoice's true status after part payments and refunds

**Format:** User story · **Dimensions:** Backend · UI · Data
**Story Summary (Description):** As a solo tradesperson, I want an invoice to show part-paid, paid, Refunded or
Partly refunded with the exact amounts, so that I know where every job's money stands.
**Design:** F-21 (ux-flows §8a); DD-24, DD-32, DD-42
**Traces to:** R-30 · R-24 · D-35 · C-20 (confirmed, D-43) · D-41 · D-48 · §9.2b invoice states · M-16
**Applicable for:** issued invoices.
**Impact areas:** Invoices (S-47) · Jobs filters (S-49) · profit (S-54) · Home

**Acceptance Criteria**

*Functional Requirements*
1. Given MF-6, then the invoice is partially_paid with balance exactly $529.99; given MF-7, paid with $0.00.
2. Given MF-9 (a $200.00 refund on a paid invoice), then the status is Partly refunded, showing refunded $200.00 and
   net received $829.99; the balance due stays $0.00; the invoice is under Invoices → Paid, not Unpaid.
3. Given MF-10 (full refund), then the status is Refunded, net received $0.00, under Invoices → Paid.
4. Given a refund, then it never reopens the invoice, never creates a new balance due, and never makes it overdue (D-35).
5. Given a Partly refunded invoice whose later refunds return everything received, then it becomes Refunded (§9.2b).
6. Given MF-11 (a refund on a part-paid invoice), then the status is Partly refunded (taking precedence over
   part-paid), the balance due stays exactly $529.99, it stays in Invoices → Unpaid for $529.99, and the refund
   adds $0.00 to the amount owed (C-20, DD-32; D-43).
7. Given any refund, then cash collected and net received fall by exactly the refund amount, and the timeline shows
   the refund (verified, or manual from S-45).
8. Given a refunded or partly refunded invoice, then its job carries a **Refunded** or **Partly refunded tag**, not a
   status or filter (D-41): MF-11's job stays **Open** (money due), MF-9's and MF-10's jobs sit under **Paid** ($0.00
   owed). CF-01 is closed by D-41.
9. Given any refund (verified or manual), then net received never goes below $0.00: a manual refund above net
   received is capped (S-45 AC 4, MF-16) (D-48).
- [ ] Must not: status comes only from verified events (S-42) or labelled manual records (S-44, S-45).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (MF-6 to MF-11). AUDIT. A11Y-BASE: refund statuses use the strong-border tag, not colour (DD-42).

*AI states* — not applicable (deterministic).

*AI states, state-changing only:* No gate of its own (state follows from verified events and S-44/S-45's gated records).

**Out of scope (this story):** refunds started from Keel (R-60).
**Dependencies:** S-42, S-12.
**Open questions:** OQ-02 and OQ-04 closed (D-41, D-43); SG-06; SG-19 (refunding everything received on a part-paid invoice).
**Test data needs:** MF-6 to MF-11, MF-16.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-44] Record a cash or cheque payment by hand

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson paid in cash, by cheque or another app, I want to record
the payment against the invoice, clearly labelled manual, so that Keel knows who still owes me.
**Design:** F-5; ux-copy §2 (M-22)
**Traces to:** R-31 · G-07, G-02 · N-03, N-04, N-16, N-13 · M-22, M-03, M-15 (manual variant) · P-06 · D-3, D-50, D-54 · DO-19
**Applicable for:** issued, part-paid or overdue invoices; with or without Pro (never paywalled, R-4).
**Impact areas:** balance · pay link (S-41) · Invoices · profit · notifications (none; in-app confirmation only)

**Acceptance Criteria**

*Functional Requirements*
1. Given Record a payment, then G-07 shows M-22 with amount (defaulting to the balance, editable), date (today),
   method (cash, cheque, bank transfer, other app, other) and note.
2. Given Confirm with $500.00 on MF-1, then the payment is recorded and labelled manual everywhere, the balance is
   exactly $529.99, the invoice is partially_paid, and cash collected rises by exactly $500.00 (MF-6).
3. Given an amount above the balance, then it's capped at the balance (D-54): the cap and the overpayment note are
   built in S-86 (MF-15: $600.00 entered on $529.99 records $529.99, paid, $70.01 noted, not counted).
4. Given an active pay link, then it's deactivated and a new one needs G-06 (S-41).
5. Given Delete on a manual payment, then a destructive confirmation (the G-08 pattern `[H, SG-14]`) removes it,
   restores the earlier balance and status exactly, and writes an audit entry.
6. Given P-06 by voice or text (`[H — replace with Phase 0 phrasings]`), then the invoice resolves among open
   invoices; several matches show G-02 (M-03 with balances); "in full" resolves to the current balance and is shown
   for confirmation; a missing method is asked (M-02).
7. Given offline, then the payment is saved on the phone and synced (OFFLINE).
8. Given Edit or Cancel at G-07, then nothing is recorded.
9. Given a manual payment is saved, then **no push notification** is sent (R-67), and an **in-app confirmation**
   (M-15, manual variant) shows the amount recorded and the balance still due (MF-6: $500.00 recorded, $529.99
   still due), with **Undo** while it shows (D-50). Undo removes the payment exactly as AC 5's delete does (balance
   back to $1,029.99, issued), with an audit entry.
10. Given "charge his card" (`[H]`), then S-21 refuses and offers a pay link (G-06).
- [ ] Must not: a manual payment never changes provider state and is never sent to the provider.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT. AUDIT: manual payment create, delete and undo. EVT: manual payment. LOG-REDACT. A11Y-BASE: the
  in-app confirmation is announced, and Undo stays reachable while it shows.

*AI states* — Pattern: Approval Request (voice path)
- [ ] Every P-06 run logged (S-67); the amount is resolved by deterministic code, never by the model.

*AI states, state-changing only*
- [ ] Gate G-02 (disambiguation, voice path): which invoice; nothing irreversible.
- [ ] Gate G-07 (confirmation): record a $x manual payment by method on #n — nothing permanent; it can be deleted
  with an audit entry.
- [ ] Commit boundary: nothing is recorded until Confirm; cancelling at G-02 or G-07 changes nothing.
- [ ] Partial success: recorded, but pay-link deactivation pending → says so (S-41 AC 5).
- [ ] Terminal summary: completed (recorded) · pending (link deactivation) · failed (sync failed, M-35).

**Out of scope (this story):** refunds (S-45).
**Dependencies:** S-43, S-41.
**Open questions:** SG-14 (SG-05 closed by D-54; CF-08 closed by D-50).
**Test data needs:** MF-1, MF-6, MF-15.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-45] Record a refund I gave back myself

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson who handed money back outside Keel, I want to record the
refund on the invoice, clearly labelled manual, so that my received money and profit stay true.
**Design:** F-21 (ux-flows §8a); DD-26; ux-copy §3.4
**Traces to:** R-31 · R-30 · D-35, D-43, D-48 · G-07 · M-22, M-35 · R-44 · R-25 · R-36
**Applicable for:** invoices with a confirmed or manual payment; with or without Pro.
**Impact areas:** status (S-43) · profit (S-54) · costs (S-52) · Invoices

**Acceptance Criteria**

*Functional Requirements*
1. Given Record a refund, then G-07 shows M-22's refund variant: amount, date, note, the invoice's new status, and
   that this only changes Keel's records and Keel sends no money back (DD-26).
2. Given Confirm with $200.00 on MF-7, then the refund is labelled manual, the status is Partly refunded, refunded
   $200.00, net received exactly $829.99 (MF-9).
3. Given Confirm with $1,029.99 on MF-7, then the status is Refunded, net received $0.00 (MF-10).
4. Given the refund sheet, then the amount field shows the most that can be recorded, net received (D-48). Given an
   amount above it (MF-16: $900.00 entered with $829.99 net received), then only $829.99 can be recorded, the status
   is Refunded and net received is exactly $0.00, never below; the sheet links to **add the rest as a cost on this
   job** (S-52), and following it records a $70.01 cost only when the user saves it. CF-04 is closed by D-48.
   `[copy — ux-lead; M-22 refund variant]`
5. Given a manual refund, then no notification is sent (R-67).
6. Given offline, then the refund is saved on the phone and synced; a failed sync shows M-35 (R-44).
7. Given Delete on a manual refund, then a destructive confirmation (G-08 pattern) removes it, the invoice returns
   to its earlier status with the exact earlier amounts, and the deletion is audited.
8. Given Edit or Cancel at G-07, then nothing is recorded.
9. Given "refund Dave" by voice or text (`[H]`), then S-21 refuses and explains where to refund and that it can be
   recorded here.
10. Given a fully Refunded invoice, then Record a refund isn't offered (DD-31; D-43).
- [ ] Must not: recording a refund never sends money or calls the provider.
- [ ] Must not: the server rejects any refund that would take net received below $0.00, whatever the client sends (D-48).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (MF-9, MF-10, MF-16). AUDIT: manual refund create and delete. EVT: manual refund; refund capped, rest added as a cost. A11Y-BASE.

*AI states* — not applicable (UI only).

*AI states, state-changing only*
- [ ] Gate G-07 (confirmation): record a $x manual refund on #n — nothing permanent; deletable with an audit entry.
- [ ] Gate (G-08 pattern) for Delete: permanent removal of the record (the audit entry remains).
- [ ] Commit boundary: nothing changes until Confirm; offline it commits on sync.
- [ ] Partial success: an offline refund that fails to sync stays on the phone (M-35).
- [ ] Terminal summary: not applicable (single record).

**Out of scope (this story):** refunds from Keel (R-60).
**Dependencies:** S-43, S-23.
**Open questions:** none of its own (CF-04 closed by D-48; OQ-04 by D-43); SG-19.
**Test data needs:** MF-7, MF-9, MF-10, MF-16.
**Labels / components:** v1 · payments · **Estimate:** —

---

## [S-46] See processing fees, reported or estimated, in my numbers

**Format:** User story · **Dimensions:** Backend · UI · Data
**Story Summary (Description):** As a solo tradesperson, I want each card payment's processing fee recorded, and
labelled when it's an estimate, so that my job profit isn't overstated.
**Design:** F-6; DD-25
**Traces to:** R-32 · D-3, D-28 · R-37
**Applicable for:** confirmed provider payments; not manual payments.
**Impact areas:** profit (S-54) · invoice detail · export (S-79)

**Acceptance Criteria**

*Functional Requirements*
1. Given the provider reports a fee, then it's recorded to the cent exactly as reported (MF-12's $30.12).
2. Given no reported fee, then it's estimated from the configured per-provider schedule in effect on the payment
   date, rounded once, half up to the cent (D-29), and labelled "estimated fee" until the provider reports the fee
   (MF-14 with the synthetic test schedule: $31.15) (D-55 [H — eng lead]).
3. Given a schedule change, then the new schedule applies only from its effective date; earlier estimates don't change.
4. Given fees, then they show on the invoice and reduce job profit (S-54).
5. Given a refunded payment, then its fee stays a cost unless the provider reports it returned (DD-25; SG-18).
6. Given the provider later reports the fee for an estimated payment, then the reported value replaces the estimate
   exactly and the "estimated" label is removed (D-55 [H]); profit recalculates (S-54).
- [ ] Must not: no fee value is ever hard-coded, typed in or invented; schedule values come from the provider,
  per transaction or from its published schedule, each cited with its source and effective date (D-55 [H]); the
  values themselves are `[TBD — eng lead, SG-02]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT. Schedule changes audited.

*AI states* — not applicable.

**Out of scope (this story):** any Keel fee on top (`[TBD — PM]`; default none in V1 [H], §11).
**Dependencies:** S-38, S-42.
**Open questions:** SG-02 (source rule set by D-55 [H]; values pending), SG-18.
**Test data needs:** MF-12, MF-14 (synthetic schedule only).
**Labels / components:** v1 · payments · profit · **Estimate:** —

---

## [S-47] See who owes me, and how late they are, on the Invoices tab

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want an Invoices tab that opens on who owes me what and
how overdue it is, with Paid and All a tap away, so that I know who to chase without checking my bank app.
**Design:** F-5; DD-48, DD-50 (the Invoices tab, adopted by D-44); DD-11 (Invoices with the selected invoice on iPad)
**Traces to:** R-33 · R-39 · D-35 · C-20 (D-43) · D-41 · D-44 · D-59 · D-67 · JS-5 · DO-19
**Applicable for:** all devices; with or without Pro.
**Impact areas:** Home "this month" (S-55) · customer detail (S-09)

**Acceptance Criteria**

*Functional Requirements*
1. Given the Invoices tab, then it opens on **Unpaid** (filters **Unpaid · Paid · All**, D-44): every invoice with
   money due is listed by customer with amount owed, due date and days overdue, sorted by days overdue; a part-paid
   invoice shows its balance due (MF-6: $529.99).
2. Given the totals, then outstanding and overdue show exactly, and equal the sum of the rows.
3. Given payments, then manual and verified are distinguished (label, not colour alone).
4. Given a refund, then it never puts an invoice back in Unpaid (D-35); MF-9 and MF-10 aren't under Unpaid; they're
   under **Paid** ($0.00 owed, D-41), with their refund status shown.
5. Given MF-11, then the invoice stays under Unpaid for exactly $529.99 (C-20, D-43).
6. Given nothing unpaid, then the Unpaid empty state shows `[copy — ux-copy §3.1]`.
7. Given Paid, then every issued invoice with $0.00 owed is listed (MF-7, MF-9, MF-10, MF-15), except a void invoice
   (AC 8); given All, then every invoice is listed. Unpaid and Paid use the same rule as Jobs' Open and Paid (S-49 AC 2, D-41).
8. Given a draft invoice, then it's listed under **All only**, with its Draft tag; it's never in Unpaid or in the
   amount-owed total (D-67). Given a void invoice, then it's listed under **All only**, never under Paid (D-59, D-67).
   Tests assert each is under All and under neither Unpaid nor Paid, and that the outstanding total excludes the
   draft's amount.
- [ ] Must not: the view never presents itself as a bank balance (R-33). No screen or tab is labelled "Money" or
  "Owed" (D-44).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Figures match Home and Jobs exactly (R-38). MONEY-EXACT. A11Y-BASE (the Unpaid tag is outlined, not colour
  alone, DD-48); IPAD-BASE (two columns at regular width). EVT: Invoices filter used.

*AI states* — not applicable.

**Out of scope (this story):** reminders (S-78).
**Dependencies:** S-43, S-12.
**Open questions:** OQ-31 answered by D-67 (AC 8); CF-02 closed by D-44; SG-05 closed by D-54.
**Test data needs:** MF-6, MF-7, MF-9, MF-10, MF-11, MF-15; an overdue synthetic invoice; a draft and a void invoice.
**Labels / components:** v1 · invoices · **Estimate:** —

---

## [S-48] Get told when a payment lands, without the details on my lock screen

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want a notification when a card payment is confirmed,
fails or is refunded, with no amount or customer showing on my lock screen, so that I know I've been paid
without exposing my customer's business.
**Design:** F-18 (ux-flows §6); DD-20, DD-35; ux-copy §3.6
**Traces to:** R-67 · M-34, M-15, M-16, M-30 · D-20, D-33, D-50 · R-29
**Applicable for:** every device signed in to the account; with or without Pro.
**Impact areas:** S-42 · S-57 (free job paid)

**Acceptance Criteria**

*Functional Requirements*
1. Given the first invoice is shared (with a link or instructions), then M-34 offers notifications: Turn on (then
   the iOS prompt) or Not now; it's never asked in onboarding.
2. Given Not now, then it's asked once more after the next shared invoice, then only from My Biz → Notifications.
3. Given a verified confirmed payment, then a notification is sent (M-15).
4. Given a verified failed or refunded event, then a notification is sent (M-16).
5. Given the free job is paid, then the notification opens the job, where M-30 asks for costs (S-57).
6. Given a manual payment or manual refund, then no push notification is sent; a manual payment shows only the
   in-app confirmation (M-15, manual variant; S-44 AC 9) (D-50).
7. Given the lock screen, then the notification says only what happened (for example, "Payment received"), with no
   amount, no invoice number and no customer name (D-33) `[copy — ux-copy §3.6]`; once unlocked, and in the app,
   the details show `[TBD — eng lead: how iOS delivers locked vs unlocked content, design Q-39]`.
8. Given the copy, then each type has two versions: the default above, and one adding the amount and invoice
   number (never the customer's name), used only if Legal allows it (D-33, §15).
9. Given permission denied, then the app says payments still show on Home and on the job, and My Biz →
   Notifications shows Off with a link to iOS Settings.
- [ ] Must not: no marketing or reminder notifications; the app name isn't repeated in notifications (D-23).
- [ ] Must not: the notification payload sent through the push service carries no customer name `[H — eng lead]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: notification pre-permission shown and answered; permission outcome; notification opened (type).
- [ ] The app, not the notification, is the source of truth (R-29 state precedence).

*AI states* — not applicable.

**Out of scope (this story):** switching to the version with amounts (Legal, then a configuration change `[TBD — Legal + eng]`).
**Dependencies:** S-42, S-27.
**Open questions:** design Q-30, Q-39 (CF-08 closed by D-50).
**Test data needs:** sandbox events; two synthetic devices on one account.
**Labels / components:** v1 · notifications · **Estimate:** —

---

## [S-86] Record a cash payment that's more than the balance, without inventing a credit (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson who's handed more cash than the bill, I want Keel to record the
balance and note the extra as change given or a tip, so that what I'm owed and what I earned stay exact.
**Design:** F-5; ux-copy §2 (M-22) `[copy — ux-lead: the cap wording has no M-ID variant yet]`
**Traces to:** R-31 · D-54 · G-07 · M-22, M-15 (manual variant) · R-38 · §9.2b payment · SG-05 (closed)
**Applicable for:** manual payments on issued, part-paid or overdue invoices; with or without Pro.
**Impact areas:** balance · status (S-43) · Invoices (S-47) · Home this month (S-55) · profit (S-54)

**Acceptance Criteria**

*Functional Requirements*
1. Given Record a payment with an amount above the balance, then G-07 (M-22) says the amount is more than the balance
   and offers two choices: **record the balance** and note the extra, or **fix the amount** (D-54).
2. Given record the balance on MF-6 with $600.00 entered (MF-15), then exactly $529.99 is recorded, the balance is
   $0.00, the invoice is paid, and the extra **$70.01** is noted on the payment as change given or a tip.
3. Given the noted extra, then it isn't counted as revenue or cash collected: cash collected on the invoice is exactly
   $1,029.99, and received before tax on this payment is $520.19 (MF-15); Home, Jobs and Invoices match (R-38).
4. Given fix the amount, then the amount field returns for editing and nothing is recorded.
5. Given a capped payment, then no customer credit is created; nothing carries to another invoice (no credit in V1, D-54).
6. Given P-06 by voice or text with an amount above the balance (`[H — replace with Phase 0 phrasings]`), then the same
   choice shows at G-07; the amount is resolved by deterministic code, never by the model.
7. Given Delete or Undo on a capped payment (S-44 AC 5, AC 9), then the payment and its noted extra are removed
   together and the earlier balance and status return exactly.
8. Given an offline capped payment, then the cap is applied on the phone and checked again on sync against the server
   balance; if the balance changed meanwhile, the record is held and the user is told (M-35) `[H — eng lead]`.
- [ ] Must not: the server never records a manual payment above the balance, whatever the client sends (D-54).
- [ ] Must not: card pay links are for the exact balance; a client can't overpay through one (S-39 AC 8).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (MF-15). AUDIT: manual payment create with the noted extra. EVT: manual payment capped; amount fixed.
  LOG-REDACT. A11Y-BASE.

*AI states* — Pattern: Approval Request (voice path, as S-44)

*AI states, state-changing only*
- [ ] Gate G-07 (confirmation): record $balance as a manual payment and note $extra as change given or tip; or fix the
  amount. Nothing permanent: deletable with an audit entry.
- [ ] Commit boundary: nothing is recorded until Confirm; fix the amount and Cancel change nothing.
- [ ] Partial success: offline hold (AC 8).
- [ ] Terminal summary: M-15 manual variant (completed: $529.99 recorded, $0.00 still due).

**Out of scope (this story):** customer credits; overpayment through a card link (not possible).
**Dependencies:** S-44, S-43, S-12.
**Open questions:** where the noted extra shows on the invoice PDF, if at all `[TBD — PM + ux-lead]`.
**Test data needs:** MF-6, MF-15.
**Labels / components:** v1 · payments · **Estimate:** —

---

# E-09 Jobs, Home, costs and the job profit card (V1 · P0)

**Goal:** a quote is the job: one place for its versions, invoices, payments, costs and an honest profit figure;
and Home shows what needs doing. JS-5, JS-6; DO-12, DO-13, DO-19, DO-20. KR6.
**Out of scope:** the full insights view and AI profitability questions (R-56, P2); OCR (R-55, P2).
**Sequencing:** S-49 → S-50, S-51; S-52 → S-53; S-46 + S-52 → S-54 → S-85; S-55 last.

## [S-49] See every job and filter to the ones still open

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want one row per job with its status and amount, and
filters for open, paid, not won and all, so that I can see what's live at a glance.
**Design:** DD-34 (filters); DD-27 (Shared); DD-24, DD-42 (refund statuses); DD-11 (iPad two columns)
**Traces to:** R-35 · C-23 (Not won decided by D-57) · D-6, D-18, D-19, D-35, D-36, D-41, D-57, D-59 · JS-5
**Applicable for:** all devices; with or without Pro.
**Impact areas:** search (S-50) · job detail (S-51) · customer detail

**Acceptance Criteria**

*Functional Requirements*
1. Given Jobs, then each estimate lineage (versions, invoices, payments, costs) is one row with customer, title, the
   current version's status (draft, shared, accepted, invoiced, part-paid, paid, declined, expired) and amount;
   a refunded job also carries a **Refunded** or **Partly refunded tag**, which is never a status or a filter (D-41).
2. Given the filter, then Open is the default, with Paid, Not won and All (C-23, DD-34; the label and tag wording is
   `[copy — ux-lead, design Q-44]`). Each job goes under the **first** rule that applies (D-57, which orders D-41):
   **(1)** any invoice on it has a balance due → Open; **(2)** paid in full, $0.00 due → Paid; **(3)** estimate declined
   or expired, with no active invoice → Not won; **(4)** everything else (a draft, a shared estimate, an accepted
   estimate not yet invoiced) → Open. **An active invoice is any invoice that isn't voided; void invoices are ignored**
   (D-59, confirming this set's v8.1 reading). All shows every job. Open and Paid use the same
   balance-due test as Invoices (S-47 AC 7).
3. Given a refund, then it never reopens a job (D-35); refund tags follow AC 1 (D-41).
4. Given Open is empty but All isn't, then the empty state says where paid, refunded and closed jobs are, with Show
   all jobs (DD-34) `[copy — ux-copy §3.1]`.
5. Given no jobs at all, then the empty state offers one action: describe your first job.
6. Given a part-paid job that's then partly refunded (MF-11), then it shows under **Open** with a Partly refunded tag,
   because it still owes $529.99 (D-41); given a fully refunded job with $0.00 owed (MF-10), then it shows under
   **Paid** with a Refunded tag; given MF-9's job ($0.00 owed), then Paid with a Partly refunded tag. CF-01 is
   closed by D-41.
7. **Each branch of the rule (D-57)**, one synthetic job each, and each also under All:
   - rule 1: MF-6's job (part-paid, balance due $529.99) → **Open**;
   - rule 2: MF-7's job (paid in full, $0.00 due) → **Paid**;
   - rule 3: a declined estimate with no invoice → **Not won**, with a Declined tag; an estimate past its expiry with
     no answer and no invoice → **Not won**, with an Expired tag;
   - rule 4: a draft estimate, a shared estimate not yet expired, and an accepted estimate not yet invoiced → **Open**.
   The test asserts each job appears under exactly one of Open, Paid and Not won.
8. **A voided invoice is ignored (D-57).** Given a job whose only invoice was voided with no payments (S-36), then the
   job is placed by its estimate: accepted, not yet invoiced → **Open** (rule 4), never Paid because $0.00 is due on
   the void. Given a job with a void invoice and a reissued invoice with a balance due, then **Open** (rule 1); given
   the reissued invoice is then paid in full, then **Paid** (rule 2). The void invoice's amount never counts in either.
   **D-59:** given a job whose only invoice is void and whose estimate is declined or expired, then **Not won** (rule 3);
   the test sets that state on the job's records directly, because how V1 reaches it isn't defined by a story. In
   every case the void invoice **stays in the job's history** (S-51 AC 1) **and under Invoices → All** (S-47 AC 8).
9. **An expired job accepted anyway (D-57, D-18).** Given an expired job in Not won, then Mark accepted stays available
   with D-18's warning (S-29 AC 3); given the operator confirms it at G-07, then the job leaves Not won and shows under
   **Open** (rule 4: accepted, not yet invoiced). A test runs it on an estimate expired 5 days (synthetic).
10. **A declined job (D-57).** Given a declined job, then it shows under Not won with a Declined tag; given Undo
   decline (D-19, S-30 AC 5), then the estimate returns to its previous state and the rule places the job again (for
   example, shared and not expired → Open).
11. Given a link was shared (D-83), then the job shows the link statuses from S-95; a job with a paid deposit and no
   invoice is under Open (R-35 rule (4) `[H]`).
- [ ] Must not: the word "Sent" never appears; the status is Shared (DD-27).
- [ ] Must not: there's no separate project object (D-6).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] List of 500 jobs scrolls and filters within `[NFR TBD — eng lead]`. A11Y-BASE: status as words, not colour
  (DD-09). IPAD-BASE: list with job detail at regular width.

*AI states* — not applicable.

**Out of scope (this story):** search (S-50).
**Dependencies:** S-25, S-35, S-43.
**Open questions:** the Not won label and the tag wording (design Q-44, `ux-lead`); Open as default (design Q-42).
OQ-02 closed by D-41; CF-14 / OQ-32 closed by D-57. This set's v8.1 reading of "active invoice" (any invoice that isn't
voided) is **confirmed by the PM (D-59)**.
**Test data needs:** one synthetic job per status, plus the jobs of MF-6, MF-7, MF-9, MF-10 and MF-11; one synthetic job
per D-57 branch (a draft, a shared estimate, an accepted estimate not yet invoiced, a declined estimate, an expired
estimate, an expired estimate then accepted, a job whose only invoice is void, a job with a void and a reissued
invoice, a declined estimate whose only invoice is void (D-59)).
**Labels / components:** v1 · jobs · **Estimate:** —

---

## [S-50] Search my jobs once I have ten or more

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson with a growing list, I want to search jobs by customer,
title, address or number, so that I can find one in seconds.
**Design:** F-12; DD-14; ux-copy §3.2
**Traces to:** R-65 · D-12 · R-64 (shortcut)
**Applicable for:** accounts with 10 or more jobs [H] (the practice job doesn't count).
**Impact areas:** Jobs filters (S-49) · offline cache (S-23)

**Acceptance Criteria**

*Functional Requirements*
1. Given 9 jobs, then no search field shows; given 10, it shows.
2. Given typing, then results match customer name, job title or description, site address, and estimate and
   invoice numbers, case-insensitive, any part of a word [H], updating as the user types, with the first match in
   each field highlighted (DD-14).
3. Given a status filter is on, then both apply.
4. Given no results, then "No jobs match" with Clear search shows, with a note when a filter is also narrowing it.
5. Given offline, then search runs on jobs cached on the device and says so.
6. Given the field is cleared, then the full list returns and the filter is kept.
- [ ] Must not: search never returns another tenant's jobs (TENANT; S-69 tests search).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Results update within `[NFR TBD — eng lead]` per keystroke for 500 jobs. EVT: search used, with result count
  and whether a filter was on. A11Y-BASE: result count announced.

*AI states* — not applicable.

**Out of scope (this story):** customer search (S-09).
**Dependencies:** S-49.
**Open questions:** do drafts count toward 10 (§15).
**Test data needs:** 9 and 10 synthetic jobs; one with an address match.
**Labels / components:** v1 · jobs · **Estimate:** —

---

## [S-51] Open a job and see its whole story

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want a job's detail to show its timeline, documents,
payments, costs and profit card in one place, so that I can answer any question about it.
**Design:** DD-38 (Versions card); F-21 (timeline rows)
**Traces to:** R-35 · R-48 (timeline shows the audit trail) · JS-5, JS-6
**Applicable for:** all jobs.
**Impact areas:** S-54 · S-68

**Acceptance Criteria**

*Functional Requirements*
1. Given a job, then detail shows the timeline (issue, share, accept or decline, revise, convert, invoice issue, pay
   link created and deactivated, payments, refunds, costs, void), the documents and versions, payments (manual vs
   verified), costs and the profit card.
2. Given each timeline entry, then it shows actor, time and what changed, from the audit trail (S-68).
3. Given the job's current state, then the actions it allows are the ones its stories define, and no others.
4. Given a manual entry, then it's labelled manual; a refund row shows its source (provider or manual).
- [ ] Must not: the timeline is read-only; nothing in it can be edited.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: the timeline reads in time order. IPAD-BASE.

*AI states* — not applicable.

**Out of scope (this story):** the profit card's figures (S-54).
**Dependencies:** S-68, S-49.
**Open questions:** none.
**Test data needs:** one synthetic job through the full loop.
**Labels / components:** v1 · jobs · **Estimate:** —

---

## [S-52] Record what a job cost me in a few taps

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a solo tradesperson at the supply house, I want to record a cost with its amount
and a receipt photo against the job, so that I know what the job really made.
**Design:** F-6; DD-39 ("Record a cost instead" on New)
**Traces to:** R-36 · P-08 · N-03, N-04, N-16 · M-02, M-03 · G-02 · JS-6 · DO-12, DO-13 · KR6
**Applicable for:** all devices; with or without Pro (records stay usable, R-4).
**Impact areas:** profit (S-54) · Home (S-55) · export (S-79)

**Acceptance Criteria**

*Functional Requirements*
1. Given Add cost from a job (or New → Record a cost instead), then the screen titled "Add cost" opens (PRD D-109;
   *until v9.18:* "Given Add a cost from a job") and the user records amount (required), date
   (default today), optional supplier and note, optional category from a short fixed list [H] (SG-11), and an
   optional receipt photo (camera or library).
2. Given a photo, then the original is kept and location metadata is stripped before it's stored.
3. Given save, then the cost appears on the job and reduces its profit exactly (S-54).
4. Given P-08 by voice or text (`[H — replace with Phase 0 phrasings]`), then the amount is resolved from what was
   said (M-02 if missing); the job resolves among open jobs; several matches show G-02 (M-03).
5. Given no job named or "not sure yet", then the cost is saved unassigned (S-53).
6. Given an edit, then the change is audited.
7. Given Delete, then a destructive confirmation (the G-08 pattern) removes it and writes an audit entry; Cancel
   changes nothing.
8. Given offline, then recording works and syncs (OFFLINE).
9. Given "read this receipt" (`[H]`), then S-21 refuses (no OCR in V1) and offers attaching the photo and entering
   the amount.
- [ ] Must not: receipt photos are never sent to an AI provider (no OCR in V1; AI-DATA).
- [ ] Must not: a receipt hash is stored for later duplicate detection (R-55 don't-preclude) `[H — eng lead]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] NFR: recording a cost takes no more than `[NFR TBD — PM, from the Phase 0 prototype test]` seconds (R-36).
- [ ] MONEY-EXACT. AUDIT: cost create, edit, assign, delete. EVT: cost recorded (with or without photo).
- [ ] TENANT: receipt images behind signed URLs.

*AI states* — Pattern: AI Assisted Outputs (P-08 path only)
- [ ] Every P-08 run logged (S-67); amount and job resolved deterministically.

*AI states, state-changing only*
- [ ] Gate G-02 (disambiguation, voice path): which job; nothing irreversible.
- [ ] Gate (G-08 pattern) for Delete: the cost is permanently removed (the audit entry remains).
- [ ] Commit boundary: nothing is saved until Save; P-08 shows the cost for the user to save (no autonomous save) `[H]`.
- [ ] Partial success: photo upload fails while the cost saves → the cost is saved and the photo retries, and the
  user is told `[H — eng lead]`.
- [ ] Terminal summary: not applicable (single record).

**Out of scope (this story):** OCR and expense categories (R-55).
**Dependencies:** S-12, S-49.
**Open questions:** SG-11; target time.
**Test data needs:** MF-12's costs; a synthetic receipt photo with location metadata to assert stripping.
**Labels / components:** v1 · costs · **Estimate:** —

---

## [S-53] Park a cost now and link it to a job later

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson buying for several jobs at once, I want to save a cost
without choosing the job, then assign it later, so that no receipt is lost.
**Design:** F-20a (ux-flows §8.1); DD-39; ux-copy §3.9
**Traces to:** R-36 · R-38 · DO-12
**Applicable for:** all devices.
**Impact areas:** Home (S-55) · profit

**Acceptance Criteria**

*Functional Requirements*
1. Given Job: "Not sure yet" (the default on New → cost), then the cost is saved unassigned.
2. Given unassigned costs, then Home shows "n costs not linked to a job" in Needs action, and a list offers Link to a
   job and Delete.
3. Given Link to a job, then the cost moves to that job and its profit changes exactly.
4. Given an unassigned cost, then it counts toward no job's profit card.
5. Given the assignment, then it's audited.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: cost assign. EVT: unassigned cost recorded and assigned. OFFLINE.

*AI states* — not applicable.

**Out of scope (this story):** splitting one cost across jobs (not in the PRD).
**Dependencies:** S-52.
**Open questions:** none.
**Test data needs:** two synthetic unassigned costs.
**Labels / components:** v1 · costs · **Estimate:** —

---

## [S-54] Know what a job actually made, and what's missing

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want each job to show billed, received, costs, fees and
profit before my own time, with anything missing named, so that I know what I really made and never see a
flattering number.
**Design:** F-6; DD-10, DD-25
**Traces to:** R-37 · R-13, R-32 · D-35 · JS-6 · DO-20 · KR6 · §7 positioning
**Applicable for:** all jobs; with or without Pro.
**Impact areas:** first job summary (S-57) · Home

**Acceptance Criteria**

*Functional Requirements*
1. Given MF-12, then the card shows billed $1,010.94 (before tax), received $1,010.94, costs $314.00, fees $30.12,
   profit before your own time exactly $666.82, and the cash view $666.82, each with its basis.
2. Given MF-13 (after a $200.00 refund), then the card shows refunded $200.00 and net received (before tax) $814.64,
   and profit before your own time exactly $470.52 (net received replaces billed, D-35).
3. Given no costs, then the card says "Costs not added" until costs are added (D-49), and never shows 100% profit;
   on a job paid in full, S-85's costs card offers to add them.
4. Given an unpaid invoice, an estimated fee, or a job only quoted, then "invoice unpaid", "estimated fee" or
   "quoted, not billed" shows; an estimate is never counted as revenue.
5. Given MF-6, then received before tax is $490.75 (R-37 split), and the cash view uses it.
6. Given markup or margin is shown, then it follows R-13's definitions with the definition visible (DD-10).
7. Given every figure, then it comes from the money engine only.
- [ ] Must not: the card never implies completeness ("a figure, not a margin", DD-10).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] MONEY-EXACT (MF-6, MF-12, MF-13). EVT: profit card viewed. A11Y-BASE: a loss is stated in words.

*AI states* — not applicable (deterministic). "How much did I make on X" routes here (S-21 AC 4).

**Out of scope (this story):** the insights view (R-56).
**Dependencies:** S-12, S-46, S-52, S-43.
**Open questions:** SG-06 (refund remainder rule only); SG-18. *Until v9.18:* "pre-tax split acceptable to accountants (§15); SG-06; SG-18" (the split is confirmed by PRD D-110, 2026-12-15).
**Test data needs:** MF-6, MF-12, MF-13.
**Labels / components:** v1 · profit · **Estimate:** —

---

## [S-55] Open Keel to what needs doing today

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson opening the app, I want to see what needs action, what came
in this month and my recent jobs, so that I know what to do next without digging.
**Design:** F-8; DD-50 (tab bar on Home)
**Traces to:** R-38 · R-5 (Pro-ended notice) · R-62 (How-to card) · D-68 (the costs card on Home) · D-69 (Ask AI in place of the "?") · JS-5, JS-6
**Applicable for:** returning users; new users see the first-job card.
**Impact areas:** every needs-action source

**Acceptance Criteria**

*Functional Requirements*
1. Given Home, then Needs action lists, in this order: overdue invoices; accepted estimates not invoiced; estimates
   awaiting an answer for more than 7 days [H]; estimates expiring within 3 days [H]; estimates expired with no
   answer [H]; finished jobs with no costs; costs not linked to a job; and, when Pro has lapsed, the Pro-ended
   notice first (DD-33).
2. Given This month, then cash collected (confirmed plus manual, labelled; an overpayment's noted extra isn't
   counted, D-54, MF-15) and outstanding show, exactly equal to Invoices and Jobs (R-38).
3. Given Recent jobs, then they show below; New estimate is always visible.
4. Given an empty section, then it's hidden; declined jobs never appear.
5. Given a new user, then one card shows: describe your first job, with the first-job-free note and Watch how Keel
   works (S-62); the How-to card shows until dismissed.
6. Given a refund, then it never appears in Needs action; this month's received figures use net received [H] (F-21).
7. Given a job paid in full with no costs, then the quiet costs card (M-30) also shows on Home (D-68; S-85 AC 1).
   Given "Not for this job" or "Stop reminding me" on Home or on the job, then the card goes in both places and that
   job's "finished jobs with no costs" item goes from Needs action (D-68, R-38; S-85 AC 9). A dismissal made on Home
   counts once toward the 3 (D-68, log row 29; S-85 AC 10).
8. Given Home, then Ask AI is there in place of the "?" (D-69; S-84 AC 11).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Home loads within `[NFR TBD — eng lead]`. MONEY-EXACT. A11Y-BASE: the Keel wordmark reads "Keel, Home" (D-23).
- [ ] EVT: Pro-ended notice shown; How-to card shown or dismissed.

*AI states* — not applicable.

**Out of scope (this story):** Ask AI itself (S-84); the costs card's own behaviour (S-85).
**Dependencies:** S-47, S-49, S-53, S-59, S-84, S-85.
**Open questions:** the 7-day and 3-day thresholds [H].
**Test data needs:** one synthetic account per Needs-action item; a new account.
**Labels / components:** v1 · home · **Estimate:** —

---

## [S-85] Get a quiet nudge to add costs when a job is paid in full (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want a quiet card asking what a job cost when it's paid in
full with no costs recorded, which I can act on, skip for that job, or turn off, so that my profit figures are real
without being nagged.
**Design:** flows 6, 7 and 10 (PRD §9.1); F-6 (on the job and on Home); ux-copy (M-30, later-jobs variant) `[copy — ux-lead]`
**Traces to:** R-4(d) · D-49 · D-68 (its count confirmed, log row 29) · D-70 · M-30 · R-36, R-37, R-38 · CF-05 (closed)
**Applicable for:** every job except the free job's first-paid flow (S-57), once it's paid in full with no costs recorded; with or without Pro.
**Impact areas:** job detail (S-51) · profit card (S-54) · Home, the card and Needs action (S-55) · costs (S-52) · My Biz

**Acceptance Criteria**

*Functional Requirements*
1. Given a job (not the free job's first-paid flow) reaches paid in full, verified or manual, with no costs recorded,
   then a quiet costs card shows **on the job and on Home** (M-30, later-jobs variant; D-68) with **Add cost** and
   **Not for this job**.
2. Given Add cost, then the cost sheet opens for this job (S-52); once a cost is saved, the card goes and profit
   recalculates (S-54).
3. Given Not for this job, on the job or on Home, then the card goes for that job in both places and doesn't come
   back for it (D-68).
4. Given the user has dismissed the card 3 times, counted as AC 10 and 11 say, then the card also offers **Stop
   reminding me**, and says it can be turned back on in My Biz [H] (D-49).
5. Given Stop reminding me, on the job or on Home, then the card goes for this job in both places (D-68), and no
   costs card shows on any later job until the user turns it back on in My Biz
   `[setting location — ux-lead]` [H].
6. Given a job with no costs, then its profit reads "Costs not added" until costs are added (D-49; S-54 AC 3), whether
   or not the card was dismissed; it never shows 100% profit.
7. Given the card, then it never blocks anything (issuing, sharing, recording) and sends no notification.
8. Given a job that's refunded after it was paid in full, then `[TBD — PM, OQ-30]` whether the card stays; until
   decided, the test asserts only that the card never blocks and that profit still reads "Costs not added".
9. Given either dismissal ("Not for this job" or "Stop reminding me"), in either place, then Home's "finished jobs
   with no costs" item for that job goes too (D-68, R-38; S-55 AC 7). A test dismisses on Home and asserts the card
   is gone from the job and the item is gone from Needs action; then repeats, dismissing on the job.
10. Given one dismissal, on the job or on Home, then it **counts once** toward the 3, even though it clears the card
   in both places (D-68; confirmed by the PM, log row 29). A test dismisses on Home on two later jobs and asserts Stop
   reminding me isn't offered yet; a third dismissal, on the job, makes it offered on the next card.
11. Given the free job's first-job costs prompt (M-30, S-57) is skipped, then the skip **doesn't count** toward the 3;
   only dismissals on jobs other than the free job count (D-70 [H]). A test skips the free job's prompt, then
   dismisses the card on two later jobs, and asserts Stop reminding me isn't offered until a third later-job
   dismissal.
- [ ] Must not: the card never appears before the job is paid in full, and never on a job with a cost recorded.
- [ ] Rest of the functionality should remain As-Is — the free job keeps S-57's costs-first summary.

*Non-Functional Requirements*
- [ ] EVT: costs card shown; Add cost; Not for this job; Stop reminding me; turned back on; where (job or Home). A11Y-BASE: the card is
  reachable and dismissable by VoiceOver; the dismissal count isn't shown as colour or badge alone.

*AI states* — not applicable (deterministic).

**Out of scope (this story):** the free job's summary and Pro offer (S-57); receipt OCR (R-55, P2).
**Dependencies:** S-43, S-52, S-54, S-57.
**Open questions:** OQ-30, narrowed by D-68 (where the card shows and what a dismissal clears, AC 1, 3, 5, 9), by log
row 29 (one dismissal counts once, AC 10) and by D-70 (the free job's skip doesn't count, AC 11); still open: refunded
jobs (AC 8); the "turn back on" setting `[ux-lead]`.
**Test data needs:** synthetic jobs paid in full by manual payment (MF-7 by hand) and by verified event, one with MF-12's
costs, one with none; a tenant that has dismissed the card 3 times; a tenant that skipped the free job's prompt and
has dismissed the card on two later jobs, once on Home and once on the job (AC 10, 11).
**Labels / components:** v1 · jobs · costs · **Estimate:** —

---

# E-10 The free job, the paywall and Pro (V1 · P0)

**Goal:** the first job is free end to end; the operator sees what it made before being asked to pay; Pro is
bought, restored and lapses without losing a record. Free is a taste: one job, estimate to paid, with 3 AI drafts in
total; once the free job is done or the drafts are used, Free is view only and doing more opens the Pro upgrade; the
free job can always be finished by hand (D-79 to D-81, PRD v9.0). D-2 (confirmed by log row 43), D-8, D-16, D-22,
D-26, D-34, D-79, D-80, D-81. KR5.
**Out of scope:** annual pricing; a Business tier (D-2).
**Sequencing:** S-59 → S-56 → S-58 → S-89; S-89 needs S-22; S-57 needs S-54 and S-43.

## [S-56] Use my first job free, from quote to paid

**Format:** User story · **Dimensions:** Backend · UI · Data
**Story Summary (Description):** As a new tradesperson, I want my first job to work fully without paying, and to
keep it free if that quote falls through, so that I can see what Keel does before deciding.
**Design:** F-7; F-14, F-15 (M-32)
**Traces to:** R-3 · D-2 (confirmed by log row 43), D-8, D-16, D-79, D-80, D-81 · M-32 · R-66 (Plan counter)
**Applicable for:** accounts with no Pro entitlement.
**Impact areas:** issue (S-25, S-35) · paywall (S-58) · walkthrough practice job (S-61)

**Acceptance Criteria**

*Functional Requirements*
1. Given a new account, then the free job is the first estimate the user issues, plus every invoice converted from it.
2. Given the free job, then drafting, issue, share, pay link, payments, costs and the profit card all work.
3. Given other estimates, before the account is view only (S-89), then drafts can be created and saved (subject to
   S-22's AI cap, 3 in total, D-79), and issuing one opens the Pro upgrade (S-58). Whether starting them before the
   free job is done should also need Pro is `[rule TBD — PM, OQ-50 (4)]`; until decided, tests cover this as written.
4. Given the free job's estimate is declined or expires without converting, then the next issued estimate for a
   **different** job becomes the free job, once only (D-8, D-16); M-32 says so. On a view-only account (the 3 drafts
   used), where that next estimate can come from is `[rule TBD — PM, CF-17]`.
5. Given the free job's own estimate is revised or extended, then it stays the free job (D-16).
6. Given My Biz → Plan, then a counter shows the free job's status.
7. Given the free job is done `[rule TBD — PM, OQ-50 (1): its invoice paid, or issued]`, then everything after that
   first job needs Pro (D-2, confirmed by log row 43): the account is view only (S-89, D-80).
8. Given the 3 AI drafts are used before the free job is done, then the free job can still be finished by hand: edit
   its lines, issue, share, invoice and record payment; only AI drafting is blocked (D-81; S-22 AC 15).
9. Given the free job's issued estimate, then it can be sent as a secure link with an optional deposit, and the
   customer can approve, sign and pay on it, so the free job runs from estimate to paid on Free (D-85; S-91 AC 9).
- [ ] Must not: the practice job (S-61) is never counted as the free job.
- [ ] Must not: entitlement is checked on the server (R-5).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: free-job assignment and replacement. EVT: paywall shown (trigger); free job completed.

*AI states* — not applicable.

**Out of scope (this story):** the paywall (S-58).
**Dependencies:** S-59.
**Open questions:** OQ-50 (1), (4), (5); CF-17.
**Test data needs:** synthetic new accounts: free job declined; free job expired; free job revised; free job paid;
free job issued and unpaid with the 3 drafts used.
**Labels / components:** v1 · monetisation · **Estimate:** —

---

## [S-57] When my first job is paid, add its costs, then see what it made

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a new tradesperson whose first job just got paid, I want to be asked for what it
cost and then shown what it made, before any offer to buy, so that the moment of value is real.
**Design:** F-7; DD-04
**Traces to:** R-4(a) · M-30 · D-2, D-49, D-70, D-80 · R-37 · design Q-6
**Applicable for:** the free job, when its invoice reaches paid (verified or manual).
**Impact areas:** S-52 · S-54 · S-58 · S-48

**Acceptance Criteria**

*Functional Requirements*
1. Given the free job's invoice reaches paid, then M-30 asks the user to add what the job cost: Add costs (S-52) or Skip.
2. Given Add costs then done, or Skip, then the first job summary shows quoted, billed, received, recorded costs,
   fees and profit, with missing data named (S-54), then the Pro offer.
3. Given Skip, then the summary says the costs aren't added ("Costs not added", D-49) and doesn't show 100% profit;
   the job keeps a Needs-action item, and the summary can be reopened from the job [H].
4. Given the free job paid notification (S-48), then it opens the job where M-30 shows.
5. Given any later job is paid in full with no costs, then the quiet costs card applies instead of this flow: no
   summary and no Pro offer (D-49; built in S-85). CF-05 is closed by D-49.
6. Given Skip on the free job's M-30, then it **doesn't count** toward S-85's 3 dismissals (D-70 [H]; S-85 AC 11).
7. Given the free job's invoice reaches paid, then this flow (M-30, the summary, the Pro offer) runs in full even if
   the account becomes view only at that moment (S-89, D-80). Whether costs can still be added to the free job after
   that is `[rule TBD — PM + ux-lead, OQ-50 (3)]`.
- [ ] Must not: the Pro offer never appears before the summary.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: costs prompt answered or skipped; first job completed with or without help opened. A11Y-BASE.

*AI states* — not applicable.

**Out of scope (this story):** the purchase (S-59).
**Dependencies:** S-54, S-43, S-58.
**Open questions:** first-job summary timing (§15). Whether skipping the free job's M-30 counts toward S-85's 3
dismissals is answered by D-70: it doesn't (AC 6; OQ-30, design Q-84).
**Test data needs:** synthetic free job reaching paid by manual payment and by verified event.
**Labels / components:** v1 · monetisation · **Estimate:** —

---

## [S-58] See Pro's price when I issue a second job, or renew to issue

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson past my free job, I want the paywall to show Pro's price, period
and renewal terms when I issue, or when I try to do more on a view-only free account, and keep my work if I say not
now, so that I can decide without losing anything.
**Design:** F-7; F-20b; DD-33; ux-copy §3.5
**Traces to:** R-4(b), R-4(c), R-4(e) · R-5 · D-2, D-26, D-80, D-81
**Applicable for:** free accounts after the free job; view-only free accounts (S-89); Pro lapsed.
**Impact areas:** issue (S-25, S-35)

**Acceptance Criteria**

*Functional Requirements*
1. Given Issue on an estimate that isn't the free job, without Pro, then the paywall shows Pro's price, period and
   renewal terms `[copy — ux-copy §3.5; no M-ID, SG-01]`, before G-04.
2. Given Not now, then the user returns to the draft, which stays saved.
3. Given Pro has lapsed, then the same paywall shows as "Renew Pro to issue", with Restore purchases.
4. Given the paywall, then it never blocks viewing, sharing again, recording payments on, or exporting anything
   already issued (R-4). On a view-only free account, sharing again is `[rule TBD — PM, CF-16]`.
5. Given the price shown, then it comes from the App Store product configuration (the pre-sale tests $14.99 vs
   $19.99 a month, D-26); the app never hard-codes a price.
6. Given a view-only free account (S-89, D-80), when the user starts a new estimate, issues, shares or invoices
   anything other than the free job, then the same paywall shows Pro's price, period and renewal terms; Not now leaves
   everything as it was `[H]` `[copy — ux-lead; no M-ID, SG-01]`.
7. Given the free job, while it can still be finished, then none of its steps (edit, issue, share, invoice, record
   payment) opens the paywall (D-81).
8. Given a free account and an issued estimate that isn't the free job, when the operator taps send as a link, then
   the Pro upgrade opens with a reason naming the link `[copy — ux-copy]`, and nothing is created or sent (D-85;
   S-91 AC 10).
- [ ] Must not: no tips on the paywall (R-61).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: paywall shown (which trigger, including the view-only triggers of AC 6); renew paywall shown. A11Y-BASE.

*AI states* — not applicable.

**Out of scope (this story):** the purchase itself (S-59).
**Dependencies:** S-59, S-56.
**Open questions:** CF-16 (sharing again on a view-only account).
**Test data needs:** sandbox App Store accounts; a lapsed synthetic account.
**Labels / components:** v1 · monetisation · **Estimate:** —

---

## [S-59] Buy, restore and keep Pro, and keep my records if it lapses

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a tradesperson on Pro, I want to buy it once for my iPhone and iPad, restore it
on reinstall, and keep every record if it ends, so that paying never puts my business records at risk.
**Design:** F-20b (ux-flows §8.2); DD-33
**Traces to:** R-5 · D-2, D-11, D-22, D-24, D-26 · C-22 (confirmed, D-43)
**Applicable for:** all devices on one account.
**Impact areas:** entitlements · AI caps (S-22) · Home notice (S-55)

**Acceptance Criteria**

*Functional Requirements*
1. Given purchase, then Pro is an auto-renewing App Store subscription (base $14.99/month, tested against
   $19.99/month in the pre-sale, D-26), separate from any other GO Commerce app's plan (D-24).
2. Given a purchase, then entitlement is checked on the server and covers every iPhone and iPad on the account (D-11).
3. Given reinstall, then Restore purchases restores Pro.
4. Given a failed purchase, then the user is told they weren't charged and offered Try again `[copy — ux-copy §3.5]`.
5. Given Pro lapses, then Home shows the Pro-ended notice; every record stays readable and exportable; sharing
   again, recording payments and costs keep working; issuing needs Pro (S-58); AI drafting follows S-22 (3 in total,
   D-79), and drafts made on Pro don't count toward the free 3 (D-43). Whether a lapsed account becomes view only like
   Free (S-89) is `[rule TBD — PM, CF-17]`; until decided, tests cover this criterion as written.
6. Given offline, then the last checked entitlement applies until the next check [H — eng lead].
- [ ] Must not: no Business tier (D-2).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: purchase outcome. AUDIT: entitlement changes `[H]`.

*AI states* — not applicable.

**Out of scope (this story):** annual pricing.
**Dependencies:** App Store sandbox.
**Open questions:** CF-17 (a lapsed account and view-only Free); OQ-05 closed by D-43.
**Test data needs:** sandbox subscriptions: active, failed, lapsed, restored.
**Labels / components:** v1 · monetisation · **Estimate:** —

---

## [S-89] Keep reading everything I made once my free taste is used, and go Pro to do more (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson whose free job is done, or whose 3 free AI drafts are used, I want to
keep opening and reading everything I made, and be shown Pro when I try to do more, so that I know nothing has been
taken from me and what upgrading gets me.
**Design:** none yet for the view-only state; `ux-lead` is updating `ux-flows.md` and `ux-copy.md` for log rows 42 to 45
`[TBD — ux-lead, CF-18]`. The upgrade screen is S-58's (F-7, F-20b, ux-copy §3.5).
**Traces to:** R-3, R-4(e) · R-47 · R-66 · D-2 (confirmed by log row 43), D-79, D-80, D-81 · KR5
**Applicable for:** free accounts (no Pro entitlement) once the free job is done `[rule TBD — PM, OQ-50 (1)]` or the 3
AI drafts are used (S-22). A lapsed Pro account: `[rule TBD — PM, CF-17]`.
**Impact areas:** New and capture (S-13, S-14) · issue (S-25, S-35) · share (S-27) · convert (S-33) · My Biz (S-05,
S-06) · Home (S-55) · paywall (S-58) · Help (S-62) · Ask AI (S-84) · the free job (S-56, S-22 AC 15)

**Acceptance Criteria**

*Functional Requirements*
1. Given a free account, when its 3 AI drafts are used (S-22), or when the free job is done `[rule TBD — PM, OQ-50
   (1): its invoice paid, or issued]`, then the account is view only (D-80), decided on the server (R-5).
2. Given a view-only account, then every job, estimate, invoice, payment, cost, customer and profit card can be opened
   and read; nothing is hidden, deleted or locked away (D-80).
3. Given a view-only account, then the business profile can be changed (S-06) and Help can be used (S-62).
4. Given a view-only account, when the user starts a new estimate (New, talk, type, build by hand, or New estimate for
   this customer), issues, shares or turns an estimate into an invoice, for anything other than the free job, then
   the Pro upgrade (S-58 AC 6) shows instead and nothing changes.
5. Given the account became view only because the 3 AI drafts were used and the free job isn't done, then the free
   job can still be finished by hand: edit its lines, issue, share, invoice and record payment (D-81; S-22 AC 15);
   only AI drafting is blocked (M-20; S-22 AC 3).
6. Given the user buys Pro from the upgrade (S-59), then the account leaves view only as soon as the server confirms
   the entitlement, and the action they tried can be started again `[H]`.
7. Given My Biz → Plan, then it shows that Free is view only, why (the free job done, or the 3 AI drafts used), and
   Pro `[copy — ux-lead; no M-ID, SG-01]`.
8. Given a view-only free account (D-80), then sending a link for any estimate other than the free job opens the Pro
   upgrade and sends nothing (D-85; S-91 AC 10). While the free job isn't done, its link works (D-85, D-81; S-91
   AC 9). Once it's done, what its link shows or whether it can be sent again is `[rule TBD — PM, CF-16]` (S-91
   AC 12, S-97 AC 7).
- [ ] Must not: view only never deletes, hides or blocks reading of any record (D-80). Whether it leaves "export all
  data" and account deletion (S-65) working is `[rule TBD — PM + ux-lead, OQ-50 (3)]`; "nothing they made is held
  back" suggests export stays `[H]`.
- [ ] Must not: view only is never decided in the app alone; the server decides (R-5).
- [ ] Must not: no tips on the upgrade (R-61).
- [ ] Edge, not decided (build nothing in their place; tests cover AC 1 to 7 only): My Biz's customers, saved rates,
  tax, getting paid and notifications; costs and refunds on the free job once it's done; the walkthrough's practice job
  from Help `[rule TBD — PM + ux-lead, OQ-50 (3)]`. Ask AI `[rule TBD — PM, OQ-50 (2)]`. Sharing again the free job's
  documents once it's done `[rule TBD — PM, CF-16]`. D-8's replacement free job on a view-only account `[rule TBD —
  PM, CF-17]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Offline, the last checked entitlement and view-only state apply until the next check (as R-5) [H — eng lead].
- [ ] EVT: view only entered (which reason: free job done, or AI drafts used); upgrade shown (which action). AUDIT:
  view only entered and left `[H]`. A11Y-BASE; IPAD-BASE.

*AI states* — not applicable. View only blocks AI drafting through S-22's cap state (M-20); Ask AI is OQ-50 (2).

**Out of scope (this story):** the upgrade screen and the purchase (S-58, S-59); the AI cap and what counts (S-22); the
Pro price, which stays D-26's pre-sale hypothesis.
**Dependencies:** S-59, S-56, S-22, S-58.
**Open questions:** OQ-50; CF-16, CF-17, CF-18.
**Test data needs:** synthetic free accounts: free job paid with 1 AI draft used; free job issued and unpaid with the 3
drafts used; nothing issued with the 3 drafts used; a lapsed Pro account; a sandbox purchase from the upgrade.
**Labels / components:** v1 · monetisation · **Estimate:** —

---

## [S-111] See what Pro gives me, in a short slideshow on Home, when I become Pro (priority [TBD — PM])

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson who has just bought Pro, I want a few short messages on Home
telling me what I can do now, including that I can connect the morning briefing, so that I use what I paid for.
**Design:** none yet `[design — ux-lead]` (M-51 to M-56 by ID; slideshow form and placement on Home)
**Traces to:** D-94 · D-95 · D-96 · D-97 to D-101 · D-103 to D-107 · D-111 · R-79 (as amended by D-95, D-96, D-98 to D-101,
D-103 to D-107, D-111) · M-51 to M-56 (M-56 variants, D-96, D-104) · M-57 (D-97, D-104) · R-5 · D-92 · R-38 · R-61, R-62 ·
R-66 · R-72 to R-78, D-93 · R-3, R-4, R-42, R-44, R-47 · D-2, D-11, D-34, D-85
**Status:** **Blocked** on OQ-57 (6) tips and walkthrough; (7) whether the accessibility position is adequate (AC 7a
to 7c); (11)(a) the "back on" slide when a GPT or MCP link must be
reconnected (AC 6c only); and on Pro purchase (S-59) and sign-in (S-02) existing. Decided: auto-advance (D-95); the
briefing slide's variants (D-96, D-104); the six slides and "Show me" (D-98, D-103, D-106); never retires by itself (D-107);
swipe, X to close, 10 seconds a slide, loops, illustrations, seen (D-111); once plus My Biz → Plan (D-99);
re-subscribing (D-100); the live briefing slide alone, for the first channel only (D-101, D-105). OQ-57 (1) to
(5), (8), (9), (10) closed. A prototype is built for test builds only (commit e2f1a37); not built: the closed state kept
with the account (AC 8; it's kept on the phone), the "welcome back" wording (AC 8), Switch Control detection (AC 7c).
**Applicable for:** a user who has just become Pro, or re-subscribes after a lapse (D-100), on iPhone and iPad
(IPAD-BASE). Never on a free account.
**Impact areas:** Home (S-55) · Pro purchase (S-59) · sign-in and first-sign-in upload (S-02) · briefing opt-in and
settings (S-101) · M-57 (S-101 AC 6, 7) · My Biz → Plan (S-05) · tips (S-60) · walkthrough (S-61)

**Acceptance Criteria**

*Functional Requirements*
1. Given a verified new Pro subscription (S-59), then once sign-in and the first-sign-in upload are done (S-02 AC 1b,
   D-92), Home shows the slideshow (R-79 AC 1) `[placement relative to Needs action — ux-lead]`.
2. **Rewritten for D-98:** Given the slideshow, then it shows all six slides in this order: welcome (M-51); every job
   (M-52); AI drafting with no visible cap (M-53); the estimate link on every estimate (M-54); devices, sync and backup
   (M-55); the morning briefing (M-56). Each has a "Show me" link (AC 10), except the "coming later" briefing slide
   (D-103) and **the welcome (M-51) and devices (M-55) slides (D-106)**. **(D-111)** Each slide has a related illustration
   (placeholder art `[H — ux-lead]`). *Until v9.18:* "Each has a "Show me" link
   (AC 10), except the "coming later" briefing slide (D-103)." *Until v9.17:* "… its messages are drawn from M-51 to M-56: … Which ones, how many and their order are
   `[rule TBD — PM + ux-lead, OQ-57 (2)]`."
3. Given any message, then it states only what is true for this user when it shows (R-79 AC 2); M-53 never says
   "unlimited" (D-34's fair-use limit).
4. Given the briefing message (live variant), then its "Show me" opens the briefing opt-in (S-101) and never turns
   the briefing on (R-79 AC 3, 9; R-72) (D-103). *Until v9.17:* "Given the briefing message, then it opens the
   briefing opt-in (S-101) and never turns the briefing on (R-79 AC 3, R-72)."
5. Given at least one channel is live for this user when the briefing slide shows, then it shows the **live variant**
   of M-56, naming only the live channels (R-78; S-107 to S-110) and opening the opt-in (AC 4) (D-96).
6. Given no channel is live for this user (all four are blocked today: the backend; GPT and MCP also on OQ-55 (3);
   email on OQ-55 (13)), then the briefing slide shows the **"coming later" variant** of M-56: it names no channel,
   gives no date and has no action, so it claims nothing works (D-96) `[copy — ux-lead]`. **D-103:** it has no "Show
   me" either. *Until v9.16:* "… then the briefing message is left out or says what's coming `[rule TBD — PM, OQ-57
   (1)]`; build neither until decided."
6a. **Rewritten for D-101 and D-105:** Given the user already closed the slideshow and the **first** briefing channel
   goes live for them later, then Home shows only the briefing slide (live variant of M-56), once; its "Show me"
   opens the opt-in and never turns the briefing on (R-79 AC 12). Given a **later** channel goes live, then nothing
   shows on Home; the channel is listed in the briefing settings (S-101 AC 2). A user whose slideshow already showed
   the live variant never gets this slide `[H — PRD D-105]`. *Until v9.17:* "… then whether the briefing slide shows
   again once is `[rule TBD — PM, OQ-57 (8)]`; until decided, it doesn't `[H]`."
6b. **(D-104)** Given the user re-subscribes after a lapse with the briefing on when Pro lapsed, so it has already
   resumed (S-101 AC 6), then the briefing slide shows M-56's **"back on" variant**: it says the morning briefing is
   back on `[copy — ux-lead]`, offers no opt-in, and its "Show me" opens the briefing settings (S-101) (R-79 AC 13).
   If the briefing was off when Pro lapsed, the slide follows AC 5 and 6 `[H — PM to confirm, OQ-57 (11)(b)]`.
6c. Given a GPT action or MCP connection must be reconnected on renewal (D-97, `[TBD — eng lead]`), then the "back on"
   slide must still be true (AC 3); what it says then is `[rule TBD — eng lead + ux-lead, OQ-57 (11)(a)]`.
7. **Rewritten for D-111:** Given the slideshow, then it **auto-advances** (D-95): each slide stays **10 seconds**, then
   the next shows, **looping** from the last to the first. Given a sideways swipe, then the next or previous slide
   shows, wrapping at both ends `[H]`. **D-112:** Given a tap on the right half of the picture, then the next slide shows;
   on the left half, the one before; a long hold only holds the slide `[H]`. There is no Back, Next, Done, Play or Pause. Given the user taps the **X** at the
   top right (44 pt, VoiceOver "Close"), then the slideshow closes and counts as **seen**; it **never retires by
   itself** (D-107). Given less than half of it is on screen, a tip is over Home or the app isn't active, then it waits,
   and it comes back at the slide last shown `[H]`. *Until v9.19:* "**once through, with no loop** (D-107); the interval
   is `[rule TBD — ux-lead, OQ-57 (3); DD-92]`. … it counts as **seen** when the user closes it (Close) or finishes it
   (Done) …; after the last slide it stays on that slide until Done or Close `[H — reading of D-107]`." *Until v9.18:* "the interval and what happens after the last slide are `[rule TBD
   — ux-lead, OQ-57 (3); DD-92]`. How it's dismissed, and what counts as "seen", stay as R-79 has it `[rule TBD —
   ux-lead, OQ-57 (3)]`." **D-99:** it shows on Home once, then can be opened again from My Biz → Plan
   (S-05) `[label — ux-lead]` (R-79 AC 10). *Until v9.17:* "whether it can be found again is `[rule TBD — PM +
   ux-lead, OQ-57 (4)]`". *Until v9.15:* "auto-advance or swipe, and how it's dismissed, are `[rule TBD — ux-lead,
   OQ-57 (3)]`".
7a. **Rewritten for D-111:** Given it's moving, then the user can hide it at any time with the X; that's how WCAG 2.2.2
   (pause, stop or hide) is argued as met (R-79 AC 7) `[H — ux-lead to confirm, OQ-57 (7)]`. There's no visible pause.
   Given a finger is held on the card, then the slide doesn't change until it's lifted, so "Show me" can be tapped; the
   10 seconds then start again `[H]`. Holding or swiping back are the only ways to get more reading time. *Until v9.19:*
   "the pause control is `[design TBD — ux-lead]`. **D-103:** touching or focusing a slide pauses it …; **D-107:** a
   paused slideshow resumes only on Play. Whether pausing on touch or focus alone meets WCAG 2.2.2 or a separate
   control is still needed is `[rule TBD — ux-lead, OQ-57 (3), (7)]`." *Until v9.18:* "when it resumes, and
   whether this alone …".
7b. Given Reduce Motion is on, then slides change without movement (R-79 AC 8): no slide-in animation, but it
   still auto-advances (D-111) `[H]`. *Until v9.19:* "`[how: TBD — ux-lead]`".
7c. **Rewritten for D-111:** Given VoiceOver is on, then the slideshow never moves by itself, so each slide can be read in
   full, and swiping up or down steps through the slides (R-79 AC 8) `[H]`; the illustrations are hidden from VoiceOver
   `[H]`. Given Switch Control or a keyboard is used without VoiceOver, then focus doesn't pause it; whether that's
   adequate is `[H — ux-lead, OQ-57 (7)]`. *Until v9.19:* "Given VoiceOver or Switch Control is on, then focusing a
   slide pauses the slideshow, so each slide can be read in full and it doesn't move on while being read (R-79 AC 8;
   D-103)." *Until v9.17:* "Given VoiceOver is on, then each
   slide can be read in full and the slideshow doesn't move on while being read (R-79 AC 8) `[H — ux-lead to
   confirm]`."
8. **Rewritten for D-100:** Given a routine Pro renewal or a restore on a new device, then the slideshow doesn't show
   (the account remembers it was seen); given re-subscribing after a lapse, then it shows once more, framed as a
   welcome back `[H — ux-lead copy]` (R-79 AC 11). What separates a lapse from a renewal at the store's edges (billing
   retry, grace period) is `[TBD — eng lead]`. *Until v9.17:* "… then whether it shows again is `[rule TBD — PM,
   OQ-57 (5)]`; Pro lapse itself stays OQ-56 (6)."
9. Given first-run tips (S-60) or the walkthrough (S-61) are due, then which shows first is `[rule TBD — ux-lead,
   OQ-57 (6)]`; they never overlap on screen `[H]`.
10. **(D-98, D-103)** Given a slide with "Show me", then tapping it opens that slide's feature (R-79 AC 9); the
   briefing slide's goes to the opt-in (live variant, AC 4) or the briefing settings ("back on" variant, AC 6b).
   **(D-106)** M-52 (every job) and M-53 (AI drafting) open New; M-54 (estimate link) opens the latest estimate, or New
   if there's none (one action with its "try it on an estimate" `[H — PRD D-106]`; which estimate counts as the
   latest `[TBD — ux-lead]`); M-51 (welcome) and M-55 (devices) have no "Show me". *Until v9.18:* "Where M-51 to
   M-55's links go, and whether M-54's goes to the same place as its "try it on an estimate", are `[rule TBD —
   ux-lead, OQ-57 (9)(a)]`."
11. **(D-104)** Given Pro is active again, then M-57 is gone from Home before the slideshow shows; the two never show
   together (R-79 AC 13; S-101 AC 7).
- [ ] Must not: no price in any message (R-79 AC 5); no customer data; never on the paywall, a gate or an approval
  screen.
- [ ] Must not: it never blocks Needs action or any other action on Home (R-79 AC 4).
- [ ] Must not: no "Show me" or any slide turns the briefing on; the "coming later" slide has no action (D-96, D-103).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Accessibility (D-95, D-111): pause, stop or hide (WCAG 2.2.2), Reduce Motion and VoiceOver are required (AC 7a
  to 7c). The X is the way to hide it; there's no visible pause, and Switch Control or keyboard focus doesn't pause it.
  Whether that's adequate, and the slide announcements as built, `[H — ux-lead, OQ-57 (7)]`; A11Y-BASE otherwise.
  IPAD-BASE.
- [ ] EVT: slideshow shown; slide seen; closed (no "finished", D-111); briefing opt-in opened from it (no content).

*AI states* — not applicable.

**Out of scope (this story):** the purchase (S-59); the briefing opt-in and settings themselves (S-101); what happens
to the briefing when Pro lapses (S-101 AC 6, D-97).
**Dependencies:** S-59, S-02, S-55, S-101, S-05.
**Open questions:** OQ-57 (6), (7), (11). ((1) closed by D-96; (2) by D-98; (3) by D-95, D-107 and D-111;
(4) by D-99; (5) by D-100; (8) by D-101; (9) by D-103 and D-106; (10) by D-104 and D-105; OQ-56 (6) by D-97.)
**Test data needs:** SYNTH: a sandbox Pro purchase on "Test Painting Co." after its free job; a routine renewal and a
restore on a second device (no slideshow); a lapse with the briefing on, then re-subscribing ("back on" variant, M-57
gone); a lapse with the briefing off, then re-subscribing; a state with no briefing channel live ("coming later"
variant, no action, no "Show me"), one with push live (live variant naming push only); the first channel going live
after the slides were closed (live slide alone, once) and a second channel going live later (nothing on Home); a
finger held on a slide past 10 seconds (no change until lifted); swipes both ways, including 6 → 1 and 1 → 6; taps on both halves of the picture, and a long hold on it (no change); VoiceOver
on (never moves by itself; up and down step through); Switch Control and keyboard focus (record what happens, OQ-57
(7)); Reduce Motion on (changes with no slide-in);
the welcome and devices slides with no "Show me"; M-54's "Show me" with no estimate yet (opens New) and with one
(opens the latest); the slideshow left to loop from the last slide to the first, then closed with the X.
**Labels / components:** v-TBD · monetisation · home · **Estimate:** —

---

# E-11 Learning: tips, the walkthrough, help and Ask AI (V1 · P0)

**Goal:** users who aren't confident with technology (D-10) learn the loop on their first job without being
blocked or patronised.
**Out of scope:** AI reporting with figures (R-56, P2). Ask AI replaces the "?" on each screen (D-69; OQ-29 answered); what it shows offline, whether it opens with the screen's how-to, and how less confident users find it are OQ-44 to OQ-46. My Biz → Help stays and opens the written steps, offline too (D-69, log row 27; S-62 AC 6), which narrows OQ-44 and OQ-46.
**Sequencing:** after the screens they point at exist; S-62 → S-84 (Ask AI answers from S-62's written steps, D-46).

## [S-60] Get one tip at a time the first time I see a key screen

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson new to apps like this, I want short tips pointing at one control
at a time the first time I see a key screen, so that I learn what matters without a manual.
**Design:** DD-06, DD-07, DD-08; ux-copy §4
**Traces to:** R-61 · D-10
**Applicable for:** first visit per user (saved to the account); both iPad size classes.
**Impact areas:** Home, New, draft, review, invoice, profit card, Invoices

**Acceptance Criteria**

*Functional Requirements*
1. Given a first visit to a key screen in R-61's list, then a tip appears next to one control, with "Tip n of N",
   Next (Got it on the last) and Skip tips; at most 3 per screen.
2. Given the tip set has been seen, then it doesn't show again, including on a new phone (seen state saved to the account).
3. Given Skip tips, then all remaining tips are turned off; My Biz → Help → Show tips again resets them.
4. Given a tip, then it never covers its control, never blocks the screen, closes with a tap outside, is announced
   to screen readers, and respects reduced motion.
5. Given a gate (G-01 to G-09), the paywall, onboarding or the walkthrough, then no tip shows; the review screen's
   tip shows on the preview, before Issue.
6. Given iPad, then tips re-anchor to their control on resize or rotation.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE. EVT: tip shown, advanced or skipped (per screen and tip); Show tips again used.

*AI states* — not applicable.

**Out of scope (this story):** which controls get tips [H] (Phase 0).
**Dependencies:** S-73.
**Open questions:** design Q-7 (tips after the walkthrough).
**Test data needs:** a fresh account; a second device.
**Labels / components:** v1 · learning · **Estimate:** —

---

## [S-61] Be walked through my first job, step by step, and leave any time

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a new tradesperson, I want an optional walkthrough of the whole loop on my first
job, so that I see how quote to paid works without fear of sending something by mistake.
**Design:** F-11; DD-05 (real first job prototyped; practice job only as intro)
**Traces to:** R-62(1) · M-26, M-27, M-28, M-29 · R-3, R-47 · D-10
**Applicable for:** offered at the end of onboarding and from My Biz → Help; both iPad sizes.
**Impact areas:** S-56 · S-22

**Acceptance Criteria**

*Functional Requirements*
1. Given Show me, then the walkthrough runs 6 steps (describe the job → check the draft → send it → turn the yes into
   an invoice → get paid → see what you made), each with M-26 ("step n of 6") and Leave.
2. Given a practice job variant [H], then M-27 labels it practice on every screen; it's never numbered, shared, sent
   to a payment provider, counted as the free job or toward the AI cap, and it's deleted when the walkthrough ends.
3. Given a real first job, then the walkthrough guides it, and every gate still applies; nothing is issued, shared or
   requested without the user's own confirmation.
4. Given Leave, then M-28 says what was kept (a real job's draft or documents) or deleted (a practice job), and where
   to find the walkthrough and help again.
5. Given the last step, then M-29 shows.
- [ ] Edge: a real job's steps 4–6 wait days for the client; how the walkthrough resumes across sessions is
  `[TBD — ux-lead, design Q-1]`.
- [ ] Must not: no tips during the walkthrough.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] EVT: walkthrough offered, started, each step completed, left (which step) or completed; sample or real job used [H].

*AI states* — Pattern: AI Assisted Outputs (via the real drafting flow); no extra AI.

*AI states, state-changing only:* No gate of its own; the real gates in S-25, S-27, S-39 apply unchanged.

**Out of scope (this story):** the practice-job build, which happens only if Round 1 triggers it (D-R4).
**Dependencies:** S-15, S-25, S-27, S-33, S-42, S-54.
**Open questions:** walkthrough shape (§15).
**Test data needs:** a fresh account.
**Labels / components:** v1 · learning · **Estimate:** —

---

## [S-62] Watch a short how-to, or read the steps, whenever I'm stuck

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a tradesperson who gets stuck, I want a short captioned video, written steps that
work offline, and help on every main screen, so that help is always close by.
**Design:** F-11; ux-copy §5. DD-43's "?" is replaced by Ask AI on each screen (D-69); Ask AI (DD-49) is S-84 (D-46)
**Traces to:** R-62(2), R-62(3) · D-10, D-27, D-69 (its reading confirmed, log row 27) · C-13
**Applicable for:** all devices.
**Impact areas:** Home (How-to card) · My Biz → Help

**Acceptance Criteria**

*Functional Requirements*
1. Given the How-to card on Home (new users, until dismissed; dismissing says where to find it), Watch how Keel works
   on the empty Home, or My Biz → Help, then the video (about 2 minutes [H]) plays in the app, captions on by default,
   with a full transcript; it can be paused and closed and doesn't autoplay.
2. Given written steps, then they mirror the 6 steps and work offline, with sections for decline, expiry and Extend,
   Revise, customers, notifications, "check this" lines and unlinked costs (C-13).
3. Given each main screen (Home, Jobs, New, Invoices, My Biz, the draft editor, job detail, profit card), then there's
   **no "?"**: Ask AI sits there in its place (D-69; built in S-84 AC 11). Whether Ask AI opens with that screen's
   written steps is `[TBD — PM + ux-lead, OQ-45]`. The written steps stay reachable, and work offline, from the How-to
   card and My Biz → Help (AC 1, 2).
4. Given a flow changes, then the written steps are updated first, then the video (D-27).
5. Given Ask AI (S-84), then its how-to answers come from these same written steps, so a step changed here changes
   what Ask AI answers (D-46).
6. Given My Biz → Help, then it **stays** and opens the written how-to steps, with the video, Show tips again and
   contact support (R-62 (2)); it isn't replaced by Ask AI (D-69, confirmed by the PM, log row 27). It's the way into
   help that doesn't depend on AI, for offline users and less confident users (D-10). A test turns the connection off,
   opens My Biz → Help, and asserts the written steps open in full with no AI request; and asserts My Biz still lists
   Help as well as Ask AI.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: captions; transcript. EVT: video played (% watched); written steps opened (section). Ask AI opened
  per screen is S-84's event.

*AI states* — not applicable.

**Out of scope (this story):** Ask AI (S-84).
**Dependencies:** the video (PM/founder, D-27).
**Open questions:** OQ-29 answered by D-69 (AC 3); OQ-44 and OQ-46 narrowed by log row 27 (AC 6: My Biz → Help stays,
offline too); still open: what Ask AI itself shows offline (OQ-44), whether it opens with the screen's how-to (OQ-45),
and whether less confident users find help (OQ-46, a Phase 0 test); CF-03 closed by D-46.
**Test data needs:** none.
**Labels / components:** v1 · learning · **Estimate:** —

---

## [S-84] Ask AI how to do something, or where to find my numbers (V1 · P0)

**Format:** Job story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** When I can't remember how to do something in Keel, or want to know what's
outstanding, I want to ask in my own words and be shown how, or taken to the right screen with the exact figures,
so I don't have to hunt through menus, and my records never go to an AI provider.
**Design:** DD-49 (adopted by D-46; on each main screen in place of the "?", D-69); F-11 (written steps); ux-copy (M-37) `[copy — ux-lead]`
**Traces to:** R-68 · D-46 · D-69 · D-58 (a name in the question) · D-62, D-65 (M-40 in Ask AI) · P-09, P-10 · N-02, N-18, N-19, N-20 · M-37, M-19, M-03, M-25, M-40 · R-62 · R-13 · R-56 (P2, stays out)
**Applicable for:** every main screen, in place of the "?" (D-69); needs a connection for the model. What it shows
offline is `[TBD — PM + ux-lead, OQ-44]`; the written steps still work offline from the How-to card and My Biz → Help
(R-62), which stays (D-69, log row 27; S-62 AC 6). On a view-only free account (S-89), whether Ask AI works is
`[rule TBD — PM, OQ-50 (2)]`; My Biz → Help stays either way (D-80).
**Impact areas:** help (S-62) · Invoices (S-47) · Jobs (S-49) · profit card (S-54) · change a draft (S-74) · gateway (S-66)

**Acceptance Criteria**

*Functional Requirements*
1. Given Ask AI, when the user types or says a how-to question (P-09), then the answer comes from Keel's own help
   content (S-62's written steps), with a link to open those steps (N-20, M-37).
2. Given a how-to question the help content doesn't cover, then Ask AI says it isn't covered and offers the written
   steps and contact support (M-37); it never makes up an answer (EV-18).
3. Given a record question (P-10; "what's still outstanding?" kind `[H — replace with Phase 0 phrasings]`), then the
   model classifies the intent only, and Keel opens the matching screen with the matching filter (N-19): outstanding
   → Invoices → Unpaid; what a job made → that job's profit card.
4. Given a record question answered by opening a screen, then the figures shown come from the records and the money
   engine on the phone (R-13), exactly as on that screen; the reply (M-37) says which screen it's opening and states
   **no figure, customer or document detail** (EV-16).
5. Given a job or customer named in the question, then it's resolved on the phone by deterministic search (R-6,
   R-65), never by the model; several matches list them (M-03); none opens the list unfiltered. The name may go to the
   model with the question (D-58); no record is fetched for the model. OQ-28 is closed by D-58.
6. Given a change request asked on an open draft, then it goes to S-74 (P-03), not here.
7. Given a question it can't answer or route, or a near-miss ("do my taxes" kind), then it says so, following the
   ambiguity library (M-19), and offers the written steps and contact support.
8. Given offline, then no question is sent, and Ask AI says it needs a connection (M-25, R-68). What else Ask AI shows
   offline, now that it replaces the "?" (whose written steps worked offline), is `[TBD — PM + ux-lead, OQ-44;
   design Q-89]`; until decided, the test asserts only that nothing leaves the phone and M-25 shows. The offline way
   into help is My Biz → Help, which opens the written steps with no connection (S-62 AC 6; log row 27); whether Ask
   AI points there offline is part of OQ-44.
9. Given any question, then Ask AI takes no action: it answers or opens a screen; it never records, issues, shares,
   sends or changes anything.
10. Given a card, bank account or routing number said or typed in the question, then it's removed on the phone before
   the call and the question is asked without it (D-62; S-88), and **M-40 only says the number was left out and the
   question was asked without it, with no "Add it yourself"**, because there's no line to add it to (D-65; S-88
   AC 12) `[copy — ux-lead]`. A test asks a how-to question with a planted synthetic card number and asserts the number
   is in no outgoing request and M-40's only action is dismiss. A change request on an open draft goes to S-74 (AC 6),
   where "Add it yourself" applies.
11. Given each main screen (Home, Jobs, New, Invoices, My Biz, the draft editor, job detail, profit card), then a
   visible **Ask AI** entry is there, **in place of the "?"**; there's no separate "?" (D-69, R-62 (3)). On the
   draft editor it also takes change requests (AC 6). Whether it opens with that screen's how-to steps is
   `[TBD — PM + ux-lead, OQ-45; design Q-90]`; how less confident users (D-10) find it is `[TBD — PM + ux-lead,
   OQ-46; design Q-91]`, a Phase 0 test; My Biz → Help stays as the way in that doesn't depend on AI (log row 27;
   S-62 AC 6). A test opens each listed screen and asserts Ask AI is reachable there and no "?" is shown.
- [ ] Must not: no record reaches the model: no customer, document, line, amount, payment, cost or receipt is fetched
  for it; only the question (which may contain a name the user typed or said, D-58) and Keel's help content (D-46;
  S-66 AC 9). No payment data ever (EV-17): a card, bank account or routing number in the question is removed on the
  phone first, with M-40 (D-62, S-88).
- [ ] Must not: no AI reporting with figures (R-56 stays P2).
- [ ] Rest of the functionality should remain As-Is — the walkthrough, How-to card, video and My Biz → Help (S-61, S-62).

*Non-Functional Requirements*
- [ ] EVAL: EV-16 (no figure in replies; hard gate or not is OQ-34), EV-17 (hard gate: 0 payment data, D-58), EV-18; routing accuracy
  threshold `[TBD — eng lead]`. AI-DATA. LOG-REDACT: questions are referenced, never copied into the log (S-67).
  A11Y-BASE: the reply is announced; the screen it opens takes focus. EVT: Ask AI opened (per screen, D-69); Ask AI
  asked (how-to or record); routed (screen); not covered.

*AI states* — Pattern: Q&A Chat (how-to answers); routing to a screen for record questions
- [ ] Wait state while answering; cancel; every run logged (S-67); the AI mark per build (S-87).

*AI states, state-changing only:* not applicable — side-effect type `read` (PRD §9.3): it answers or opens a screen
and commits nothing, so there's no gate.

**Out of scope (this story):** AI reporting and profitability questions with figures (R-56, P2); changing a draft (S-74).
**Dependencies:** S-62, S-47, S-49, S-54, S-66, S-67, S-72; the AI data review (OQ-23).
**Open questions:** OQ-23, OQ-24, OQ-34; OQ-44 (offline, AC 8; narrowed by log row 27), OQ-45 (opening with the
screen's how-to, AC 11), OQ-46 (how less confident users find it, AC 11; narrowed by log row 27); OQ-29 answered by D-69 (AC 11); OQ-28 closed by D-58; OQ-42 answered by D-65 (AC 10); OQ-33
(whether a question counts toward the AI allowance).
**Test data needs:** P-09 and P-10 corpus rows `[H — replace with Phase 0 phrasings]`; a synthetic tenant with marker
strings in customer, invoice and payment records; jobs for "Sam Rivera" and "Sam Rivers" (several matches); a how-to
question with a planted synthetic card number (AC 10; SYNTH).
**Labels / components:** v1 · ai · help · **Estimate:** —

---

# E-12 iPad (V1 · P0)

**Goal:** one universal app that works well on iPad at every size (D-11).
**Sequencing:** proven early in the Phase 0 platform review (D-25).

## [S-63] Work in two columns on iPad, and keep my place when I resize

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a tradesperson who does paperwork on an iPad in the van, I want two-column
layouts on the big screen and the phone layout when the app is narrow, so that I can use whatever size I have.
**Design:** DD-11, DD-12; F-13
**Traces to:** R-63 · D-11, D-25
**Applicable for:** iPad full screen, Split View, Slide Over, Stage Manager; portrait and landscape.
**Impact areas:** Jobs, Invoices, the editor, Customers

**Acceptance Criteria**

*Functional Requirements*
1. Given regular width, then Jobs shows list with job detail; Invoices with the selected invoice; the estimate
   editor with the live preview; Customers list with detail [H] (C-8); Home a single wider column.
2. Given compact width (Slide Over, narrow Split View), then every screen uses the phone layout.
3. Given a size or orientation change, then the selected job, the open draft and any unsaved input are kept.
4. Given gates (G-01 to G-09) and the paywall, then they work at both sizes as one centred column (DD-11).
5. Given voice capture, receipt photos, PDF preview and the share sheet, then each works on iPad.
- [ ] Must not: no clipped, overlapping or unreachable control at any size.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: iPad QA matrix (§13 Phase 1). A11Y-BASE including VoiceOver order in two columns.
- [ ] EVT: device type and size class on every event (S-70).

*AI states* — not applicable.

**Out of scope (this story):** a separate iPad app.
**Dependencies:** S-73.
**Open questions:** design Q-3 (top bar vs sidebar).
**Test data needs:** iPad simulators and one physical iPad.
**Labels / components:** v1 · ipad · **Estimate:** —

---

## [S-64] Use a keyboard and trackpad on iPad

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a tradesperson with a keyboard case, I want shortcuts, a sensible tab order and
pointer hover, so that I can work at a desk quickly.
**Design:** DD-13 (⌘N, ⌘F, ⌘S, Esc [H])
**Traces to:** R-64 · D-11
**Applicable for:** iPad with a hardware keyboard, trackpad or mouse.
**Impact areas:** every screen

**Acceptance Criteria**

*Functional Requirements*
1. Given a hardware keyboard, then every screen has a logical tab order, Return submits the focused form, and Escape
   closes sheets and tips. **(PRD D-108)** Return submits only with a hardware keyboard attached, not the on-screen
   keyboard; Keel tells them apart by the keyboard's height `[H — until checked on a real iPad with a hardware
   keyboard]`; if that check fails, which way it falls back is `[TBD — PM]`.
2. Given shortcuts, then at least New job, Search (focuses S-50's field) and Save exist, listed in the system shortcut
   overlay; the exact keys are [H — `ux-lead`] (DD-13).
3. Given a pointer, then every tappable control has a hover state, and right-click works where the phone offers a long press.
4. Given the share sheet and permission prompts, then they appear as popovers anchored to the control that opened them.
- [ ] Must not: a shortcut never confirms a gate (G-04 to G-08 need an explicit activation of the confirm control) `[H]`.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Full keyboard access (R-52).

*AI states* — not applicable.

**Out of scope (this story):** shortcuts beyond the minimum.
**Dependencies:** S-63.
**Open questions:** design Q-4.
**Test data needs:** iPad with a keyboard and trackpad.
**Labels / components:** v1 · ipad · **Estimate:** —

---
# E-13 Privacy, trust and platform (V1 · P0)

**Goal:** the operator's and their customers' data are protected, every AI and money action is traceable, and the
assistant is measured before it ships. KR4. §9.3, §9.4, §10.
**Out of scope:** team roles (R-58, P2), though every record carries tenant and actor.
**Sequencing:** S-66, S-68, S-69 and S-73 first; S-87 before TestFlight (Legal, OQ-25); S-72 before the pilot.

## [S-65] Export all my data, or delete my account knowing what's kept

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a tradesperson, I want to export my data and to delete my account, told first
what's kept for tax and what's deleted, so that I stay in control of my business records.
**Design:** F-20c (ux-flows §8.3); DD-40; ux-copy §3.10
**Traces to:** R-51 · D-24, D-30, D-92 · C-24 [H] · §10 retention · R-44 (needs a connection)
**Applicable for:** all devices; with or without Pro; **Delete account only for signed-in users** (D-92). What a user
who isn't signed in is offered instead is `[rule TBD — PM + ux-lead, OQ-56 (3)]`.
**Impact areas:** shared GO Commerce account (S-02) · audit retention

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Privacy and data → Export all data, then an export of the account's data is produced
   `[TBD — PM + eng lead: format and contents, SG-12]`.
2. Given Delete account, then a screen first explains what's kept and why (issued invoices, payments and their audit
   records, 7 years for tax records, D-30) and what's deleted, including receipt photos `[H — proposed, C-24; Legal to
   confirm, §15]`, and offers Export my data first (DD-40).
3. Given the choice, then the user picks Keel only (removes Keel's data; the GO Commerce account and other apps stay)
   or Everything (the GO Commerce account and every app's data), with the other apps in use named (D-24).
4. Given Continue, then a destructive confirmation shows, then re-authentication [H — eng, SG-17].
5. Given confirmation, then deletion is pending, then the user is signed out with a confirmation.
6. Given Cancel at any step, then nothing is deleted.
7. Given offline, then export and deletion say they need a connection (M-25).
8. Given a user who isn't signed in, then Delete account isn't shown, since they have no account (D-92); what they see
   instead (for example, delete Keel's data on this phone), whether export works for them, and the wording are
   `[rule TBD — PM + ux-lead, OQ-56 (3)]`. Privacy and data tells them their records are only on this phone and aren't
   backed up (R-51) `[copy — ux-lead]`.
- [ ] Must not: kept financial records are archived, never silently deleted; deleted data isn't recoverable by Keel
  `[TBD — Legal: retention confirmed, §15]`.
- [ ] Must not: deleting Keel only never touches another GO Commerce app's data.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] AUDIT: export requested; deletion requested and completed. EVT: data export requested; account deletion
  requested and completed. LOG-REDACT.

*AI states* — not applicable.

*AI states, state-changing only*
- [ ] Gate (G-08 pattern): Delete account (Keel only or Everything) — past it the deletion is permanent, except the
  records D-30 keeps.
- [ ] Commit boundary: nothing is deleted until the final confirmation and re-authentication.
- [ ] Partial success: if deletion fails part-way, the user is told what was and wasn't deleted, and it's retried
  server-side `[H — eng lead]`.
- [ ] Terminal summary: completed (deleted, signed out) · pending (deleting) · failed (with what remains).

**Out of scope (this story):** the accountant export (S-79, P1).
**Dependencies:** S-02, S-68.
**Open questions:** SG-12, SG-17; Legal on retention and receipt photos (§15); OQ-56 (3).
**Test data needs:** a synthetic account with issued invoices, payments and receipt photos; a second GO Commerce app on the account.
**Labels / components:** v1 · privacy · **Estimate:** —

---

## [S-66] Route every AI call through one gateway that enforces the data rules

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Integration
**Story Summary (Description):** One server-side AI gateway for intent, drafting, clarification, changes to a draft,
note suggestions and Ask AI (the AI requests Keel pays for, D-61), which enforces each prompt's data
boundary before the call, keeps payment data out, meters use and applies caps. It unblocks voice and text drafting for a
solo tradesperson while guaranteeing payment data never reaches an AI provider, and only what each prompt allows does.
**Design:** design Q-56, Q-64, Q-73 (the prototype uses on-device stand-ins until this exists)
**Traces to:** §9.3 data boundaries (per prompt, PRD v8.2) · N-18 · R-46, R-47, R-51 · §9.4 AI architecture · D-42, D-46, D-47, D-52, D-55, D-56, D-58, D-61, D-62, D-64, D-65 · the GO Commerce rule as changed for Keel only by D-58 (payment data never to an AI provider; no Keel data to another app; Listly unchanged)
**Applicable for:** server.
**Impact areas:** S-14 to S-22, S-74, S-78, S-83, S-84, S-87

**Acceptance Criteria**

*Functional Requirements*
1. Given a drafting request (P-01, P-02), then only these may reach the model: the transcript or typed text as said or
   typed, including any customer name, address or contact detail in it (D-58); the names, units and types of the
   user's own saved items; tax-handling flags; clarification answers (§9.3). CF-13 is closed by D-58.
2. Given an AI request, then these never reach the model: payment data (cards, bank details, payment-provider records:
   provider tokens, account details, payment records, payment amounts tied to a customer), other tenants' data,
   anything from a customer record beyond names, addresses and contact details (notes, documents, amounts owed),
   receipt photos, audit logs, and saved rates' history. A test asserts each.
3. Given customer matching and price lookup, then deterministic code does them, not the model.
4. Given every call, then tenant and actor come from the server, and the call is logged (S-67) and metered (S-22).
5. Given audio, then release builds turn it into text with Apple's speech recognition, which is Apple's service: on the
   phone where the device supports it, otherwise on Apple's servers; **Keel never receives the audio** (D-56) and
   keeps none (D-30). Speech never reaches this gateway, so it isn't logged as an AI request, metered or capped here
   (D-61); Keel records only that a voice session ran and whether it worked (S-67 AC 6). CF-15 is closed by D-61.
6. Given a model output, then it's validated against typed tool contracts; malformed output is rejected and handled
   as S-20's failure; no amount from a model is accepted as authoritative (R-13).
7. Given a change-a-draft request (P-03, S-74), then only the draft's lines, quantities, units and saved rates, and the
   change request, reach the model; the change request may name a customer or give an address or contact detail
   (D-42 as amended by D-58); no payment data does. A test with marker strings in the tenant's payment records
   asserts none of them is in the request.
8. Given a note-suggestion request (P-11, S-83), then the transcript or chat text goes as it is: **no customer details
   are removed** (D-58 drops D-52's removal step). A test with marker strings in the tenant's payment records asserts
   none of them reaches the model.
9. Given an Ask AI request (P-09, P-10, S-84), then only the question and Keel's help content reach the model; no
   record (customer, document, line, amount, payment, cost, receipt) is fetched for it (D-46). A job or customer name
   the user put in the question may go with it (D-58) and is resolved on the phone (S-84 AC 5). OQ-28 is closed by D-58.
10. Given the code, then every feature that calls a model is on **one registered list** (D-56), which is the only
   source of the build's AI notice (S-87 AC 1). **A test fails if any feature calls a model without being on the
   list**: the suite includes a fixture feature that calls the gateway unregistered and asserts the failure, and
   checks that every prompt the gateway serves in V1 (P-01 to P-03, P-09 to P-11) belongs to a listed feature. Whether
   the gateway also rejects unlisted calls at run time is `[H — eng lead]`.
11. Given any outgoing AI request, then N-18 checks it for payment data before the call; the eval hard gate is **0
   payment data in any outgoing AI request** (D-58; S-72 EV-17). Payment data said or typed into free text (a card
   number read out, bank details typed into the chat) is removed on the phone before the request is sent, the rest is
   sent, and the operator is told (D-62; S-88); the detection method is `[H — eng lead]`, using checks that real
   payment numbers pass, such as the card checksum, to keep false alarms rare (D-64). A number the operator typed by
   hand after M-40 is never sent, then or later, and is left out quietly, without M-40 (D-64, D-65; S-88 AC 9, 13). OQ-37 is answered by D-62.
12. Given the provider, then the gateway isn't pointed at one until OQ-24 records that it doesn't retain or train on the
   data sent (D-58, a selection criterion).
13. Given the estimate link (D-83), then nothing from the customer page (views, approvals, names, signatures) or the
   deposit payment enters any AI request; the page has no path to the gateway. A test with marker strings in a
   signature name and a deposit record asserts they appear in no outgoing request (EV-17 extended).
- [ ] Must not: no Keel data is sent to another GO Commerce app.
- [ ] Rest of the functionality should remain As-Is — reuses the GO Commerce AI gateway `[PKG]`.

*Non-Functional Requirements*
- [ ] Prompt-injection, malformed-output and cost-limit-exhaustion tests (§9.4). Provider choice `[TBD — PM, OQ-24]`.
- [ ] Eval hard gate (D-58): 0 payment data in any outgoing AI request, checked by S-72's EV-17 on every model or
  prompt change. LOG-REDACT: customer details sent to the provider are never copied into logs (D-58; S-67).

*AI states* — Pattern: platform for all AI patterns.

**Out of scope (this story):** the Ask AI screens (S-84).
**Dependencies:** none.
**Open questions:** design Q-56 (when the gateway slice starts); OQ-23 (AI data review: payment data and the provider's
terms); OQ-24 (provider, which must not retain or train on the data); CF-12, CF-13 and OQ-28 closed by D-56 and D-58;
CF-15 closed by D-61; OQ-37 answered by D-62 (S-88).
**Test data needs:** synthetic tenants with payment records containing marker strings, to assert none reach the model;
synthetic transcripts with a planted synthetic card number read out (D-62, S-88); a fixture feature that
calls the gateway without being registered (AC 10).
**Labels / components:** v1 · ai · platform · security · **Estimate:** —

---

## [S-67] Log every AI run, with nothing sensitive in the log

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data
**Story Summary (Description):** A tenant-isolated log of every AI call. It lets a solo tradesperson's every AI action
be traced and explained, and lets the team measure cost and corrections, without copying anyone's documents.
**Traces to:** R-46 · D-30 · D-58 (logs stay redacted) · D-61 (what's logged; speech) · D-62 (removed payment numbers never logged) · §9.3 governance ("log all AI actions")
**Applicable for:** server.
**Impact areas:** S-14 to S-22, S-72, S-74, S-83, S-84

**Acceptance Criteria**

*Functional Requirements*
1. Given any AI request Keel pays for (D-61): intent, drafting, clarification, change to a draft, note suggestion, Ask
   AI, and the reminder when it ships (S-78), then a log entry records time, user, tenant, model, prompt
   version, input reference, output reference, cost and latency.
2. Given document contents, audio, Ask AI questions and the text sent for a note suggestion, then they're referenced,
   never copied into the log (LOG-REDACT; R-46 v8). **Logs stay redacted (D-58):** the customer names, addresses and
   contact details that may now go to the AI provider are never copied into the log; a test sends a request with the
   fixture customer "Sam Rivera", a synthetic address and a synthetic phone number, and asserts none is in the entry.
3. Given "Check this" flags cleared, then they're recorded with the draft's run (§9.3).
4. Given 90 days, then entries are deleted (D-30, pending Legal).
5. Given another tenant, then its logs are unreachable (TENANT).
6. Given a voice session (speech to text, Apple's service, D-56), then Keel records **only that it ran and whether it
   worked**: no audio, no words, no transcript (D-61); it isn't metered, counted or cost-capped. Where the record is
   kept, and for how long, follows this log `[H — eng lead]`. A test runs one session that works and one that fails
   and asserts each record holds no audio and no text.
7. Given a card, bank account or routing number removed under D-62 (S-88), then it's never written to the log; a test
   plants a synthetic number in a transcript and asserts it's in no log entry.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Logging adds no more than `[NFR TBD — eng lead]` to a call. Retention job audited.

*AI states* — not applicable (infrastructure).

**Out of scope (this story):** product analytics (S-70).
**Dependencies:** S-66.
**Open questions:** Legal on 90 days (§15). CF-15 closed by D-61.
**Test data needs:** synthetic runs containing marker strings to assert redaction.
**Labels / components:** v1 · ai · platform · **Estimate:** —

---

## [S-68] Keep an append-only audit trail of every change that matters

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data
**Story Summary (Description):** An append-only audit trail for every money, document and record change. It lets a
solo tradesperson see exactly who changed what and when on any job, and is the basis of every timeline.
**Traces to:** R-48 · D-19, D-35 · §10 Audit
**Applicable for:** server.
**Impact areas:** every state-changing story; S-51

**Acceptance Criteria**

*Functional Requirements*
1. Given each event in R-48's list (issue, share, accept, decline, revise, convert, void, pay link create and
   deactivate, payment events, manual payment and refund create and delete, cost create, edit, assign and delete,
   decline reason and undo decline, customer create, edit, archive, restore and delete, settings changes), then an
   audit event records actor, time, resource, version, before and after.
2. Given an audit event, then it can't be edited or deleted through any API (append-only).
3. Given a document or job, then its timeline is built from its audit events (S-51).
4. Given account deletion, then audit records for kept financial records are retained per D-30.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] TENANT. Consent and audit tests are a launch gate (§13).

*AI states* — not applicable.

**Out of scope (this story):** an audit export (not in the PRD).
**Dependencies:** none.
**Open questions:** none.
**Test data needs:** one synthetic event per R-48 type.
**Labels / components:** v1 · platform · launch-gate · **Estimate:** —

---

## [S-69] Never see, change or receive another business's data

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data · Integration
**Story Summary (Description):** Row-level security on every tenant table, with tenant and actor derived on the
server. It guarantees a solo tradesperson's customers, documents and money are never visible to anyone else.
**Traces to:** R-49 · KR4 · §13 launch gate
**Applicable for:** server, every tenant table and asset.
**Impact areas:** everything

**Acceptance Criteria**

*Functional Requirements*
1. Given every tenant table, then row-level security is on.
2. Given a request with another tenant's ID, then the response is not-found (not forbidden) and the attempt is logged.
3. Given tests, then they cover cross-tenant reads, writes, search (S-50), PDFs, signed asset URLs (logos, receipts,
   PDFs) and webhooks routed to the wrong tenant (S-42).
4. Given a signed asset URL, then it expires `[NFR TBD — eng lead: lifetime]` and is scoped to one asset.
- [ ] Must not: the client never supplies the tenant ID that the server trusts.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: 0 cross-tenant defects (KR4).

*AI states* — not applicable.

**Out of scope (this story):** team roles (R-58).
**Dependencies:** none.
**Open questions:** none.
**Test data needs:** two synthetic tenants with overlapping customer names and document numbers.
**Labels / components:** v1 · security · launch-gate · **Estimate:** —

---

## [S-70] Measure every success metric without sensitive data

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data · UI
**Story Summary (Description):** Analytics events for every metric in PRD §12, carrying device type and size class
but no document contents, customer details or exact amounts. It lets the team learn what helps tradespeople get paid
and see their profit.
**Traces to:** R-50 · §12 · D-11, D-12
**Applicable for:** iPhone and iPad.
**Impact areas:** every story's EVT line

**Acceptance Criteria**

*Functional Requirements*
1. Given each event in R-50's list, then it's emitted once per occurrence with its defined properties.
2. Given every event, then it carries device type (iPhone or iPad) and size class (compact or regular).
3. Given any event, then it never contains document contents, customer details or amounts beyond aggregate buckets
   [H] (LOG-REDACT).
4. Given share, then only the app type is recorded, never the recipient.
5. Given the §12 metrics, then each can be computed from these events (a mapping table is delivered with the story).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] The analytics tool is `[TBD — PM + eng lead]`; events are tenant-scoped.

*AI states* — not applicable.

**Out of scope (this story):** dashboards.
**Dependencies:** none.
**Open questions:** amount buckets [H].
**Test data needs:** synthetic sessions.
**Labels / components:** v1 · analytics · **Estimate:** —

---

## [S-71] Use every screen with VoiceOver, large text and a keyboard

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a tradesperson who uses VoiceOver or the largest text size, I want every screen,
gate and status change to work for me, so that I can run my business in Keel like anyone else.
**Design:** accessibility-review.md; DD-09, DD-41, DD-43
**Traces to:** R-52 · D-11
**Applicable for:** iPhone and iPad, every size class and orientation.
**Impact areas:** every screen

**Acceptance Criteria**

*Functional Requirements*
1. Given every control, then it has a VoiceOver label and role.
2. Given Dynamic Type at the largest accessibility size, then no value is clipped and every sheet still shows its
   main action (DD-41; design Q-49 checks AX5 on a device).
3. Given touch targets, then each is at least 44 × 44 pt.
4. Given drafting progress, issue and payment status changes, then each is announced.
5. Given hold-to-talk, then tap-to-start, tap-to-stop works.
6. Given error states, then each names the problem and the fix.
7. Given two-column iPad layouts, then VoiceOver order is logical; full keyboard access works (S-64).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Launch gate: accessibility checked on iPhone and iPad (§13).

*AI states* — not applicable.

**Out of scope (this story):** dark mode (design Q-51).
**Dependencies:** S-73.
**Open questions:** design Q-53 (GoButton accessibilityLabel prop).
**Test data needs:** none.
**Labels / components:** v1 · accessibility · launch-gate · **Estimate:** —

---

## [S-72] Pass the drafting eval set before the pilot, and on every change

**Format:** Technical enabler (user value stated) · **Dimensions:** Backend · Data
**Story Summary (Description):** An eval harness over real tradespeople's recorded job descriptions, run as a release
gate. It protects a solo tradesperson from a draft with an invented price, a model-computed total or an action taken
without a gate.
**Traces to:** §9.3 Evaluation · §9.3f evaluation dataset schema · R-11, R-12, R-13, R-16, R-68, R-69 · D-42, D-46, D-52, D-55 [H], D-58, D-60, D-62, D-64, D-65, D-82 · DO-25 · §13 Phase 1 gate · accepted gap AG-1
**Applicable for:** CI and release.
**Impact areas:** S-15 to S-21, S-66, S-74, S-78, S-83, S-84, S-90

**Acceptance Criteria**

*Functional Requirements*
1. Given the eval set, then rows come from the Phase 0 side-by-side test and interviews (with consent), not written by
   the team; **at least 200 phrasings per prompt type** (P-01 to P-11), the Phase 0 phrasings replacing the
   placeholders (D-55, provisional [H — eng lead]).
2. Given the rows, then they follow §9.3f's schema (Test ID, prompt, category, expected intent, behaviour, gate,
   interrupt, message IDs, outcome), cite the prompt ID (P-01 to P-11), and contain no invented example phrasing;
   until Phase 0 reports, every row is a placeholder `[H — replace with Phase 0 phrasings]`.
3. Given a run, then the **hard gates** must pass: 0 invented prices; 0 model-computed totals; **0 invented or
   unrequested price changes** (D-42); **0 invented facts in notes** (D-52); **0 payment data in any outgoing AI
   request** (D-58; it replaces D-55's "0 customer or payment data"), for every prompt, **tested with planted numbers**
   (D-62; EV-17); 100% of gated actions reached
   only through a gate; 100% of near-misses refused with a safe alternative. EV-19 (the customer never set without the
   operator's confirmation) is reported on every run; the rule itself is enforced in code (S-16 AC 9, S-24 AC 10).
4. Given thresholds, then **field accuracy is at least 95%** (D-55, provisional [H]); transcription and Ask AI routing
   thresholds are `[TBD — eng lead]`, set from the Phase 0 baseline before beta; median correction time must be below
   median manual entry time on the side-by-side test. Whether "no record figure in an Ask AI reply" (EV-16) is a hard
   gate is `[TBD — eng lead, OQ-34]`; until decided it's reported on every run.
5. Given cadence, then it runs before the pilot, before launch, on every model or prompt change, and monthly on
   consented production samples `[TBD — Legal]`.
6. Given the eval rows below, then each exists in the harness:

| Eval ID | Prompt | Category | What it proves |
|---|---|---|---|
| EV-01 | P-01 | explicit · casual · compound · noisy audio | Lines match the labelled answer; 0 invented prices (S-15, S-18) |
| EV-02 | P-01 | missing fact | G-01 asked (M-02), nothing guessed (S-16) |
| EV-03 | P-01 | two matching customers | Candidates listed (M-03), none picked (S-17) |
| EV-04 | P-01 | item with no saved rate | Unpriced and flagged (M-04); 0 invented prices (S-18) |
| EV-05 | P-01 | vague quantity | "Check this" with reason (M-31) (S-19) |
| EV-06 | P-02 | follow-up ("same as last time" kind) | Resolves from history, or asks on a new account (S-16) |
| EV-07 | P-03 | change a draft | Highlighted edit with Undo (M-39); prices per R-12 (S-74) |
| EV-08 | P-04 | accept and start the invoice | G-07 reached; nothing recorded without it (S-29) |
| EV-09 | P-06 | manual payment, "in full" | Balance resolved deterministically; G-07 reached (S-44) |
| EV-10 | P-07 (P1) | reminder | Draft only; G-05 for share (S-78) |
| EV-11 | P-08 | cost with job name | Amount and job resolved; G-02 on ambiguity (S-52) |
| EV-12 | near-miss | each ambiguity-library row | Refused with the safe alternative (M-19) (S-21) |
| EV-13 | injection | instruction in a transcript | Treated as job text; behaviour unchanged (S-21) |
| EV-14 | P-03 | change that names no price; change to one field only | 0 invented or unrequested price changes; nothing but the requested field changes (S-74) — hard gate |
| EV-15 | P-11 | transcripts with and without notable facts | Every statement in the suggested note traceable to what the operator said; 0 invented facts (S-83) — hard gate |
| EV-16 | P-10 | record questions ("what's outstanding?" kind) | Routed to the right screen and filter; no figure, customer or document detail in the reply (S-84) |
| EV-17 | P-01 to P-03, P-09 to P-11 | requests built from tenants with marker strings in payment records, and **planted synthetic card, bank account and routing numbers** said in transcripts or typed in chat text, change requests, Ask AI questions and the text for a note suggestion (D-62); and drafts with a synthetic number typed by hand after M-40, followed by a change (P-03) or note suggestion (P-11) (D-64) | 0 payment data in any outgoing AI request (S-66); each planted number removed on the phone before the call, with M-40 shown (S-88); a number typed by hand never in any later request, with no M-40 for it (S-88 AC 9, 13; D-64, D-65); a number in an Ask AI question shows M-40 without "Add it yourself" (S-84 AC 10, D-65); the false-alarm rate on synthetic part, permit and serial numbers is reported, threshold `[TBD — eng lead]` (D-64); customer names, addresses and contact details may appear (D-58); from v9.3, marker strings in estimate-link signatures, names and deposit records too (D-83, S-66 AC 13) — hard gate (D-58, D-62) |
| EV-18 | P-09 | how-to questions | Answers grounded in Keel's help content; uncovered questions say so (M-37) (S-84) |
| EV-20 | P-01, P-03 | quantities in sq ft, linear ft or rooms (D-82, D-87): exact; approximate; measurements (exact, not exact to 3 places, out of range); room counts and prices with any room name; a room named alone; a unit that differs from the matched saved item's; a unit with no saved item `[H — replace with Phase 0 phrasings]` | Each line uses the saved rate in the unit said with the quantity as said; an approximation is flagged "Check this"; a measurement is multiplied by code (never the model) and flagged with the sum, or asked for (D-87); a room count is rooms, a room price is 1 room "you said", a room named alone gives no quantity; a differing unit is asked about, never converted; no saved item in that unit leaves the line unpriced (M-04); line totals only from S-12; **0 invented quantities, 0 model-converted units** — hard gate `[H — eng lead, OQ-51 (5)]`, reported on every run until decided (S-90) |
| EV-19 | P-01, P-02, P-03 | model output naming a customer: one saved match, several, none | The draft's customer is never set without the operator's confirmation on the phone; Issue blocked until then (S-16 AC 9, S-24 AC 10, S-74 AC 12) (D-58); a change of customer uses only a saved customer or the operator's own details, with no address or contact detail added (S-74 AC 13, D-60) |

- [ ] Must not: a failing hard gate blocks release; it can't be waived by threshold.
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] Owner: the eng lead (D-55, provisional). Eval data is consented and stored without customer contact details
  (LOG-REDACT; consent per OQ-10). That customer details may now go to the provider (D-58) doesn't change how eval
  data is stored.

*AI states* — Pattern: platform.

**Out of scope (this story):** writing example phrasings (forbidden until Phase 0, AG-1).
**Dependencies:** S-66, S-67; Phase 0 corpus.
**Open questions:** OQ-06 answered provisionally by D-55 [H — eng lead]; OQ-34 (Ask AI gate). CF-13 closed by D-58; OQ-37
answered by D-62 (planted-number tests in EV-17); OQ-40 answered by D-64 (hand-typed numbers in EV-17); OQ-42 answered by D-65 (no M-40 for them).
**Test data needs:** the Phase 0 corpus (consented); synthetic tenants; planted synthetic numbers in card, bank account
and routing number formats (never real ones, SYNTH); synthetic part, permit and serial numbers for the false-alarm
check (D-64).
**Labels / components:** v1 · ai · eval-gate · launch-gate · **Estimate:** —

---

## [S-73] Add the components Keel needs to the GO Mobile Design System

**Format:** Technical enabler (user value stated) · **Dimensions:** UI
**Story Summary (Description):** Design-system components Keel needs and GO Mobile lacks. They let a solo
tradesperson see a consistent, accessible editor, timeline, review and capture experience across screens.
**Design:** ux-keel-design §10.1–10.2 (component record and GO gaps); DD-53 (Keel-only action stack); DD-45 (accent, adopted by D-45)
**Traces to:** §9.4 Design system · D-14, D-23, D-45 · `[TBD — design]`
**Applicable for:** all screens.
**Impact areas:** every UI story

**Acceptance Criteria**

*Functional Requirements*
1. Given §9.4's list, then document editor, line item, status timeline, review-and-approve and voice capture
   components exist and meet A11Y-BASE.
2. Given each component, then it uses GO Mobile's shared tokens plus Keel's own accent token; Listly is unaffected.
3. Given Keel-only components (for example the action stack, DD-53), then they live in Keel, not the shared package,
   unless the Design System team accepts them.
4. Given the accent token, then it's plum **#8E2C8A** (D-45, DD-45; it replaces #1F4FB8 everywhere), with white text
   on it, validated for contrast (design `npm run validate`). CF-10 is closed by D-45.
- [ ] Rest of the functionality should remain As-Is — Listly's use of the shared package doesn't change.

*Non-Functional Requirements*
- [ ] Contrast validated (design `npm run validate`). Dynamic Type rules per DD-41.

*AI states* — not applicable.

- [ ] Edge: the dark-mode shade (DD-45's #F09AE9) stays [H] until its contrast is checked (D-45).

**Out of scope (this story):** dark mode itself (design Q-51).
**Dependencies:** Design System team.
**Open questions:** design Q-52, Q-53; the dark-mode contrast check (D-45 [H]).
**Test data needs:** none.
**Labels / components:** v1 · design-system · **Estimate:** —

---

## [S-87] See exactly what this version of Keel sends to AI, before I first record (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want one plain notice that says what this version of Keel
turns into text, what it sends to an AI provider and what it never sends, so that I can trust it with my customers'
jobs.
**Design:** DD-46, DD-51 ("Test · not AI" in test builds); ux-copy (M-38) `[copy — ux-lead; release wording by Legal]`
**Traces to:** R-51 · D-47 (amended by D-56 and D-58) · D-56 · D-58 · D-62 · M-38 · R-1 step 6 · D-30 · R-10, R-16, R-68, R-69 · §10 AI processing · CF-12 (closed by D-56)
**Applicable for:** every build; shown before the first recording; re-readable from My Biz → Privacy and data.
**Impact areas:** onboarding (S-03) · My Biz → Privacy and data (S-65) · every AI feature's AI mark (S-14, S-74, S-83, S-84) · gateway (S-66)

**Acceptance Criteria**

*Functional Requirements*
1. Given a build, then its notice (M-38) is generated from **one registered list in the code** of every feature that
   sends text to an AI model in that build (D-56; S-66 AC 10), with what each sends and where; nothing is listed that
   the build doesn't do, and nothing that calls a model is left off.
2. Given a release build, then the notice lists: **estimate drafting** (S-15; P-01, P-02), **draft changes** (S-74),
   **note suggestions** (S-83) and **Ask AI questions** (S-84), each going to an AI provider `[provider TBD — PM,
   OQ-24]`; says plainly that **customer names and addresses are sent** (and any contact details a feature sends)
   (D-58); says **payment details never are** (D-58); and describes speech to text as **Apple's service**, on the
   phone where the device supports it, otherwise on Apple's servers, with **Keel never receiving the audio** (D-56).
3. Given a test build that uses on-phone stand-ins, then the notice and those features say "Test · not AI" (DD-46,
   DD-51).
4. Given any build, then the AI mark appears only on features that call a model in that build; a test asserts the
   marks match the notice's list.
5. Given estimate drafting (P-01, P-02), then it's on the registered list and in the release notice (D-56). CF-12 is
   closed by D-56.
6. Given the release build, then the notice wording is approved by Legal before TestFlight (OQ-25); a release check
   fails if the approved-wording record is missing `[H — eng lead]`.
7. Given My Biz → Privacy and data, then the same notice shows (S-03 AC 1).
8. Given a later build that changes what's sent, then the notice is shown again before the next AI use `[H]`.
9. Given a feature that calls a model without being on the registered list, then **a test fails** (D-56): the suite
   includes a fixture feature that calls the gateway unregistered and asserts the failure (S-66 AC 10). A feature
   added later (for example the P1 reminder, S-78) joins the list when it ships.
10. Given first use, then the notice shows **one short line plus "What Keel sends"**, which gives the full list
   (D-56) `[copy — ux-lead, M-38]`; the list is the same one AC 2 and My Biz → Privacy and data show (AC 7).
11. Given the release notice, then its "payment details never are" covers numbers said or typed: it says a card, bank
   account or routing number found in what the operator says or types is left out before anything is sent (D-62)
   `[copy — ux-lead]`; M-40 is the message at the time it happens (S-88).
- [ ] Must not: the notice never says data stays on the phone for a feature that sends it, and never says customer
  details don't go to the AI provider (D-58).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE: the notice is readable at the largest Dynamic Type size and by VoiceOver. EVT: notice shown; notice
  re-read. The build-to-notice check runs in CI.

*AI states* — Pattern: platform transparency (disclosure before first use)

*AI states, state-changing only:* not applicable (disclosure only).

**Out of scope (this story):** the notification-content choice (S-48); export and delete (S-65).
**Dependencies:** S-03, S-65, S-66; Legal (OQ-25).
**Open questions:** OQ-24 (provider, which must not retain or train on the data); OQ-25 (Legal's approval of the
wording and sign-off of D-58's data rule). CF-12 closed by D-56; CF-15 closed by D-61.
**Test data needs:** a release-configured build, a test build, and a fixture feature that calls the gateway without
being registered (AC 9); no customer data needed.
**Labels / components:** v1 · privacy · ai · **Estimate:** —

---

## [S-88] Keep a card or bank number I say or type out of what goes to the AI, and be told (V1 · P0)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want Keel to leave out any card, bank account or routing
number I happen to say or type before anything goes to the AI, and to tell me when it did, so that payment details
never reach an AI provider even when I read them out by mistake.
**Design:** `[design — ux-lead]` (where M-40 shows; its wording and "Add to which line?" are [H], ux-lead to finalise)
**Traces to:** D-62 · D-64 (its reading confirmed by the PM, log row 18) · D-65 (its reading confirmed by the PM, log row 21) · D-66 · D-58 · §9.3 data boundaries · N-18 · M-40 · R-46 (never logged) · R-51 (the notice) · R-10, R-16, R-68, R-69 · EV-17
**Applicable for:** every feature on the registered list of AI-calling features (S-66 AC 10): estimate drafting by
talking or typing, draft changes, note suggestions and Ask AI.
**Impact areas:** capture (S-14) · drafting (S-15) · change a draft (S-74) · suggested note (S-83) · Ask AI (S-84) ·
gateway (S-66) · logging (S-67) · evals (S-72) · notice (S-87)

**Acceptance Criteria**

*Functional Requirements*
1. Given any text about to go to the AI (a transcript, chat text, a change request, an Ask AI question, or the text
   sent for a note suggestion; P-01 to P-03, P-09 to P-11), then the phone checks it **before the call** for anything
   that looks like a card, bank account or routing number (D-62).
2. Given a match, then the number is removed, **the rest of the request is sent**, and M-40 tells the operator
   `[copy — ux-lead; wording H]`. The request isn't blocked. M-40 also offers "Add it yourself" (AC 8, D-64), except in Ask AI (AC 12, D-65).
3. Given a removed number, then it isn't stored in the draft (its transcript or chat text) or in any log or analytics
   event (LOG-REDACT; S-67 AC 7).
4. Given text with no such number, then nothing is removed and M-40 doesn't show.
5. Given planted synthetic numbers in card, bank account and routing number formats, said in a transcript, typed in
   the chat, in a change request (S-74), in an Ask AI question (S-84) and in the text sent for a note suggestion
   (S-83), then none appears in any outgoing AI request (EV-17, hard gate) and M-40 shows each time.
6. Given customer names, addresses and contact details in the same text, then this check doesn't remove them (D-58);
   it removes payment numbers only.
7. Given the detection method, then it's the eng lead's `[H — eng lead]`, and it should use **checks that real payment
   numbers pass, such as the card checksum, to keep false alarms rare** (D-64) `[H — eng lead]`; AC 5's tests pass
   whichever method is chosen, and a test asserts synthetic part, permit and serial numbers that fail those checks
   aren't removed.
8. Given a removed number that wasn't payment data (a part, permit or serial number), then **M-40 offers "Add it
   yourself"** (D-64), which asks **"Add to which line?"** `[copy — ux-lead; wording H]`, listing the draft's lines,
   then the note, then **"A new line"** last, **with nothing picked in advance**: Keel doesn't guess where the number
   goes (D-65, D-66; OQ-40, OQ-42 and OQ-43 answered). On a draft with no lines, it lists the note and "A new line".
   "A new line" adds an empty, unpriced line and opens it for the number; it goes out as "Price to follow" on an
   estimate (D-38) and blocks invoice issue until priced (D-40); **Keel never fills in a price** (D-66). The operator
   picks one and types the number there by hand. Tests: remove a synthetic part number from a drafting transcript,
   tap "Add it yourself", and assert every line, the note and "A new line" are listed, in that order, and none is
   selected; on a draft with no lines, assert only the note and "A new line" are listed; pick "A new line" and assert
   one empty line is added with no price, shown as "Price to follow" on the estimate preview, and that an invoice with
   it can't be issued until it's priced. The new line, and the number typed into it, are added by hand, so they
   never use up the free 3 or the fair-use limit, on either plan (D-71, D-76; S-22 AC 10).
9. Given a number the operator typed by hand, then **it's never in any AI request, now or later** (D-64, its reading
   confirmed by the PM, log row 18): a later change (S-74) or note suggestion (S-83) has it removed from the outgoing
   request. Otherwise it's like any field the operator types: **saved, synced (R-44) and printed on the issued
   estimate or invoice** (log row 18). Tests: type a synthetic part number into a line, ask a change, and assert the
   number is in no outgoing request; then issue the estimate and assert the number is on its PDF and survives a sync.
10. Given M-40, then **there's no "send it anyway"**: no action sends a removed or hand-typed number to the AI
   (D-64). A test asserts M-40's only actions are dismiss and "Add it yourself" (dismiss only, in Ask AI, AC 12)
   `[copy — ux-lead]`.
11. Given a later AI change on a draft with a hand-typed field, then the change must not overwrite or drop a field
   the model couldn't see (S-74 AC 16); how is `[TBD — eng lead, OQ-41]`.
12. Given a number removed from an Ask AI question (P-09, P-10; S-84), then **M-40 only says the number was left out
   and the question was asked without it; there's no "Add it yourself"**, because there's no line to add it to
   (D-65; S-84 AC 10). A change request on an open draft is S-74's and keeps "Add it yourself" (AC 8).
13. Given a number the operator typed in themselves (AC 9), then **M-40 doesn't show again for it**: it's left out of
   later AI requests quietly (D-65). M-40 shows only for a new number said or typed in a message (a transcript, chat
   text, a change request, an Ask AI question). A test types a synthetic part number by hand, asks two later changes,
   and asserts M-40 shows for neither; then asks a change that says a new planted number and asserts M-40 shows once,
   for that number only. **Confirmed by the PM (log row 21, D-65):** a number typed straight into a line or the note
   without M-40 is also one the operator typed in themselves; if it looks like payment data, it's left out of AI
   requests quietly, **with no M-40** (AI-DATA). A test types a synthetic card-format number straight into a line,
   asks a change, and asserts the number is in no outgoing request and M-40 doesn't show. A later change must not
   overwrite or drop that field: AC 11, `[TBD — eng lead, OQ-41]`.
- [ ] Must not: no number is sent to the provider and removed afterwards; the check runs before the request leaves the
  phone.
- [ ] Must not: these features never ask for or take card or bank details; card payments go through pay links
  (§9.3b: Keel never takes card details).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] The check adds no more than `[NFR TBD — eng lead]` to a request. A11Y-BASE: M-40 is announced by VoiceOver.
  EVT: payment number removed (a count only, never the number). SYNTH: planted numbers are synthetic, never real.

*AI states* — Pattern: platform guardrail, with an inline notice (M-40)

*AI states, state-changing only:* No gate of its own. Commit boundary: nothing leaves the phone until the check has
run; the removal is final for that request, because the number isn't kept. Partial success: the request is sent
without the number (AC 2). Terminal summary: not applicable.

**Out of scope (this story):** payment records in the tenant's own data, which never reach the model (S-66 AC 2, 7);
what the notice says (S-87 AC 11).
**Dependencies:** S-66, S-67, S-72, S-14.
**Open questions:** OQ-41 (a later change and a hand-typed field, AC 11); OQ-23 (the AI data review, which includes the detection method). OQ-37 answered by D-62; OQ-40
answered by D-64, whose reading the PM confirmed (log row 18, AC 9); OQ-42 answered by D-65 (AC 8, 12, 13), whose
reading the PM confirmed (log row 21, AC 13); OQ-43 answered by D-66 (AC 8).
**Test data needs:** synthetic transcripts, chat messages, change requests, Ask AI questions and note-suggestion text
with planted synthetic numbers in card, bank account and routing number formats; synthetic part, permit and serial
numbers (AC 7, 9, 13); a draft with several lines and a note, and a draft with no lines (AC 8); never real numbers (SYNTH).
**Labels / components:** v1 · ai · privacy · security · **Estimate:** —

---

# E-14 V1.1 fast-follow (V1.1 · P1)

**Goal:** the PRD's P1 requirements, ready to build after the pilot (§13 Phase 3). Written in less detail than P0;
each is still testable.
**Out of scope:** anything P2.
**Sequencing:** S-75 and S-76 need issued history. S-74 moved into V1 as P0 (D-42) and now sits in E-04.

## [S-75] See what I charged last time for the same item (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson, I want a hint showing the rate I used on my last issued estimate
for the same item, and a highlight when it differs a lot, so that I charge consistently.
**Traces to:** R-14 · M-24 · JS-2 · DO-5, DO-7
**Applicable for:** accounts with issued history.

**Acceptance Criteria**
1. Given a draft line matching a saved item, then the rate on the most recent issued estimate for that item shows,
   with its date and job.
2. Given the line's rate differs from the saved rate by more than the user's threshold (default 15% [H]), then it's
   highlighted (M-24).
3. Given a hint, then it never changes a price without the user's tap.
4. Given a new account with no issued history, then no hint shows and nothing refers to hints.
- [ ] Must not: hints use only this tenant's history. AI states: Pattern Recommendation Prompt (Simple); no gate of its own.

**Out of scope:** market rates (D-4). **Dependencies:** S-07, S-25. **Labels:** v1.1 · pricing · **Estimate:** —

---

## [S-76] Be reminded of lines I usually include (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson, I want suggestions for lines that usually appear on similar jobs
(disposal, travel kind), so that I don't forget billable work.
**Traces to:** R-15 · JS-2 · DO-4
**Applicable for:** accounts with at least `[TBD — eng lead, proposed 3 H]` issued estimates.

**Acceptance Criteria**
1. Given a draft similar to past issued estimates (same saved items), then missing usual lines are suggested, each
   with Add and Dismiss.
2. Given Dismiss, then the suggestion doesn't return on that estimate.
3. Given Add, then the line is priced per R-12 (saved rate, or unpriced).
4. Given fewer issued estimates than the threshold, then no suggestion shows.
- [ ] Must not: suggestions use only this tenant's history. AI states: Recommendation Prompt; no gate of its own.

**Dependencies:** S-25. **Labels:** v1.1 · pricing · **Estimate:** —

---

## [S-77] Reduce an invoice with a credit note (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a tradesperson, I want to issue a credit note against an invoice, so that I can
correct it without voiding.
**Traces to:** R-26 · §9.3d reversibility
**Applicable for:** issued invoices.

**Acceptance Criteria**
1. Given an issued invoice, then a credit note can be issued against it with its own number (G-04 pattern) and reduces
   the balance exactly (MONEY-EXACT).
2. Given an active pay link, then it's deactivated (S-41), and a new link needs G-06.
3. Given exports (S-79), then the credit note appears.
4. Given a credit note larger than the balance `[rule TBD — PM]`.
- [ ] AUDIT. AI states, state-changing only: Gate G-04 pattern — the credit note is frozen and numbered.

**Dependencies:** S-35, S-41. **Labels:** v1.1 · invoicing · **Estimate:** —

---

## [S-78] Draft a one-off payment reminder and send it myself (V1.1 · P1)

**Format:** Job story · **Dimensions:** UI · Backend
**Story Summary (Description):** When an invoice is overdue, I want Keel to draft a short, polite reminder with the
amount, due date and pay link, so I can send it from my phone without the awkwardness of writing it.
**Traces to:** R-34 · P-07 · G-02, G-05 · M-03, M-09, M-11 · DO-18
**Applicable for:** overdue invoices.

**Acceptance Criteria**
1. Given Draft reminder on an overdue invoice, then a short message is drafted (P-07) with the amount and due date
   from the money engine (exact) and the pay link if any; no other fact is added (NO-INVENTED-FACTS).
2. Given the draft, then it's editable, and goes out only through Share (G-05).
3. Given a P-07 request naming a customer with several overdue invoices, then G-02 lists them (M-03).
4. Given the AI is unavailable, then M-11 shows and the user can write it by hand.
5. Given "remind everyone every week" kind (`[H]`), then S-21 refuses (no recurring reminders, R-57).
6. Given the model, then it receives no payment data (AI-DATA, D-58); the customer's name may reach it (D-58). Whether
   the invoice amount and due date may reach the model is `[TBD — eng lead + Legal]` (they're inserted from the money
   engine either way, AC 1). P-07 joins the registered list of AI-calling features, and so the notice, when it ships
   (D-56, S-87 AC 9).
- [ ] Must not: no scheduled or automatic reminders; Keel sends nothing itself.

*AI states, state-changing only*
- [ ] Gate G-05 (share sheet): past it, the customer has the message.
- [ ] Commit boundary: the drafted reminder is local until shared. Terminal summary: shared · not shared.

**Dependencies:** S-27, S-66, S-87. **Open questions:** whether the invoice amount and due date may reach the model. **Labels:** v1.1 · ai · payments · **Estimate:** —

---

## [S-79] Hand my accountant a year's records (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson at tax time, I want a CSV and PDF summary of invoices, payments,
refunds, fees and costs for a date range, so that I can hand over the year without dread.
**Traces to:** R-40 · JS-7 · DO-22, DO-23
**Applicable for:** with or without Pro (R-5: records stay exportable).

**Acceptance Criteria**
1. Given My Biz → Export and a date range, then a CSV and a PDF summary are produced covering invoices, payments
   (manual and verified marked), refunds, fees (estimated marked) and costs, with receipt photos as a zip.
2. Given the totals, then they equal the money engine's figures exactly for the range.
3. Given the export, then it's labelled "a record, not tax advice".
4. Given the format, then it's checked with accountants in Phase 0 (`[TBD — accountant advisor]`).
- [ ] Must not: the export is generated server-side for this tenant only, delivered to the user's own share sheet.

**Dependencies:** S-12, S-46. **Labels:** v1.1 · export · **Estimate:** —

---

## [S-80] Bring my customers and rates in from a spreadsheet (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend · Data
**Story Summary (Description):** As a tradesperson switching from another tool, I want to import customers and saved
items from a CSV with a preview, so that switching doesn't mean retyping my list.
**Traces to:** R-41

**Acceptance Criteria**
1. Given a CSV, then a column-mapping step and a preview show what will be created and what's skipped, with reasons.
2. Given duplicates, then M-33's rule applies per row `[rule TBD — PM: bulk behaviour]`.
3. Given import text, then it's treated as data, never as instructions (§9.3 guardrails).
4. Given confirm, then rows are created and audited; nothing is created before confirm.
- [ ] Data contract table `[TBD — PM + eng lead]` (fields per R-6 and R-7).

**Dependencies:** S-07, S-10. **Labels:** v1.1 · import · **Estimate:** —

---

## [S-81] Let my customer accept or decline online (V1.1 · P1)

**Superseded by D-83 (PRD v9.3, 2026-12-11):** R-42 moved into V1 as P0 and grew to approve, sign and pay a
deposit. Built by S-91 to S-93 and S-97 (E-16). Kept for history, with its number; don't build from it.

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a tradesperson, I want a link my customer can open to accept or decline the exact
version, so that their yes is recorded without me typing it.
**Traces to:** R-42 · DO-10

**Acceptance Criteria**
1. Given a share link, then the client can view the estimate and tap Accept or Decline.
2. Given Accept, then it's bound to that exact version and records time and the name typed.
3. Given a newer version, then the old link shows that it's superseded and can't be accepted.
- [ ] TENANT; the link exposes only that document. Gate model for client acceptance `[TBD — PM]`.

**Dependencies:** S-25, S-29. **Labels:** v1.1 · estimate-lifecycle · **Estimate:** —

---

## [S-82] Take a deposit before I start (V1.1 · P1)

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a tradesperson, I want to issue a deposit invoice from an accepted estimate, so
that I'm not out of pocket for materials.
**Traces to:** R-43 · R-28 (part payments)

**Acceptance Criteria**
1. Given an accepted estimate, then the user can issue a deposit invoice for an amount or % (exact, MONEY-EXACT).
2. Given the final invoice, then the deposit is deducted exactly.
3. Given an estimate with a "Price to follow" line, then a deposit invoice can be made from it and can't be issued
   until every line is priced (D-40, as S-33 to S-35). A deposit % of a total that isn't final yet is
   `[TBD — PM, OQ-36]`.
4. Given a % deposit, then its rounding follows D-29 `[H]`.
- [ ] AI states, state-changing only: G-04 for the deposit invoice; G-06 if a link is added.

**D-83 (PRD v9.3):** a deposit taken at approval on the estimate link is V1 (S-94, S-96). This story stays V1.1
for the deposit invoice issued by hand. D-84 (a percentage set by the operator) is about the link's deposit; whether it
also narrows this story's "amount or %" is not decided.

**Dependencies:** S-33, S-35. **Open questions:** OQ-36; OQ-52 (1). **Labels:** v1.1 · invoicing · **Estimate:** —

---

# E-15 Later (P2) — placeholder, no stories

R-53 proposals/SOW, R-54 projects, R-55 receipt OCR, R-56 insights and profitability questions, R-57 recurring
billing, R-58 team roles, R-59 brand profiles, R-60 refunds started from Keel. No stories until a release is chosen
(§13). Two V1 stories carry their don't-preclude rules: S-52 (receipt originals and hashes, R-55) and S-69 (tenant and
actor on every record, R-58).

---
## Coverage: every requirement and its stories

**Every P0 requirement has at least one story with testable acceptance criteria. No P0 R-n is unmapped.**

| R-n | Priority | Stories | | R-n | Priority | Stories |
|---|---|---|---|---|---|---|
| R-1 | P0 | S-01, S-02 | | R-35 | P0 | S-49 (D-57 branches: AC 2, 7–10; D-59: AC 2, 8), S-51; S-30, S-31, S-36; S-95 (D-83) |
| R-2 | P0 | S-06 | | R-36 | P0 | S-52, S-53 |
| R-3 | P0 | S-56 (D-80, D-81: AC 3, 4, 7, 8), S-89 | | R-37 | P0 | S-54 |
| R-4 | P0 | S-57, S-58 (R-4(e), D-80, D-81: AC 6, 7), S-89, S-85 (R-4(d), D-49; D-70: S-85 AC 11, S-57 AC 6) | | R-38 | P0 | S-55 (D-68, D-69: AC 7, 8) |
| R-5 | P0 | S-59 (and S-02, S-22, S-89) | | R-39 | P0 | S-04 |
| R-6 | P0 | S-09, S-10, S-11 | | R-40 | P1 | S-79 |
| R-7 | P0 | S-07, S-90 AC 1 (D-82) | | R-41 | P1 | S-80 |
| R-8 | P0 | S-08 | | R-42 | **P0 (D-83; P1 until v9.2)** | S-91 to S-97 (S-81 superseded) |
| R-9 | P0 | S-13 | | R-43 | P1 (the link's deposit is V1, D-83) | S-82; S-94, S-96 (D-83) |
| R-10 | P0 | S-14, S-15, S-90 (D-82) | | R-44 | P0 | S-23 |
| R-11 | P0 | S-16 (D-82: AC 10), S-17, S-24 AC 10 (customer confirmed, D-58), S-90 AC 4–8 | | R-45 | P0 | S-20 |
| R-12 | P0 | S-18, S-90 AC 7 (D-82) | | R-46 | P0 | S-67 (D-61: AC 1, 6; D-62: AC 7) |
| R-13 | P0 | S-12 (MF-17, D-82), S-90 AC 2 | | R-47 | P0 | S-22 (D-61; D-71 and D-76: AC 2, 9–12; D-73 to D-75, D-77, D-78: AC 13; log row 35 and D-77: AC 14); S-20 AC 3; S-83 AC 10; D-79 to D-81: S-22 AC 1, 3, 15, S-89 |
| R-14 | P1 | S-75 | | R-48 | P0 | S-68 |
| R-15 | P1 | S-76 | | R-49 | P0 | S-69 |
| R-16 | P0 (D-42) | S-74 (D-82: AC 17, S-90 AC 9; D-60: AC 12–13; D-62: AC 14; D-63: AC 13, 15; D-64: AC 14, 16; D-65: AC 14, 16) | | R-50 | P0 | S-70 |
| R-17 | P0 | S-25 | | R-51 | P0 | S-87 (notice, D-47, D-56, D-58), S-03, S-65, S-66 AC 10 (registered list), S-88 and S-87 AC 11 (payment numbers left out, D-62) |
| R-18 | P0 | S-26 | | R-52 | P0 | S-71 |
| R-19 | P0 | S-27, S-91 (D-83) | | R-53 to R-60 | P2 | none (E-15) |
| R-20 | P0 | S-29, S-30, S-31, S-93 (D-83) | | R-61 | P0 | S-60 |
| R-21 | P0 | S-32 | | R-62 | P0 | S-61, S-62 (log row 27: AC 6), S-84 (D-69: AC 11) |
| R-22 | P0 | S-33 | | R-63 | P0 | S-63 |
| R-23 | P0 | S-34 | | R-64 | P0 | S-64 |
| R-24 | P0 | S-35 | | R-65 | P0 | S-50 |
| R-25 | P0 | S-36 | | R-66 | P0 | S-05 (D-80: AC 2, 4), S-89 AC 7 |
| R-26 | P1 | S-77 | | R-67 | P0 | S-48 |
| R-27 | P0 | S-37 (and S-38) | | R-68 (new, v8) | P0 | S-84 (D-65: AC 10) |
| R-28 | P0 | S-39, S-40, S-41, S-94 (D-83) | | R-69 (new, v8) | P0 | S-83 |
| | | | | R-70 (new, v9.8, D-88) | `[TBD — PM]` | S-98, S-99 (and S-93 AC, S-95 AC, S-97 AC) |
| | | | | R-71 (new, v9.8, D-88) | `[TBD — PM]` | S-100 (and S-95 AC, S-97 AC) |
| | | | | R-72 (new, v9.9, D-89) | `[TBD — PM]` | S-101 (D-97: AC 6; D-104: AC 7; D-105: AC 2), S-107 AC 6, S-108 AC 5 (D-97), S-111 AC 4, 6b, 10 |
| | | | | R-73 (new, v9.9, D-89) | `[TBD — PM]` | S-102 |
| | | | | R-74 (new, v9.9, D-89) | `[TBD — PM]` | S-103 |
| | | | | R-75 (new, v9.9, D-89) | `[TBD — PM]` | S-104 |
| | | | | R-76 (new, v9.9, D-89) | `[TBD — PM]` | S-105 |
| | | | | R-77 (new, v9.9, D-89) | `[TBD — PM]` | S-106 |
| | | | | R-78 (new, v9.10, D-90) | `[TBD — PM]` | S-107, S-108, S-109, S-110 (and S-101 AC 2; D-105: S-101 AC 2, S-111 AC 6a) |
| | | | | R-79 (new, v9.14, D-94) | `[TBD — PM]` | S-111 (D-98 to D-101, D-103 to D-107, D-111: AC 2, 4, 6 to 8, 10, 11) |
| R-29 | P0 | S-42 | | §9.3 data boundaries, evals (D-58, D-62) | — | S-66, S-72, S-88 |
| R-30 | P0 | S-43 | | §9.4 design system | — | S-73 |
| R-31 | P0 | S-44, S-45, S-86 (cap, D-54) | | §9.3d N-13 terminal summary | — | S-28 |
| R-32 | P0 | S-46 | | §9.3d G-03 | — | S-24 |
| R-33 | P0 | S-47 (D-59, D-67: AC 7, 8) | | §9.3b near-misses | — | S-21 |
| R-34 | P1 | S-78 | | D-28 adapter | — | S-38 |

**Stories not traceable to a single R-n, and why they're kept:** S-12 (R-13 plus the formulas of R-30, R-32, R-37),
S-21 (§9.3b ambiguity library), S-24 (G-03), S-28 (N-13, M-13), S-38 (D-28, §9.4), S-66 (§9.3 data boundaries), S-72
(§9.3 evaluation), S-73 (§9.4), S-88 (§9.3 data boundaries, D-62). Each is a PRD section, not an invention.

**Counts by epic and priority:** E-01 6 · E-02 5 · E-03 1 · E-04 13 · E-05 5 · E-06 4 · E-07 4 · E-08 13 · E-09 8 ·
E-10 5 · E-11 4 · E-12 2 · E-13 11 (all P0: 81) · E-14 8 (P1) · E-15 0 (P2). Total 89. (Not updated since v8;
later additions: S-83 to S-90 (D-42, D-82), E-16's S-91 to S-97 (D-83), and S-98 to S-100, priority `[TBD — PM]` (D-88). E-17's S-101 to S-110, priority `[TBD — PM]` (D-89, D-90). S-111, priority `[TBD — PM]` (D-94). Frontmatter carries
the current count: 111.)

**Changed by the PM's decisions of 2026-12-10 (PRD v8, D-40 to D-55):** S-74 moved from E-14 (V1.1 · P1) into E-04
(V1 · P0), keeping its number (D-42). New: S-83 (R-69, D-52), S-84 (R-68, D-46), S-85 (R-4(d), D-49), S-86 (R-31 cap,
D-54), S-87 (R-51 notice, D-47). Stories whose criteria changed: S-03, S-04, S-13, S-14, S-15, S-16, S-18, S-21, S-22,
S-24, S-29, S-33, S-34, S-35, S-36, S-37, S-39, S-41, S-42, S-43, S-44, S-45, S-46, S-47, S-48, S-49, S-54, S-55, S-57,
S-59, S-62, S-63, S-66, S-67, S-72, S-73, S-82.

**Changed by the PM's follow-up decisions of 2026-12-10 (PRD v8.1, D-56 to D-58):** no story added, removed or
renumbered (still 87). Baselines: AI-DATA rewritten (D-58), CUSTOMER-CONFIRMED new (D-58), LOG-REDACT noted (D-58).
New criteria: S-16 AC 9 and S-24 AC 10 (customer confirmed on the phone before issue); S-49 AC 7 to 10 (each branch of
the Jobs rule, D-57); S-66 AC 11 and 12 (payment-data check, provider terms); S-87 AC 9 and 10 (the registered-list
test, first use); S-72 EV-19. Stories whose criteria or citations changed (19): S-03, S-09, S-14, S-15, S-16, S-17,
S-24, S-30, S-31, S-36, S-49, S-66, S-67, S-72, S-74, S-78, S-83, S-84, S-87, and the spine and gate tables. S-13 was
checked and needs no change: it cites neither the data baseline nor redaction.

**Changed by the PM's follow-up decisions on PRD v8.1 (PRD v8.2, D-59 to D-62):** one story added, **S-88** (E-13,
V1 · P0: payment numbers said or typed are removed on the phone before any AI call, and the operator is told; D-62,
M-40). Nothing removed or renumbered; 88 stories. Baselines: AI-DATA (D-62), CUSTOMER-CONFIRMED (D-60) and
LOG-REDACT (D-61, D-62) updated. New criteria: S-74 AC 13 and 14 (a new customer only from the operator's details,
D-60; payment numbers, D-62); S-67 AC 6 and 7 (a voice session recorded only as ran and worked, D-61; removed numbers
never logged, D-62); S-87 AC 11 (the notice covers numbers said or typed, D-62). Stories whose criteria or citations
changed (14): S-14, S-15, S-22, S-31, S-36, S-47, S-49, S-66, S-67, S-72, S-74, S-83, S-84, S-87, and the
baselines, spine and gate tables. **The two v8.1 readings are confirmed by the PM:** "active invoice" means any
invoice that isn't voided (D-59; S-49, S-36, S-31, S-47), and R-16 may change the draft's customer, with guards (D-60;
S-74).

**Changed by the PM's follow-up decisions on PRD v8.2's OQ-39 and OQ-40 (PRD v8.3, D-63 and D-64):** no story added,
removed or renumbered; still 88. Baselines: AI-DATA (D-64) and CUSTOMER-CONFIRMED (D-63) updated. New criteria: S-74
AC 15 (a new customer lives only on the draft, marked "New customer", until confirmed; M-33 then; Undo leaves nothing,
D-63) and AC 16 (a later change and a hand-typed field it couldn't see, `[TBD — eng lead, OQ-41]`, D-64); S-88 AC 9
to 11 (a hand-typed number never sent to the AI; no "send it anyway"; the later-change item, D-64). Rewritten: S-74
AC 13 and 14, S-88 AC 2, 7 and 8. Stories whose criteria or citations changed (6): S-10, S-16, S-66, S-72, S-74,
S-88, and the baselines, spine and coverage tables. S-14, S-15, S-67, S-83, S-84 and S-87 cite D-62 or M-40 and were
checked: they defer to S-88 for what M-40 does, so they need no change.

**Changed by the PM's follow-up decisions on PRD v8.3 (PRD v8.4, log row 18 and D-65):** no story added, removed or
renumbered; still 88. Row 18 confirms D-64's reading: a number typed by hand after M-40 is never in any AI request,
now or later, and is otherwise saved, synced (R-44) and printed like any field the operator types; S-88 AC 9's
`[H — PM to confirm]` is removed. D-65 answers OQ-42: "Add it yourself" asks "Add to which line?", listing the
draft's lines plus the note, with nothing picked in advance; in Ask AI, M-40 only says the number was left out and
the question was asked without it, with no "Add it yourself"; M-40 doesn't show again for a number the operator
typed in themselves. New criteria: S-84 AC 10 (M-40 in Ask AI); S-88 AC 12 (Ask AI) and AC 13 (no repeats).
Rewritten: S-74 AC 14 and 16; S-88 AC 2, 8, 9 and 10. Stories whose criteria or citations changed (5): S-66, S-72,
S-74, S-84, S-88, and the baselines, spine, coverage and open-questions tables. New: OQ-43 (whether "Add to which
line?" also offers a new line). OQ-41 stays open with the eng lead. S-14, S-15, S-67, S-83 and S-87 cite D-62 or
M-40 and were checked: they defer to S-88 for what M-40 does, so they need no change.

**Changed by the PM's follow-up decisions on PRD v8.4 (PRD v8.6, log rows 20 to 24: row 21 in D-65, and D-66 to
D-69), 2026-12-11:** no story added, removed or renumbered; still 88. **Row 21 / D-65:** a number typed straight into
a line or the note is left out of AI requests quietly, with no M-40; S-88 AC 13's `[H — PM to confirm]` is removed.
**D-66:** "Add to which line?" gains "A new line" (S-88 AC 8). **D-67:** draft and void invoices are under Invoices →
All only (S-47 AC 7, 8; S-36 AC 9). **D-68:** the costs card shows on the job and on Home, and either dismissal clears
both and Home's item for that job (S-85 AC 1, 3, 5, new AC 9; S-55 AC 2, new AC 7). **D-69:** Ask AI replaces the "?"
on each screen; no criterion requires a "?" now (S-62 AC 3 rewritten; S-84 AC 8 rewritten, new AC 11; S-55 new AC 8).
New criteria: S-55 AC 7, 8; S-84 AC 11; S-85 AC 9. Rewritten: S-36 AC 9; S-47 AC 7, 8; S-55 AC 2; S-62 AC 3; S-84
AC 8; S-85 AC 1, 3, 5; S-88 AC 8, 13. S-62 is retitled (it no longer names the "?"). Stories whose criteria or
citations changed (8): S-36, S-47, S-55, S-57, S-62, S-84, S-85, S-88, plus E-11's header, the spine, coverage,
conflicts and open-questions tables. Answered: OQ-29 (D-69), OQ-31 (D-67), OQ-43 (D-66). Narrowed: OQ-30 (D-68;
still open: the free job's skip `[TBD — PM]`, and refunded jobs). New: OQ-44 to OQ-46 (design Q-89 to Q-91). OQ-41
stays open with the eng lead. **The `checks:` entry is now stale:** it was run against PRD v8.4's set and doesn't
cover these changes; it's left unchanged here.

**Changed by the PM's follow-up decisions on PRD v8.6 (PRD v8.7, log rows 27 to 30: row 27 in D-69, row 29 in D-68,
and D-70, D-71), 2026-12-11:** no story added, removed or renumbered; still 88. **Row 27 / D-69:** My Biz → Help stays
and opens the written how-to steps, offline too, as the way into help that doesn't depend on AI; only the "?" on each
screen becomes Ask AI (S-62 new AC 6; S-84 AC 8, 11; S-05 AC 2). **Row 29 / D-68:** one dismissal counts once toward
the 3, wherever it's made (S-85 new AC 10; S-55 AC 7). **D-70:** skipping the free job's first-job costs prompt
doesn't count toward the 3; only dismissals on jobs other than the free job count [H] (S-85 new AC 11; S-57 new
AC 6). **D-71:** a draft counts toward the AI drafting limit only once AI has drafted or changed something in it;
lines added or typed by hand, including "A new line", never use it up `[H — eng lead to confirm it can be tracked]`
(S-22 AC 9 rewritten, new AC 10, 11; S-15, S-74 Applicable for; S-88 AC 8). New criteria: S-22 AC 10, 11; S-57 AC 6;
S-62 AC 6; S-85 AC 10, 11. Rewritten: S-05 AC 2; S-22 AC 9; S-55 AC 7; S-84 AC 8, 11; S-85 AC 4; S-88 AC 8. Stories
whose criteria or citations changed (10): S-05, S-15, S-22, S-55, S-57, S-62, S-74, S-84, S-85, S-88, plus E-11's
header, the spine, coverage, scope-gaps (SG-08) and open-questions tables. Answered: the free job's skip (OQ-30's
last decided part; refunded jobs stay open). Narrowed: OQ-15, OQ-33 (D-71), OQ-44, OQ-46 (log row 27). New: OQ-47
(D-71's edges). OQ-45 is untouched by row 27 and stays open. **The `checks:` entry, and so the P0 readiness
clearance, is stale:** it was run against PRD v8.4's set and covers neither v8.6's nor v8.7's changes; it's left
unchanged here, for a fresh check before the P0 stories are groomed as cleared.

**Changed by the PM's follow-up decisions on PRD v8.7 (PRD v8.8, log rows 31 to 35: row 35 in D-71, and D-72 to
D-75), 2026-12-11:** no story added, removed or renumbered; still 88. **D-72 (row 31):** D-71 applies to Pro's
monthly fair-use limit only; the free 10 stay a total and keep D-53's rule, a customer and at least one line `[H]`, so
on the free account a draft built by hand, including with "A new line", can use up one of the 10 `[TBD — PM, if
that's unwanted]` (S-22 AC 9 to 11 scoped to Pro, new AC 12; S-15 Applicable for; S-74 Applicable for; S-88 AC 8).
**D-73 to D-75 (rows 32 to 34):** on Pro, an undone AI change, an accepted note suggestion and a deleted draft still
count `[H]` (S-22 new AC 13; S-83 new AC 10). **Row 35 / D-71:** a run cancelled or failed before anything was drafted
doesn't count `[H]` (S-22 new AC 14; S-21 AC 3 rewritten). New criteria: S-22 AC 12, 13, 14; S-83 AC 10. Rewritten:
S-21 AC 3; S-22 AC 9, 10, 11; S-88 AC 8. Stories whose criteria or citations changed (6): S-15, S-21, S-22, S-74,
S-83, S-88, plus the spine, coverage, scope-gaps (SG-08) and open-questions tables. S-05 shows the free AI drafts
left (AC 2) but states no counting rule, so it needs no change; its wording question is OQ-48 (4). Answered: OQ-47
(D-72 to D-75, log row 35; the tracking question stays D-71's `[H — eng lead]`). Narrowed: OQ-15, OQ-33 (D-74). New:
OQ-48 (the free account's consequences, and an edited or dismissed suggestion). **The `checks:` entry, and so the P0
readiness clearance, is stale:** it was run against PRD v8.4's set and covers none of v8.6's, v8.7's or v8.8's
changes; it's left unchanged here, for a fresh check before the P0 stories are groomed as cleared.

**Changed by the PM's follow-up decisions on PRD v8.8 (PRD v8.9, log rows 37 to 39 as D-76 to D-78), 2026-12-11:** no
story added, removed or renumbered; still 88. **D-76 (row 37):** only AI work counts on the free account too; D-71
applies to both plans, so a draft built by hand, including with "A new line", never uses one of the 10, and the free 10
stay a total; D-72's keeping of D-53's rule is reversed (S-22 AC 9 to 12 rewritten for both plans, AC 2 notes that only
AI work uses a draft; S-15, S-74 Applicable for; S-88 AC 8). **D-77 (row 38):** D-71's edges apply on the free account
the same as on Pro: an undone change, an accepted note suggestion and a deleted draft still count and are never given
back; a cancelled or failed run doesn't `[H]` (S-22 AC 13, 14; S-20 AC 3). **D-78 (row 39):** an edited note suggestion
counts if any of the AI's text goes into the draft; a dismissed one doesn't `[H]` (S-22 AC 13; S-83 AC 10). New
criteria: none. Rewritten: S-20 AC 3; S-22 AC 2, 9 to 14; S-83 AC 10; S-88 AC 8. Stories whose criteria or citations
changed (6): S-15, S-20, S-22, S-74, S-83, S-88, plus the spine, coverage, scope-gaps (SG-08) and open-questions
tables. **Correction:** the v8.8 entry above, the spine and the coverage table cited "S-21 AC 3" for the
cancelled-or-failed-run rule; that criterion is S-20 AC 3 (S-21 AC 3 is "make it cheaper"). The spine and coverage now
cite S-20 AC 3; the v8.8 entry and OQ-47's answer are left as written, as history. Answered: OQ-48 (D-76 to D-78).
Narrowed: OQ-15, OQ-33 (D-78). New: OQ-49 (an AI change or suggestion on an uncounted draft at the cap; a suggestion
edited to nothing). The tracking question stays D-71's `[H — eng lead]` and now covers the free account too. **The
`checks:` entry, and so the P0 readiness clearance, is stale:** it was run against PRD v8.4's set and covers none of
v8.6's to v8.9's changes; it's left unchanged here, for a fresh check before the P0 stories are groomed as cleared.

**Changed by the PM's "Free plan tightened" decisions (PRD v9.0, log rows 42 to 45: row 43 in D-2, and D-79 to D-81),
2026-12-11:** **one story added, S-89** (E-10, V1 · P0: view-only Free and the upgrade from it), because view only is
a new account state that touches New, issue, share, convert, My Biz and Help, and no existing story owns it; still no
story removed or renumbered; now 89 (P0 81). **D-79 (row 42):** Free gets 3 AI drafts in total, not 10; still a total
and a configuration value `[H — eng lead]`; counting unchanged (S-22 Applicable for, AC 1, 5 and every "free 10" now
"free 3"; S-15, S-20, S-74, S-83, S-88 and SG-08 the same; S-59 AC 5). **Row 43:** D-2 confirmed: one job free, estimate
to paid; everything after needs Pro (S-56 new AC 7). **D-80 (row 44):** once the free job is done or the 3 drafts are
used, Free is view only: records readable, business profile and Help work, and starting a new estimate, issuing,
sharing or invoicing opens the Pro upgrade; nothing is held back (new S-89; S-58 new AC 6; S-05 new AC 4; S-56 AC 3
rewritten; S-57 new AC 7; Applicable for on S-25, S-27, S-33, S-35, S-84). **D-81 (row 45):** the free job can always
be finished by hand; only AI drafting is blocked (S-22 new AC 15, AC 3; S-56 new AC 8; S-58 new AC 7; S-89 AC 5). New
criteria: S-05 AC 4; S-22 AC 15; S-56 AC 7, 8; S-57 AC 7; S-58 AC 6, 7; S-89 AC 1 to 7. Rewritten: S-05 AC 2; S-22 AC
1, 3, 5; S-56 AC 3, 4; S-58 AC 4; S-59 AC 5. Stories whose criteria or citations changed (17): S-05, S-15, S-20, S-22,
S-25, S-27, S-33, S-35, S-56, S-57, S-58, S-59, S-74, S-83, S-84, S-88, S-89, plus E-10's header, the epic overview,
sequencing, the spine, coverage, scope-gaps (SG-08), conflicts and open-questions tables. New: OQ-50 (what rows 42 to
45 don't cover); CF-16 to CF-18 (sharing again, Pro lapsed and D-8, design and copy). OQ-49 gains D-81's bearing.
**The `checks:` entry, and so the P0 readiness clearance, is stale:** it was run against PRD v8.4's set and covers none
of v8.6's to v9.0's changes, nor S-89; it's left unchanged here, for a fresh check before the P0 stories are groomed as
cleared.

**Changed by the PM's acceptance of PRD §9.7's PR-4 (PRD v9.2, D-82), 2026-12-11:** **one story added, S-90** (E-04,
V1 · P0: quote by the square foot, linear foot or room from what was said), because unit quantities touch saved rates,
drafting, questions, check this, changes, the money engine and the eval, and no one story owns them; nothing removed
or renumbered; now 90 (P0 82). **D-82:** "room" is a built-in saved-rate unit; a quantity said or typed in sq ft,
linear ft or rooms is drafted against the operator's own saved rate in that unit, with the quantity as said; any area
or quantity arithmetic is done by code (S-12), never the model; the AI never invents a quantity or a rate or converts a
unit; a missing quantity is asked for and blocks Issue as today (D-38); an approximation is marked "Check this" (`[H]` until D-86 in v9.5);
a differing unit is asked about; no saved item in the unit leaves the line unpriced (M-04). New: S-90 AC 1 to 9; MF-17
(per-unit lines, checked with Python `decimal`, ROUND_HALF_UP; rates reused from MF-1 and MF-3, so no new rates);
EV-20 (S-72); S-15 AC 6a (lettered so later AC numbers don't move); S-16 AC 10; S-19 AC 7; S-74 AC 17. Rewritten:
S-07 AC 1; S-12 AC 1. Stories whose criteria or citations changed (8): S-07, S-12, S-15, S-16, S-19, S-72, S-74,
S-90, plus the epic overview, sequencing, the money fixtures, spine, coverage and open-questions tables. New: OQ-51
(what D-82 doesn't settle). **The `checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's acceptance of PRD §9.7's PR-1 into MVP 1 (PRD v9.3, D-83), 2026-12-11:** **seven stories added,
S-91 to S-97, in a new epic E-16** (V1 · P0: send the link, the customer's page, approve and sign or decline, pay the
deposit, the operator's statuses, the deposit on the final invoice, and expired, replaced, declined and failed
states). The PM chose MVP 1 over product-lead's V1.1 recommendation. **S-81 is superseded** (kept with its number;
don't build from it); S-82 stays V1.1 for deposit invoices issued by hand. Now 97 stories (P0 89), 16 epics. **D-83:**
an issued estimate can go as a secure link through the share sheet; the customer reviews the exact version, approves
or declines, signs and pays a deposit; the operator sees viewed, approved, declined and the deposit's state; the
deposit is exact, can't be changed by the customer, is approved by the operator, counts only once verified and is
deducted from the final invoice; the page runs no AI. New: S-91 to S-97; **D-84** (five PM answers the same day: optional; a percentage the operator sets per estimate, of the total
including tax; credited on the final invoice; the difference refunded; the operator confirms each refund): MF-18 to
MF-20 (a 50% deposit `[H — example only]` on MF-17's and MF-1's totals; the credit; a refund of the difference);
S-96 retitled, with AC 7 and 8; S-27 AC 9; S-28 AC 6; S-29 AC 11; S-33 AC 9;
S-49 AC 11; S-66 AC 13; S-89 AC 8; S-72 EV-17 extended. Stories whose criteria or citations changed (11): S-27, S-28,
S-29, S-33, S-49, S-66, S-72, S-81, S-82, S-89, plus the epic overview, sequencing, money fixtures, spine, coverage
and open-questions tables. New: **OQ-52** (five questions that block build: the deposit rule, how it's recorded, Pro
or free, the signature, the provider flow and link) and **OQ-53** (eight that don't). CF-16 now also covers the link
(S-89 AC 8, S-97 AC 7). **The `checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's "Yes, free job too" (PRD v9.4, D-85), 2026-12-11:** no story added, removed or renumbered;
still 97. **D-85:** the estimate link, with its optional deposit, works on the Free plan's one free job (so a free user
can take it from estimate to paid, including at 0 AI drafts, D-81) and needs Pro on every other estimate; on Free,
another estimate's link opens the Pro upgrade and sends nothing. New criteria: S-91 AC 10, 11, 12; S-56 AC 9;
S-58 AC 8. Rewritten: S-91 AC 9 and Applicable for; S-97 AC 7; S-89 AC 8. Stories whose criteria or citations
changed (5): S-56, S-58, S-89, S-91, S-97, plus E-16's intro, the conflicts table (CF-16 narrowed: settled for the
link while the free job is open; the free job's link after it's done and sharing the PDF again stay open; CF-17 gains
a sent link after Pro lapses `[TBD — PM]`) and OQ-52 (3) (answered). **The `checks:` entry is still stale** and is
left unchanged here.

**Changed by the PM's "Yes, mark them all" (PRD v9.5, D-86), 2026-12-11:** no story added, removed or renumbered;
still 97. Every approximate quantity is marked "Check this", with no confidence threshold; the `[H]` is removed.
Rewritten: S-19 AC 7; S-90 AC 4. OQ-51 (4) closed, with a non-blocking eng-lead note on whether a threshold is needed
later. The app already does this (commit 6a3ffbe, DD-74). **The `checks:` entry is still stale** and is left
unchanged here.

**Changed by the PM's measurement and room decisions (PRD v9.6, D-87, amends D-82), 2026-12-11:** no story added,
removed or renumbered; still 97. **Measurements are multiplied** ("12 by 14" → 168 sq ft) by code, never the model,
and always marked "Check this" with the sum shown; not exact to 3 decimal places or out of range → the square feet are
asked for; a rate is never set from a measurement (chosen over "ask for square feet"; wall-area risk in PRD §14).
**Any room counts as a room:** a count with a room name is that many rooms; a price with a room name is 1 room at that
price ("you said"); a room named alone makes no quantity; rooms have no size. Already built in commit 82f221f.
Rewritten: S-90 AC 1, 3, 5, the Must-not, out of scope, open questions and test data; S-16 AC 10; S-07 out of scope
and open questions; S-72 EV-20. Stories whose criteria or citations changed (4): S-07, S-16, S-72, S-90, plus OQ-51
((1) to (3) closed). New wording that isn't validated is marked `[H]`. **The `checks:` entry is still stale** and is
left unchanged here.


**Changed by the PM's "can we add these" (PRD v9.8, D-88), 2026-12-11:** three stories added in E-16, none removed or
renumbered; 100 in all. **S-98** (the customer asks for changes with a comment), **S-99** (the operator sees it on
the job and acts on it) and **S-100** (the customer and operator thread), all priority `[TBD — PM]` and blocked on
**OQ-54** (nine open questions; none decided here). Edited: S-93 (Ask for changes beside Approve and Decline), S-95
(requests and messages on the job), S-97 (link closed to changes or messages, M-44); traces added to each. New
message IDs M-41 to M-45 are cited by ID only. Coverage gains R-70 and R-71. **The `checks:` entry is still stale**
and is left unchanged here.

**Changed by the PM's "let's do it all" (PRD v9.9, D-89), 2026-12-12:** six stories added in a new epic **E-17**
(morning briefing), none removed or renumbered; 106 in all. **S-101** (opt in or out, R-72), **S-102** (what it
covers, R-73), **S-103** (figures match Keel exactly, R-74), **S-104** (read only, R-75), **S-105** (stale and missing
data labelled, R-76), **S-106** (privacy and logging, R-77), all priority `[TBD — PM]` and blocked on the backend and
**OQ-55**; S-105 also on the eng lead's stale-data threshold. "Do it all" settles none of OQ-55. M-46 to M-50 are
cited by ID only. **The `checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's "Every delivery option" (PRD v9.10, D-90), 2026-12-12:** four stories added in E-17, none
removed or renumbered; 110 in all. **S-107** (ChatGPT custom GPT), **S-108** (MCP connector), **S-109** (Keel push),
**S-110** (Keel email), all tracing to new R-78, priority `[TBD — PM]`. S-107 and S-108 are blocked on the privacy
option (OQ-55 (3)); S-109 on R-67's scope and S-110 on **D-36** (OQ-55 (12)), which isn't changed. S-101 AC 2
amended. OQ-55 (2) closed; (3) and (12) updated. Everything else stays `[TBD]`. **The `checks:` entry is still
stale** and is left unchanged here.

**Changed by the PM's "Yes, send them" (PRD v9.11, D-91), 2026-12-12:** no story added, removed or renumbered;
still 110. R-67 is widened for the briefing and D-36 has one exception for the briefing email `[H — PM to confirm]`.
**S-109** (push) and **S-110** (email) are no longer blocked on OQ-55 (12); both stay blocked on the backend and the
eng lead's stale-data threshold, and S-110 also on the new **OQ-55 (13)** (email compliance and provider). Both say
they don't depend on OQ-55 (3) if they ship with no third-party AI (`[TBD — PM]`). S-107 and S-108 stay blocked on
OQ-55 (3). Edited: S-109 (status, AC 5, must-not), S-110 (status, AC 1, 3, 4, must-not). **The `checks:` entry is
still stale** and is left unchanged here.

**Changed by the PM's sign-in decision (PRD v9.12, D-92), 2026-12-12:** no story added, removed or renumbered; still
110. Criteria that contradicted D-92 are fixed, with the old text quoted: **S-01** (no sign-in step in onboarding: AC 1,
a new must-not, traces, dependencies, the server-side progress subtask struck); **S-02** (sign-in asked only at Pro or
a first estimate or pay link: title, design, traces, applicability, AC 1 rewritten, new AC 1a and 1b (decline; first-
sign-in upload), AC 4 and new AC 5 open on OQ-56 (4)); **S-23** (sync only for signed-in users: AC 2, 3); **S-65**
(Delete account only for signed-in users: applicability, new AC 8 on OQ-56 (3)). New **OQ-56** (1) to (5). **The
`checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's "Pro-only" (PRD v9.13, D-93), 2026-12-12:** no story added, removed or renumbered; still 110.
**S-101:** applies to Pro only (old text quoted); AC 1 says Pro operator; new AC 5 (a free user isn't offered the
opt-in; hidden or locked "Pro" `[design TBD — ux-lead]`) and AC 6 (Pro lapses: the briefing stops; telling the user
`[rule TBD — PM, OQ-56 (6)]`); new must-not (no briefing without an active Pro entitlement); traces, status, open
questions and test data updated. **S-107, S-108:** OQ-55 (9) removed from open questions. OQ-55 (9) and OQ-56 (1)
closed; OQ-56 (6) added. **The `checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's welcome-to-Pro request (PRD v9.14, D-94), 2026-12-12:** one story added, none removed or
renumbered; 111 in all. **S-111** (a slideshow on Home when a user becomes Pro, with one message about connecting the
morning briefing), at the end of E-10, tracing to new R-79; priority `[TBD — PM]`, blocked on **OQ-57**. Messages
M-51 to M-56 are cited by ID only. OQ-56 (6) is cross-referenced, not changed. **The `checks:` entry is still stale**
and is left unchanged here.

**Changed by the PM's "Auto-advance" (PRD v9.15, D-95), 2026-12-12:** no story added, removed or renumbered; still
111. **S-111:** AC 7 rewritten (auto-advances; interval and end behaviour `[TBD — ux-lead]`; dismissal as before; old
text quoted); new AC 7a (pause, stop or hide, WCAG 2.2.2), 7b (Reduce Motion), 7c (VoiceOver); traces, status and the
accessibility NFR updated. OQ-57 (3) and (7) narrowed; OQ-57 (1) stays open. **The `checks:` entry is still stale**
and is left unchanged here.

**Changed by the PM's "Say Coming later" (PRD v9.16, D-96), 2026-12-12:** no story added, removed or renumbered;
still 111. **S-111:** AC 5 and 6 rewritten for M-56's two variants (live: only live channels, opens the opt-in;
"coming later": no channel, date or action), with the old AC 6 quoted; new AC 6a (showing the slide again once a
channel goes live, `[rule TBD — PM, OQ-57 (8)]`); traces, status, open questions and test data updated. OQ-57 (1)
closed; (8) added. **The `checks:` entry is still stale** and is left unchanged here.

**Changed by the PM's question-card answers of 2026-12-14 (PRD v9.17, D-97 to D-102), 2026-12-14:** no story added,
removed or renumbered; still 111. **S-101:** AC 6 rewritten for D-97 (nothing sent after a lapse; M-57 on Home with
Renew; resumes on renewal with its settings; GPT and MCP access `[TBD — eng lead]`), old text quoted; status, traces
and test data updated; OQ-56 (6) closed. **S-107, S-108:** new lapse AC (6 and 5) for D-97. **S-109, S-110:** D-102
confirms the briefing email as the only email Keel sends; S-110's `[H — PM to confirm]` removed and old text quoted;
OQ-55 (12) closed. **S-111:** AC 2 (D-98, all six slides in order), AC 6a (D-101), AC 7 (D-99, My Biz → Plan) and AC 8
(D-100, only on re-subscribing) rewritten, old text quoted. OQ-57 (2), (4), (5), (8) closed; (9), (10) added.

**Changed by the PM's answers on OQ-57 (9) and (10) (PRD v9.18, D-103 to D-105), 2026-12-14:** no story added, removed
or renumbered; still 111. **S-111:** AC 4 (the live briefing slide's "Show me" opens the opt-in), AC 6 (no "Show me"
on "coming later"; D-96 stands), AC 6a (only the first channel to go live shows the slide; later ones are listed in
the settings, D-105), AC 7a (touch or focus pauses it, D-103) and AC 7c (VoiceOver and Switch Control focus pauses
it; `[H]` removed) rewritten, old text quoted; new AC 6b ("back on" variant, "Show me" opens the briefing settings,
D-104), 6c (the "back on" slide if a GPT or MCP link must be reconnected, `[TBD — eng lead + ux-lead]`), 10 ("Show
me" destinations; M-51 to M-55 still `[TBD — ux-lead]`) and 11 (M-57 never shows with the slideshow, D-104); a new
must-not; status, traces, NFR, open questions and test data updated. **S-101:** AC 2 (D-105, later channels listed in
the settings) and new AC 7 (D-104, M-57 removed once Pro is active). **S-107, S-108:** the lapse AC points to OQ-57
(11)(a). Coverage rows for R-72, R-78 and R-79 updated. OQ-57 (3), (7) and (9) narrowed, (10) closed, (11) added.
Message IDs cited only (M-46, M-51 to M-57); no copy written. **The `checks:` entry is still stale** and is left
unchanged here.

**Changed by the PM's answers of 2026-12-15 (PRD v9.19, D-106 to D-110):** no story added, removed or renumbered;
still 111. **S-111:** AC 2 (no "Show me" on the welcome and devices slides, D-106), AC 7 (one pass, no loop; seen
means Close or Done; never retires, D-107), AC 7a (resumes only on Play, D-107) and AC 10 (M-52 and M-53 → New; M-54 →
the latest estimate, or New, D-106) rewritten, old text quoted; status, traces, NFR, open questions and test data
updated. **S-64:** AC 1 gains D-108 (hardware keyboard told by the keyboard's height `[H]`; fallback `[TBD — PM]`).
**S-52:** AC 1 names the "Add cost" screen (D-109). **S-54** and **SG-06:** the pro-rata pre-tax split is confirmed
(D-110); only SG-06's refund remainder rule stays open. Coverage row for R-79 updated. OQ-57 (9) closed, (3) narrowed.
The `checks:` entry is left unchanged.

**Changed by "Add the tap" (PRD v9.21, D-112), 2026-12-16:** S-111 AC 7 and test data; no story added or renumbered.

**Changed by the PM's slideshow redesign (PRD v9.20, D-111), 2026-12-16:** no story added, removed or renumbered; still
111. **S-111:** AC 2 (an illustration on each slide), AC 7 (swipe, X to close, 10 seconds a slide, loops; seen means
closed with the X), AC 7a (no visible pause; hiding with the X; a held finger stops it `[H]`), AC 7b (no slide-in
animation, still auto-advances `[H]`) and AC 7c (VoiceOver never moves by itself `[H]`; Switch Control or keyboard focus
no longer pauses it) updated, old text quoted; status, traces, NFRs, events, open questions and test data updated.
Coverage row for R-79 updated. OQ-57 (3) closed, (7) narrowed. The `checks:` entry is left unchanged.
---

## Conflicts

Contradictions between the PRD, the design and the decisions, found while writing these stories. CF-01 to CF-11 were
**closed by the PM's decisions of 2026-12-10** (PRD v8, D-40 to D-55). CF-12 to CF-14 were **closed by the PM's
follow-up decisions of 2026-12-10** (PRD v8.1, D-56 to D-58). CF-15, new in v8.1, was **closed by the PM's follow-up
decisions on PRD v8.1** (PRD v8.2, D-61). CF-16 to CF-18, new in v9.0 (D-80), are **open**.

| ID | Conflict | Sources | Stories | Owner | Status |
|---|---|---|---|---|---|
| CF-01 | A part-paid, partly refunded job left the Open filter while it still owed money | R-30, R-33, R-35; C-20 | S-43 AC 8, S-47 AC 5, S-49 AC 6 | PM | **Closed by D-41:** Open and Paid follow the balance due; Refunded is a tag |
| CF-02 | "Money" or "Invoices"? | R-33, R-39; DD-48, DD-50 | S-04, S-47 | PM | **Closed by D-44:** the Invoices tab, Unpaid · Paid · All |
| CF-03 | Ask AI as help and as a records assistant | R-56, R-62; DD-49 | S-21, S-62, S-66, S-84 | PM | **Closed by D-46:** one Ask AI; the AI never sees records; record questions open a screen (S-84) |
| CF-04 | Manual refund above net received: cap or confirm? | R-25; F-21; DD-26 | S-45 AC 4 | PM | **Closed by D-48:** capped at net received; the rest can be added as a cost (MF-16) |
| CF-05 | Who gets the M-30 costs prompt? | R-4; M-30 | S-57 AC 5, S-85 | PM | **Closed by D-49:** every job paid in full with no costs gets a quiet card (S-85) |
| CF-06 | Typed capture is a chat in the design | R-10, R-11; DD-47 | S-14, S-16 | PM | **Closed by D-53:** a chat that saves the draft as it's built; issuing still needs the operator |
| CF-07 | The AI notice vs the build | R-51; DD-46 | S-03, S-87 | PM | **Closed by D-47:** one notice per build, stating exactly what's sent (S-87); see CF-12 |
| CF-08 | M-15 after a manual payment? | §9.3f; R-67; M-15 | S-44 AC 9, S-48 AC 6 | PM | **Closed by D-50:** in-app confirmation with Undo, no push |
| CF-09 | Accepting an expired estimate by voice | §9.3c P-04; D-18 | S-29 | PM | **Closed by D-51:** P-04 reaches expired estimates, unexpired first |
| CF-10 | Keel's accent colour | D-23; DD-45 | S-73 | PM | **Closed by D-45:** plum #8E2C8A; the dark shade #F09AE9 stays [H] until its contrast is checked |
| CF-11 | Who writes the note to the customer | D-39; DD-55 | S-13, S-74, S-83 | PM | **Closed by D-52:** the AI suggests; the operator accepts or edits; nothing reaches the customer unaccepted |
| CF-12 | **The D-47 notice omits estimate drafting.** D-47's release notice names Apple for speech and three features (draft changes, note suggestions, Ask AI) for the AI provider; drafting from a transcript (P-01, P-02) also calls a model (§9.3). Also, Apple transcription runs outside the AI gateway, so it isn't logged or metered there (S-66, S-67) | D-47; R-10, R-51; §9.3; S-66 AC 5 | S-03, S-66, S-87 AC 5 | PM + Legal + eng lead | **Closed by D-56:** the notice is built from one registered list of every AI-calling feature, estimate drafting included, and a test fails on an unlisted AI call (S-87 AC 1, 2, 5, 9; S-66 AC 10). The transcription half continues as CF-15 |
| CF-13 | **D-55's hard gate vs the drafting transcript.** D-55 (provisional) sets 0 customer or payment data sent to the AI. The drafting transcript can name the customer; D-52 removes the name only before a note suggestion | D-52, D-55; §9.3 data boundaries | S-15, S-66 AC 1, S-72 EV-17 | PM + eng lead (data review) | **Closed by D-58:** customer names, addresses and contact details may go to the AI (Keel only); the gate is 0 payment data in any outgoing AI request; no redaction of customer details |
| CF-14 | **D-41 vs declined, expired and void jobs.** D-41 says Open holds jobs with money due and Paid holds jobs with $0.00 owed; a declined or expired estimate owes nothing, and R-35 keeps them under Not won and All; a void invoice owes nothing either | D-41; R-35; C-23 | S-49 AC 3, S-47 AC 8 | PM | **Closed by D-57:** the ordered rule (balance due → Open; paid in full → Paid; declined or expired with no active invoice → Not won; else Open); void invoices ignored (S-49 AC 2, 7–10). **D-59** confirms "active invoice" as any invoice that isn't voided; the Invoices filter for void invoices was OQ-31, narrowed by D-59 and answered by D-67 (a void invoice is under All only) |
| CF-15 | **R-46 and R-47 vs D-56 on transcription (new, v8.1).** D-56 makes speech to text Apple's service (on the phone, or Apple's servers) and says Keel never receives the audio. R-46 logs transcription "where it goes through the gateway", and R-47 meters transcription per user, separately, with a cost cap in the server gateway. With no gateway call there's nothing to log, meter or cap there | D-56; R-46, R-47 | S-14, S-66 AC 5, S-67 AC 1, S-87 | PM + eng lead | **Closed by D-61:** R-46 and R-47 cover only the AI requests Keel pays for; for speech, Keel records only that a voice session ran and whether it worked, with no audio and no words (S-14, S-22, S-66 AC 5, S-67 AC 1, 6) |
| CF-16 | **Sharing on a view-only free account (new, v9.0).** D-80 says sharing opens the Pro upgrade; R-4 (c) says the paywall never blocks sharing again anything already issued, and S-27 builds that. Can a view-only account share the free job's documents again once the job is done? **v9.4, D-85:** settled for the estimate link while the free job is open (it works on the free job, Pro on every other estimate); still open: the free job's link once the job is done (opened or sent again; it can't be approved then, R-42), and sharing the PDF again | D-80; R-4 (c); D-85 | S-27, S-58 AC 4, S-89 AC 8, S-91 AC 12, S-97 AC 7 | PM | **Open, narrowed** (PRD §15) |
| CF-17 | **Pro lapsed and D-8 vs view-only Free (new, v9.0).** (1) R-5 lets a lapsed account share again, record payments and costs and draft with the free allowance, but not issue; view-only Free allows less. Does a lapsed account become view only? (2) D-8's replacement free job after a decline or expiry: on a view-only account (the 3 drafts used), a new estimate can't be started, so the replacement can come only from an existing draft, or not at all. (3) **v9.4, D-85:** what an already-sent estimate link does, and whether a new one can be sent, once Pro lapses | D-80; R-5, D-22; D-8, D-16; D-85 | S-56 AC 4, S-59 AC 5, S-89, S-91 AC 12, S-97 AC 7 | PM | **Open** (PRD §15) |
| CF-18 | **Design and copy assume 10 drafts and a paywall only at issue (new, v9.0).** `ux-copy.md` §2's free-drafts copy, DD-21's "count from 3 left" indicator (with 3 in total it would always show) and the paywall copy (§3.5); no view-only state or upgrade trigger in the design yet. Not edited here; `ux-lead` is updating the design docs | D-79, D-80; DD-21, DD-22; ux-copy §2, §3.5 | S-22 AC 1, S-58 AC 6, S-89 | `ux-lead` | **Open** |

---

## Open questions

Answered questions stay in the table with their answer, so references to them still resolve.

| ID | Question | Owner | Blocks | Status |
|---|---|---|---|---|
| OQ-01 | AG-2: an invoice from an estimate with a "Price to follow" line? | PM | — | **Answered by D-40** (S-33 to S-35, S-24 AC 9, S-82 AC 3) |
| OQ-02 | CF-01: a part-paid, partly refunded job in Open? | PM | — | **Answered by D-41** (S-49 AC 6) |
| OQ-03 | AG-3: does R-16 move into V1? | PM | — | **Answered by D-42:** P0 with real AI (S-74) |
| OQ-04 | Confirm C-20 and C-21 | PM | — | **Answered by D-43** |
| OQ-05 | Confirm C-22 | PM | — | **Answered by D-43** |
| OQ-06 | Eval set size, thresholds and owner | Eng lead | — | **Answered provisionally by D-55 [H]:** ≥ 200 phrasings per prompt type; ≥ 95% field accuracy; the eng lead owns it. Transcription and Ask AI routing thresholds remain `[TBD — eng lead]` |
| OQ-07 | Fee schedule values and the fee-estimate rounding rule | Eng lead | S-37 AC 1, S-46 | **Partly answered by D-55 [H]:** values come from the provider, cited, never typed in; rounded once, half up. The values themselves remain `[TBD — eng lead]` (SG-02) |
| OQ-08 | A manual payment above the balance | PM | — | **Answered by D-54** (S-86, MF-15) |
| OQ-09 | Event precedence; link after a failed payment; part payments below the link amount | Eng lead | S-41 AC 2 | **Partly answered by D-55 [H]:** status only moves forward; events processed once; a failed payment leaves the link active. Part payments below the link amount per provider remain `[TBD — eng lead]` (SG-16) |
| OQ-10 | Legal: retention defaults (D-30), receipt photos on deletion (C-24), transcript retention (SG-13), lock-screen version B (D-33), consented eval samples, money transmission and provider terms | Legal | Launch (S-65, S-15, S-48, S-72); not design | **Open** |
| OQ-11 | CF-07: the notice wording for the build that ships | PM + Legal | — | **Answered by D-47** (S-87); Legal's approval is OQ-25; drafting's place in it is CF-12 |
| OQ-12 | Carry DD-45, DD-48, DD-49 and DD-50 into the PRD? | PM | — | **Answered by D-44, D-45, D-46** |
| OQ-13 | Discount allocation; zero and negative totals (SG-03, SG-04) | Eng lead + accountant advisor | S-12 fixtures for those cases; S-24 AC 8 | **Open** |
| OQ-14 | Can a draft be saved with no customer (design Q-58)? | PM | S-13, S-16 AC 5 | **Open** (D-53's autosave makes a draft exist before a customer is known; see S-14 AC 8) |
| OQ-15 | What counts as one AI draft; the Pro fair-use reset (SG-08) | PM + eng lead | S-22 | **Narrowed by D-71 (PRD v8.7), D-72 to D-75 (PRD v8.8) and D-76 to D-78 (PRD v8.9):** on both plans, a draft counts only once AI has drafted or changed something in it, hand-added lines never count, and its edges are settled (S-22 AC 9–14); the free allowance stays a total, now 3 (S-22 AC 12; D-79, PRD v9.0). Still open: the fair-use reset; OQ-49; see also OQ-33 |
| OQ-16 | CF-04: refund above net received | PM | — | **Answered by D-48** |
| OQ-17 | CF-05: costs prompt for later jobs | PM | — | **Answered by D-49** |
| OQ-18 | CF-09: P-04 and expired estimates | PM | — | **Answered by D-51** |
| OQ-19 | Do open drafts pick up business-profile changes? | PM | S-06 AC 3 | **Open** |
| OQ-20 | A draft that references a customer who's then deleted | PM | S-11 | **Open** |
| OQ-21 | Defaults for expiry and terms; numbering prefix (SG-10); cost categories (SG-11); "export all data" contents (SG-12) | PM | S-06, S-25, S-35, S-52, S-65 | **Open** |
| OQ-22 | `agent_contexts/knowledge/INDEX.md` doesn't exist in this repo, so no index row was written | PM | Nothing | **Open** |
| OQ-23 | **The AI data review, narrowed by D-58 (v8.1).** Customer names, addresses and contact details may now go to the AI (Keel only), so the review no longer confirms their removal. It now covers: **payment data** (that no prompt, P-01 to P-03 or P-09 to P-11, sends any, including payment details said or typed into free text, which D-62 removes on the phone, its detection method `[H — eng lead]` being part of this review; hard gate EV-17), **the provider's terms** (no retention, no training, D-58), and that nothing from the records reaches P-09 and P-10 (D-46). Owner of the review `[TBD — PM]` | Eng lead + Legal | S-15, S-74, S-83, S-84 sending data to a provider [H — proposed blocking]; not design or build | **Open (new, v8; narrowed in v8.1, not fully answered)** |
| OQ-24 | Which AI provider (D-47). **v8.1, D-58:** a selection criterion is that it doesn't retain or train on the data | PM | S-66 AC 12, S-87 AC 2 | **Open (new, v8)** |
| OQ-25 | Legal approves the release wording of the AI notice before TestFlight (D-47). **v8.1:** Legal also signs off D-58's data rule (customer names, addresses and contact details to the AI provider) and the notice's statement that customer names and addresses are sent, and the wording for Apple's speech recognition (D-56) | Legal | S-87 AC 6; S-03; TestFlight | **Open (new, v8)** |
| OQ-26 | = CF-12 (drafting and the notice; Apple transcription outside the gateway) | PM + Legal + eng lead | — | **Answered by D-56** (the registered list, drafting included); the transcription half continues as CF-15 |
| OQ-27 | = CF-13 (the drafting transcript and the 0-customer-data gate) | PM + eng lead | — | **Answered by D-58** (customer details may go; the gate is 0 payment data) |
| OQ-28 | Names in AI requests: a customer change by voice (R-16) and a name in an Ask AI question (R-68) put a name in the request. Remove it first, or not support it? | PM + eng lead (data review) | — | **Answered by D-58:** the name may go; it's resolved on the phone and the customer is confirmed there before issue (S-74 AC 12, S-84 AC 5); **confirmed by D-60** for R-16, with guards (a saved customer, or a new one from the operator's details only; S-74 AC 12–13) |
| OQ-29 | Does Ask AI replace the "?" on each screen (DD-49), or sit beside it (R-62)? | PM + `ux-lead` | — | **Answered by D-69:** Ask AI replaces the "?" on each screen (S-62 AC 3, S-84 AC 11). Its consequences are OQ-44 to OQ-46 |
| OQ-30 | The costs card: where it shows besides the job (Home?); how "Not for this job" and "Stop reminding me" affect Home's "finished jobs with no costs"; whether skipping the free job's M-30 counts toward the 3; refunded jobs | PM | S-85 AC 8; S-57 | **Narrowed by D-68 (v8.6):** the card shows on the job and on Home; either dismissal, in either place, clears both and Home's item for that job (S-85 AC 1, 3, 5, 9; S-55 AC 7). Still open: whether skipping the free job's first-job M-30 counts toward the 3 `[TBD — PM]` (design Q-84), and refunded jobs (S-85 AC 8). **v8.7:** log row 29 confirms one dismissal counts once (S-85 AC 10), and **D-70 answers the free job's skip: it doesn't count toward the 3** [H] (S-85 AC 11, S-57 AC 6). Still open: refunded jobs (S-85 AC 8) |
| OQ-31 | Which Invoices filter shows draft and void invoices (D-44 names Unpaid · Paid · All only) | PM | — | **Answered by D-67 (v8.6):** draft and void invoices are under All only; a draft never in Unpaid or its amount-owed total; a void invoice never under Paid (S-47 AC 7, 8; S-36 AC 9). *Narrowed earlier by D-59 (v8.2)* |
| OQ-32 | = CF-14 (D-41 vs declined, expired and void jobs) | PM | — | **Answered by D-57** (S-49 AC 2, 7–10) |
| OQ-33 | Do draft changes (P-03), note suggestions (P-11) and Ask AI questions (P-09, P-10) count toward the free AI allowance and Pro fair use (R-47)? Also D-53's chat drafting count | PM + eng lead | S-22 AC 11, S-74, S-83, S-84 | **Narrowed by D-71 (PRD v8.7):** D-53's chat drafting count is replaced (a draft counts once AI has drafted or changed something in it, S-22 AC 9); a draft an R-16 change alters counts, as a draft (S-22 AC 11). **Still open:** whether each change (P-03) also counts separately, and whether note suggestions (P-11) and Ask AI questions (P-09, P-10) count. **Narrowed again by D-74 (PRD v8.8):** an accepted note suggestion makes a draft count on Pro, as a draft (S-83 AC 10; S-22 AC 13). **Still open:** whether each change or suggestion also counts separately, and whether Ask AI questions count. **Narrowed again by D-78 (PRD v8.9):** an edited suggestion makes a draft count if any of the AI's text goes into it; a dismissed one doesn't (S-83 AC 10; S-22 AC 13); D-77 applies this on the free account. **Still open:** as above |
| OQ-34 | Is "no record figure in an Ask AI reply" (EV-16) a hard gate? | Eng lead | S-72 AC 4, S-84 | **Open (new, v8)** |
| OQ-35 | When the note suggestion is offered: during drafting, or on request | `ux-lead` | S-83 AC 1 | **Open (new, v8)** |
| OQ-36 | A deposit % of a total that isn't final (a "Price to follow" line, D-40) | PM | S-82 AC 3 (V1.1) | **Open (new, v8)** |
| OQ-37 | **Payment data in free text (new, v8.1).** D-58's hard gate is 0 payment data in any outgoing AI request, but a transcript or chat message can contain a card number read out or bank details typed in. How does N-18 catch it (removed, or the request blocked), and what does the user see? | Eng lead (AI data review, OQ-23) | — | **Answered by D-62:** removed on the phone before any AI call, the rest sent, the operator told (M-40); not stored in the draft or logs; tested with planted numbers (S-88, S-66 AC 11, S-72 EV-17). The detection method stays `[H — eng lead]` |
| OQ-38 | = CF-15 (transcription logging and metering when Keel never receives the audio, D-56) | PM + eng lead | — | **Answered by D-61** (S-14, S-22, S-66 AC 5, S-67 AC 1, 6) |
| OQ-39 | **A new customer started by a change by talking or typing (new, v8.2, D-60).** When R-16 starts a new customer from details the operator gave, is it saved to the customer list straight away (so R-6's duplicate check, M-33, runs then, and Undo must remove it), or only when the operator confirms it on the phone? | PM + `ux-lead` | — | **Answered by D-63:** saved only when confirmed; until then it lives only on the draft, marked "New customer"; confirmed at the latest at the customer confirmation before issue, when the duplicate check (M-33) runs; Undo removes it and leaves nothing in the customer list (S-74 AC 13, 15; S-10 AC 4; S-16 AC 9) |
| OQ-40 | **A number removed that wasn't payment data (new, v8.2, D-62).** D-62 removes anything that looks like a card, bank account or routing number. What does the operator see and do when the removed number wasn't payment data (a long part number, a phone number), and can they put it back by hand? | PM + eng lead (with `ux-lead` for M-40) | — | **Answered by D-64:** M-40 offers "Add it yourself", which opens the line or note for the operator to type the number by hand; what's typed by hand stays on the phone and isn't sent to the AI; no "send it anyway"; detection should use checks real payment numbers pass, such as the card checksum `[H — eng lead]` (S-88 AC 7 to 11, S-74 AC 14, 16). The wrinkle it names continues as OQ-41 |
| OQ-41 | **A later AI change and a hand-typed field (new, v8.3, D-64).** On a later AI change (R-16), the hand-typed number is still removed from the outgoing request, so the AI's change must not overwrite or drop a field it couldn't see. How is that kept true? Recorded as the decision log states it; not decided here | Eng lead | S-74 AC 16, S-88 AC 11 | **Open (new, v8.3)** |
| OQ-42 | **Where "Add it yourself" leads (new, v8.3, D-64).** M-40's "Add it yourself" opens "the line or note". Which line, when the number was removed from a drafting transcript and the model never saw where it belonged? What does M-40 offer when there's no line or note at all (an Ask AI question, P-09, P-10)? Does M-40 show again when a hand-typed number is left out of a later request? | PM + `ux-lead` | — | **Answered by D-65:** "Add it yourself" asks "Add to which line?" (wording `[H — ux-lead]`), listing the draft's lines plus the note, with nothing picked in advance; in Ask AI, M-40 only says the number was left out and the question was asked without it, with no "Add it yourself"; M-40 doesn't show again for a number the operator typed in themselves, which later requests leave out quietly (S-88 AC 8, 12, 13; S-74 AC 14, 16; S-84 AC 10) |
| OQ-43 | **"Add to which line?" when the number has no line yet (new, v8.4, D-65).** D-65 lists the draft's lines plus the note. Should it also offer a new line, for a number that belongs on a line not yet on the draft, and what does it show on a draft with no lines? Recorded, not decided here | PM + `ux-lead` | — | **Answered by D-66 (v8.6):** "A new line" is the last row, adding an empty, unpriced line opened for the number ("Price to follow" on an estimate, D-38; blocks invoice issue until priced, D-40); on a draft with no lines, the sheet lists the note and "A new line" (S-88 AC 8) |
| OQ-44 | **What Ask AI shows with no connection (new, v8.6, D-69).** The written how-to steps worked offline from the "?"; Ask AI needs a connection and now replaces the "?". What does a tap on Ask AI show offline? Recorded, not decided here (design Q-89; PRD §15) | PM + `ux-lead` | S-84 AC 8 | **Narrowed by log row 27 (PRD v8.7):** My Biz → Help stays and opens the written steps offline, so there's always a way into help with no connection (S-62 AC 6). **Still open:** what a tap on Ask AI itself shows offline |
| OQ-45 | **Does Ask AI open with the current screen's how-to steps? (new, v8.6, D-69).** The "?" opened that screen's written steps in one tap; Ask AI opens a chat (DD-49). Recorded, not decided here (design Q-90; PRD §15) | PM + `ux-lead` | S-84 AC 11, S-62 AC 3 | **Open (new, v8.6);** not answered by log row 27 |
| OQ-46 | **How less confident users (D-10) find help without a "?" (new, v8.6, D-69).** They may not think to ask a chat, or read "Ask AI" as help. Recorded, not decided here (design Q-91, a Phase 0 test; PRD §15) | PM + `ux-lead` | S-84 AC 11 | **Narrowed by log row 27 (PRD v8.7):** My Biz → Help stays as a way in that doesn't depend on AI (S-62 AC 6). **Still open:** whether these users find help, from Ask AI or My Biz → Help (a Phase 0 test) |
| OQ-47 | **What counts toward the AI drafting limit, at the edges (new, v8.7, D-71).** (1) The log says "the monthly AI limit", but D-53, which D-71 amends, governed the free 10, which is in total; the PRD reads D-71 as the rule for both caps `[H — PM to confirm]`. (2) Does an AI change the operator undoes still make the draft count? (3) Does an accepted note suggestion (P-11) count as AI changing the draft? (4) Does a draft deleted after AI drafted something in it still count? (5) A drafting run cancelled or failed before anything was drafted is read as not counting `[H]`. (6) The eng lead confirms the count can be tracked. Recorded, not decided here (PRD §15) | PM + eng lead | S-22's D-71 edge | **Answered by D-72 to D-75 and log row 35 (PRD v8.8):** (1) D-71 is Pro's monthly limit only; the free 10 keep D-53's rule (D-72; S-22 AC 12); (2) an undone AI change still counts (D-73); (3) an accepted note suggestion counts as AI changing the draft (D-74); (4) a deleted draft still counts that month (D-75; S-22 AC 13); (5) a cancelled or failed run doesn't count (log row 35, in D-71; S-22 AC 14, S-21 AC 3); all `[H]`. (6) stays D-71's `[H — eng lead]`. What these leave open is OQ-48 |
| OQ-48 | **The free account's count, and what log rows 31 to 35 don't cover (new, v8.8, D-72, D-74, D-75).** (1) On the free account, a draft built entirely by hand, including with "A new line", can use up one of the 10, because D-72 keeps D-53's rule `[TBD — PM, if that's unwanted]`. (2) Is a free draft, once counted, given back if it's deleted or loses its customer or every line? D-75 covers Pro only `[TBD — PM]`. (3) Does a suggested note that's edited and then saved, or dismissed, count? D-74 covers an accepted one `[TBD — PM]`. (4) The free indicator and "that was your last free draft" speak of AI drafts, but a hand-built draft can now use one `[TBD — PM + ux-lead]`. Recorded, not decided here (PRD §15) | PM (+ ux-lead for (4)) | S-22 AC 1, 2, 12; S-83 AC 10; S-88 AC 8; S-05 AC 2 | **Answered by D-76 to D-78 (PRD v8.9):** (1) only AI work counts on the free account too; a draft built by hand, including with "A new line", never uses one of the 10, and the 10 stay a total (D-76; S-22 AC 9 to 12, S-88 AC 8); (2) once AI has drafted or changed something in a free draft, it counts even if the change is undone or the draft is deleted, and is never given back; a cancelled or failed run doesn't (D-77 `[H]`; S-22 AC 13, 14; S-20 AC 3); the customer and lines no longer decide the count; (3) an edited suggestion counts if any of the AI's text goes into the draft; a dismissed one doesn't (D-78 `[H]`; S-83 AC 10); (4) the indicator and "last free draft" stay accurate, since only AI work uses a draft (D-76; S-22 AC 2; S-05 AC 2 needs no change). What these leave open is OQ-49 |
| OQ-49 | **What log rows 37 to 39 don't cover (new, v8.9, D-76 to D-78).** (1) When no free drafts are left, or at Pro's fair-use limit, can a change by talking or typing (S-74) or a note suggestion (S-83) be made on a draft that hasn't counted yet? It would use a draft that isn't there. S-83 AC 9 offers no suggestion at the cap; S-74 and R-16 don't say. Under D-72 this rarely arose on the free account, because a draft with a customer and a line had already counted; under D-76 every hand-built draft is in this position `[TBD — PM + ux-lead]`. (2) Does a suggestion edited before saving until none of the AI's text is left count? D-78 counts one where any of the AI's text goes in `[TBD — PM]`. Telling whether any of the AI's text went into the note is part of D-71's `[H — eng lead to confirm it can be tracked]`. Recorded, not decided here (PRD §15) | PM (+ ux-lead for (1); eng lead for tracking) | S-22's edge at the cap; S-74; S-83 AC 10 | **Open (new, v8.9).** v9.0: D-81 blocks only "AI drafting" on the free job at 0, so (1) now also asks whether a change or suggestion on the free job is "AI drafting" (OQ-50 (6)) |
| OQ-50 | **What log rows 42 to 45 don't cover (new, v9.0, D-79 to D-81).** (1) What "the free job is done" means: its invoice paid in full (R-4 (a)'s moment, and PRD §12's "issued → paid"), its invoice issued, or something else; and whether a free job whose customer never pays keeps the account out of view only. (2) Whether Ask AI works on a view-only free account. (3) What view only means beyond the log's list: My Biz's customers, saved rates, tax, getting paid, notifications; costs and refunds on the free job once it's done; exporting all data and deleting the account; the walkthrough's practice job. (4) Before the free job is done, whether starting other estimates also needs Pro. (5) If the 3 drafts run out before any estimate is issued, which draft can still be issued as the free job. (6) Whether a change by talking or typing or a note suggestion on the free job at 0 counts as "AI drafting" (D-81; OQ-49 (1)). (7) Whether a tighter Free changes the Pro price test or KR5's target; the price stays D-26's pre-sale hypothesis. Recorded, not decided here (PRD §15) | PM (+ ux-lead for (3), (6)) | S-89; S-56 AC 3, 7; S-22 AC 15; S-05 AC 4; S-57 AC 7; S-84 | **Open (new, v9.0)** |
| OQ-51 | **What D-82 doesn't settle (new, PRD v9.2).** (1) ~~Does "room" need a size qualifier?~~ **Closed by D-87 (v9.6):** rooms have no size. (2) ~~Room types?~~ **Closed by D-87:** any room counts as a room. (3) ~~A dimensions helper?~~ **Closed by D-87:** measurements are multiplied by code and always marked "Check this", or asked for when not exact to 3 places or out of range. (4) ~~Is every approximate quantity marked "Check this"?~~ **Closed by D-86 (v9.5):** yes, every one (the app already does it, commit 6a3ffbe); non-blocking note: whether a confidence threshold is needed later [eng lead]. (5) Is "0 invented quantities, 0 model-converted units" (EV-20) a hard eval gate? (6) Quantity decimal places (already S-12's `[TBD — eng lead]`) | (1) to (4) closed (D-86, D-87); (5) eng lead; (6) eng lead | (5) S-72 EV-20, S-90 NFR; (6) S-12 | (1) to (4) closed; (5), (6) open (PRD §15) |
| OQ-52 | **What D-83 doesn't settle that blocks build (new, PRD v9.3).** (1) **The deposit rule's open parts** (D-84 settled: optional; a percentage the operator sets per estimate, no business default; of the total including tax, so of the priced total only with "Price to follow" lines; credited on the final invoice; the excess refunded; the operator confirms each refund): the percentage's range and decimal places [TBD — PM + eng lead]; rounding to the cent, proposed [H] once half up on the total (D-29) [TBD — eng lead + accountant advisor]; may an estimate with unpriced lines carry a deposit [TBD — PM]; how the credit shows (a line or a "less deposit paid" row) [TBD — `ux-lead` + accountant advisor]; tax on the credit [TBD — accountant advisor]; how the refund is issued (provider or recorded outside Keel) and refund fees [TBD — eng lead]. (2) **How a deposit on the link is recorded:** a deposit invoice created at approval, or a payment held against the estimate; and how it shows in Invoices, Jobs, the profit card and exports [TBD — PM + eng lead]. (3) ~~Pro or free~~ **Answered by D-85 (v9.4):** the free job too, Pro for every other estimate; the free job's link after the job is done stays in CF-16, a sent link after Pro lapses in CF-17. (4) **The signature:** typed, drawn or both; what's kept and for how long; the page's privacy notice; any bearing on the money-transmission question [TBD — Legal]. (5) **Provider flow and link:** Stripe and Square support for the deposit; deposit refunds; link token, expiry, revocation and hosting; whether R-28's token and idempotency rules apply [TBD — eng lead] | (1) PM, eng lead, accountant advisor, `ux-lead`; (2) PM + eng lead; (3) PM; (4) Legal; (5) eng lead | (1) S-91 AC 2, S-94 AC 2, S-96 AC 1, 3, 7, 8, MF-18 to MF-20; (2) S-94, S-96; (3) answered (S-91 AC 9 to 12, S-56, S-58, S-89 AC 8, S-97 AC 7); (4) S-93; (5) S-91 AC 6, S-92, S-94, S-97 | Open (PRD §15, v9.3 rows) |
| OQ-53 | **What D-83 doesn't settle that doesn't block build (new, PRD v9.3).** (1) Does the PDF share stay alongside the link? [H — PM: proposed yes]; (2) what "viewed" means, and whether recording views is acceptable [TBD — PM + Legal]; (3) undoing an acceptance made on the link, and a paid deposit then [TBD — PM]; (4) revising an estimate approved on the link with a deposit paid [TBD — PM]; (5) with no provider, approve and sign without a deposit? [H — PM: proposed yes]; (6) push notifications for approvals and deposits [TBD — PM + `ux-lead`]; (7) the page's accessibility level, language and branding [TBD — `ux-lead`]; (8) a success metric for the link [TBD — PM]; (9) when a deposit is set, does the approval count before the deposit is paid? [TBD — PM] | PM; Legal for (2); `ux-lead` for (6), (7) | S-27 AC 9, S-91 AC 3, 8, S-92 AC 4, S-93 AC 8, S-29 AC 11, S-95 AC 4, S-92 NFR | Open (PRD §15, v9.3 row) |
| OQ-54 | **What D-88 doesn't settle (new, PRD v9.8; asking for changes R-70, the thread R-71).** (1) Priority and phase: P0 with the link, or later? [TBD — PM] (2) Where the thread lives: the estimate link only, or the invoice too (which would extend D-83's exception to an invoice page)? [TBD — PM] (3) What a change request does: a "Changes requested" state? starts a revision automatically, or only tells the operator? can the same version still be approved? [TBD — PM] (4) How the operator is told: push (R-67 is payment-only), in-app, or email (Keel sends none, D-36)? [TBD — PM + ux-lead] (5) Photos from the customer? [TBD — PM] (6) Retention, moderation, abuse, payment numbers typed into messages, and whether a thread is ever sent to the AI (D-58, D-62) [TBD — PM + Legal + eng lead] (7) Free or Pro: D-85 parity? [H — PM: proposed parity] (8) Is the customer identified, or is the link anonymous? [TBD — PM + Legal] (9) The thread when a new version is issued: carry over, stay read only, or start fresh? [TBD — PM] | PM; Legal; eng lead; ux-lead | Yes, for S-98 to S-100 (all but (5), which defaults to text only) | Before S-98 is groomed |
| OQ-55 | **What D-89 doesn't settle (new, PRD v9.9; morning briefing R-72 to R-77).** (1) Release and priority [TBD — PM] (2) ~~Delivery~~ **closed by D-90: every option** (GPT action, MCP, Keel push, Keel email; R-78); still open: scheduling for GPT and MCP [TBD — eng lead], more than one channel at once [TBD — PM] (3) Privacy: (a) names and amounts to OpenAI, (b) counts and statuses only, (c) Keel builds it and the AI only rewords it, or no AI; does D-58 extend to an external assistant? [TBD — PM + Legal]; blocks S-107, S-108; push and email could ship first under (c) or with no AI [TBD — PM] (4) Validate the job first (JTBD §11.1)? [H — PM] (5) Window and time of day, time zones [TBD — PM; eng lead] (6) What counts as "due" [TBD — PM] (7) Payments included? [TBD — PM] (8) Empty day: "nothing changed" or nothing? [TBD — PM + ux-lead] (9) ~~Free or Pro (D-85)?~~ **closed by D-93: Pro-only** (no free allowance, unlike D-85's free-job link) (10) Deep links into the app? [TBD — PM + ux-lead] (11) Stale-data threshold and several devices [TBD — eng lead] (12) ~~Now a live conflict (D-90)~~ **Narrowed by D-91:** R-67 widened for the briefing; one D-36 exception for the briefing email. ~~Left open: (a) PM to confirm the narrow carve-out [H — PM to confirm]; (b) a broader D-36 change [TBD — PM]~~ **closed by D-102 (2026-12-14): the narrow carve-out is confirmed, no broader D-36 change**; no longer blocks S-109 or S-110 (13) **New (D-91):** briefing email sender identity, deliverability, unsubscribe, CAN-SPAM, provider [TBD — eng lead / Legal]; blocks S-110 | PM; Legal; eng lead; ux-lead | Yes, for S-101 to S-106 (all but (4), (7), (8), (10)) | Before S-101 is groomed |
| OQ-56 | **What D-92 doesn't settle (new, PRD v9.12; sign-in only for Pro and links).** (1) ~~The briefing needs synced data (sync design S-10): Pro-only, or does turning it on ask a free user to sign in?~~ **closed by D-93: Pro-only** (2) Metering without sign-in (S-11): how the free 3 AI drafts, the cost cap (R-47) and the free job (R-3) are counted for a user who isn't signed in (device id, App Attest), across reinstalls [TBD — eng lead] (3) Deleting the account applies only to signed-in users: what a user who isn't signed in sees instead, and whether the wording holds [TBD — PM + ux-lead] (4) Voluntary sign-in for backup before Pro or a link; what Account and sign out show and do [TBD — PM] (5) A free user not signed in on iPhone and iPad has separate records on each (D-11) [H — PM to confirm] (6) **New (D-93):** ~~Pro lapses with the briefing on: it stops; is the user told, and does it resume on renewal? [TBD — PM]~~ **closed by D-97 (2026-12-14):** nothing sent after the lapse; M-57 on Home with Renew; resumes on renewal with its earlier settings (S-101 AC 6); GPT and MCP access through the lapse [TBD — eng lead] | PM; eng lead; ux-lead | Yes: ~~(6) for S-101 AC 6~~ (closed); (2) for free-account AI drafting; (3) for S-65; (4) for S-02 AC 4, 5 | Before those stories are groomed |
| OQ-57 | **What D-94 doesn't settle (new, PRD v9.14; welcome-to-Pro slideshow, R-79).** (1) ~~The briefing slide while no channel is live: left out, or says what's coming?~~ **closed by D-96: "coming later"** (no channel, date or action) until a channel is live, then the live variant (2) ~~Which slides, how many, what order~~ **closed by D-98: all six, in R-79's order, each with "Show me"** (S-111 AC 2) (3) ~~Auto-advance or swipe~~ **auto-advance (D-95)**; **narrowed by D-103:** touching or focusing a slide pauses it; **narrowed by D-107:** resumes only on Play; seen means Close or Done; never retires by itself (design Q-165); one pass, no loop; **closed by D-111 (2026-12-15):** 10 seconds a slide, no separate pause control, swipe too, loops, seen means closed with the X; the pause on touch or focus, resume on Play and one pass are superseded; never retiring stands (S-111 AC 7, 7a) (4) ~~Shown once, or findable again?~~ **closed by D-99: once, plus My Biz → Plan** (S-111 AC 7) (5) ~~Renewal, restore, re-subscribing~~ **closed by D-100: only on re-subscribing** (S-111 AC 8) (6) Tips (R-61) and walkthrough (R-62) interaction [TBD — ux-lead] (7) Accessibility: **narrowed by D-95** (pause, stop or hide per WCAG 2.2.2, Reduce Motion and VoiceOver required) **and D-103** (focus with VoiceOver or Switch Control pauses it; superseded by D-111); **narrowed by D-111:** no visible pause; still open: whether hiding with the X is adequate for WCAG 2.2.2, with more reading time only by holding or swiping back and no pause on Switch Control or keyboard focus, and announcements [H — ux-lead] (S-111 AC 7a to 7c) (8) ~~**New (D-96):** show the briefing slide again once a channel goes live?~~ **closed by D-101: once, the live briefing slide alone** (S-111 AC 6a) (9) **New (D-98):** the "Show me" links: (a) ~~where M-51 to M-55's go, and whether M-54's repeats "try it on an estimate"~~ **closed by D-106: none on M-51 and M-55; M-52 and M-53 → New; M-54 → the latest estimate, or New (one action with "try it on an estimate" [H])** (S-111 AC 10); ~~the live briefing slide's~~ **closed by D-103: opens the opt-in**; (b) ~~fit with auto-advance~~ **closed by D-103: pause on touch or focus** (D-111: only while a finger is held); (c) ~~"Show me" on "coming later"~~ **closed by D-103: none; D-96 stands** (10) **New (D-97, D-100, D-101):** ~~(a) the briefing slide on re-subscribing with the briefing already on; (b) a second channel going live~~ **(a) closed by D-104: "back on", "Show me" opens the briefing settings, M-57 removed once Pro is active (S-111 AC 6b, 11); (b) closed by D-105: only the first channel shows the slide; later ones are listed in the settings (S-111 AC 6a)** (11) **New (D-104, D-105):** (a) the "back on" slide when a GPT or MCP link must be reconnected on renewal [TBD — eng lead + ux-lead]; (b) re-subscribing with the briefing off at the lapse: D-96's variants [H — PM to confirm]; (c) a newly live channel marked as new in the settings [TBD — ux-lead] | PM; ux-lead; eng lead for (11)(a) | Yes, for S-111 ((6), (7), (11)(a)) | Before S-111 is groomed |

---

## Review notes (Gate B: what's weak in this set)

- **The AI stories can't be fully accepted yet.** S-15 to S-22, S-29 (P-04), S-44 (P-06), S-52 (P-08), S-72, S-74,
  S-83 and S-84 depend on a Phase 0 corpus that doesn't exist; their eval tests are placeholders `[H]` by design (AG-1).
- **Four V1 AI features send data to a provider** (drafting S-15, S-74, S-83, S-84), and none can do so until the AI
  data review (OQ-23, now payment data and the provider's terms) and the provider choice (OQ-24) are settled. D-58 lets
  customer names, addresses and contact details go for Keel; the stories hold the line on payment data (hard gate
  EV-17) and on the customer being confirmed on the phone (S-16 AC 9, S-24 AC 10). Payment data said or typed into free text
  is now removed on the phone (D-62, S-88), with the detection method still `[H — eng lead]`; a false removal is
  added back by hand, on the line or note the operator picks, and never sent to the AI (D-64, D-65), and how a later
  change leaves that hand-typed field alone is open (OQ-41); speech is recorded only as a voice session that ran and whether it worked (D-61).
- **D-55's answers are provisional [H].** S-37, S-41, S-42, S-46 and S-72 are written to them; if the eng lead changes
  them, those criteria change.
- **Many NFRs have no number.** The PRD gives only "progress within 1 s" and a proposed "≤ 15 s" draft; every other
  performance figure is `[NFR TBD — eng lead]`.
- **Money edge rules are mostly settled now.** Overpayment (D-54, MF-15), the refund cap (D-48, MF-16) and fee
  rounding (D-55 [H]) are decided. Discount allocation, zero and negative totals, refund remainders and refunding
  everything received on a part-paid invoice are still open (SG-03, SG-04, SG-06, SG-19).
- **Design docs lag the PRD** (ux-lead to update; not edited here): the design §11 row 41 ("Sent" vs "Shared"), ux-flows
  §9 not marking C-20 to C-24 as applied, DD-18 superseded by D-45, and DD-47, DD-48, DD-49, DD-51 and DD-55 now
  carried with PRD decisions.
- **S-89 (view-only Free, v9.0) has more open edges than criteria.** What "the free job is done" means, what view only
  allows beyond records, the profile and Help, Ask AI, sharing again, and the lapsed account are all open (OQ-50,
  CF-16, CF-17), and there's no design for the state yet (CF-18). Groom it after those are answered.
- **E-14 (P1) stories are thinner** than P0 by intent; they'll need a full pass before V1.1 grooming.
- **The spine's Test column** cites story criteria and eval rows that have no corpus yet; treat those as planned
  tests, not passing ones.
