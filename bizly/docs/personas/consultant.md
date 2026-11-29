# Persona: Sam, the freelance consultant

> **Status:** Proto-persona (hypothesis), built from the Bizly JTBD (§1.2, §1.4, §8.2) and PRD v3 (§6, D-1, §13). Every claim is **[H]** unless it cites a decision or `[PKG]`.
>
> **App:** Bizly (can use Pro; nothing adapts for them in V1)
> **Role:** **Secondary, later.** The second segment after the tradesperson (D-1), designed for in **V1.2** (PRD §13).

---

## Snapshot

**Sam** is an independent brand and marketing consultant (an invented person) who works alone from a
laptop. Sam sells a few scoped engagements a month and bills by milestone or monthly retainer (JTBD §1.2) `[PKG]`.

| | |
|---|---|
| **Work** | Engagements scoped in a proposal or statement of work (SOW): scope, assumptions, exclusions, milestones `[PKG]` |
| **Tech comfort** | **High (4 of 5)** [H]. Lives in documents, email and a calendar; types quickly |
| **Devices** | Laptop for the work and the paperwork; phone for email and messages [H] |
| **Volume** | Few documents a month, each high value (JTBD §1.4) [H] |
| **Main cost** | **Sam's own time**, not materials. Receipts matter little; time tracking matters more (JTBD §1.4) [H] |

## Where Sam's jobs diverge from the tradesperson's (JTBD §1.4)

| | Jess (trades) | Sam (consultant) |
|---|---|---|
| Core document | Itemised estimate: labour + materials | **Proposal / SOW** with scope, exclusions, milestones (JS-8) |
| Where pricing breaks | Forgotten lines, materials prices | **Scope creep** and unpriced assumptions (JS-8; DO-4, DO-11) |
| Device when quoting | Phone, on site | Laptop |
| Is voice natural? | Plausibly | **Weak**: Sam types |
| Getting paid | A final invoice | **Milestones, retainers, net-30** (JS-9; DO-14, DO-15) |
| The cost side | Materials per job | **Their own time**. Bizly's "profit before your own time" says little to Sam, because time *is* the cost |

**Jobs:**
- **JS-8 "Scope it so it can't creep":** a proposal that separates scope, assumptions and exclusions; milestones that total to the fee; versioned changes of scope.
- **JS-9 "Bill each milestone without rebuilding it":** each milestone converts to an invoice once, referencing the proposal version.

## Why Sam isn't V1
- **D-1:** trades first, with no configuration by business type. Sam can sign up, and nothing blocks them, but the wording, templates and suggested actions are for trades (PRD §6).
- **What Sam needs is later:** proposals/SOW (R-53), projects (R-54) and milestone invoices all land in **V1.2** (PRD §13), gated on "Phase 0 or pilot evidence that consultants convert".
- **The profit card doesn't fit.** Without time tracking, "billed − costs − fees" overstates Sam's profit (R-37 is designed for materials) [H].
- **Voice drafting is weak for Sam,** so the V1 hook doesn't land (JTBD §1.4) [H].

## What carries over from V1 when Sam's turn comes
- Versioned documents and acceptance bound to an exact version (R-17, R-21). These come straight from the package's SOW rule (B07).
- Hosted pay links, partial payments, verified events (R-28 to R-30).
- Owed and the manual-payment labelling (R-31, R-33).
- "Nothing goes out without me" (EJ-5) matters just as much to Sam.

## Design note
The Phase 0 research plan has **no consultant group**: D-1 excludes them, and the JTBD switch interviews
already include 6 consultants (JTBD §11.1). Their evidence decides whether V1.2 goes ahead.

## Research gaps
- Do consultants convert at all from a trades-first product? (PRD §13 V1.2 gate)
- Would time tracking be required before the profit card means anything to them?
- Proposal vs SOW language, and the milestone structures they actually use.

**Sources:** Bizly JTBD §1.2, §1.4, §8.2; PRD v3 §6, §13, D-1; `[PKG]`. No interviews yet.
