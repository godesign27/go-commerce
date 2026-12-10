---
type: stories
product: go-commerce-keel
feature: keel
feature_type: agentic # inherited verbatim from the PRD; side-effect type publish (PRD §9.3)
aliases: [Keel MVP 1 stories, Keel V1 stories, keel-mvp-1 stories]
status: draft
author: product-lead (story-generator)
created: 2026-12-10
updated: 2026-12-10
epics: 15
stories: 82 # P0 73 (S-01 to S-73) · P1 9 (S-74 to S-82, V1.1) · P2 0 (E-15 placeholder)
source:
  - keel/docs/prd/keel-mvp-1.md (v7, updated 2026-12-10; R-1 to R-67, P-01 to P-08, N-01 to N-17, G-01 to G-09, M-01 to M-35, D-1 to D-39; feature_type agentic, side-effect type publish)
  - keel/docs/jtbd/keel-jtbd.md (2026-11-28; JS-1 to JS-7, DO-1 to DO-25; read only)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (2026-12-10; F-0 to F-22, DD-01 to DD-57, Q-1 to Q-79; read only)
  - keel/docs/design/keel-mvp-1/ux-flows.md (2026-11-29; F-14 to F-22, C-1 to C-24; read only)
  - keel/docs/design/keel-mvp-1/ux-copy.md (copy deck by M-ID; cited, never quoted)
  - keel/docs/personas/tradesperson.md (Jess, the solo painter; [H])
upstream_checks: # carried from the PRD's own `checks:` entry, as an accepted-gaps trace
  - artifact: keel/docs/prd/keel-mvp-1.md
    target: story-generator
    at: 2026-12-10
    checked_against: 2026-12-10 # PRD v7
    blockers: 0
    gaps: 4
    accepted_by: PM
    accepted_gaps:
      - id: AG-1
        gap: "§9.3b example utterances are placeholders [H]"
        handling: "AI-prompt stories cite P-01 to P-08 by ID; any example phrasing is [H] 'replace with Phase 0 phrasings'; no final wording invented (S-15 to S-22, S-29, S-44, S-52, S-72, S-74, S-78)"
      - id: AG-2
        gap: "§15: can an invoice be made from an estimate with a 'Price to follow' line?"
        handling: "left undecided; every invoicing story carries the case as [TBD — PM] (S-33, S-34, S-35, S-82)"
      - id: AG-3
        gap: "R-16 priority: P1, §15 asks whether it moves into V1"
        handling: "written as V1.1 / P1 (S-74) with the open question flagged; the prototype already builds it (DD-51)"
      - id: AG-4
        gap: "§9.3f spine Story and Test columns empty"
        handling: "the PRD is not edited (PM rule); filled entries are proposed in this file's 'Traceability spine (proposed)' section"
    also_flagged: "v7 contradiction: a part-paid, partly refunded job leaves the Open filter on Jobs while it still owes money (CF-01); not decided"
published: []
---

# Keel MVP 1: story set

**Product:** Keel (GO Commerce; not a ZAIDYN product) · **Source:** [PRD v7](../prd/keel-mvp-1.md) ·
**Design:** [ux-keel-design.md](../design/keel-mvp-1/ux-keel-design.md), [ux-flows.md](../design/keel-mvp-1/ux-flows.md),
[ux-copy.md](../design/keel-mvp-1/ux-copy.md) · **Target release:** Phase 1 V1 pilot, then Phase 2 launch (all
P0); Phase 3 V1.1 fast-follow (P1); Later (P2), per PRD §13. There are no hard dates.

## How to read this set

- **Epics follow feature areas.** E-01 to E-13 are V1 (P0). E-14 is V1.1 (P1). E-15 is the P2 placeholder.
- **Every story traces** to R-n IDs, to JTBD desired outcomes (DO-n) and job stories (JS-n), and, where it
  touches the assistant or a gate, to the PRD's P-nn prompts, N-nn nodes, G-nn gates and M-nn messages (§9.3).
  Design flows (F-n) and design decisions (DD-n) are cited where they settle detail the PRD leaves to design.
