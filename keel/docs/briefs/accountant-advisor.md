---
type: brief
status: draft, approved by the PM to send (2026-12-14)
product: go-commerce-keel
feature: keel
audience: Accountant advisor
author: product-lead, for the PM to send
created: 2026-12-14
source:
  - keel/docs/prd/keel-mvp-1.md (v9.18; R-8, R-37, R-40, D-29, D-84, §9.7 PR-3, §10, §13, §15)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md §11 (Q-176, Q-192) and DD-100
  - keel/NEXT-STEPS.md (14 Dec 2026)
---

# Keel MVP 1: questions for the accountant advisor

**What Keel is:** the GO Commerce iPhone and iPad app for small trades. An operator quotes a job, invoices
it, gets paid through Stripe or Square, records costs with receipt photos, and sees what the job made.

**How to read this:** `[H]` is an assumption written down but not confirmed; `[TBD — owner]` is an open
question. Tags are copied as the files record them. Keel never infers or suggests a tax rate: the operator
sets their own, labelled "set by you; Keel doesn't check tax rules" (R-8). We're asking for your view on
how Keel records and presents money, not for tax advice to operators. Where something isn't recorded,
this brief says so.

## What's blocked until you answer, and why it matters

- **The estimate deposit (D-83, D-84) can't be built** until rounding, the credit's presentation and its
  tax treatment are settled: they block stories S-94 and S-96.
- **The profit card's "received before tax" figure** (R-37) and refunds (Q-176) rest on a proportional
  split you haven't confirmed yet. It's built on the phone that way today.
- **The accountant export (R-40, P1)** can't ship until you confirm the receipt-photo rule (Q-192) and the
  export format.

Ordered by what unblocks the most:

---

### 1. Deposit: tax treatment of the credit (D-84, item (5))
- **Question:** How should tax be treated on a deposit that is credited on the final invoice?
- **Context and assumption:** D-84: the deposit is an optional percentage set per estimate, of the total including tax, credited on the final invoice; any excess is refunded. Tax treatment `[TBD — accountant advisor]`. No assumption recorded.
- **Options:** not recorded.
- **What we need back:** your recommended treatment. **Blocks S-96.**
- **Where:** PRD §15 (deposit rule row, item (5)); D-84.

### 2. Deposit: how the credit shows on the invoice (D-84, item (4))
- **Question:** Should the deposit appear on the final invoice as a line, or as a "less deposit paid" row?
- **Context and assumption:** `[TBD — ux-lead + accountant advisor]`. No default recorded.
- **Options:** (a) a line; (b) a "less deposit paid" row.
- **What we need back:** a choice, with any reason ux-lead should know. **Blocks S-96.**
- **Where:** PRD §15 (deposit rule row, item (4)); D-84.

### 3. Deposit: rounding to the cent (D-84, item (2))
- **Question:** Is it right to round the deposit once, half up, on the total, as Keel rounds tax (D-29)?
- **Context and assumption:** proposed `[H]`, `[TBD — eng lead + accountant advisor]`.
- **Options:** only the proposal is recorded.
- **What we need back:** yes, or what you'd change. **Blocks S-94 AC 2.**
- **Where:** PRD §15 (deposit rule row, item (2)); D-84, D-29.

### 4. Q-176: how a refund splits before tax
- **Question:** When a refund is recorded, is splitting it between pre-tax amount and tax in the invoice's own proportion acceptable, and where does any rounding remainder go?
- **Context and assumption:** R-37 splits each payment and refund in the same proportion as the invoice's totals (received before tax = amount × invoice pre-tax total ÷ invoice total), rounded per R-13, "with any rounding remainder on the last payment that settles the invoice" `[H]`, `[TBD — eng lead + accountant advisor to confirm]`. Processing fees apply to the whole payment. Q-176: the refund split as built is proportional "with no remainder rule" `[TBD — eng lead + accountant advisor]`. The PRD §15 row asks the same of received money generally ("is proportional allocation acceptable to accountants?", Phase 1). Note: the design doc's H-23 marks the pro-rata split "Confirmed"; the PRD still records it as unconfirmed.
- **Options:** not recorded beyond the proportional method.
- **What we need back:** yes or no to the proportional split, and a remainder rule for refunds.
- **Where:** PRD R-37, §15 (pre-tax split row); design §11 Q-176, H-23; NEXT-STEPS "To do next" 3.

### 5. Q-192 / R-40: is a re-saved receipt "the original"?
- **Question:** Does a receipt photo re-saved with its metadata removed count as the original kept for the accountant export?
- **Context and assumption:** the photo is re-saved full size as a JPEG, which strips EXIF and GPS data, so it isn't byte-identical to the camera's file (DD-100). The PM closed Q-192 on 2026-12-14: it counts as the original `[H — confirm with the accountant advisor before the export ships]`.
- **Options:** not recorded.
- **What we need back:** yes or no. Before the export (R-40) ships.
- **Where:** design §11 Q-192, DD-100; PRD R-40.

### 6. The export format (R-40)
- **Question:** Does the export's content and format work for an accountant?
- **Context and assumption:** My Biz → Export produces, for a date range, a CSV and a PDF summary of invoices, payments (manual and verified marked), refunds, fees and costs, with receipt photos as a zip, labelled "a record, not tax advice". "Format checked with accountants" in Phase 0 (3 accountant conversations). The wording goes to Legal; the format to you.
- **Options:** not recorded.
- **What we need back:** what to add, drop or change.
- **Where:** PRD R-40, §10 (Tax), §13 (Phase 0).

### 7. Labour versus materials tax settings (R-8)
- **Question:** What do the target trades need in tax settings to handle labour versus materials?
- **Context and assumption:** taxability varies by state and Keel doesn't encode it. Today each line is taxable or not, from the saved item, editable per line; the user sets zero or more named rates and a default.
- **Options:** not recorded.
- **What we need back:** what settings, if any, are missing. Phase 0.
- **Where:** PRD §15 (labour vs materials row), R-8, §10.

### 8. PR-3: hiding line prices (only if the PM accepts it; with Legal)
- **Question:** Is a total-only estimate or invoice acceptable where tax must be itemised?
- **Context and assumption:** PR-3 is an undecided proposal `[H]`. R-13 and D-29 say every document shows the basis (line totals, taxable subtotal, tax rate, tax). `[TBD — accountant advisor + Legal]`, for invoices as well as estimates.
- **Options:** the proposal notes the switch could hide line prices but keep the tax basis, or the rule changes.
- **What we need back:** a view, only if the PM takes PR-3 forward.
- **Where:** PRD §15 (PR-3 row), §9.7 PR-3.

---

## Reply checklist

Please reply with the item number and your answer. Items in **bold** block stories.

- [ ] **1** Tax treatment of the deposit credit
- [ ] **2** Credit as a line, or a "less deposit paid" row
- [ ] **3** Deposit rounding (yes to the proposal, or a change)
- [ ] 4 Q-176: proportional split OK? Refund remainder rule
- [ ] 5 Q-192: re-saved receipt counts as the original (yes or no)
- [ ] 6 Export format: changes
- [ ] 7 Labour vs materials: settings needed
- [ ] 8 PR-3: view (only if the PM takes it forward)