- **No UI copy is invented here.** Messages are cited by M-ID (PRD §9.3e; words in `ux-copy.md` §2). Copy with
  no M-ID is cited by its `ux-copy.md` section, and the missing ID is listed under *Scope gaps* (SG-01). Where a
  criterion puts a term in quotation marks ("Price to follow", "Total so far", "Shared", "manual", "estimated
  fee", "profit before your own time"), it's the PRD's own requirement term, used so the criterion is testable.
  It isn't final wording.
- **Example phrasings are placeholders.** The PRD's §9.3b utterances are `[H]` (accepted gap AG-1). Tests cite
  the prompt ID (P-01 to P-08) and the phrasing category from §9.3b (casual, explicit, compound, by customer,
  by job title, by document number, follow-up, noisy audio). Any example phrasing in this file is marked
  `[H — replace with Phase 0 phrasings]`.
- **Side-effect type is `publish`** (PRD §9.3; D-36). So every state-changing story carries the *AI states,
  state-changing only* block: one line per gate, the commit boundary, partial success and the four-state
  terminal summary. Stories with no gate of their own say so rather than inventing one.
- **`[H]`** is a hypothesis carried from the PRD or design. **`[TBD — owner]`** is unknown. **`[rule TBD —
  owner]`** is a business rule the PRD doesn't settle: build nothing in its place. **`[NFR TBD — owner]`** is a
  performance number the PRD doesn't give. The plugin's system-limits reference covers ZAIDYN products only, so
  every number here comes from the PRD.
- **Estimates are blank.** GO Commerce has no tracker and no estimation scale yet.
- **Story IDs are durable.** Keep an ID with its story through splits and merges; a new story gets the next
  unused ID (S-83 onward). Never renumber.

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
- **AI-DATA (§9.3 data boundaries, GO Commerce rule):** customer contact records and all payment data (provider
  tokens, account details, bank details, card data, payment amounts tied to a customer) are never sent to an AI
  provider, and no Keel data is sent to another GO Commerce app. What may reach the model is listed in S-66.
- **LOG-REDACT (R-46, R-50, §9.4):** logs and analytics events never contain document contents, customer
  names, phone numbers, emails, addresses, receipt images, transcripts or audio; they hold references (IDs) and
  aggregate buckets only.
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
| MF-9 | MF-7 (paid in full), then a verified refund of $200.00 | Partly refunded · refunded $200.00 · net received $829.99 · refund before tax $196.30 · net received before tax $814.64 · balance due $0.00 · not in Owed |
| MF-10 | MF-7, then a verified refund of $1,029.99 | Refunded · net received $0.00 · not in Owed |
| MF-11 | MF-6 (part-paid $500.00), then a refund of $100.00 `[H — proposed, C-20]` | Partly refunded · refunded $100.00 · net received $400.00 · balance due still $529.99 · in Owed for $529.99 · refund adds $0.00 to Owed |
| MF-12 | MF-7 with recorded costs $84.00 + $230.00 and a provider-reported fee of $30.12 (synthetic) | Profit before your own time $666.82 ($1,010.94 − $314.00 − $30.12); cash view $666.82 |
| MF-13 | MF-12 after MF-9's refund; the fee stays a cost (DD-25; Q-38 open) | Profit before your own time $470.52 ($814.64 − $314.00 − $30.12) |
| MF-14 | Estimated fee from a **synthetic test schedule** of 3.0% + $0.25 (a test value only, not any provider's rate) on a $1,029.99 payment | $31.15 (31.1497, rounded half up `[H — D-29 covers lines and tax; applying it to fee estimates is assumed; rule TBD — eng lead]`) |

Discount allocation across a mix of taxable and non-taxable lines, and the result of a zero or negative total,
aren't settled by the PRD (SG-03, SG-04). No fixture asserts them.

---

## Epic overview

| Epic | Name | Release | Priority | Stories |
|---|---|---|---|---|
| E-01 | Onboarding, sign-in, navigation and My Biz | V1 | P0 | S-01 to S-06 |
| E-02 | Saved rates, tax and customers | V1 | P0 | S-07 to S-11 |
| E-03 | The money engine | V1 | P0 | S-12 |
| E-04 | Drafting an estimate (by hand, by voice, by text) | V1 | P0 | S-13 to S-23 |
| E-05 | Issue, PDF and share | V1 | P0 | S-24 to S-28 |
| E-06 | Estimate answers: accept, decline, expire, revise | V1 | P0 | S-29 to S-32 |
| E-07 | Invoicing | V1 | P0 | S-33 to S-36 |
| E-08 | Getting paid: provider, pay links, payments, refunds, Owed, notifications | V1 | P0 | S-37 to S-48 |
| E-09 | Jobs, Home, costs and the job profit card | V1 | P0 | S-49 to S-55 |
| E-10 | The free job, the paywall and Pro | V1 | P0 | S-56 to S-59 |
| E-11 | Learning: tips, the walkthrough and help | V1 | P0 | S-60 to S-62 |
| E-12 | iPad | V1 | P0 | S-63 to S-64 |
| E-13 | Privacy, trust and platform | V1 | P0 | S-65 to S-73 |
| E-14 | V1.1 fast-follow | V1.1 | P1 | S-74 to S-82 |
| E-15 | Later (R-53 to R-60) | Later | P2 | none (placeholder) |

**Sequencing (the real dependencies):**
1. **Foundations first:** S-12 (money engine), S-66 (AI gateway and data boundaries), S-68 (audit), S-69
   (tenant isolation), S-73 (design-system components), S-02 (account) and S-38 (payments adapter) unblock most
   others.
2. **The quote chain is sequential:** S-07/S-08/S-09 → S-13 → S-14 → S-15 → S-16/S-17/S-18/S-19 → S-24 → S-25
   → S-26 → S-27 → S-28. S-72 (eval gate) must pass before S-15 can be accepted for the pilot.
3. **Answers and invoicing:** S-25 → S-29/S-30/S-31/S-32 → S-33 → S-34 → S-35 → S-36. S-33 to S-35 also wait on
   the PM's answer to AG-2 for the "Price to follow" case only.
4. **Getting paid:** S-37 and S-38 → S-39 → S-40/S-41 → S-42 → S-43 → S-44/S-45/S-46 → S-47 → S-48.
5. **Jobs and profit:** S-49 → S-50/S-51; S-52 → S-53; S-46 + S-52 → S-54; S-55 last (it reads all of them).
6. **Free job and Pro:** S-59 (entitlements) → S-56 → S-58; S-54 + S-43 → S-57.
7. **Learning and iPad** run alongside, once the screens they point at exist.
8. **Fast-follow:** S-74 waits on the R-16 decision (AG-3, OQ-03) and on the AI-data decision for edits
   (design Q-64, Q-73).

### Gate coverage (G-01 to G-09: approve, cancel, what's irreversible)

| Gate | Approve covered in | Cancel covered in | Irreversible past it (stated in) |
|---|---|---|---|
| G-01 clarification | S-16 AC 1–3 | S-16 AC 5 | Nothing (S-16) |
| G-02 disambiguation | S-17 AC 1–4; S-29 AC 7; S-44 AC 6; S-52 AC 4 | S-17 AC 6 | Nothing (S-17) |
| G-03 validation warning | S-24 AC 1–6 | S-24 AC 7 | Nothing (S-24) |
| G-04 issue confirmation | S-25 (estimate); S-31 (extend); S-32 (revision); S-35 (invoice) | S-25 AC 6; S-32 AC 8; S-35 AC 6 | The version is frozen and numbered; the number is never reused (S-25, S-35) |
| G-05 share sheet | S-27 AC 1–3 | S-27 AC 4 | The client has the document; Keel can't recall it (S-27) |
| G-06 pay-link approval | S-39 AC 1–4 | S-39 AC 6 | A live link exists at the provider; deactivatable until paid; a payment through it is refundable only at the provider (S-39) |
| G-07 record confirmation | S-29 (accept); S-30 (decline); S-44 (payment); S-45 (refund) | S-29 AC 8; S-30 AC 7; S-44 AC 8; S-45 AC 8 | Nothing permanent: each is revertible or deletable with an audit entry (S-29, S-30, S-44, S-45) |
| G-08 void (and the G-08 pattern) | S-36 AC 1–3; pattern: S-11 (customer delete), S-45 AC 7 (manual refund delete), S-52 AC 7 (cost delete), S-65 AC 5 (account delete) | S-36 AC 6; S-11 AC 6; S-52 AC 7; S-65 AC 6 | The void is permanent; the number stays on record (S-36). Deletions per each story |
| G-09 retry-recovery | S-40 AC 3–5 | S-40 AC 6 | Nothing new is created until the check completes (S-40) |

---

## Traceability spine (proposed)

**This is a proposal, not the authoritative table.** The PRD's §9.3f spine is authoritative and still reads
"TBD at story stage" in its Story and Test columns. The PM's rule for this run is not to edit the PRD, so the
filled columns are proposed here for the PM to copy into §9.3f (accepted gap AG-4). Columns 1 to 7 are copied
from PRD v7 §9.3f unchanged. Test references are `S-nn AC n` (the story's acceptance criterion) or `EV-nn`
(the eval rows in S-72).

| Capability | Prompt ID | Slots | Node IDs | Gate IDs | Failure paths | Message IDs | Story | Test |
|---|---|---|---|---|---|---|---|---|
| Draft an estimate (R-10 to R-13) | P-01, P-02 | customer, lines, quantity, unit, rate, tax, title, expiry | N-01 to N-08 | G-01, G-02, G-03 | speech not understood; no rate; several matches; check this; AI unavailable; cap; offline; cancel | M-01 to M-05, M-11, M-12, M-18, M-20, M-25, M-31 | S-14, S-15, S-16, S-17, S-18, S-19, S-20, S-22, S-23, S-24 | S-14 AC 1–7; S-15 AC 1–9; S-16 AC 1–7; S-17 AC 1–7; S-18 AC 1–8; S-19 AC 1–6; S-20 AC 1–6; S-22 AC 1–8; S-23 AC 1–6; EV-01 to EV-06 |
| Change a draft (R-16, P1) | P-03 | target line | N-02 to N-08 | G-01, G-02 | several matches; no rate | M-02 to M-04, M-24 | S-74 (V1.1) | S-74 AC 1–8; EV-07 |
| Issue (R-17, R-24) | P-05 | document | N-09, N-10 | G-03, G-04 | offline; cancel | M-04 to M-06, M-08, M-18, M-25 | S-24, S-25, S-35 | S-24 AC 1–8; S-25 AC 1–10; S-35 AC 1–8 |
| Pay link (R-28, R-29) | P-05 | pay link decision | N-11, N-15 | G-06, G-09 | provider unavailable; ambiguous result; partial success | M-07, M-10, M-13, M-17 | S-39, S-40, S-41 | S-39 AC 1–9; S-40 AC 1–8; S-41 AC 1–6 |
| Share (R-19) | P-05 | recipient and app | N-12, N-13 | G-05 | share cancelled (partial success) | M-09, M-13 | S-27, S-28 | S-27 AC 1–8; S-28 AC 1–5 |
| Record acceptance and convert (R-20, R-22) | P-04 | estimate | N-03, N-04, N-16, N-08 | G-02, G-07 | several matches; cancel | M-03, M-21, M-18 | S-29, S-33 | S-29 AC 1–9; S-33 AC 1–7; EV-08 |
| Record a decline (R-20) | — (UI only in V1) | estimate version, reason | N-16, N-17 | G-07 | offline; sync failed; free job | M-21, M-32, M-35 | S-30 | S-30 AC 1–9 |
| Record a manual payment (R-31) | P-06 | invoice, amount, method, date | N-03, N-04, N-16, N-13 | G-02, G-07 | several matches; amount above balance | M-03, M-22, M-15 | S-44 | S-44 AC 1–10; EV-09. **Note:** M-15 is listed in §9.3f, but R-67 says manual records never notify; S-44 AC 9 asserts no M-15 notification (see CF-08) |
| Payment events (R-29, R-30) | — (provider event) | — | N-15 | — | duplicate; out of order; failed; refunded | M-14 to M-16 | S-42, S-43, S-48 | S-42 AC 1–9; S-43 AC 1–8; S-48 AC 3–6 |
| Void (R-25) | — (UI only in V1) | document | N-16 | G-08 | has confirmed payments | M-23 | S-36 | S-36 AC 1–9 |
| Payment reminder (R-34, P1) | P-07 | invoice | N-02 to N-08, N-12 | G-02, G-05 | AI unavailable | M-03, M-09, M-11 | S-78 (V1.1) | S-78 AC 1–6; EV-10 |
| Record a job cost (R-36) | P-08 | amount, job | N-03, N-04, N-16 | G-02 | several matches; unassigned | M-02, M-03 | S-52, S-53 | S-52 AC 1–9; S-53 AC 1–5; EV-11 |
| Near-miss refusals | all | — | N-02, N-14 | — | refused | M-19 | S-21 | S-21 AC 1–6; EV-12, EV-13 |

**Rows the PRD's spine doesn't have, proposed for the PM to add.** Each is a gate or failure path the stories
cover but §9.3f doesn't list. They're proposals; nothing here changes the PRD.

| Capability (proposed row) | Prompt ID | Node IDs | Gate IDs | Failure paths | Message IDs | Story | Test |
|---|---|---|---|---|---|---|---|
| Record a manual refund (R-31, D-35) | — (UI only; "Refund Dave" is a near-miss) | N-16, N-17 | G-07; delete uses the G-08 pattern | amount above net received; offline; sync failed | M-22, M-35 | S-45 | S-45 AC 1–10 |
| Revise or extend an estimate (R-20, R-21) | — (UI only in V1) | N-08, N-09, N-10 | G-04 | discard draft; previously accepted | M-06, M-18 | S-31, S-32 | S-31 AC 1–8; S-32 AC 1–10 |
| Undo decline / undo acceptance (R-20, D-19) | — | N-16 | G-07 | newer version issued; invoice exists | M-21 | S-29, S-30 | S-29 AC 5–6; S-30 AC 5–6 |
| AI drafting allowance (R-47, D-34) | P-01 | N-15 | — | free cap; Pro fair use; lapsed | M-20 | S-22 | S-22 AC 1–8 |
| Offline write and sync (R-44) | — | N-17 | — | sync failed; two-device conflict | M-25, M-35 | S-23 | S-23 AC 1–6 |
| Prompt injection in a transcript (§9.3b) | P-01 | N-02 | — | instruction inside job text | — | S-21, S-72 | S-21 AC 5; EV-13 |

**Empty cells reported, not filled:** none in the proposed Story column. In the Test column every row cites
story criteria; eval rows EV-01 to EV-13 have no corpus yet (Phase 0 provides it), so their pass thresholds
other than the hard gates are `[TBD — eng lead]` (S-72).

---
## Scope gaps identified

Things the PRD doesn't settle, surfaced for the PM rather than decided here. Conflicts between sources are
listed separately in *Conflicts* at the end of this file (CF-n), and questions in *Open questions* (OQ-n).

| ID | Gap | Affects | Suggested owner |
|---|---|---|---|
| SG-01 | **Messages a story needs that have no PRD M-ID.** The copy exists in `ux-copy.md` (cited by section) but §9.3e has no ID for: the free AI drafts-left indicator and "that was your last free draft" (ux-copy §2, "Free AI drafts left, no M-ID"); "Price to follow", "Total so far" and the count of items with a price to follow on screen, PDF and share message (D-38, wording [H]); the paywall, Renew Pro and purchase-failed states (ux-copy §3.5); the Pro-ended Home notice; microphone permission denied; the "saved on this phone" sync status; the lock-screen and unlocked notification strings (ux-copy §3.6, DD-20); the delete-account screens (ux-copy §3.10); customer archive and delete warnings (ux-copy §3.8). Stories cite the section and mark these `[copy — ux-lead; no M-ID]` | S-03, S-18, S-22, S-23, S-26, S-27, S-48, S-58, S-59, S-65, S-11 | PM + `ux-lead` |
| SG-02 | **No fee schedule values or fee rounding rule.** R-32 needs a configured per-provider schedule with an effective date; no values are given, and D-29 covers lines and tax, not fees. MF-14 uses a synthetic test schedule only | S-46, S-54 | Eng lead |
| SG-03 | **Discount allocation when a document has both taxable and non-taxable lines.** R-13 says discounts apply before tax but not how a document-level discount splits between the taxable and non-taxable parts | S-12, S-13 | Eng lead + accountant advisor |
| SG-04 | **Zero and negative totals.** R-13 requires fixtures for "zero and negative cases" but not the expected behaviour (for example, a discount larger than the subtotal: blocked, or floored at $0.00?) | S-12, S-13, S-24 | Eng lead + PM |
| SG-05 | **Overpayment.** R-31 asks for confirmation when a manual payment exceeds the balance (M-22) but doesn't say what the balance becomes (a credit, $0.00 with a recorded overpayment, or something else) | S-44, S-43, S-47 | PM + eng lead |
| SG-06 | **Pre-tax split of refunds.** R-37 defines the remainder rule for payments ("on the last payment that settles the invoice") but not for refunds | S-43, S-54 | Eng lead + accountant advisor |
| SG-07 | **Out-of-order event precedence** is `[TBD — eng lead]` in R-29 | S-42 | Eng lead |
| SG-08 | **What counts as one AI draft, and the fair-use reset** (design Q-34, Q-35) | S-22 | PM + eng lead |
| SG-09 | **Text field limits** are `[TBD — eng lead]` (§9.3c: 255 default; line descriptions 1,000 [H]; notes 2,000 [H]; D-39 sets the note to the customer at 1,000) | S-06, S-09, S-13, S-52 | Eng lead |
| SG-10 | **Defaults** for estimate expiry and payment terms (design Q-18), and the numbering prefix format (R-2) | S-06, S-25, S-35 | PM |
| SG-11 | **Cost categories:** the "short fixed list" (R-36) isn't defined (design Q-19) | S-52 | PM |
| SG-12 | **"Export all data" (R-51) has no format or contents.** R-40 (P1) defines the accountant export; R-51's P0 export doesn't say what's in it or in what format | S-65 | PM + eng lead |
| SG-13 | **Transcript retention after issue** is `[TBD — Legal]` (R-10), and "unless the user keeps it" has no control specified | S-15, S-65 | Legal + PM |
| SG-14 | **Deleting a manual payment:** R-31 allows it "with an audit entry" but doesn't name the confirmation pattern; the design uses the G-08 pattern for a manual refund (F-21). The stories apply the G-08 pattern to both `[H]` | S-44, S-45 | PM + `ux-lead` |
| SG-15 | **Licence number, signature line, state notices** (design Q-67, Q-70) aren't in R-2 or R-18. Not added; listed so the PDF stories aren't mistaken for complete in those states | S-06, S-26 | PM + Legal |
| SG-16 | **Pay-link part payments:** whether Stripe and Square each allow a payment below the link amount is `[TBD — eng lead]` (R-28); and whether a pay link stays active after a failed card payment (design Q-46) | S-41, S-42 | Eng lead |
| SG-17 | **Re-authentication for account deletion** is `[H — eng]` (flow 19c, DD-40) | S-65 | Eng lead |
| SG-18 | **Processing fees on a refunded payment** (design Q-38): whether the providers return the fee decides whether profit keeps it as a cost. MF-13 assumes it stays (DD-25) | S-46, S-54 | Eng lead |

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
**Traces to:** R-1 · R-2, R-7, R-8, R-27, R-51, R-62 · D-2, D-23, D-24 · JS-1, JS-3 · DO-1, DO-3 · KR2
**Applicable for:** iPhone and iPad (IPAD-BASE); new accounts only. A returning user lands on Home (S-55).
**Impact areas:** account (S-02) · business profile (S-06) · tax (S-08) · saved rates (S-07) · getting paid (S-37) · AI notice (S-03) · walkthrough offer (S-61) · tips (S-60) · events (S-70)

**Acceptance Criteria**

*Functional Requirements*
1. Given a first launch, when onboarding starts, then the steps appear in this order: Welcome (states the
   first job is free with no card needed) → account sign-in (S-02) → Business basics → Default tax → Saved
   rates → Getting paid → Microphone and AI notice (S-03), with a progress indicator "step n of 6" on the six
   numbered steps (R-1).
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
**Optional engineering subtasks:** persist onboarding progress server-side so it resumes on another device `[H]`.
**Dependencies:** S-02, S-06, S-07, S-08, S-37, S-03, S-73.
**Open questions:** step order is [H], tested in the prototype (R-1 notes).
**Test data needs:** a fresh synthetic account; "Test Painting Co."
**Labels / components:** v1 · onboarding · **Estimate:** —

---

## [S-02] Sign in once with my GO Commerce account

**Format:** User story · **Dimensions:** UI · Backend · Integration
**Story Summary (Description):** As a solo tradesperson, I want to sign in with Apple, Google or email using
one GO Commerce account, so that if I already use another GO Commerce app I don't make a second account.
**Design:** F-0 (account step); R-66's Account row
**Traces to:** R-1 (sign-in before step 2) · R-5 (separate subscription) · R-66 (Account row) · D-24
**Applicable for:** all devices; new and returning users.
**Impact areas:** shared GO Commerce identity · entitlements (S-59) · My Biz Account row (S-05) · account deletion (S-65)

**Acceptance Criteria**

*Functional Requirements*
1. Given a new user, when they choose Apple, Google or email, then a GO Commerce account is created and Keel's
   onboarding continues at Business basics.
2. Given someone who already uses another GO Commerce app (for example Listly) signs in with that account, then
   they're signed in, and a screen says one sign-in covers both `[copy — ux-lead, per the app-identity guideline
   row 6]`.
3. Given a signed-in user, when they open My Biz → Account, then it shows "Your GO Commerce account", the email,
   the GO Commerce apps the account is used in, and each app's plan separately (R-66, D-24).
4. Given sign out, then local data stays protected and the next launch asks for sign-in.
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
**Open questions:** none beyond §15's name clearance (not blocking design).
**Test data needs:** synthetic accounts: one new, one already used in a Listly test environment.
**Labels / components:** v1 · account · **Estimate:** —

---

## [S-03] Be told how my voice is used before I record

**Format:** User story · **Dimensions:** UI · Backend
**Story Summary (Description):** As a solo tradesperson, I want to know before my first recording that what I
say is transcribed and processed by an outside AI provider and that the audio is deleted, so that I can decide
to talk or type.
**Design:** F-0 (mic and AI notice); ux-copy §3.10; design Q-57 (notice wording for the stand-in build)
**Traces to:** R-51 (first sentence) · R-1 step 6 · R-52 (tap-to-start) · D-30 · §10 AI processing
**Applicable for:** all devices; shown in onboarding before the iOS microphone prompt; re-readable from My Biz → Privacy and data.
**Impact areas:** microphone permission · capture (S-14) · privacy (S-65)

**Acceptance Criteria**

*Functional Requirements*
1. Given onboarding reaches step 6, when the notice shows, then it states that speech is transcribed and
   processed by a third-party AI provider and that audio is deleted right after transcription (R-51, D-30),
   before the iOS microphone prompt is triggered.
2. Given the user continues, then the iOS microphone prompt shows; given they deny it, then onboarding still
   completes and capture offers typing (S-14).
3. Given My Biz → Privacy and data, when the user opens the AI and voice notice, then the same notice shows.
- [ ] Must not: the microphone isn't opened before the notice has been shown once.
- [ ] Edge: the notice wording depends on the build: the current prototype uses Apple speech recognition and a
  rule-based stand-in, not an AI provider (DD-46, design Q-57). The shipped wording is `[TBD — Legal]` and must
  match what the shipped build actually does (see CF-07).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE.
- [ ] EVT: microphone permission outcome (S-70).

*AI states* — Pattern: none (a notice). No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** the App Store privacy labels (release checklist, §10).
**Dependencies:** S-01; Legal's wording.
**Open questions:** OQ-11 (notice wording vs the build).
**Test data needs:** none.
**Labels / components:** v1 · privacy · ai · **Estimate:** —

---

## [S-04] Move around Keel with the tab bar

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson, I want five fixed tabs with New in the middle, so
that I can start an estimate from anywhere and get back to where I was.
**Design:** R-39; DD-15 (My Biz label); DD-12 (iPad top bar, [H]). **Not** DD-48/DD-50's "Invoices" tab (CF-02)
**Traces to:** R-39 · R-66 · D-13 · JS-1
**Applicable for:** iPhone (bottom bar); iPad regular width in the iPadOS tab-bar position [H — `ux-lead`].
**Impact areas:** every screen · New capture (S-14) · My Biz (S-05)

**Acceptance Criteria**

*Functional Requirements*
1. Given any main screen, then the tab bar shows Home, Jobs, New (central), Money, and the business avatar with
   the visible label "My Biz" (R-39). The order of the first four is [H].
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
**Open questions:** CF-02 (Money vs Invoices tab).
**Test data needs:** none.
**Labels / components:** v1 · navigation · **Estimate:** —

---

## [S-05] Find every business setting under My Biz

**Format:** User story · **Dimensions:** UI
**Story Summary (Description):** As a solo tradesperson, I want one My Biz screen behind my business avatar,
so that I always know where my profile, customers, rates, tax, payments, plan and help live.
**Design:** F-10; DD-15; DD-28
**Traces to:** R-66 · D-13, D-23, D-24, D-37
**Applicable for:** all devices; with or without Pro.
**Impact areas:** S-06, S-09, S-07, S-08, S-37, S-59, S-62, S-60, S-65, S-48, S-79 (P1 export)

**Acceptance Criteria**

*Functional Requirements*
1. Given the fifth tab, then it shows the uploaded logo, or the business-name initials when there's no logo,
   with the label "My Biz"; it updates as soon as the logo or business name changes.
2. Given My Biz opens, then the screen is titled "My Biz" and holds, in R-66's order: business profile and logo;
   customers; notifications; saved rates; tax; getting paid; plan with the free-job counter (and, on a free
   account, the AI drafts left, DD-21); Help with Show tips again; export (P1, hidden until S-79 ships `[H]`);
   privacy and data; Account (S-02); sign out; and, last, About Keel with app name, version, build, "from GO
   Commerce" and legal links (D-23).
3. Given each row, when tapped, then it opens the screen owned by its story.
- [ ] Must not: the app name isn't repeated in permission prompts or notifications (D-23).
- [ ] Rest of the functionality should remain As-Is.

*Non-Functional Requirements*
- [ ] A11Y-BASE; IPAD-BASE.
- [ ] EVT: My Biz opened.

*AI states* — not applicable. No gate, commit boundary or terminal summary of its own.

**Out of scope (this story):** each row's own screen (its story).
**Dependencies:** S-04.
**Open questions:** "My Biz" label is tested in Phase 0 (RQ-6, §15); export row visibility before V1.1 `[H]`.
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
**Traces to:** R-7 · R-12 · D-4 · JS-2 · DO-5, DO-6
**Applicable for:** all devices; with or without Pro.
**Impact areas:** AI drafting (S-15, S-18) · manual editor (S-13) · rate hints (S-75, P1)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Saved rates, then the user can add an item with name, type (labour or material), unit (hour,
   day, each, sq ft, linear ft, gallon or custom), rate, optional materials cost and markup, taxable yes/no; the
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

**Out of scope (this story):** CSV import (S-80); rate hints (S-75).
**Dependencies:** S-12, S-73.
**Open questions:** none.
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
**Impact areas:** drafting (S-17) · Jobs (S-49) · Owed (S-47)

**Acceptance Criteria**

*Functional Requirements*
1. Given My Biz → Customers, then customers show A–Z, filtered Active (default) or Archived.
2. Given 10 or more customers [H], then a search field appears, matching name, phone and email, tenant-scoped.
3. Given a customer, when opened, then detail shows contact, jobs, documents and amount owed (from the money
   engine), plus New estimate for this customer, which opens S-14 with the customer prefilled.
4. Given tapping the phone or email, then the user's own phone, messages or mail app opens (DD-37); Keel sends nothing.
5. Given no customers, then the empty state says customers are added when a job is quoted `[copy — ux-copy §3.8]`.
- [ ] Edge: a customer with no phone or email shows the prompt to add one to send them estimates (§9.1 states).
- [ ] Must not: customer data never leaves this tenant (TENANT) or reaches an AI provider (AI-DATA).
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
**Traces to:** R-6 · M-33 · D-21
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
4. Given a customer is created inline while drafting, then the same validation and M-33 check apply.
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
**Impact areas:** pickers in drafting · Owed · jobs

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
the estimate, invoice, Owed and profit card always agree and are exact to the cent.
**Design:** DD-10 ("How this is calculated" on every total)
**Traces to:** R-13 · D-29 · R-30, R-32, R-37 (formulas) · §9.2b Money and tax · KR4 · CalculateDocument (§9.4)
**Applicable for:** server and phone (the phone computes for offline drafts; both must give identical results).
**Impact areas:** every document, Owed, Home, Jobs, profit card, exports

**Acceptance Criteria**

*Functional Requirements*
1. Given each fixture MF-1 to MF-13, when calculated, then the result equals the expected value in the fixture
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
**Test data needs:** MF-1 to MF-14.
**Labels / components:** v1 · money · launch-gate · **Estimate:** —

---
