---
type: design
product: go-commerce-keel
feature: keel                   # inherited verbatim from the JTBD/PRD — never re-derived
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft                    # draft | in-review | approved | superseded
author: ux-lead (confluence-brief-extraction)
created: 2026-11-28
updated: 2026-12-10 (PRD v8.4 alignment: §11 row 41 closed; DD-18 superseded; DD-24, DD-26, DD-31 to DD-34, DD-45, DD-47 to DD-49, DD-51, DD-55 updated to D-40 to D-65; §8 and §8.1 to the Invoices tab, the ordered Jobs rule and tags; new DD-58 to DD-66; new F-23 to F-26; Q-80 to Q-88; §13 change log. Earlier the same day: DD-57 action names shown by default, saved on the device; Q-79 partly closed; DD-51 talk-or-type changes to a draft, R-16; Q-71 to Q-76; DD-52 footer hides on scroll, back after a 3-second pause; DD-53 icon action stack on the draft editor; DD-54 unpriced lines don't block issue, DD-55 notes to the customer; Q-77, Q-78; DD-56 one action stack on every screen, with Show names; Q-79)
source:
  - PM decisions D-33 to D-37 (2026-11-29), cited by ID as recorded in keel/docs/prd/keel-mvp-1.md v6 §9.6
  - keel/docs/prd/keel-mvp-1.md (v8.4, 2026-12-10; R-1 to R-69, M-01 to M-40, G-01 to G-10, D-1 to D-65; §15 design-doc tasks 1 to 10. This doc was created from v3)
  - keel/docs/prd/keel-mvp-1-pm-decisions-2026-12-10.md (rows 1 to 19; recorded in the PRD as D-40 to D-65)
  - keel/docs/stories/keel-mvp-1-stories.md (2026-12-10; read only, for OQ-43 and the S-88, S-74 acceptance criteria)
  - keel/docs/jtbd/keel-jtbd.md (2026-11-28; JS-1 to JS-7, DO-1 to DO-25)
  - keel/docs/design/keel-mvp-1/initial-prototype.html (2026-11-28; PRD v1 to v3 and the "My Biz" label)
  - keel/docs/design/keel-mvp-1/detailed-prototype.html, ux-copy.md, accessibility-review.md (detailed design, 2026-11-29)
  - keel/docs/source/ (v0.1 package; history only, superseded by the PRD for V1 scope)
published: []
ticket: "none (GO Commerce uses no tracker yet)"
release: "V1 (MVP 1)"            # PRD §13, Phase 1 pilot then Phase 2 launch
design_system: GO Mobile Design System (go-commerce/listly/packages/go-mobile-design-system @ 9835021) — not ZDS
---

<!-- ux-feature-design — the ux-lead working design doc.
Created at workflow step 2 from the PM's PRD v3 and JTBD, plus the initial prototype. Later ux-lead tools update
it in place: research → §3/§5, flows → §8, decisions → §9, design sources → §10, questions → §11. -->

# UX feature design: Keel MVP 1 — quote to paid, and what you made
**Product:** Keel (GO Commerce; not a ZAIDYN product) · **Ticket:** none (GO Commerce uses no tracker yet) · **Release:** V1 (MVP 1) · **Designer:** [TBD — owner]
**Status:** Draft · **Last updated:** 2026-12-10

> **Name-clearance blocker (PRD §14, §15, D-32).** The product is now **Keel** (PM, 2026-11-28, PRD D-32).
> It was called Bizly until then; that name clashed with a corporate event and venue booking company [W-17].
> Keel still needs a **USPTO trademark search in classes 9, 35, 36 and 42**, plus App Store and domain checks.
> These are **blocking for any public use**, the pre-sale page included (owners: founder + Legal; needed by the
> start of Phase 0). The quick check (2026-11-28) found other iOS apps named Keel (a planner, a weight tracker, and KEEL Works, boat maintenance with payments); Keel, a Manchester banking-as-a-service fintech (May 2026); and an operations platform called Keel.
> So the App Store name will need a distinctive subtitle [H]. Every screen, the how-to video and the PDF
> header carry the product name, so the prototype takes it from one constant. Sessions use "QuoteBook".
>
> **New conflict, 2026-11-29 (Q-33):** "Keel Mobile" (Keel Solutions, LLC) is a builder and homeowner app with
> estimates and change orders, in the same market. Clearance now waits on a trademark attorney. The design keeps
> the name swappable: one wordmark and one app-name string, never baked into artwork (DD-29).

> **PM decisions are confirmed (PRD v6, 2026-11-29).** D-5 to D-9 and D-15 to D-22 were proposals the PM
> confirmed as written on 2026-11-28 (PRD §9.6), so the earlier "[depends on D-n]" tags are removed. The decisions:
> - **D-5:** V1 scope.
> - **D-6:** a quote is the job.
> - **D-7:** positioning on job profit.
> - **D-8:** the free-job replacement rule.
> - **D-9:** refunds in the provider's dashboard.
>
> D-1 to D-37 are now all decided. D-34's numbers stay provisional [H — eng lead]. Every user claim stays [H] until Phase 0.

> **PRD v8.4 alignment, 2026-12-10.** The PRD now runs to D-65 (v8 to v8.4 applied the PM's decisions of
> 2026-12-10, D-40 to D-65). This doc is brought into line with it, following PRD §15's design-doc tasks 1 to 10
> (§13 lists each). Where the PRD and this doc differed, this doc now follows the PRD. Nothing the PRD leaves
> open is decided here: those are §11 Q-80 to Q-88, each with a recommendation marked as one. The main changes:
> the **Invoices** tab, Unpaid · Paid · All (D-44); **Open and Paid by balance due**, Refunded and Partly refunded
> as **tags** (D-41), in the **ordered Jobs rule** with **Not won** and void invoices ignored (D-57, D-59); the
> **plum accent** #8E2C8A, dark shade [H] (D-45); **Ask AI never sees records** (D-46); **one AI notice from one
> registered list** (D-47, D-56); customer data allowed to the AI, **payment data never**, and the customer
> **confirmed on the phone before issue** (D-58); **R-16 in V1** with real AI, a change of customer with guards,
> and **"New customer"** saved only on confirm (D-42, D-60, D-63); payment numbers removed (**M-40**), with **"Add
> it yourself"**, **"Add to which line?"** and no repeats (D-62, D-64, D-65). The detailed prototype isn't
> updated yet (§13).

## 1. Source
| Artifact | Path / link | Used for |
|---|---|---|
| JTBD | `keel/docs/jtbd/keel-jtbd.md` (local; the PM's own file, not an imported copy) | Core job (§2), proto-personas (§1), desired outcomes DO-1 to DO-25 (§5), job stories JS-1 to JS-7 (§8.1) |
| PRD | `keel/docs/prd/keel-mvp-1.md` **v8.4, 2026-12-10** (local; this doc was created from v3) | Problem (§4), scope (§8), flows 0 to 19 (§9.1), R-1 to R-69 (§9.2), AI design G-/M-/N-/P- IDs, M-01 to M-40 (§9.3), decisions D-1 to D-65 (§9.6), data (§10), risks (§14), open questions and the design-doc tasks (§15) |
| PM decision log | `keel/docs/prd/keel-mvp-1-pm-decisions-2026-12-10.md` (rows 1 to 19) | The PM's words behind D-40 to D-65; draft lines for M-40 (row 15) and M-33 at confirmation (row 16) |
| Stories / epic | `keel/docs/stories/keel-mvp-1-stories.md` (2026-12-10; read only here) | S-74 (change a draft), S-84 (Ask AI), S-87 (the notice), S-88 (payment numbers); OQ-43 is design Q-80 |
| Confluence page | None. GO Commerce has no Confluence space or Tier 2 catalogue (see §10) | — |
| Initial prototype | `keel/docs/design/keel-mvp-1/initial-prototype.html` | 35 assumptions, checked against PRD v3 in §5; 53 states; 11 key task flows. Kept unchanged as the PRD v3 record (DD-30) |
| Detailed-design prototype | `keel/docs/design/keel-mvp-1/detailed-prototype.html` (2026-11-29) | Evolved from the initial prototype: 120 states, 17 key task flows, every §12 item (§12 coverage table) |
| Copy deck | `keel/docs/design/keel-mvp-1/ux-copy.md` (2026-11-29, updated 2026-12-10) | Words for M-01 to M-40 and every state; §2a drafts M-36 to M-40, "Add to which line?", "New customer", the job tags and the release AI notice (a draft for Legal) |
| Accessibility review | `keel/docs/design/keel-mvp-1/accessibility-review.md` (2026-11-29) | R-52 pass on the prototype: targets, names, contrast, Dynamic Type (simulated), tips; device checks listed as not run |
| Research plan | `keel/docs/design/keel-mvp-1/research-plan.md` (2026-11-28) | Phase 0 prototype test (study 11.7): RQ-1 to RQ-12, 10 tradespeople in two rounds; closes Q-1, Q-3, Q-5, Q-7, Q-8, Q-17, Q-23, Q-25 and informs Q-10 (D-5 to D-9) |
| UX flows | `keel/docs/design/keel-mvp-1/ux-flows.md` (2026-11-28, updated 2026-12-10) | F-14 to F-26 (F-23 to F-26 added for R-16, R-68, M-40 and R-69), and PRD changes C-1 to C-24, each marked with the decision that answered it |
| Source package v0.1 | `keel/docs/source/` (Bizly_PRD, Roadmap, Agent_Architecture, GO_Commerce_Product_Roadmap, GO_Commerce_Shared_Services) | History only. The PRD supersedes its V1 scope; its business rules carry over through PRD §9.2b `[PKG]` |

## 2. Problem
A solo residential tradesperson quotes from memory at night, retypes the quote into an invoice, chases payment
by text, and rarely finds out what a job actually made (PRD §1, §4).

The core job: *"Turn a client's request for work into money in the bank, without underpricing it or losing track
of what it cost"* (JTBD §2). Keel MVP 1 takes one job from a spoken description to paid, then shows an honest
profit for it. The profit card is the positioning (D-7, confirmed); voice quoting is the way in.

There's **no user research yet**: every user claim is [H] until Phase 0 reports (PRD header, §13).

## 3. Users
| Persona (file) | Role in this feature | Evidence |
|---|---|---|
| Solo residential tradesperson — handyman, painter, small remodeler, flooring (JTBD §1.1; persona: `keel/docs/personas/tradesperson.md`, Jess) | **Primary.** Buyer and user. Quotes from the truck; does paperwork at night (PRD §6, D-1). **Not confident with technology** (D-10), so tips, a walkthrough and "?" help are P0 | Proto-persona [H] `[PKG]`. D-10 is the PM's own observation, not research |
| The operator's client (homeowner; anti-persona `client-recipient.md`, Pat) | **Recipient.** Gets the estimate and invoice through the operator's own share sheet, and pays on the provider's page (R-19, R-28). Never uses Keel | [H] |
| The operator's accountant or partner | **Recipient** of the export (R-40, P1). Not designed in V1 | [H]; 3 accountant conversations in Phase 0 |
| Solo consultant or designer (JTBD §1.2) | **Not designed for** in V1 (D-1). Can sign up; nothing adapts | `[PKG]` [H] |

**Persona files** (proto-personas, all [H], 2026-11-28) are in `keel/docs/personas/`:
- [`tradesperson.md`](../../personas/tradesperson.md): **Jess, the solo painter**. Primary; the beachhead. Tech comfort 2 of 5 (D-10). iPhone, sometimes an iPad (D-11).
- [`consultant.md`](../../personas/consultant.md): Sam. Secondary; later (V1.2).
- [`photographer.md`](../../personas/photographer.md): Noor. Later; waits for R-42 and R-43.
- [`client-recipient.md`](../../personas/client-recipient.md): Pat, the homeowner. Anti-persona: reads every document, never uses the app.
- [`README.md`](../../personas/README.md): the build order and the plan mapping (D-1, D-2).

The Phase 0 prototype sessions (`research-plan.md`) recruit against Jess and validate it. `research-synthesis` then replaces the [H] tags with evidence.

## 4. Jobs and use cases
| ID | Use case | Traces to (job story / requirement) | Priority |
|---|---|---|---|
| UC-1 | Set up the business: profile, tax, saved rates, card payments, microphone and AI notice | R-1, R-2, R-7, R-8, R-27, R-51; JS-1, JS-3 | Must |
| UC-2 | Describe a job by voice or text; answer clarifying questions; get a draft priced only from saved rates, with unpriced lines flagged | JS-1, JS-2; R-9 to R-13, R-44, R-45; DO-1, DO-3, DO-4, DO-6, DO-25; G-01 to G-03 | Must |
| UC-3 | Review, issue and share a branded estimate | JS-3; R-17 to R-19; DO-8, DO-9, DO-10, DO-24; G-04, G-05 | Must |
| UC-4 | Record acceptance; convert to an invoice with extra work, nothing retyped | JS-4; R-20, R-22 to R-25; DO-11, DO-14, DO-15; G-07, G-08 | Must |
| UC-5 | Get paid: a pay link for the full balance after Issue, verified events, part and manual payments, void | JS-5; R-27 to R-32; DO-16, DO-17, DO-19; G-06, G-09 | Must |
| UC-6 | Know who owes me (**Invoices** tab: Unpaid · Paid · All, D-44) | JS-5; R-33, R-38; DO-19 | Must |
| UC-7 | Record job costs; see the job profit card with its basis and what's missing | JS-6; R-32, R-36, R-37; DO-12, DO-13, DO-20 | Must |
| UC-8 | First job free → costs prompt (M-30) → first job summary → Pro; second job's Issue → paywall | D-2; R-3, R-4, R-5 | Must |
| UC-9 | Learn the app: walkthrough, first-run tips, How-to card, "?" help, Help | D-10; R-61, R-62; flow 11; M-26 to M-29 | Must |
| UC-10 | Use Keel on iPad: two columns at regular width, phone layout at compact width; keyboard and pointer | D-11; R-63, R-64, R-39 | Must |
| UC-11 | Find a job by search once there are 10 or more jobs | D-12; R-65, R-35; flow 12; JS-5 | Must |
| UC-12 | Manage the business from My Biz (the avatar tab) | D-13; R-66, flow 10 | Must |
| UC-13 | Rate hints, missing-line suggestions, reminders, export, import, online acceptance, deposits | JS-2, JS-5, JS-7; R-14, R-15, R-34, R-40 to R-43 | Should (P1, V1.1) |
| UC-14 | Change a draft by talking or typing; ask Ask AI how to do something or where a figure is; get a suggested note to the customer (D-42, D-46, D-52) | R-16, R-68, R-69; JS-1, JS-2 | Must (P0) |

## 5. Hypotheses
Below are the initial prototype's 35 assumptions, each marked against PRD v3.
- **Confirmed:** the PRD now states it, possibly still as [H].
- **Contradicted:** the PRD says otherwise.
- **Unaddressed:** the PRD is silent, or leaves it to `ux-lead`.

Everything is still [H] until Phase 0; "confirmed" means agreed in writing, not validated with users.

| ID | Hypothesis [H] (prototype assumption) | Validation method | Status vs PRD v3 |
|---|---|---|---|
| H-1 | V1 scope is the whole MVP; P1 items aren't prototyped | PM confirms D-5 | **Confirmed** — D-5 confirmed by the PM 2026-11-28 |
| H-2 | A quote is the job; no project object | PM confirms D-6; prototype test | **Confirmed** — D-6 confirmed by the PM 2026-11-28 (R-35) |
| H-3 | "Know what you actually made" drives the welcome, the paid prompt and the summary | Pre-sale message test (still [H]) | **Confirmed** — D-7 confirmed by the PM 2026-11-28 |
| H-4 | Free-job replacement once, if declined or expired; not prototyped | PM confirms D-8 | **Confirmed** — D-8 confirmed by the PM 2026-11-28 (R-3) |
| H-5 | Refunds start in the provider's dashboard; "void blocked" sends the operator there | PM confirms D-9; Legal | **Confirmed** — D-9 confirmed by the PM 2026-11-28 (R-30, R-60) |
| H-6 | Tab order Home · Jobs · New · Money · My Biz (*Money is now Invoices, D-44*); capture, clarify, draft and review are full-screen with no tab bar | Prototype test | **Confirmed** (order, R-39, still PM-proposed). The full-screen capture is **unaddressed** |
| H-7 | Onboarding order, ending in the walkthrough offer, then the first estimate | Prototype test | **Confirmed** (R-1 v2; order [H]) |
| H-8 | Tap to start and tap to stop; hold-to-talk not simulated | Device test | **Confirmed** (R-52 requires the tap alternative). Hold gesture behaviour is **unaddressed** |
| H-9 | First-run tips, the walkthrough and help are MVP | — | **Confirmed** (D-10 decided; R-61, R-62 P0) |
| H-10 | Walkthrough shape: a guided real first job; practice job as a variant | Phase 0 prototype test | **Unaddressed** — R-62 leaves the shape to Phase 0; open in PRD §15 (see Q-1) |
| H-11 | Tips on the R-61 controls, at most 3 per screen; a tap outside closes them | Phase 0 test | **Confirmed** (R-61 lists the same controls, as [H]) |
| H-12 | A screen visited during the walkthrough counts as seen; its tips don't repeat | Prototype test | **Unaddressed** (Q-7) |
| H-13 | Issue, void, pay link, markup and processing fee are explained in plain words the first time, including in M-06, M-07, M-23 | Copy review; prototype test | **Confirmed** (R-61 wording rule). The copy is `ux-lead`'s, still draft |
| H-14 | How-to card until dismissed; ~2-min video, captions on, transcript, no autoplay; "?" opens that screen's steps | Prototype test | **Confirmed** (R-62). Video owner open (PRD §15) |
| H-15 | First job: the name heard becomes a new customer; G-02 only on later jobs; Set rate with "Save for next time" ticked; no rate hints | — | **Confirmed** (PRD §9.1 "First job on a new account", fix 2) |
| H-16 | Clarifying questions one at a time, before the draft; a skipped gap blocks Issue | Prototype test | **Confirmed** (R-11 "in turn", G-03) |
| H-17 | The draft shows "Heard:" and a price source per line; the "check this" low-confidence state isn't shown | Eval + prototype test | **Confirmed** (§9.3 Explainability). "Check this" is **unaddressed**: it has no message ID (Q-14) |
| H-18 | Approval Request at Rich density on a phone; no Action Commit Pill | Prototype test | **Unaddressed** — PRD §15 leaves it to `ux-lead` (DD-01 records the call) |
| H-19 | Rounding per line, tax once per document, half up | Eng fixtures | **Unaddressed** — R-13 rounding [TBD — eng lead]; blocking for R-13 |
| H-20 | Defaults: 30-day expiry, 14-day terms, E-/INV- numbering | PM | **Unaddressed** — R-2 makes them settings without defaults |
| H-21 | Fee placeholder 2.9% + $0.30, "estimated" until reported | Provider choice | **Unaddressed** — provider [TBD — eng lead + Legal]; R-32 sets the labelling only |
| H-22 | Pay-link decision after Issue, on its own screen, then Share | — | **Confirmed** (R-28 v2, fix 3; G-06 options now "share without a link") |
| H-23 | Link always for the full balance; a smaller confirmed payment deactivates it; a new link needs approval; pro-rata pre-tax split | Provider check; accountant | **Confirmed** (R-28, R-30, R-37 v2, fix 4). Provider support [TBD — eng lead] |
| H-24 | A manual payment is labelled "Manual", counts as cash and carries no fee | — | **Confirmed** for the labelling (R-31). "No fee" is **unaddressed** (R-32 covers provider payments only) |
| H-25 | Cost categories: Materials, Equipment rental, Subcontractor, Fuel and travel, Other | Diary study | **Unaddressed** — R-36 says "short fixed list [H]" without naming one |
| H-26 | Paid free job → M-30 costs prompt → summary → Pro; Skip leaves a Needs-action item | Phase 0 prototype test | **Confirmed** (R-4a v2, fix 1, [H]); timing alternatives open (§15, Q-8) |
| H-27 | Pro $14.99/month, App Store auto-renew; "Not now" never blocks issued records | Pre-sale | **Confirmed as a hypothesis** (R-4, R-5). Price [TBD — PM] |
| H-28 | Share recorded only on completion, "shared" not "delivered"; platform UI labelled `System /` | — | **Confirmed** (R-19); D-36 (2026-11-29) makes the share sheet the only channel and retires "Sent" for "Shared" (DD-27) |
| H-29 | GO has only GoButton and GoCard; every other part is a gap; no status colours | Design-system work | **Confirmed** (§9.4, §14 risk). Full list in §6 |
| H-30 | iPad: two columns for Jobs, Owed (*now Invoices, D-44*) and the editor; Home one wider column; other screens one centred column; form sheets and popovers | Phase 0 screener; device QA | **Confirmed** (R-63, §9.1 iPad layouts). Centred-column width and column ratios **unaddressed** |
| H-31 | iPad tab bar at the top (iPadOS position), challenged; a sidebar alternative to test | Prototype test on iPad | **Unaddressed** — R-39 says "system iPad tab-bar position [H — `ux-lead`]" (Q-3) |
| H-32 | ⌘N, ⌘F, ⌘S, Esc; hover on every control; no right-click yet | Device QA | **Unaddressed** — R-64 leaves the keys to `ux-lead` (Q-4). Right-click required by R-64 but not prototyped |
| H-33 | Search from 10 jobs; part-of-word match; first match highlighted; with the status filter | Pilot data | **Confirmed** (R-65; threshold [H]). Whether drafts count is open (§15, Q-5) |
| H-34 | My Biz avatar tab with a visible label; customers under My Biz | Prototype test | **Confirmed** (D-13 label decision 2026-11-28, R-66 "My Biz"). Customers under My Biz confirmed by D-37 (2026-11-29, DD-28) |
| H-35 | Light theme only in the prototype | Design-system work | **Unaddressed** — the PRD is silent on dark mode; GO ships a dark theme |

**Contradicted: none in v3.** Earlier contradictions were all resolved in v2 or v3 or by the PM's label decision:
- **Resolved in v2:** summary timing (fix 1); the first-job customer (fix 2); one place for the pay-link decision (fix 3); part payments (fix 4).
- **Resolved in v3:** "More" (D-13); G-06 and G-09 now say "share without a link".
- **Resolved by the PM's decision:** the avatar-only label.

Two stale prototype notes were corrected on 2026-11-28 (the onboarding end, and "My Biz → Plan").

## 5b. AI experience
From PRD §9.3. GO has no AI components, so patterns describe behaviour, not imports.

| Field | Value |
|---|---|
| Maturity level | **Adaptive** for the assistant (it proposes; the user approves every commit). The drafting surface is **AI Assisted** (a draft inside the standard editor). Not AI Led |
| Experience mode and behaviors | **Review** · Generate (drafts; reminder text, P1) · Suggest (rate hints, missing lines; P1, and not on a first job) · Confirm (every issue, share, pay link, money record). No Execute |
| Pattern(s) | Processing (transcribing, drafting; Simple; progress within 1 s, Cancel throughout, M-01) · AI Assisted Outputs (the draft; Simple; "Heard:" plus a source per line) · **Approval Request** (G-04, G-06, G-07, G-08; Rich on a phone, DD-01) · Recommendation Prompt (P1) · **Escalation** (mandatory: M-10, M-11, M-12, M-17, M-20, M-25). Action Commit Pill not used (no audit purpose for a solo operator; §9.3, DD-01) |
| Accountability mechanisms | All four, as Approval Request requires:<br>• **Traceability:** R-46 AI logs, R-12 source labels, R-48 audit.<br>• **Explainability:** "Heard:", price sources, what's missing, and the profit basis (R-10 to R-12, R-37).<br>• **Reversibility:** drafts editable; issued documents revised or voided; links deactivatable; manual records deletable with audit (R-21, R-25, R-28, R-31, R-36).<br>• **Escalation:** every failure has a manual path (R-45, §9.3e) |
| Surfaces | GO Mobile only (no ZSUI or ZSAI). AI attribution, source labels and the approval sheet are GO design-system gaps (§6) |
| Hard guardrails | Never invent a price (R-12); never compute a total in the model (R-13); never infer tax (R-8); nothing sent, issued or charged without a gate; the customer is confirmed on the phone before issue, never set by the model (D-58); Ask AI never sees records (D-46). Eval hard gates: 0 invented prices, 0 invented facts in notes, **0 payment data in any outgoing AI request** (D-58), 0 model totals, 100% gated actions only through a gate (§9.3) |
| Data to the AI (Keel only, D-58) | Customer names, addresses and contact details **may** go to the AI provider; **payment data never does**; a card, bank account or routing number said or typed is removed on the phone first and M-40 says so (D-62). Listly's rule is unchanged. The AI notice is built from **one registered list** of AI-calling features (D-56): estimate drafting, draft changes, note suggestions, Ask AI |
| Messages | M-01 to M-40 are defined by intent in PRD §9.3e (v8.4). The wording is `ux-lead`'s (`ux-copy.md`; M-36 to M-40 drafted 2026-12-10). The prototype carries **draft copy tagged by M-ID**; final copy is the `ux-copy` step. Stories must cite IDs, never quote copy |

## 6. Constraints
- **Technical:**
  - **Platform:** one universal iOS app, iPhone and iPad (D-11, R-63). The client stack is **Expo (React Native), as Listly (D-25)**; iPad multitasking, keyboard and pointer must be proven early in the Phase 0 platform review [H].
  - **Shared services:** GO Commerce's API/BFF, AI gateway, approvals, audit and entitlements (§9.4).
  - **Money:** a deterministic money engine in integer cents; rounding per line, half up, tax once on the taxable subtotal (D-29, R-13).
  - **Payments:** the operator picks Stripe or Square, one active provider per account, hosted onboarding and checkout, verified webhooks (D-3, D-28, R-27 to R-29); obligations with Legal (PRD §15).
  - **Offline:** drafts, costs and manual payments work offline (R-44); search runs on cached jobs (R-65).
  - **Accessibility:** VoiceOver labels, Dynamic Type to the largest size, 44 × 44 pt targets, announced status changes (R-52), on both devices (§13).
- **Design system (GO Mobile, not ZDS):** `listly/packages/go-mobile-design-system` @ 9835021 provides only **GoButton** and **GoCard**, the Emerald Cyber light and dark roles (background, surface, color, borderColor, actionBackground, actionPressed, actionColor), and metrics (space 4–24, radius 4–16, size 24–52, type 14/16/20). PRD §14 rates "the design system lacks the components Keel needs" High likelihood; plan the work into V1. The gaps the prototype found:
  - **Buttons:** SecondaryButton, TextButton, DestructiveButton, IconButton, HelpButton ("?").
  - **Inputs:** TextField, TextArea, SearchField, ChoiceChips, FilterChips, RadioList, Checkbox, PhotoPicker, ImageThumb, MicButton (hold or tap to talk).
  - **Status and feedback:** InlineNotice (status and error), StatusTag, ProgressBar, ProgressDots, ValidationSheet, EmptyState, Toast.
  - **Containers and navigation:** BottomSheet, ListRow (with a selected state), TabBar (iPhone bottom, plus an iPad top variant), Avatar (logo or initials, with the "My Biz" label), Disclosure, SplitView (list and detail), and form-sheet and popover presentation.
  - **AI and documents:** AIAttribution, LiveTranscript, LineItem (with a price-source label and the unpriced flag), MoneyBreakdown (totals with basis), DocumentPreview (branded PDF, Draft watermark), StatusTimeline, ProfitCard, ApprovalRequest (a review-and-approve sheet), PlanCard.
  - **Learning:** Coachmark (first-run tip), WalkthroughBar (step n of 6 with Leave), HowToCard, VideoPlayer (captions, transcript).
  - **Tokens and states:**
    - Colour roles GO lacks: error, warning, success, muted/helper text (Listly found borderColor fails 4.5:1 for small text), highlight (search match), scrim.
    - Per-app theme tokens: GO ships one theme (Emerald Cyber), so Keel and Listly shared one accent. A per-app accent layer (`actionBackground`, `actionPressed`, `actionColor`, a brand accent) on the shared GO base is needed; Keel's is **plum #8E2C8A** (DD-45, PRD D-45; it replaces #1F4FB8, DD-18), on Listly's slate neutrals in `goThemes.keel`.
    - Type: no display size; nothing below 14.
    - States: no focus-ring token; no hover state (GO's contract lists default, pressed, disabled only).
  - **Not checked:** the dark theme isn't applied or checked in the prototype.
- **Regulatory / data:**
  - **Data held:** personal data of the operator's customers; Keel's processor role goes to Legal (§10).
  - **Payments:** card and bank data stay with the provider. Possible money-transmission obligations depend on the provider model; blocking for launch.
  - **Tax:** taxes are user-set and labelled "Keel doesn't check tax rules" (R-8). Export is "a record, not tax advice" (R-40).
  - **AI processing:** disclosed before the first recording by one notice built from the registered list of AI-calling features (R-51, D-47, D-56; M-38). Customer names, addresses and contact details may go to the AI provider; payment data never does (D-58); speech to text is Apple's service and Keel never receives the audio (D-56). Legal approves the notice and signs off D-58's rule before TestFlight. Retention defaults are D-30, pending Legal.
  - **Billing:** App Store subscription separate from service payments; to Legal.
  - **Product name:** not cleared (see the blocker above).

## 7. Scope
- **In (V1, P0):** R-1 to R-13, **R-16** (D-42), R-17 to R-25, R-27 to R-33, R-35 to R-39, R-44 to R-52, R-61 to R-69 (R-67 notifications; **R-68 Ask AI**, D-46; **R-69 suggested note**, D-52). That covers:
  - onboarding and saved rates;
  - voice, text and manual estimates;
  - clarifying questions and unpriced flags;
  - issue, PDF and share;
  - acceptance and convert, extra work, void;
  - pay links and verified, part and manual payments;
  - the Invoices tab (D-44);
  - changing a draft by talking or typing, Ask AI and suggested notes (D-42, D-46, D-52);
  - costs and the profit card;
  - first job free, then Pro;
  - Home;
  - offline and manual fallbacks;
  - tips, the walkthrough and help;
  - iPad;
  - Jobs search;
  - My Biz.

  (D-5 sets the scope and D-6 the job model; both confirmed 2026-11-28)
- **Out:**
  - **P1 (V1.1):** R-14, R-15, R-26, R-34, R-40 to R-43. (R-16 moved to P0 by D-42.)
  - **P2:** R-53 to R-60.
  - **Non-goals (§8):** a free monthly tier, configuration by business type, market pricing, payroll, tax filing, bookkeeping, Android and web.
  - **Designed after the initial prototype:** decline, expiry and revise (R-20, R-21, flow 3a), customers (R-6), notifications, "check this", unassigned costs, Pro lapsed, and privacy and data are designed in `ux-flows.md` (F-14 to F-20) and, since 2026-11-29, prototyped in `detailed-prototype.html` (§12).

## 8. Key flows
From PRD §9.1. The prototype covers each as a key task flow, with its state IDs in brackets.

| ID | Flow | Entry → steps → exit | Alternate / failure |
|---|---|---|---|
| F-0 | Onboarding (R-1) | Welcome → account → business basics → default tax → saved rates → getting paid → mic and AI notice → iOS prompt → **walkthrough offer** [wtOffer] | Skip rates → all lines unpriced; card payments Later; mic denied → type (R-52) |
| F-1 | Quote it from the driveway (JS-1, JS-2) | New → tap to talk, or type as a chat (DD-47) → "Heard:" → drafting (M-01, Cancel) → **new customer from the name heard** and quantity (G-01) → draft, **saved as it's built** ("Draft saved", Delete draft, D-53) with an unpriced line (M-04: Set rate, remove, or leave it as "Price to follow", D-38) → change it by talking or typing (F-23) → optional note, written or suggested (F-26) → **customer confirmed on the phone** (R-11, D-58) → review → Issue (G-04, M-06) | Voice not understood (M-12); AI unavailable → manual editor (M-11); the free account's 10 AI drafts used, or Pro's fair-use limit reached → manual editor (M-20; F-22, D-34); offline (M-25); cancel (M-18); G-03 block (M-05, M-31, an unconfirmed customer); later job → G-02 (M-03); a payment number said or typed → removed, M-40 (F-25) |
| F-2 | Look like a real business (JS-3) | PDF preview (Draft watermark) → issued → iOS share sheet (G-05, a `publish` action) → status **Shared**, "shared, not delivered" (M-09). **V1 shares only through the iOS share sheet (D-36, DD-27):** no email from Keel, no delivered, opened or read state | Share cancelled → issued, not shared (M-13); share again any time |
| F-3 | The client says yes (JS-4) | Job → Mark accepted (G-07, M-21; by voice reaches expired estimates too, D-51) → Convert (every line carried; **always works**, D-40) → "Price to follow" lines at the top, flagged, with Set price and Remove → extra work → review changes → Issue invoice (G-04; **blocked until every line has a price**, the button says how many, D-40, M-04) | Void (G-08, M-23) → reissue; revise, decline and expire: see F-14 to F-16 |
| F-4 | Getting paid (JS-5) | **After Issue:** "Include a pay link for $balance?" (G-06, M-07) → creating → share → client pays (off-screen) → pending (M-14) → verified (M-15) | Link failed (M-10); ambiguous → check before retry (G-09, M-17); no provider → payment instructions → manual (G-07, M-22); smaller confirmed payment → part-paid, link off, new link needs approval; void after payment blocked; a manual payment above the balance is **capped at the balance**, the extra noted as change or a tip (D-54, M-22); a later refund → **Refunded** or **Partly refunded**, never reopened (F-21, D-35) |
| F-5 | Know who owes me (JS-5) | **Invoices** tab → **Unpaid** (the default; Paid · All, D-44; manual vs confirmed labelled; part-paid shows the balance due) → invoice → Record a payment (G-07; capped at the balance, D-54) → **in-app confirmation with Undo, no push** (M-15 manual, D-50) | Nothing unpaid (empty). A refund never puts an invoice back in Unpaid (D-35, DD-24); a void invoice is under All (D-59); draft invoices' filter is open (Q-83) |
| F-6 | Know what the job made (JS-6) | Add a cost (+ receipt photo) → profit card: billed, costs, fees, profit before your own time, cash view, what's missing. **Profit uses net received** (payments minus refunds, D-35, DD-25) | No costs → profit reads **"Costs not added"**, never 100% (D-49); **any job paid in full with no costs** gets the quiet costs card (M-30: Add cost · Not for this job; after 3 dismissals, Stop reminding me, D-49; placement open, Q-84); refunded → a refund line and, if it applies, a loss stated in words |
| F-7 | First job done → Pro (D-2) | Free job paid → **M-30: add what it cost?** → costs → first job summary → Pro offer → App Store sheet | Skip costs → summary says so, Home keeps Needs action; Not now → Home; purchase fails (not charged); second job's Issue → paywall (R-4b) |
| F-8 | Open the app (R-38) | Home: needs action, this month, recent jobs, How-to card | New account → empty Home with "Watch how Keel works" |
| F-9 | Hand over the year (R-40, P1) | My Biz → Export | Not designed (P1) |
| F-10 | Manage the business (R-66) | **My Biz** tab (avatar + label) → profile and logo, customers (**D-37: the list stays under My Biz, confirmed**), saved rates, tax, getting paid, plan with the free-job counter and, on a free account, the AI drafts left (DD-21), notifications, Help, **Ask AI** (R-68), costs reminders back on (D-49), export, privacy (the AI notice, M-38), sign out | Customers: F-17 (Q-2 closed) |
| F-11 | Learn how to use Keel (R-61, R-62) | Walkthrough offer → steps 1 to 6 (M-26) → done (M-29) | Leave (M-28); practice variant (M-27); Skip → first-run tips; How-to card → video and steps; "?" on any main screen; My Biz → Help |
| F-12 | Find a job (R-65) | Jobs (10+ jobs) → search → highlighted matches with the status filter → open | No match → Clear search; under 10 jobs → no field; offline → cached jobs |
| F-14 | Estimate declined (R-20, D-8) — **designed in `ux-flows.md` §2** | Job → Mark declined (G-07, M-21) → Declined card → revise or leave. The job sits under **Not won** with a **Declined** tag (D-57) | Undo decline (D-19); free job still available (M-32, D-16) |
| F-15 | Estimate expired (R-20) — **`ux-flows.md` §3** | Derived on the date → Expired card → Extend (new version) or revise. The job sits under **Not won** with an **Expired** tag; Mark accepted moves it back to Open (D-57) | Expiring-soon on Home [H]; accepting after expiry with a warning (D-18), by voice too (D-51) |
| F-16 | Revise → new version, old superseded (R-21, flow 3a) — **`ux-flows.md` §4** | Revise → v2 draft with changes listed → Issue (G-04, M-06) → v1 superseded → share | Re-acceptance after revision; numbering (Q-26); free job keeps (Q-32) |
| F-17 | Customers (R-6, R-66; **D-37 confirms the list under My Biz**, DD-28) — **`ux-flows.md` §5** | My Biz → Customers → detail (jobs, documents, owed) → add, edit, archive | Duplicates (M-33 proposed); delete only without issued documents; merge later (Q-29) |
| F-18 | Notification permission (flow 4) — **`ux-flows.md` §6** | After the first shared invoice → pre-permission (M-34) → iOS prompt → payment notifications. **PRD flow 17, D-33:** the lock screen says only "Payment received", with no amount, invoice number or customer; details after unlock and in the app (DD-20). A second copy version (amount + invoice number) is held for Legal | Denied → in-app only; previews hidden → iOS "Notification"; failed and refunded notifications follow the same rule |
| F-19 | "Check this" line (§9.3) — **`ux-flows.md` §7** | Flagged line with a reason (M-31) → Looks right / Edit → blocks Issue until cleared (D-17) | — |
| F-20 | Unassigned cost, Pro lapsed, privacy and data (R-36, R-5, R-51) — **`ux-flows.md` §8** | Short specs | Pro lapsed → the free account's AI cap applies (D-34, F-22; Q-40) |
| F-21 | Refunds (R-30, R-31, D-35) — **`ux-flows.md` §8a** | A verified provider refund event, or **Record a refund** by hand (G-07, labelled **Manual**) → invoice **Refunded** (full) or **Partly refunded** (amount refunded, net received) → timeline row → profit on net received → M-16 notification (verified only) | Never reopens the invoice or returns it to Unpaid; a manual refund is **capped at net received**, with Add the extra as a cost (D-48, M-22); delete a manual refund (audited); refund on a part-paid invoice and void after refund confirmed (D-43) |
| F-22 | AI drafting allowance (R-47, D-34 [H]) — **`ux-flows.md` §8b** | **Free:** 10 AI drafts in total; drafts-left shown in My Biz → Plan always and on New from 3 left (DD-21) → cap reached: manual editor or See Pro (M-20, DD-22). **Pro:** no visible cap; fair use 300 a month, server-side | Pro fair use reached → AI drafting paused until the reset date, manual editor, no upsell (M-20, DD-23); lapsed Pro (Q-40); what counts as a draft (Q-34) |
| F-13 | iPad (R-63, R-64) | Regular width: Jobs list + job; **Invoices** + invoice (D-44); editor + live preview; top tab bar; popovers | Compact width (Slide Over, narrow Split View) → phone layout |
| F-23 | Change a draft by talking or typing (R-16, P0, D-42) — **`ux-flows.md` §8c** | Draft → Ask AI → the change applies, highlighted, with Undo (M-39) → a change of customer: a saved one, or a **New customer** from the operator's details only, saved when confirmed (D-60, D-63, DD-59) → M-33 at confirmation | Not understood (M-02, M-03); a price nobody said changes nothing; a payment number → M-40 (F-25); a hand-typed field it couldn't see (Q-82) |
| F-24 | Ask AI (R-68, D-46) — **`ux-flows.md` §8d** | Ask AI → how-to answered from Keel's help, or a record question opens the right screen; the figures come from the phone, never the reply (M-37) | Can't answer → written steps and support; a payment number → M-40, Ask AI form (no "Add it yourself", D-65); offline → M-25 |
| F-25 | A payment number left out (N-18, D-62, D-64, D-65) — **`ux-flows.md` §8e** | Said or typed → removed on the phone, the rest sent → M-40 inline (DD-60) → OK, or **Add it yourself** → **"Add to which line?"** (lines plus the note, nothing picked, DD-61) → typed by hand, never sent to the AI | No "send it anyway"; no repeat for a hand-typed number (D-65); new line and empty draft (Q-80); typed straight into a field (Q-81) |
| F-26 | Suggested note to the customer (R-69, D-52) — **`ux-flows.md` §8f** | Talk or chat draft → Notes shows a Suggested note (M-36) → Use this note · Edit · Dismiss | Not on the PDF or share until used; timing proposed in DD-63 (Q-86) |

### 8.1 Status inventory (2026-11-29; updated 2026-12-10 for D-41, D-44, D-57, D-59, D-63)
This is the one list that every status badge, filter, state menu and job or invoice state inventory uses
(D-35, D-36; DD-24, DD-27). Status is shown as a word with weight and border, never by colour alone (DD-09).
"Overdue" is a derived badge, never a stored state (R-24).

| Object | Statuses | Shown on | Notes |
|---|---|---|---|
| Estimate version | Draft · Issued, not shared · **Shared** · Accepted · Declined · Expired (derived) · Superseded | Job detail, Versions list, PDF preview | "Sent" is retired (DD-27). There is no Delivered, Opened, Viewed or Read status anywhere (D-36) |
| Invoice | Draft · Issued, not shared · **Shared** · Part-paid · Paid · **Partly refunded** · **Refunded** · Void; plus the derived **Overdue** badge | Invoice, Invoices tab, job detail, timeline | **Partly refunded** always shows its two figures: "Refunded $200.00 · Net received $968.88". Overdue never shows on Refunded or Partly refunded (no balance is due after a refund, R-30) |
| Job row (R-35) | **Status:** Draft · Shared · Accepted · Invoiced · Part-paid · Paid · Declined · Expired. **Tags (D-41, D-57):** **Refunded** · **Partly refunded** · **Expired** · **Declined** | Jobs list, search results, Home recent jobs, customer detail | **Refunded and Partly refunded are tags on the job, never a status or a filter (D-41).** A void invoice is ignored when the job's status and filter are worked out (D-57, D-59); it stays in the job's history. *Superseded:* the 2026-11-29 precedence list (Void · Refunded · Partly refunded · …) and "Declined and Expired only before an invoice exists [H]". Tag wording: `ux-copy.md` §2a.5 [H] |
| Payment row | Pending · Confirmed · Failed; **Manual** label on hand-recorded rows | Invoice timeline, Invoices tab, profit card | Unchanged (R-29, R-31) |
| Refund row (new) | Refund (verified provider event) · Refund · **Manual** | Invoice timeline, profit card | No "pending refund" state: Keel shows a refund only once it's verified or recorded (R-30) [H] |
| Jobs filters (R-35, D-57) | **Open** (default) · **Paid** · **Not won** · **All**. Each job sits under the first that applies: **(1)** any balance due → Open; **(2)** paid in full, $0.00 due → Paid (with a Refunded or Partly refunded tag where D-41 applies); **(3)** estimate declined or expired, with no invoice that isn't void → Not won; **(4)** everything else (draft, shared, accepted not yet invoiced) → Open. All shows every job | Jobs, search status filter | A refund never reopens a job (D-35); a part-paid, partly refunded job stays Open while it owes money (D-41). An expired job in Not won keeps Mark accepted, which moves it to Open. The label "Not won" is [H] (Q-44) |
| Invoices filters (R-33, D-44) and Home | **Unpaid** (default): every invoice with money due, part-paid ones with the balance due. **Paid:** $0.00 owed, Refunded and Partly refunded with nothing due included. **All:** every invoice; **a void invoice is under All** (D-59). Draft invoices: open (Q-83). Home "Needs action" never lists Refunded or Partly refunded | Invoices tab, Home | Same balance-due test as Jobs (D-41). A refund doesn't create a balance due (R-30, R-33). *Superseded:* "Money → Owed" (D-44) |
| Draft customer (D-60, D-63) | **New customer** marking, until confirmed | Draft editor, review, G-03 | A customer started by a change by talking or typing lives only on the draft until confirmed; M-33 runs then (DD-59) |

## 9. Design decisions
Decisions taken while building the initial prototype. They're `ux-lead`'s calls unless marked PM; each stays [H]
until the Phase 0 prototype test.

| Date | Decision | Why | Alternatives rejected | Decided by |
|---|---|---|---|---|
| 2026-11-28 | **DD-01** Approval Request at **Rich** density on a phone, as a bottom sheet: amount, recipient, what becomes fixed and what can be undone stay visible; price sources sit behind "Where the prices came from" | PRD §15 leaves density to `ux-lead`. Robust buries the irreversible facts on a small screen | Robust (too dense); Action Commit Pill (typed reason has no audit value here, §9.3) | ux-lead |
| 2026-11-28 | **DD-02** Issue (G-04) and the pay-link decision (G-06) are separate screens, in that order | §9.3d N-10 → N-11; adopted by the PM as fix 3 (R-28 v2) | One combined review with both decisions | ux-lead → PM (v2) |
| 2026-11-28 | **DD-03** The first job never shows G-02: the name heard becomes a new customer to confirm and complete | A new account has no customers to match | Seeding sample customers | ux-lead → PM (fix 2) |
| 2026-11-28 | **DD-04** Free job paid → M-30 costs prompt first, then the summary, then Pro. *2026-12-10: D-49 extends M-30 to any job paid in full with no costs, as a quiet card (copy in `ux-copy.md` M-30); the free job keeps this sequence.* | A summary at "paid" would usually say "no costs recorded", undercutting the moment of value | Summary at paid (R-4a v1); at the first cost; n days later | ux-lead → PM (fix 1, [H]) |
| 2026-11-28 | **DD-05** The walkthrough is prototyped as a guided **real** first job; the practice job is shown only as its intro (M-27) | Reuses the real flow; nothing invented to delete later | Practice job as the default (still a Phase 0 variant) | ux-lead [H] (Q-1) |
| 2026-11-28 | **DD-06** Tips: one at a time, at most 3 per screen, never covering the control, non-blocking; a tap outside closes that screen's tips; never on gates, overlays, onboarding, the walkthrough or the paywall | R-61 rules | A modal coach overlay | ux-lead (per R-61) |
| 2026-11-28 | **DD-07** A screen visited during the walkthrough counts as seen for tips | Avoids teaching the same control twice | Tips on every first visit after the walkthrough | ux-lead [H] (Q-7) |
| 2026-11-28 | **DD-08** Plain-language first-use explanations of issue, void, pay link, markup and processing fee, in tips or inside M-06, M-07 and M-23 | R-61 wording rule; D-10 users | A glossary screen | ux-lead (per R-61) |
| 2026-11-28 | **DD-09** Status is shown with words, weight and borders, never colour alone | GO has no status colour roles; also WCAG 1.4.1 | Inventing status colours | ux-lead |
| 2026-11-28 | **DD-10** Every total shows "How this is calculated"; markup is shown only with its definition (profit ÷ cost), never as margin; the profit card says "this is a figure, not a margin" | R-13, R-37; trust | Hiding the basis | ux-lead |
| 2026-11-28 | **DD-11** iPad regular width: two columns only for Jobs, Owed (*Invoices since D-44*) and the editor; Home one wider column; every other screen (gates, walkthrough, paywall) one centred column, max 640 px; sheets as form sheets; the share sheet as a popover anchored to Share | R-63, R-64; keeps one adaptive layout system (PRD §14) | Two columns everywhere | ux-lead [H] |
| 2026-11-28 | **DD-12** iPad tab bar at the top (iPadOS position), as R-39 asks, **flagged for testing** against a sidebar on iPad landscape | Follows R-39 [H]; a top bar weakens the centre "New" | — (to test) | ux-lead [H] (Q-3) |
| 2026-11-28 | **DD-13** Keyboard: ⌘N new job, ⌘F search jobs, ⌘S save, Esc closes a sheet or tip | R-64 asks `ux-lead` to propose keys | — (Q-4) | ux-lead [H] |
| 2026-11-28 | **DD-14** Search highlights the first match in each field; "No jobs match" with Clear search, noting when a filter is also narrowing it | R-65 | Highlighting every occurrence | ux-lead |
| 2026-11-28 | **DD-15** The fifth tab is the business avatar with the visible label **"My Biz"**; the screen is titled "My Biz"; the screen-reader label is "My Biz: business profile and settings". "My Business" was considered | Less confident users may miss an avatar with no word (D-10) | Avatar only; "My Business" | **PM** (D-13, 2026-11-28) |
| 2026-11-28 | **DD-16** The prototype carries draft copy for every message, tagged with its M-ID | The PRD defines messages by intent only; stories must cite IDs | Placeholder lorem | ux-lead |
| 2026-11-28 | **DD-17** shadcn/ui was considered (2026-11-28) and not adopted: it's web-first and Keel is an iPhone and iPad app; see PRD D-14. | The design system of record stays GO Mobile | shadcn/ui | **PM** (D-14) |
| 2026-11-28 | ~~**DD-18**~~ **Superseded by DD-45 and PRD D-45 (2026-12-10): Keel's accent is plum #8E2C8A.** The rest of this row is history. Keel's accent was **#1F4FB8** (pressed #183E91, dark mode #8CB2FF); Listly keeps GO green (#006840); per-app accent tokens sit on one GO Mobile base | Sibling apps on one design system and one theme looked the same; the accent separates them while the shared tokens and components keep them one family. Contrast: white text on it 7.32:1, 7.18:1 as a non-text mark on the background; dark 8.08:1 and 9.61:1. Source: `docs/design/go-commerce-app-identity.md` §3, §7 (G-2) and "Applied" | Sharing GO green with Listly; a "GO Commerce <App>" name everywhere instead | PM ("Keep the blue"), 2026-11-28 |
| 2026-11-28 | **DD-19** The product is renamed from Bizly to **Keel** (PRD D-32). The design files, prototype, wordmark, About row, plan name ("Keel Pro") and the `--keel-accent` token follow. "My Biz" and the "QuoteBook" session build stay | "Bizly" clashed with an existing company [W-17]. The app-identity guideline puts the name in one constant (`docs/design/go-commerce-app-identity.md` §4.3), so the rename touches one place in the prototype. Keel still needs clearance (§11 row 9) | Keeping "Bizly" | PM ("Rename now"), 2026-11-28 |
| 2026-11-29 | **DD-20** **Lock-screen notifications (PRD flow 17 / F-18, D-33).** By default the notification body says only what happened: "Payment received". A failed payment says "A payment didn't go through", a refund "A refund was recorded" [H]. None shows an amount, invoice number or customer. The details (amount, invoice number) show after unlock, in the expanded notification [H — eng: needs a notification content extension; if Expo can't do it, the details show only in the app], and on the job the notification opens. **Copy version B**, "Payment received: $1,168.88 for INV-0001", is written and held behind one copy switch (a config value, not a redesign or an app update [H — eng]) in case Legal loosens the rule. The customer's name is in neither version. The VoiceOver label matches the visible text, so it never reads out a hidden amount. Previews hidden → iOS shows "Notification" | D-33. A lock screen is seen by anyone nearby, and the customer is a third party (PRD §10). Holding version B keeps Legal's call from becoming design rework | Amount + invoice number as the default (the earlier D-20 [H] and the prototype's current state); a generic "Keel update" (doesn't say what happened) | ux-lead, applying **PM** D-33 |
| 2026-11-29 | **DD-21** **Free drafts-left indicator (D-34 [H]).** On a free account only; Pro never sees a count. Shown in two places: **My Biz → Plan**, always ("AI drafts: 7 of 10 left · The manual editor is always free"), and **New** (the capture screen), under Talk and Type, from **3 left** ("3 free AI drafts left"). After the draft that uses the last one, the draft screen shows one quiet line: "That was your last free AI draft." Plain text, no meter or progress bar. **Never** on gates, onboarding, the paywall or during the walkthrough. What counts as one draft is proposed as: a drafting run that returns a draft (Draft again counts; cancelled, failed and manual drafts don't) (Q-34). *2026-12-10: D-53 [H] adds that a draft counts only once it has a customer and at least one line; this proposal applies within that* | Honest about a limit without making scarcity the first thing a new user sees (D-10 users; the first job is where value lands). From 3 left gives warning before the cap without nagging | A count on every New screen from 10; a progress meter; no indicator until the cap (a surprise block) | ux-lead [H], applying **PM** D-34 |
| 2026-11-29 | **DD-22** **Free cap reached (D-34, M-20 free variant).** With 0 drafts left, Talk and Type stay visible; tapping one shows the cap state instead of recording, so nothing is lost: "Your 10 free AI drafts are used. Everything you've made is still here. Write this estimate in the manual editor; it does everything except the drafting. Pro includes AI drafting." Actions: **Write it in the manual editor** (primary) · **See Pro** (opens the paywall with a reason line, "AI drafting is part of Pro", and Restore purchases) · Not now. A run already started when the cap is hit on another device finishes [H — eng]. Offline, the cached count is used; the server's answer wins when it disagrees | R-47: reaching a cap keeps all work and leaves the manual editor. Work comes first, the purchase second, so the operator is never stuck mid-job | Pro as the primary action; hiding Talk and Type once capped (users wouldn't know why they vanished) | ux-lead [H], applying **PM** D-34 |
| 2026-11-29 | **DD-23** **Pro fair-use limit reached (D-34, M-20 Pro variant).** No count and no warning before the limit (Pro has no visible cap). At 300 drafts in the month, enforced server-side: "AI drafting is paused until Dec 29. You've drafted a lot this month. Everything else works, including the manual editor." Actions: **Write it in the manual editor** · **Contact support**. No Pro offer or upsell, and no number shown. The date comes from the server (Q-35) | D-34 says Pro has no visible cap. Escalation pattern: say what stopped, what still works, and when it comes back | Showing "300 of 300"; an upgrade offer (there's nothing to upgrade to) | ux-lead [H], applying **PM** D-34 |
| 2026-11-29 | **DD-24** **Refund statuses (D-35).** *Amended 2026-12-10 by D-41 and D-57: on the invoice, Refunded and Partly refunded are statuses; **on the job they're tags, never a status or a filter**, and the job sits under Open or Paid by its balance due (a part-paid, partly refunded job stays Open while it owes money). "No return to Owed, Open" below now reads: a refund never creates a balance due or reopens anything; the job's filter follows the balance due.* **Refunded** (full) and **Partly refunded** join every invoice status list and badge set, and the job tags (§8.1). Partly refunded always shows the amount refunded and the net received. A refund **never reopens** an invoice: there's no Reopen action, no new balance due, no return to Owed, Open or Home "Needs action", and no Overdue badge. Each refund adds a timeline row ("Refund $200.00 · Stripe · Dec 3", or "Refund $200.00 · Manual · Dec 3") | D-35; R-24, R-30, R-33, R-35. One inventory stops the new statuses from being missed on some screens | Reopening the invoice; showing a refund only in the timeline with the status left as Paid | ux-lead, applying **PM** D-35 |
| 2026-11-29 | **DD-25** **Job profit uses net received (D-35).** The profit card shows Billed · Received · **Refunded (−)** · **Net received** · Costs · Fees · Profit before your own time. A manual refund is labelled "Refunded (manual)". Processing fees on a refunded payment stay as a cost unless the provider reports them returned [H — provider] (Q-38). A full refund with costs recorded states the loss in words ("This job lost $240.00 before your own time"), never by colour alone. The cash view and the first-job summary use the same figures | D-35; R-32, R-37. An honest profit figure is the positioning (D-7) | Profit on billed amount; hiding a loss | ux-lead, applying **PM** D-35 |
| 2026-11-29 | **DD-26** **A refund recorded by hand (D-35, R-31).** On an invoice with a confirmed or manual payment: **Record a refund** → G-07 sheet (amount, date, note) with the line "This only changes your records. Keel doesn't send money back; refund your customer yourself, or in Stripe or Square." *Changed 2026-12-10 by D-48:* the amount is **capped at net received**: the field shows "Up to $x", and anything more can be added as a cost on the job from a link on the sheet (R-36); net received never goes below $0.00 (M-22). (Was: an amount above the net received asks for confirmation.) The row is labelled **Manual** everywhere it appears. It can be deleted, with an audit entry, and the invoice goes back to its earlier status. A manual refund never sends a notification (R-67) | D-35; R-31. Users who aren't confident with technology (D-10) could read "Record a refund" as "send a refund", so the sheet says plainly that no money moves | A separate refunds screen; letting Keel start a refund (R-60, P2) | ux-lead, applying **PM** D-35 |
| 2026-11-29 | **DD-27** **Sharing is through the iOS share sheet only (D-36).** No email from Keel, no "Resend email", no delivery status. The status after a completed share is **Shared**; **"Sent" is retired** from every list and badge set (§8.1), along with any Delivered, Opened, Viewed or Read state. The timeline records the fact the share sheet reports: "Shared via Messages · Nov 28, 6:02 pm". Sharing stays an approval-gated `publish` action: the user's tap → G-05 (the share sheet, where they choose the app and recipient) → M-09; Share again is always available. "?" help says "Keel can't tell whether your customer opened it" | D-36; R-19. "Sent" implies delivery that Keel can't confirm | Keeping "Sent" as the label; an in-app email composer | ux-lead, applying **PM** D-36 |
| 2026-11-29 | **DD-28** **Customers stay under My Biz (D-37).** F-17's entry points stand: My Biz → Customers, a tap on the customer from a job, and inline creation while drafting. No Customers tab is added; the five tabs are unchanged (H-6). Q-2 closes | D-37 confirms R-66's placement | A Customers tab; customers under Money | **PM** (D-37) |
| 2026-11-29 | **DD-29** **The product name is swappable (Q-33).** The name lives in one wordmark asset and one app-name string, and is never baked into artwork: not in the app icon, illustrations, how-to video graphics, PDF header art or screenshots. The PDF header renders the name as text. The App Store subtitle is a separate string. The how-to video's voice-over and captions say "the app" where they can, so a rename doesn't mean a re-record [H]. Research sessions keep the neutral "QuoteBook" build (D-R2) | "Keel Mobile" (Keel Solutions, LLC) is in the same market with estimates and change orders, and clearance waits on a trademark attorney. A rename must cost one constant, not an asset redraw | Designing a name-led icon or wordmark now | ux-lead, following the app-identity guideline (§4.3) |

| 2026-11-29 | **DD-30** **The detailed design is a new file, `detailed-prototype.html`**, evolved from `initial-prototype.html` (copied, then changed). The initial prototype stays as it was, as the record of PRD v3 | The initial prototype is PM-facing and disposable (ux-lead); keeping it lets anyone compare what changed. Both are on the branch | Editing the initial prototype in place | User (2026-11-29) |
| 2026-11-29 | **DD-31** **A Refunded invoice is final** (confirmed by D-43, C-21, 2026-12-10). Its only actions are See what the job made and Share again. No Void, no pay link, no Record a payment, no Reopen. A Partly refunded invoice keeps Record a refund (up to net received) | D-35: a refund never reopens the invoice. R-25 already sends a paid invoice to the provider for a refund before any void, so voiding afterwards has nothing left to cancel | Offering Void after a full refund | ux-lead [H], user chose the proposed answers (2026-11-29); PRD change C-21 |
| 2026-11-29 | **DD-32** **A refund on a part-paid invoice** (confirmed by D-43, C-20, 2026-12-10): the status is Partly refunded (it takes precedence over Part-paid), "Balance due" still shows the part never paid ("The part never paid is still owed"), and that part stays in Invoices → Unpaid (was Owed; D-44); the job stays Open with a Partly refunded tag (D-41). The refund itself adds nothing to the amount owed | D-35 says a refund creates no new balance; it doesn't cancel the original one. Keeps Owed honest | Treating the refund as settling the balance; hiding the invoice from Owed | ux-lead [H], user chose the proposed answers; PRD change C-20 |
| 2026-11-29 | **DD-33** **Lapsed Pro and the free drafts** (confirmed by D-43, C-22, 2026-12-10): drafts made on Pro don't count toward the free 10. Home's Needs action shows "Pro has ended — your records are all here" first; Issue shows "Renew Pro to issue"; Talk or Type at the cap shows "Renew Pro for AI drafting" | Otherwise almost every lapsed user lands straight on the cap. Their own records stay usable (R-5) | Counting Pro drafts | ux-lead [H], user chose the proposed answers; PRD change C-22 |
| 2026-11-29 | **DD-34** **Jobs filters: Open (the default) · Paid · Not won · All.** *Updated 2026-12-10 to the PRD's ordered rule (D-41, D-57, D-59; R-35):* (1) any balance due → Open; (2) paid in full → Paid, with a Refunded or Partly refunded tag; (3) declined or expired with no invoice that isn't void → Not won, with a Declined or Expired tag; (4) everything else → Open; void invoices are ignored. (Was: Open = draft to part-paid; refunded, declined, expired and void under All only.) When Open is empty but All isn't, the empty state says "Paid jobs are under Paid. Declined and expired estimates are under Not won." with Show all jobs (`ux-copy.md` §3.1) | R-35 makes Open the default. A paid first job vanishing from the default view could confuse Jess, so the empty state explains where it went (Q-42) | All as the default (the initial prototype); no Paid chip | ux-lead, per R-35; Paid chip is PRD change C-23 |
| 2026-11-29 | **DD-35** **Notifications after unlock:** the expanded notification shows the title, the amount and invoice number, and the new status, with one action, **Open job**. A failed payment opens the invoice with "Nothing changed: the balance is still $X"; a refund opens the invoice showing Partly refunded. The pre-permission card (M-34) sits at the top of the invoice right after the first share completes | D-33, R-67. One action keeps the expanded view simple; the action names what it does, not the app (identity row 11) | Several actions; a "View" label | ux-lead [H — eng, Q-39] |
| 2026-11-29 | **DD-36** **"Check this" sits inside the line, above its price**, in a dashed box with the tag, the reason ("Heard “a couple of coats”, set as 2 coats") and Looks right · Edit. The draft's top line counts it with unpriced lines. G-03 lists it, with "Go to the line to check". No tip (R-61 caps the draft at two) and never on the PDF | D-17, M-31, F-19. A dashed border plus words separates "uncertain" from "unpriced" (solid border) without colour | A separate review screen; a tip | ux-lead |
| 2026-11-29 | **DD-37** **Customers detail and edit:** tapping the phone or email opens the user's own phone, messages or mail app; field errors name the field and the fix and take focus; the edit note says issued documents keep their details; Delete shows only when nothing is issued; Archive warns about money owed but doesn't block. Search shows from 10 customers [H]; two columns on iPad [H — C-8] | R-6, D-21, D-37; R-52 errors | Merge (D-21: not in V1); blocking archive when money is owed | ux-lead |
| 2026-11-29 | **DD-38** **Revise and Extend share one screen.** "Version n (draft) · from version n−1"; changed lines carry a Changed tag with "was …"; a Changes list and both versions' totals sit above the totals; Review and issue opens the version G-04. After issue, job detail gets a **Versions** card (current, then Superseded rows that open a read-only snapshot). Extend = a new version with only the date changed (today + the profile's expiry days) | R-21, D-15, D-16, D-18, F-15, F-16 | Separate Extend and Revise screens; editing the issued version | ux-lead |
| 2026-11-29 | **DD-39** **"Record a cost instead" on New** is a text link under Talk, Type and Build by hand, not a fourth equal option. The cost form gets a job picker with "Not sure yet" (default). Unlinked costs show in Home's Needs action and in a list with Link to a job and Delete | R-36 says "New → Cost", but New's job is the estimate; a fourth button would crowd Talk (D-10) | A Cost tab; a fourth button | ux-lead [H] |
| 2026-11-29 | **DD-40** **Delete account explains first, then asks.** Privacy and data → Delete account… opens a screen with "What's kept, and why" and "What's deleted", Export my data first, and the D-24 choice (Keel only · Everything); Continue → a destructive confirmation → re-authentication [H — eng] → Deleting… → signed out. Export and delete say they need a connection | R-51, D-24, D-30. Explaining before the destructive step is the G-08 pattern | One confirmation dialog with everything in it | ux-lead [H — Legal on wording] |
| 2026-11-29 | **DD-41** **Dynamic Type behaviour.** At accessibility sizes: label/value rows stack; two-up buttons stack; buttons grow to 52 pt; tags wrap; tab labels stay fixed and use the Large Content Viewer; the PDF preview keeps its own size (pinch to zoom) | R-52, D-11. GO has no Dynamic Type tokens, so the rules are written here for the build | Truncating labels; shrinking amounts | ux-lead |
| 2026-11-29 | **DD-42** **Refund statuses use the strong-border tag** ("flag" variant, 2 px) in every list and badge, so Refunded and Partly refunded stand out from Paid without colour | DD-09, D-35 | A new colour | ux-lead |
| 2026-11-29 | **DD-43** **Plain names for icon controls:** "?" is "Help: steps for this screen"; the microphone's name is its visible text, "Tap to talk" | R-52; WCAG 2.5.3 label in name | "Help for this screen"; "Tap to start talking" | ux-lead |
| 2026-11-29 | **DD-44** **Messages keep one structure:** a bold outcome line, then one or two plain sentences (what happened, what didn't, whether anything changed, what to do), then the actions, with the main action first. The copy deck (`ux-copy.md`) owns the words per M-ID | Voice guide §8; D-10 | Free-form copy per screen | ux-lead |
| 2026-12-02 | **DD-45** Keel's accent becomes **plum: #8E2C8A** (pressed #74226F, white text), dark **#F09AE9** (pressed #E77FDF, text #2E0A2C), added to the shared package as `goThemes.keel` with Listly's slate neutrals [H]. **Supersedes DD-18's #1F4FB8.** Keel loads it with `createGoConfig('keel')` | The GO system now gives Listly #1F5FD6, 2° of hue from #1F4FB8, so the two apps looked alike again. Plum (hue 302°) is clear of Listly blue, success green (146°) and danger red (4°). `npm run validate` passes: white on it 7.30:1 (pressed 9.54:1), dark 8.78:1. *2026-12-10: confirmed by the PM as **D-45**; the dark shade stays [H] in the PRD until its contrast is checked. Recomputed today from `goThemes.keel` (WCAG 2.x formula, `listly/packages/go-mobile-design-system/src/themes/index.ts`): dark text #2E0A2C on #F09AE9 8.78:1, on pressed #E77FDF 7.11:1; #F09AE9 as a mark on the dark background #020817 10.01:1 and on surface #0B1222 9.35:1; pressed #E77FDF 8.10:1 and 7.56:1. Light: #8E2C8A on #F1F5F9 6.66:1. All pass 4.5:1 and 3:1. Not checked: on a device, in the built app (Keel ships light-only, Q-51). Recommendation only: the PM or product-lead can clear D-45's [H] on these figures (Q-51)* | Ochre #8A5A00; violet #6B3FD1; keeping #1F4FB8 | PM ("Plum"), 2026-12-02. Package change on its own branch `design/go-ds-keel-accent` |
| 2026-12-02 | **DD-46** **New estimate is talk first (F-1).** Home's New estimate and the practice New tab open the capture screen: one big **Tap to talk** (hold to talk, or tap to start and tap to stop; R-52, DD-43), with **Type instead** and **Build by hand** below. Then "Heard:", then M-02's questions one at a time (customer, each missing quantity, tax), then the draft opens in the editor with "Heard" and a price source per line. Speech is transcribed by Apple's speech recognition (`expo-speech-recognition`). Drafting uses a **labelled rule-based stand-in** (`src/drafter.ts`, not AI) that follows R-11 and R-12: it never guesses a quantity or price, and divides no said total into a rate [H]. *2026-12-10: in release builds, estimate drafting is on the registered list of AI-calling features (D-56) and calls a model; the stand-in stays labelled "Test · not AI" (R-51)* | The PM: "talk first, chat second"; the build opened a form. The AI gateway is its own slice, so the flow is built and tested against a stand-in that obeys the same rules | Typing-only first; waiting for the gateway | PM ("Simulated first", "Designed capture screen"), 2026-12-02 |
| 2026-12-04 | **DD-47** **Three ways in, in a fixed order: talk, then chat, then by hand.** The capture screen leads with **Tap to talk**; second is **Type a message instead**, which opens a chat with the agent (`src/ChatCapture.tsx`, replies from `src/chatAgent.ts`): the person messages the job, the agent replies with the lines it drafted (each saying whether it's priced and that a price came from what they said), then asks M-02's questions in the thread with one-tap answers ("Yes, Henderson", "No tax", "Skip for now"), re-asks anything vague or unreadable rather than filling it in, and ends with **Open the draft**. **Build it by hand** is last and quietest. Typing on the old "Type the job" screen is now only for fixing the words of what was heard. The agent hands over a draft to check and save; it doesn't save or issue on its own [H]. *Amended 2026-12-10 by **D-53**: the draft **saves automatically as it's built** ("Draft saved"), with a clear **Delete draft**; issue, share and pay links keep their gates. "Hands over a draft to check and save" is superseded; the agent still never issues or shares. The customer is confirmed on the phone before issue, never set by the AI (D-58)* | The PM: talk first, then an AI chat where the agent does the work, and building by hand as the last resort | Chat first; a single text box; agent saving the draft itself | PM, 2026-12-04 |
| 2026-12-04 | **DD-48** **Money becomes Invoices; New is a filled AI pill.** The practice tab bar reads Home · Jobs · **New** · Invoices · My Biz. Invoices lists every invoice with a Paid, Unpaid or Draft tag (Unpaid outlined, not colour alone), filtered Unpaid (default) · Paid · All, with the amount owed at the top. New is a filled plum pill with the sparkles mark and the word New, so it stands out from the text tabs; it opens the talk-first capture screen [H]. *Confirmed 2026-12-10 by **D-44** (Invoices, Unpaid · Paid · All, part-paid in Unpaid with the balance due). A void invoice is under All (D-59); where a Draft-tagged invoice sits is open (Q-83)* | The PM: "say Invoices… paid and/or unpaid"; New should use an AI icon and stand out as a pill | Keep Money; a plus icon; a floating action button | PM, 2026-12-04 |
| 2026-12-04 | **DD-49** **Help becomes Ask AI, a full-screen chat.** An outlined **Ask AI** pill (sparkles) replaces Help in the header, and in My Biz. It opens a takeover chat for anything: how to do something ("How do I record a payment?") or questions about the records ("What invoices are outstanding?"), with suggested questions to start and buttons to go to what it found (Show unpaid invoices, Start an estimate). In this build the replies are a labelled stand-in (`src/askAgent.ts`, "not AI"): fixed how-to answers, and figures added up only from the records on this iPhone, which it says. On the real Home it reads the saved drafts [H]. *Amended 2026-12-10 by **D-46**: **the AI never sees records.** How-to questions are answered from Keel's help content; record questions only open the right screen (for example Invoices → Unpaid), where the phone shows the figures; the reply states no figure, customer or document detail (M-37). The stand-in's figures in the reply are superseded for release. Draft changes go to R-16 (DD-51). Whether Ask AI replaces the "?" (R-62) or sits beside it is open (PRD §15, Q-85); the "?" stays until the PM decides* | The PM: "Ask AI… the user can talk about anything… what’s my outstanding invoices" | Keep a help sheet; a help centre link | PM, 2026-12-04 |
| 2026-12-04 | **DD-50** **The tab bar is on Home too, not only in practice.** Home · Jobs · New · Invoices · My Biz sits at the bottom of the real app (`src/TabBar.tsx`, shared with practice). New opens the capture screen; Jobs lists the estimate drafts; Invoices says none exist yet and how they'll appear; My Biz holds Ask AI and Try with sample records. The "New estimate" footer button is gone; the New pill replaces it [H] | The PM: "on the welcome page should be the bottom user navigation bar" | Footer button only | PM, 2026-12-04 |
| 2026-12-09 | **DD-51** **Change a draft by talking or typing (R-16).** The draft editor's header has Ask AI (`src/DraftWorkspace.tsx`), also on a draft built by hand. It opens a chat (`src/EditChat.tsx`) with a mic and a text box. Each message changes the draft straight away: remove, rename, add a line, add more hours, change a quantity, set a price, tax, customer and job name, several in one message. The editor then shows "Changed with Ask AI" with the last message, Undo and Keep changing, and tags each changed line "Just changed". Undo puts back the draft as it was, saved state included. Prices follow R-12: only a price the person said, marked "you said"; a whole-line price on a line of several hours is never divided into a rate, Keel asks "per hour or for the whole line?" and changes nothing. A reference that fits two lines gets "Which line do you mean?". The replies come from `src/editAgent.ts`, simple rules on the phone, **not AI**, labelled "Test · not AI" (Q-64, Q-65). Nothing leaves the phone. Issue stays off until R-17's gate is met and issuing is built. *2026-12-10: R-16 is **P0 with real AI** (D-42); "nothing leaves the phone" holds for the test build only. A change of customer follows D-60's guards (a saved customer, or a new one from the operator's details only; no address or contact detail filled in), highlighted with Undo; a new one is marked **New customer** and saved only when confirmed (D-63, DD-59). Payment numbers are removed first (M-40, DD-60, DD-61). Flow: `ux-flows.md` F-23* | R-16, R-12, R-17, P-03 |
| 2026-12-09 | **DD-52** **The footer hides while scrolling down.** Footer actions sit side by side on one row (secondary left, primary right). On every screen with a glass footer (`Screen` in `src/ui.tsx`), the footer slides away when the person scrolls down and comes back on any scroll up, near the top, at the end of the page, and when scrolling pauses for 3 seconds, so it no longer covers the draft or stops a swipe that starts on it. The end of the page always has room for it, so the total is never hidden. It never hides while VoiceOver is on, and moves without animation with Reduce Motion. Trade-off: Save draft is out of sight mid-scroll [H]; a small scroll up brings it back. The design system's footer is unchanged (it's shared with Listly). | P-03, accessibility |
| 2026-12-09 | **DD-53** **The draft editor's actions are a vertical stack of icon buttons at the bottom right** (`src/ActionStack.tsx`), in place of the footer and the header buttons. Top to bottom: Done (✓ when saved, ✕ Close or Cancel otherwise), Ask AI (sparkles), Preview (eye), Save draft (a floppy-disk icon drawn by Keel, since Apple has no such symbol; filled, at the bottom, nearest the thumb; Reload drafts on a conflict). The buttons sit in one Liquid Glass pill, the same glass as the footer (`expo-glass-effect`, solid with Reduce Transparency, on older iOS and on Android). It covers a narrow column on the right, so a thumb can scroll anywhere to its left, and the end of the page has room for it. Each button has a spoken name and hint; holding one shows its name for a moment. Disabled buttons stay opaque so the page doesn't show through. Review estimate keeps its footer (DD-52). Trade-offs [H]: icons alone can be misread (Q-76); the stack sits over the right edge of fields while scrolling (e.g. the Taxable switch) until the page moves. Keel-only component; the design system is unchanged (it's shared with Listly). | P-03, accessibility |
| 2026-12-09 | **DD-54** **An unpriced line no longer blocks issue** (PM direction, 2026-12-09: an estimate can be priced later). The line goes out as **"Price to follow"**, is left out of the total ("Total so far"), and the estimate says "Doesn't include 1 item with a price to follow." on screen, in the PDF and in the text or email message. Keel still never puts a price on it (R-12's no-invented-price rule holds). The editor's notice says it can be left. Missing quantity and unset tax still block. PRD updated to match (D-38). `blockers()` in `src/estimate.ts`; customer wording [H]. | PM, R-12, G-03 |
| 2026-12-09 | **DD-55** **Notes to the customer.** The draft editor has a Notes field (up to 1,000 characters, optional) under Totals. It's stored with the draft and printed as written under the total on the estimate, the preview and the PDF (escaped, line breaks kept). ~~Only the operator writes it: Ask AI doesn't change it.~~ *Amended 2026-12-10 by **D-52**: the assistant **suggests, never writes**: a suggested note is labelled until the operator uses or edits it (M-36), and the assistant never changes a note the operator wrote or accepted. Nothing reaches the customer unaccepted. Flow: `ux-flows.md` F-26.* In the PRD as D-39 (R-2's footer note stays the same on every estimate; also answers part of Q-69). | PM, R-2, R-18 |
| 2026-12-09 | **DD-56** **One action stack on every screen, with Show names** (PM's direction). Every screen with screen-level actions uses the bottom-right icon stack (DD-53): draft editor, review estimate, business profile, and each New estimate step (describe, heard, change the words, the three questions). The glass footer is no longer used. Cancel or Back is always at the top, the main action always at the bottom, nearest the thumb. A quiet expand button at the very top opens the stack across the screen with each action's name beside its icon; the icons stay where they were, so the closed and open views line up. Open or closed is kept while the app runs, so someone who wants the names keeps them from screen to screen [H] (Q-79). Long press still shows one name. Not moved: the chat screens (New estimate by message, Change this draft, Ask AI) keep their header button, because their message box sits where the stack would go; in-page buttons (Add a line, line actions, Try again) stay in the page. Review estimate: Share draft PDF moved into the stack; Issue stays the disabled primary. | PM request; DD-53 |
| 2026-12-10 | **DD-57** **Action names shown by default** (PM's direction; answers part of Q-79). A first-time operator sees the action stack open, with each action's name. Hide names closes it, and that choice is saved on this iPhone, so it stays closed after the app restarts until they tap Show names again. Supersedes DD-56's "kept while the app runs". | PM request; DD-56 |
| 2026-12-10 | **DD-58** **Job tags and the Jobs filters follow the PRD's ordered rule** (D-41, D-57, D-59). Refunded, Partly refunded, Expired and Declined are **tags**, shown beside the status on the row and in the job header, in the StatusTag flag variant (DD-42) so they read without colour; never a filter. The filter chips stay Open · Paid · Not won · All (DD-34), and the list footer explains each in one line. The label "Not won" stays [H] (Q-44). Words: `ux-copy.md` §2a.5, §3.2, §3.3 | D-41 and D-57 decide the rule; the tags are how the design shows it without adding filters. One tag component keeps refunds, expiry and decline consistent | Refunded as a filter (ruled out by D-41); colour-coded rows | ux-lead, applying **PM** D-41, D-57, D-59 |
| 2026-12-10 | **DD-59** **"New customer" on a draft** (D-60, D-63) [H]. A customer started by a change by talking or typing shows on the draft's customer row with a **New customer** tag, the line "Not saved to your customers yet. It's saved when you confirm it.", each detail the operator didn't give as "not given" with Add (never filled in), and **Confirm customer**. Confirming runs R-6's duplicate check (M-33, `ux-copy.md` §2a.4). G-03 lists an unconfirmed customer. Undo (M-39) takes it off the draft and leaves nothing in the customer list | D-63 makes the draft the only home of an unconfirmed customer; the operator needs to see that before issue, and why it isn't in Customers yet | Saving it straight away (ruled out by D-63); a separate confirmation screen | ux-lead [H], applying **PM** D-60, D-63 |
| 2026-12-10 | **DD-60** **Where M-40 shows** (D-62, D-64, D-65) [H]. Inline and non-blocking, right under the message, "Heard:" text or Ask AI question it came from, never as a modal (the rest of the request has gone). The message or transcript reads "[number left out]" in place of the number, because the number isn't kept (D-62). It shows once per new number said or typed in a message, and never for a number the operator typed in themselves (D-65). Actions: Add it yourself · OK (drafting and draft changes); OK only in Ask AI. No "send it anyway". Words: `ux-copy.md` §2a.2 | M-40 is an acknowledgement, not a gate (§9.3e). Showing it beside its source tells the operator which message lost what, without stopping the flow | A modal alert; a toast (too easy to miss for D-10 users, and it can't hold an action for long) | ux-lead [H], applying **PM** D-62, D-64, D-65 |
| 2026-12-10 | **DD-61** **"Add to which line?" is a sheet with one choice and nothing picked** (D-65) [H]. Bottom sheet on iPhone, form sheet on iPad; a RadioList of the draft's lines in draft order ("Line 1 · Paint living room and hallway"), then "Note to the customer"; no row selected; **Add it here** disabled until one is picked, with the helper "Pick a line first"; Cancel keeps nothing. The picked line or note opens with the cursor in its text and one hint: saved and printed, never sent to the AI. **No "A new line" row and no special empty-draft state until Q-80 is decided**; on a draft with no lines, only the note is listed. Words: `ux-copy.md` §2a.3 | D-65: Keel doesn't guess where the number goes. A disabled main action makes "nothing picked" safe without an error | A pre-selected best guess (ruled out by D-65); opening the whole editor | ux-lead [H], applying **PM** D-65 |
| 2026-12-10 | **DD-62** **The AI notice is rendered from the registered list** (D-47, D-56, D-58) [H]. First use: one short line, "What Keel sends" as a disclosure, and the speech line. The full list has one entry per registered AI-calling feature (estimate drafting, draft changes, note suggestions, Ask AI) with what each sends, then fixed lines: customer names and addresses are sent, payment details never are, speech to text is Apple's service and Keel never receives the audio. Proposed for eng [H — eng lead]: each registry entry carries its own notice text, so the test that fails on an unlisted AI call also keeps the notice complete. Test builds show "Test · not AI". **Draft for Legal** (PRD §15, OQ-25): `ux-copy.md` §2a.6 | D-56 requires one list in the code and a notice built from it. Text kept with each entry can't drift from the code | A hand-written notice per release | ux-lead [H], applying **PM** D-47, D-56, D-58; Legal approves the wording |
| 2026-12-10 | **DD-63** **When a note is suggested** (R-69; PRD §15 leaves it to `ux-lead`) [H — Phase 0]. Proposed: once, when a talk or chat draft first opens in the editor, as a Suggested note in the Notes field (M-36), not in the chat while drafting; if dismissed, a quiet **Suggest a note** link under Notes offers it again on request. Never on a draft built by hand (R-69 needs a transcript or chat text) | Keeps drafting about the lines; the note is offered where it's used, and once only, so D-10 users aren't asked twice | During drafting, in the chat; only on request (most would never find it) | ux-lead [H] (Q-86) |
| 2026-12-10 | **DD-64** **Confirming a single customer match** (R-11 leaves how to `ux-lead`; D-58) [H]. The draft's customer row shows the matched name and address with **Confirm customer**; until it's tapped the row says "Not confirmed yet", and G-03 lists "Confirm the customer" with Go to the customer. One tap confirms; Change opens the picker. The same row handles a saved customer picked by a change (R-16) | D-58: the customer is always confirmed on the phone before issue, never set silently by the AI. A visible, one-tap step keeps it cheap | Confirming in a modal after drafting; confirming only at G-03 | ux-lead [H] (Q-88) |
| 2026-12-10 | **DD-65** **A manual payment's confirmation is in the app only** (D-50). After Record a payment, an announced Toast shows the amount recorded and the balance still due, with **Undo** while it shows; it stays until dismissed while VoiceOver is on. No push, ever, for a payment recorded by hand. Above the balance, the sheet records only the balance and notes the extra as change given or a tip (D-54, M-22). Words: `ux-copy.md` M-15, M-22 | D-50, D-54 | A push for manual payments; recording the full amount | ux-lead, applying **PM** D-50, D-54 |
| 2026-12-10 | **DD-66** **An invoice from an estimate with a price to follow** (D-40). Convert always works. The invoice draft puts each "Price to follow" line at the top, flagged, with **Set price** (a saved rate or typed) and **Remove**; the Issue button reads "Set 2 prices to issue" and stays disabled, and the pay-link decision isn't reached, until every line has a price. The accepted estimate doesn't change. Words: `ux-copy.md` M-04 | D-40 | Blocking Convert; leaving the lines in place in the list | ux-lead, applying **PM** D-40 |

## 10. Design sources
| Source | Location | Notes |
|---|---|---|
| Figma file | None | No designer file exists yet |
| Prototype (designer's) | **None yet** | No handoff design source exists. `ux-handoff` needs one (a Figma link or a runnable prototype folder) |
| Initial prototype (PM-facing) | `keel/docs/design/keel-mvp-1/initial-prototype.html` | **Not a handoff design source.** Disposable, PM-facing, built to make the PRD discussable; synthetic data; GO token roles only. Unchanged since 2026-11-28 (DD-30) |
| Detailed-design prototype | `keel/docs/design/keel-mvp-1/detailed-prototype.html` (branch `design/keel-mvp-1-detailed`) | **Predates PRD v8 (§13): not yet updated for D-40 to D-65.** The current design: 120 states, iPhone and three iPad sizes, Simulate switches for every system branch. Still HTML, not the Expo app, so it isn't yet a runnable handoff design source for `ux-handoff` (that needs the designer's prototype or a Figma link) |
| Copy deck | `keel/docs/design/keel-mvp-1/ux-copy.md` | Source of truth for words, by M-ID |
| Accessibility review | `keel/docs/design/keel-mvp-1/accessibility-review.md` | R-52 evidence and the not-run list |
| Design system | `go-commerce/listly/packages/go-mobile-design-system` @ 9835021 (shared with Listly) | GoButton, GoCard, light and dark theme roles, metrics; `contracts/components.json` is the contract. Gaps in §6 |
| Design-context pack | `zaidyn-pm-os/plugins/zaidyn-pm-os/shared/design-context/` (`ai-experience/patterns.md`, `voice-and-tone.md` §4–11) | Used for AI patterns and voice only; **no ZDS components or tokens** |
| Confluence | **None — skipped.** GO Commerce has no Confluence space and no Tier 2 catalogue | No feature page to read; no `fetched_at` to record |
| Jira / ticket | **None — skipped.** GO Commerce uses no tracker yet | Ticket recorded as "none". No ticket will be offered or created |
| Imported copies | None | The JTBD and PRD are the PM's own local files, not `status: imported` copies |

### 10.1 Component and token record (detailed design, 2026-11-29)

What the detailed prototype composes, so `ux-handoff` reads it from here, not from memory. **GO** = exists in
GO Mobile (`contracts/components.json`). **Gap** = not in GO; styled from GO tokens only and labelled
`Gap / <Name>` in the prototype (turn on Component labels). Nothing is a one-off: each gap is one named
component, reused wherever it appears.

| Component | Status | Variants and states the design needs | Used in (examples) |
|---|---|---|---|
| GoButton | **GO** | default · pressed · disabled; hover and focus on iPad are gaps | Every primary action |
| GoCard | **GO** | default; needs an `id`/test hook only | Cards, summaries, the profit card's base |
| SecondaryButton | Gap | default · pressed · disabled · hover · focus | Every second action |
| TextButton | Gap | default · focus; 44 pt min | Cancel, Not now, Undo decline, Delete (row) |
| DestructiveButton | Gap | default (2 px border, bold); no destructive colour role | Void, Delete refund, Delete cost, Delete customer, Delete account |
| IconButton | Gap | close ✕ | Sheet and screen close |
| HelpButton | Gap | "?" 44 pt circle | Every main screen |
| TextField / TextArea / SearchField | Gap | default · focus · **error** (message linked, focus moves) · disabled | Customer form, refund amount, cost, search |
| ChoiceChips / FilterChips | Gap | selected (aria-pressed) · hover | Decline reasons, filters (Jobs: Open · Paid · Not won · All; Invoices: Unpaid · Paid · All, D-44; Active · Archived) |
| RadioList / Checkbox | Gap | selected · focus · **none selected** (DD-61) | Cost job picker, delete choice, Save for next time, "Add to which line?" |
| StatusTag | Gap | plain · strong · **flag** (2 px; refunds, Loss, Check this, Changed, **job tags** Refunded · Partly refunded · Expired · Declined, **New customer**, **Suggested**) | §8.1 statuses and tags everywhere (DD-58, DD-59) |
| InlineNotice | Gap | status · alert · note; optional action; **in-thread** (under a chat message, DD-60) | M-messages in screens; M-40 |
| ValidationSheet | Gap | G-03 list; M-33 duplicate | Not ready to issue; possible duplicate |
| ApprovalRequest | Gap | Rich density bottom sheet / iPad form sheet; confirmation · destructive | G-04 (incl. version), G-06, G-07 (accept, decline, payment, refund), G-08 pattern |
| BottomSheet | Gap | phone sheet · iPad form sheet | Set rate, extra work, link a cost |
| ListRow | Gap | static · tappable · selected (iPad) | Jobs, customers, settings rows, versions |
| EmptyState | Gap | with or without action | §3.1 of the copy deck |
| ProgressBar | Gap | determinate · indeterminate; reduced motion | Drafting, pay link, pending, deleting |
| Toast | Gap | status; announced | Saved, recorded, shared |
| TabBar | Gap | iPhone bottom · iPad top; New centre; avatar + "My Biz" | Main navigation |
| Sidebar | Gap | RQ-5 test variant | iPad landscape |
| SplitView | Gap | list + detail; editor + preview | Jobs, Invoices (D-44), Customers [H], editor |
| Avatar | Gap | logo · initials | My Biz tab |
| Disclosure | Gap | collapsed · expanded | How this is calculated, Heard, AI notice |
| LineItem | Gap | priced · unpriced · **check this** · **changed** · from estimate · additional work | Draft, revise, invoice |
| CheckThisFlag | Gap (new) | dashed box, reason, Looks right · Edit | F-19 |
| MoneyBreakdown | Gap | totals with basis; **refund rows**, Net received | Totals, invoice card |
| ProfitCard | Gap | profit · not known yet · **loss** | F-6, F-21 |
| StatusTimeline | Gap | rows incl. refunds (verified, Manual), decline, versions, deletions | Job timeline |
| DocumentPreview | Gap | Draft watermark · issued · **version header** | Review, share, editor preview |
| AIAttribution / LiveTranscript / MicButton | Gap | as before; LiveTranscript shows "[number left out]" (DD-60) | Capture, draft, edit chat, Ask AI |
| ChatThread (new, 2026-12-10) | Gap | operator message · reply · in-thread notice (M-40) · one-tap answers | Chat capture (DD-47), edit chat (DD-51), Ask AI (DD-49) |
| AINotice (new, 2026-12-10) | Gap | first use (one line + disclosure) · full list · test build | M-38 (DD-62) |
| PlanCard | Gap | single plan | Paywall |
| PermissionPrimer | Gap (new) | in-app card before an iOS prompt (M-34) | After the first shared invoice |
| Coachmark / WalkthroughBar / HowToCard / VideoPlayer | Gap | as before; Coachmark re-anchors on resize | R-61, R-62 |
| AppIcon / AppWordmark / AboutRow | Gap | as before | Identity |
| System UI (not Keel's) | iOS | share sheet, permission prompts, purchase sheet, lock screen and expanded notification | Labelled `System / …` |

**Tokens used** (GO Mobile light roles and metrics, plus Keel's per-app accent):

| Token | Value | Use |
|---|---|---|
| `background` / `surface` / `color` / `borderColor` | #FCFDFD / #F0F6F4 / #232925 / #627C72 (the Emerald values the detailed prototype uses). *2026-12-10: `goThemes.keel` now takes Listly's slate neutrals (DD-45): #FFFFFF / #FFFFFF / #0F172A / #E2E8F0, with `groupedBackground` #F1F5F9 and `mutedColor` #525D6C; the prototype isn't updated yet (§13)* | All surfaces, text, borders. `borderColor` is never used for text |
| `actionBackground` / `actionPressed` / `actionColor` | Keel accent #8E2C8A / #74226F / #FFFFFF (`goThemes.keel`, DD-45, **PRD D-45**; was #1F4FB8, DD-18). Dark: #F09AE9 / #E77FDF / #2E0A2C [H — D-45; contrast figures in DD-45] | Primary buttons, New, avatar, tab indicator, focus ring, links |
| space 1–5 | 4 / 8 / 12 / 16 / 24 | All spacing |
| radius 1–4 | 4 / 8 / 12 / 16 | Tags / buttons / cards / sheets |
| size 4 / 5 | 44 / 52 | Minimum target / tab bar and large-text buttons |
| type 1–3, weights 1–3 | 14·20 / 16·24 / 20·28; 400 / 600 / 700 | All text; 12 pt helper text and 24–28 pt display text are gaps |

### 10.2 GO Mobile gaps (for the Design System team)

Everything in §10.1 marked Gap, plus these token and platform gaps. None is added to the shared package
without approval (working rule); each is a proposal.

- **Colour roles:** error, warning, success, `colorMuted` (helper text that passes 4.5:1), highlight
  (search match), scrim. Keel needs none of them to be correct (DD-09), but they'd make states quicker to
  scan.
- **Per-app accent layer** on the shared GO base (DD-18; now `goThemes.keel`, plum, DD-45). *2026-12-10: the package now has `mutedColor`, `success`, `successSoft` and `danger` roles, so the colour-role list above needs re-checking against `src/themes/index.ts` before handoff [H].*
- **Type:** a display size (24 and 28 pt), a caption size (12 pt), and **Dynamic Type scaling** for every
  role (DD-41).
- **States:** focus ring and hover in the component contract (GO lists default, pressed, disabled only).
- **Platform:** Large Content Viewer support on the tab bar; iPad form-sheet and popover presentation.
- **New in detailed design:** CheckThisFlag, PermissionPrimer, the StatusTag "flag" variant, LineItem
  "changed" and "check this" variants, ProfitCard "loss", MoneyBreakdown refund rows, DocumentPreview
  version header, TextField error state.

## 11. Open questions
| # | Question | Blocking? | Owner |
|---|---|---|---|
| 1 | **Walkthrough shape:** a guided real first job, or a practice job? A real job spreads steps 4–6 over days (they wait for the client's yes and payment). How does the walkthrough resume across sessions, and what does Leave mean while it's waiting? (R-62, PRD §15, H-10) | No (Phase 0 test decides) | ux-lead + PM |
| 2 | **[Closed 2026-11-29: D-37 keeps the list under My Biz (DD-28); designed in `ux-flows.md` F-17]** **Customer management has no flow.** Customers live under My Biz [H] (R-66, §15), but there's no flow to view, edit, archive or merge them (R-6). Is a Customers list in V1, and what's in it? | No (before stories) | PM + ux-lead |
| 3 | **iPad navigation:** the top tab bar (R-39 [H]) vs a sidebar on iPad landscape with a full "New estimate" button (DD-12). Test both | No | ux-lead |
| 4 | **R-64 keyboard shortcuts:** confirm ⌘N, ⌘F, ⌘S, Esc and add any others. ⌘N clashes with the browser in web-based tests | No | ux-lead + eng lead |
| 5 | **Search threshold:** do drafts and declined or expired estimates count toward the 10 jobs? PRD §15 proposes "every job counts, except the practice job" [H] | No (pilot data) | PM |
| 6 | **[Closed 2026-12-10: D-49 gives any job paid in full with no costs a quiet costs card (M-30); placement and dismissals are Q-84]** **M-30 for later jobs:** M-30 fires on "any job's first payment in full [H]", but R-4(a) defines it only for the free job. Later jobs get the prompt without a summary? | No | PM + ux-lead |
| 7 | **Tips after the walkthrough:** do screens seen during the walkthrough still get their tips? The prototype assumes not (DD-07); R-61 is silent | No | ux-lead |
| 8 | **First-job summary timing:** costs prompt first (current), at the first cost, or n days after paid? (R-4a, §15) | No (Phase 0 test) | PM + ux-lead |
| 9 | **Name clearance:** the product is now **Keel** (PRD D-32, 2026-11-28; formerly Bizly, which clashed with an event and venue booking company [W-17]). Keel needs a USPTO search (classes 9, 35, 36, 42), plus App Store and domain checks. The quick check found other iOS apps named Keel (a planner, a weight tracker, and KEEL Works, boat maintenance with payments); Keel, a Manchester banking-as-a-service fintech (May 2026); and an operations platform called Keel. The App Store name will need a distinctive subtitle [H] | **Yes**, for any public use, including the pre-sale page | Founder + Legal |
| 10 | **[Closed 2026-11-28: the PM confirmed D-5 to D-9, and D-15 to D-22, as written (PRD v6 §9.6)]** **D-5 to D-9 confirmation** (scope, quote-is-the-job, positioning, free-job replacement, refunds). Everything tagged [depends on D-n] waits on it | **Yes**, for stories | PM |
| 11 | **[Closed: D-25, Expo (React Native); iPad proof in the Phase 0 platform review]** **Client stack:** Expo (React Native) or native iOS? It must handle Stage Manager, Split View, keyboard and pointer (R-63, R-64) | **Yes**, for build start | Eng lead |
| 12 | **[Partly closed: D-28, the operator picks Stripe or Square; D-54, pay links for the exact balance. Still open with the eng lead and Legal: obligations, part payments below the link, pay links while pending verification (PRD §15)]** **Payment provider:** fees, onboarding, webhook guarantees; whether a payment below the link amount is possible (fix 4); whether pay links can be made while "Pending verification" (R-27) | **Yes**, for R-27 to R-32 | Eng lead + Legal |
| 13 | **[Closed: rounding D-29; refund status D-35; part-paid refunds and void after refund D-43]** **[Refund status decided 2026-11-29 by D-35 (DD-24): Refunded or Partly refunded, never reopened. Still open: a refund on a part-paid invoice (Q-36) and voiding after a refund (Q-37)]** **Rounding rule, and invoice status after a refund** (R-13, R-30) | **Yes**, for R-13, R-30 | Eng lead |
| 14 | **[Closed: M-31 and D-17 in the PRD]** **[Designed in `ux-flows.md` F-19, M-31 proposed; PRD change C-10 pending]** **The "check this" low-confidence line state** (§9.3 failure behaviour, P-01 slots) has no message ID or design | No | PM + ux-lead |
| 15 | **[Closed: D-15, D-16, D-18, D-19; R-20, R-21]** **[Designed in `ux-flows.md` F-14 to F-16; PRD changes C-1 to C-4 pending]** **Decline, expiry and revise (R-20, R-21, flow 3a)** and the terminal document states (declined, expired, superseded) are P0 but not yet designed | No (before stories) | ux-lead |
| 16 | **[Closed: R-67, M-34, D-20, D-33]** **[Designed in `ux-flows.md` F-18, M-34 proposed; PRD change C-9 pending]** **Notifications:** flow 4 expects a "payment confirmed" notification, but onboarding (R-1) never asks for notification permission | No | PM + ux-lead |
| 17 | **Approval Request density** (PRD §15): DD-01 proposes Rich on a phone; confirm in the prototype test | No | ux-lead |
| 18 | **Defaults** for estimate expiry (30 days?) and payment terms (14 days?) (R-2) | No | PM |
| 19 | **Cost categories:** which short fixed list (R-36)? | No (diary study) | PM |
| 20 | **Dark mode:** GO ships a dark theme; is it in V1, and does every gap component get checked in both? | No | PM + ux-lead |
| 21 | **[Closed: D-27, the PM/founder owns the video]** **How-to video owner and upkeep** (R-62, PRD §15) | **Yes**, for R-62 (P0) | Founder |
| 22 | **[Defaults set by D-30, pending Legal (PRD §15)]** **Retention** of audio, AI logs and issued records on account deletion (R-46, R-51) | **Yes**, before the pilot | Legal |
| 23 | **Target times** to record a cost (R-36) and to correct a draft (DO-25) | No (prototype and side-by-side test) | ux-lead + eng lead |
| 24 | **[Closed 2026-11-29: D-36, the iOS share sheet only; no email from Keel, no delivery status (DD-27)]** **Email sending:** should Keel send email itself, or is the share sheet enough (PRD §15)? | No | PM + eng lead |
| 25 | **"Biz" tone:** does "My Biz" read as too casual on a business tool for this segment? (DD-15) | No (Phase 0 test) | PM |
| 26 | **[Closed: D-15]** **Version numbering:** does a revised estimate keep its number with a version suffix (E-0001 v2) or get a new number? (`ux-flows.md` C-1) | No (before stories) | PM + eng lead |
| 27 | **[Closed: D-18; by voice D-51]** **Accepting an expired estimate:** allowed with a warning, or Extend first? (C-4) | No | PM |
| 28 | **[Closed: D-17, they block]** **Unchecked "check this" lines:** block Issue (proposed) or warn? (C-10) | No | PM + ux-lead |
| 29 | **[Closed: D-21, no merge in V1]** **Merging duplicate customers:** later, or never? (F-17) | No | PM |
| 30 | **[Lock-screen content decided 2026-11-29 by D-33 (DD-20): "Payment received" only by default; version B (amount + invoice number) held. Still open: who confirms a switch to version B, and how it's switched without an app update (Legal + eng)]** **Notification timing and lock-screen privacy** (amounts but no customer name) (C-9) | No | PM + Legal |
| 31 | **[Closed: D-19]** **Undo decline:** allowed, and until when? (C-11) | No | PM |
| 32 | **[Closed: D-16]** **The free job and revisions:** does revising keep the free job, and does D-8's replacement only apply to a different job? (C-3) | No (before stories) | PM |
| 33 | **Name conflict, "Keel Mobile" (2026-11-29):** Keel Solutions, LLC has a builder and homeowner app called "Keel Mobile", with estimates and change orders, in the same market as Keel. Name clearance is pending a trademark attorney (with the USPTO search in row 9). The design keeps the name as a swappable wordmark and app-name string, never baked into artwork (DD-29); research sessions still use the neutral build "QuoteBook" | **Yes**, for any public use, including the pre-sale page and the App Store listing | Founder + trademark attorney |
| 34 | **[Narrowed 2026-12-10: D-53 [H], a draft counts once it has a customer and at least one line. Whether R-16 changes, R-69 suggestions and Ask AI count is open in PRD §15 (PM + eng lead)]** **What counts as one AI draft** (D-34)? Proposed: a drafting run that returns a draft; Draft again counts; cancelled (M-18), failed (M-11, M-12) and manual drafts don't; answering clarifying questions doesn't (DD-21) | No (before stories for R-47) | PM + eng lead |
| 35 | **Pro fair-use reset:** calendar month, billing month or a rolling 30 days, and which date the paused state shows (DD-23). Is reaching 300 a hard stop or a slowdown? | No (before stories) | Eng lead + PM |
| 36 | **[Closed 2026-12-10: confirmed by D-43 (C-20)]** **[Designed to the proposed answer on 2026-11-29 (DD-32); PRD change C-20 applied 2026-12-10 (PRD v7), still [H] for the PM in PRD §15]** **A refund on a part-paid invoice** (PRD §15): proposed [H] that Partly refunded takes precedence and the row still shows "Still owed $X" for the unpaid part, which stays in Owed because it was never paid. The refund itself adds nothing to Owed | No (before stories) | PM |
| 37 | **[Closed 2026-12-10: confirmed by D-43 (C-21)]** **[Designed to the proposed answer on 2026-11-29 (DD-31); PRD change C-21 applied 2026-12-10 (PRD v7), still [H] for the PM in PRD §15]** **Voiding after a refund** (PRD §15): once an invoice is fully Refunded, is Void offered, or is Refunded final? Proposed [H]: Refunded is final, and the records stay | No (before stories) | PM + eng lead |
| 38 | **Processing fees on a refunded payment:** do Stripe and Square return the fee? It decides whether the profit card keeps the fee as a cost (DD-25) | No (before build of R-32) | Eng lead |
| 39 | **Details after unlock:** can the expanded notification show the amount and invoice number once the phone is unlocked (a notification content extension, with the Expo stack), or do details show only in the app (DD-20)? | No (before stories for R-67) | Eng lead |
| 40 | **[Closed 2026-12-10: confirmed by D-43 (C-22)]** **[Designed to the proposed answer on 2026-11-29 (DD-33); PRD change C-22 applied 2026-12-10 (PRD v7), still [H] for the PM in PRD §15]** **Lapsed Pro and the free drafts:** do drafts made while on Pro count toward the free 10? If they do, almost every lapsed user lands straight on the cap-reached state (DD-22). Proposed [H]: they don't count | No (before stories) | PM |
| 41 | **[Closed 2026-12-10: stale. PRD R-35 has used "shared" since v6 (C-15 applied, D-36); PRD §15 design-doc task 1]** **"Sent" vs "Shared":** PRD R-35 still lists "sent" as a job status. D-36 removes sent states, so the design uses **Shared** (DD-27). Align the PRD wording (`ux-flows.md` C-15) | No | PM + product-lead |
| 42 | **[Rule settled by D-41 and D-57 (R-35); still open: whether Jess finds a paid job outside the Open default, Phase 0 (PRD §15)]** **[PRD change C-23 applied 2026-12-10 (PRD v7): R-35 carries the filters; still [H] for the PM in PRD §15]** **Open as the Jobs default** (R-35, DD-34): after the first job is paid, Open is empty and the job is under Paid and All. Does Jess find it? Test in Phase 0; if not, consider "Recent" as the default | No (Phase 0) | ux-lead + PM |
| 43 | **"Superseded" as a status word:** plain enough for Jess, or should the tag say "Replaced", with "superseded" only in help? (copy deck §7) | No (Phase 0) | ux-lead |
| 44 | **[Still open (PRD §15). Recommendation only: keep "Not won"; it now holds only declined and expired estimates (D-57), which it describes; test in Phase 0]** **"Not won" as a filter name** (R-35 [H]) | No | PM + ux-lead |
| 45 | **"Net received" on the profit card:** matches the PRD; would "What you kept" read more plainly? | No (Phase 0) | ux-lead |
| 46 | **After a failed card payment, does the pay link stay active?** The design says it does (M-16 "the pay link still works if they try again") [H — eng, provider] | No (before stories for R-29) | Eng lead |
| 47 | **Customer search threshold:** 10 customers [H] (R-6), and do archived customers count? | No | PM |
| 48 | **[PRD change C-24 applied 2026-12-10 (PRD v7): R-51 says deleted [H]; Legal to confirm in PRD §15]** **Receipt photos on account deletion:** D-30 keeps invoices, payments and audit records for 7 years; are receipt photos attached to costs kept or deleted? The design says deleted [H] (PRD change C-24) | No (before the pilot) | Legal |
| 49 | **Real Dynamic Type check:** the prototype simulates 1.35× and 2×; iOS AX5 is about 3×. Every sheet must still show its main action. Needs the built app (accessibility review §6) | No (Phase 1) | Eng + ux-lead |
| 50 | **Default refund amount** in Record a refund: the prototype pre-fills $200.00 for the demo. Proposed for the build: blank, with "Received so far" shown above it [H] | No | ux-lead |
| 51 | **[Contrast computed 2026-12-10 (DD-45): every dark-theme accent pair passes. Still open: turning dark mode on, and clearing D-45's [H] (PM or product-lead)]** **Light only vs DESIGN.md's dark mode:** Keel ships light-only (Q-20, `userInterfaceStyle: 'light'`); the GO system expects both and `goThemes.keel` already has a validated dark theme. Turn dark mode on? | No | PM + ux-lead |
| 52 | **Choice control is a GO gap:** units, tax kind and the Jobs filters use a Keel-composed pill choice (check mark + heavier outline when selected, not colour alone). DESIGN.md has no chip or segmented control; native segmented control or menu instead? Raise on the package | No | ux-lead + Design System |
| 53 | **GoButton has no `accessibilityLabel` prop:** line actions read "Move up", "Duplicate" inside the "Line n" card instead of naming the line. Add the prop in the package (its own PR) | No (before release) | Design System |
| 54 | **Home greeting copy:** the build uses DESIGN.md's pattern, "Welcome to Keel" then "Welcome back" [H]; the copy deck has no Home greeting yet | No | ux-lead |
| 55 | **Keel glyph and app icon** for `GoBrandMark` (a placeholder "K" for now) [TBD — founder] | No (before TestFlight) | Founder |
| 56 | **[Updated 2026-12-10: D-58 lets customer names, addresses and contact details go to the AI for Keel; payment data never does (D-62 removes it first). Provider [TBD — PM], must not retain or train on the data]** **Stand-in drafter until the AI gateway exists (DD-46):** this build drafts with rules on the phone, not AI, and says so ("Test drafter · not AI"). When does the server AI gateway slice start, and which provider (R-46, R-47)? Customer and payment data must never reach it | Yes, before any AI claim ships | PM + engineering |
| 57 | **[Superseded 2026-12-10 by M-38, drafted from the registered list (D-56, D-58) in `ux-copy.md` §2a.6; Legal's approval is Q-87]** **R-51 notice wording for this build:** the deck's notice names "an outside AI company". The build's notice says Apple's speech recognition turns speech into text (on the iPhone when it can, otherwise Apple's service) and that no AI company is involved [H]. Needs Legal's wording before TestFlight, and again when the gateway ships | Yes, before TestFlight | PM + Legal |
| 58 | **[Context 2026-12-10: D-58, the customer is confirmed on the phone before issue; D-53, a draft counts toward the free 10 once it has a customer and a line. The skip question stays open]** **Skipping the customer:** M-02 offers "Skip — add the customer later", but a draft can't be saved without a customer (the local table requires one). Allow customer-less drafts, or change the skip copy? | No | PM |
| 59 | **Answering questions by voice:** M-02 says "Say it or type it"; the build's questions take typed answers only, and the copy says "Type it" [H] | No | ux-lead |
| 60 | **"Price: you said" as a source label (R-12):** the PRD's sources are saved rates and prices the operator says. Saved rates (R-7) aren't built, so only "you said" appears. Confirm the label wording [H] | No | ux-lead |
| 61 | **Two question styles (DD-47):** after talking, questions are one per screen (DD-46); in the chat they're messages in the thread. Should the talk path also continue in the chat, so there's one way of answering? [H] | No | ux-lead + PM |
| 62 | **[Partly closed 2026-12-10: D-53, the draft saves itself as it's built; D-46 and D-42 route other requests (Ask AI, R-16). Still open: adding a customer from the chat outside a draft]** **What the agent may do on its own (DD-47):** the chat agent drafts and fills in answers but hands over the draft for the operator to save. Should it save the draft itself ("Saved as a draft"), and should the chat handle other requests ("add the Millers as a customer", "what's open this week?")? Issuing and sending stay behind the operator's OK either way | No | PM |
| 63 | **Talking inside the chat:** the chat's mic button goes back to Tap to talk before the first message; after that, answers are typed. Should spoken answers work inside the chat (Q-59)? | No | PM + ux-lead |
| 64 | **[Closed 2026-12-10: D-46, the AI never sees records (it only opens the screen); D-58, a name in the question may go]** **Ask AI and customer data (DD-49) — blocks a real AI:** GO Commerce rule: customer and payment data never go to an AI provider. Questions like "what’s outstanding?" need customer names and amounts. Options: the model only picks which on-device lookup to run and the app fills in the figures; or names are replaced before anything is sent. Needs an engineering and Legal decision before Ask AI uses a real model | Yes, before Ask AI uses AI | PM + engineering + Legal |
| 65 | **[Closed 2026-12-10: D-47, R-51, the AI mark only on features that call a model in that build]** **The AI label on New and Ask AI:** both carry the sparkles mark and the words AI, but this build's drafting and answers aren't AI (they say "not AI" inside). Is the mark acceptable before the gateway ships, or should it wait? [H] | Yes, before release | PM |
| 66 | **[Partly closed: D-44, part-paid invoices sit in Unpaid with the balance due. Deposits stay P1 (R-43)]** **Invoices outside practice:** the real app has no invoices yet (drafts only), so the Invoices tab exists only in practice. Paid/Unpaid follows the practice stages (Invoiced and Invoice shared are Unpaid). Is a "Partly paid" state needed, for deposits? [TBD — PM] | No | PM |
| 67 | **Licence number and signature line on the estimate PDF** ([research](estimate-document-research.md)): R-2 and R-18 don't name a contractor licence number, but CA, MD and NY require it on home-improvement contracts, and an accepted estimate can become one. Add an optional licence (and insurance) field to the profile, printed on the PDF? And a "Accepted by / date / signature" line on the PDF, since online acceptance is P1 (R-42)? Changes R-2 and R-18 [TBD — PM] | Yes, before the PDF layout is final | PM + Legal |
| 68 | **Job-site address:** a trade job happens at a place, which can differ from the customer's billing address. Neither the customer record (R-6) nor R-18 names it. Add a job address to the estimate, printed on the PDF? [H] | No (before the PDF layout) | PM |
| 69 | **[Closed: D-39 and D-52, a per-estimate note, suggested by the AI and accepted or edited by the operator]** **Scope note, exclusions and timeline:** templates and competitors put a written scope ("what's included, what isn't") and a start date or timeline on the estimate. Keel has the title and lines only, and R-2's footer note is the same on every estimate. Add a per-estimate note field (could be drafted from the talk transcript, never with invented facts)? [H] | No (before the PDF layout) | PM + ux-lead |
| 70 | **State-required notices:** some states require a right-to-cancel notice and specific contract wording. Does Keel provide them per state, leave it to the footer note, or say nothing? Keel isn't a legal advisor [TBD — Legal] | No (before release in each state) | PM + Legal |
| 71 | **Ask AI's edit examples** [H]: the chips ("Take off the haul away", "Labour is $70 an hour"…) are the same for every draft, so some don't match the draft open. Tailor them to the draft's own lines, or keep them generic? | No | PM + UX |
| 72 | **[Partly closed 2026-12-10: M-39 and the edit-chat replies are drafted in `ux-copy.md` §2a.1 [H]]** **The edit chat's wording** [H]: greeting, replies, "Changed with Ask AI", "Just changed" and the refusals aren't in ux-copy yet. | Before release | UX writing |
| 73 | **[Closed 2026-12-10: D-42, R-16 uses real AI; D-58 allows the customer's name; payment data never goes]** **Edit chat with a real model:** the stand-in only knows a fixed set of phrasings. A real model needs Q-64 decided (the draft holds the customer's name and prices). Until then, what it can't parse gets a help reply, never a guess. | Yes, before AI editing | PM + engineering + Legal |
| 74 | **Talking in the edit chat on a real iPhone** [TBD — engineering]: on the simulator the mic reported an error (no audio input), and once crashed iOS audio after two quick taps started two recognisers; a guard now allows one start at a time. The first use also asks for two permissions before it listens. Needs checking on a device. | Before release | Engineering |
| 75 | **Hide-on-scroll footer** [H]: do operators find Save draft when it's hidden mid-scroll, and does it feel steady with the keyboard open? Check in the usability sessions. If it's confusing, keep it always showing on the editor only. Should the GO design system offer this for Listly too? | No | UX + design system owner |
| 76 | **Icon-only actions on the draft editor** [H]: do operators read ✓/✕, sparkles, eye and the save icon correctly without words, and do they find the long-press names? Does the stack get in the way of fields on the right while scrolling? Check in the usability sessions; fallbacks are short text under each icon, or a labelled stack that collapses while scrolling. Should Review estimate use the same stack? Should the GO design system offer it (a Listly decision too)? | No (before the usability sessions) | UX + PM |
| 77 | **[Fully closed 2026-12-10: D-40, an invoice can always be made; it can't be issued until every line has a price (DD-66)]** **Closed 2026-12-09: the PRD now matches (D-38; R-12, R-17, G-03, M-04 updated). Still open, in PRD §15: invoicing from an estimate with a price to follow.** Was: **PRD conflict: unpriced lines at issue** (DD-54): R-12 and G-03 say unpriced lines block issue; the PM now wants them allowed as "Price to follow". The PRD needs updating (ask before editing). Also: can a later price be added by a new version (R-17), and does an invoice made from such an estimate need every line priced? [TBD — PM] | Yes, before issuing is built | PM |
| 78 | **[Still open (PRD §15): a default note from the profile. D-52 adds suggested notes]** **Partly closed 2026-12-09: notes are in the PRD (D-39; R-17 snapshot, R-18 PDF). Still open: a default note from the profile, and the wording [H].** Was: **Notes to the customer** (DD-55): add to the PRD (R-18's PDF contents, the issued snapshot R-17)? Should a note template or default come from the profile, next to R-2's footer note? Wording of the label and placeholder [H]. | No | PM + UX writing |
| 79 | **Partly closed 2026-12-10 (DD-57): names are shown by default and the choice is saved on the device.** Still open: do Phase 0 operators recognise the icons without names, and how many hide them? If most never hide them, the closed stack may not be worth keeping [H]. | No | Design + PM |
| 80 | **"Add to which line?" when the number has no line yet** (PRD §15, new in v8.4; OQ-43 in the story set; D-65). D-65 lists the draft's lines plus the note, nothing picked in advance. Should it also offer **a new line**, for a number that belongs on a line not yet on the draft, and what does it show on a **draft with no lines**? **Not decided here.** *Recommendation only (ux-lead):* yes, add a last row "A new line", which adds an empty line and opens it for the number; on a draft with no lines, list "Note to the customer" and "A new line". Why: a part or permit number often belongs to an item the operator hasn't added yet, and without the row they'd have to cancel, add a line, and lose their way back to M-40. The new line is unpriced, so it goes out as "Price to follow" on an estimate (D-38) and nothing is invented. Until decided, DD-61 shows only the lines and the note | No (blocks S-88 AC 8's open part only) | PM + ux-lead |
| 81 | **A number typed straight into a field** (D-65's reading, [H — PM to confirm]). D-65 reads a number typed straight into a line or the note, without M-40, as one "the operator typed in themselves": if it looks like payment data, it's left out of AI requests **quietly**, with no M-40, as D-58's 0-payment-data gate already requires. Confirm? **Not decided here.** *Recommendation only (ux-lead):* confirm it as written. A message for something the operator typed on purpose would be the repeat D-65(c) rules out, and the gate needs the removal anyway. The risk is the one in Q-82: a later AI change can't see that field | No | PM |
| 82 | **A later AI change and a field it couldn't see** (PRD §15, D-64; S-74 AC 16, S-88 AC 11). The hand-typed number is left out of the outgoing request, so the AI's change must not overwrite or drop a field it couldn't see. How? **Not decided here.** *Recommendation only (ux-lead), for whatever mechanism the eng lead picks:* the visible rule should be that a change never alters the hand-typed text, and M-39 lists only what changed, so the operator never has to look for a silent edit | No [H] (blocks S-74 AC 16 and S-88 AC 11) | Eng lead |
| 83 | **Invoices filters: draft invoices and void invoices** (PRD §15; D-44, D-59). Which filter holds a Draft invoice; does a void invoice also show under Paid ($0.00 owed)? **Not decided here.** *Recommendation only:* drafts under All only, with the Draft tag, because nothing is owed until it's issued and Unpaid's total is money owed; void under All only, so Paid means paid | No (before the Invoices story is accepted) | PM + ux-lead |
| 84 | **The costs card** (PRD §15; D-49). Where it sits (job, Home or both); whether "Not for this job" or "Stop reminding me" also clears Home's "finished jobs with no costs" item (R-38); whether skipping the free job's M-30 counts toward the 3 dismissals. **Not decided here.** *Recommendation only:* the card on the job; Home's existing item names the same job and clears with either action, so the two never disagree; skipping the free job's prompt doesn't count, because it's a different moment (the first-job summary) | No (before the costs-card story is accepted) | PM + ux-lead |
| 85 | **Ask AI and the "?" help** (PRD §15; D-46, R-62, DD-49). Does Ask AI replace the "?" on each screen, or sit beside it? **Not decided here.** *Recommendation only:* beside it in V1. R-62 makes "?" P0; the written steps work offline and Ask AI doesn't; D-10 users may not think to ask | No (before the help stories are accepted) | PM + ux-lead |
| 86 | **When a note is suggested** (PRD §15, owner `ux-lead`; R-69). Proposed in DD-63 [H]: once, when a talk or chat draft first opens in the editor, with "Suggest a note" on request after a dismissal. Confirm in the Phase 0 sessions | No | ux-lead |
| 87 | **Legal approves the release AI notice** (PRD §15, OQ-25; M-38, D-47, D-56, D-58). The draft is `ux-copy.md` §2a.6. Legal also decides whether anything can be said about deleting audio on Apple's servers (D-30); the draft says only that Keel never receives the audio. The AI provider's name is [TBD — PM] | **Yes, before TestFlight** | Legal (+ PM for the provider) |
| 88 | **Confirming a single customer match** (R-11, `[design — ux-lead]`; D-58). Proposed in DD-64 [H]: a Confirm customer step on the draft's customer row, listed at G-03 until done. Confirm in the Phase 0 sessions | No | ux-lead |

**Research plan coverage** (`research-plan.md` §10):
- **Closes:** Q-1, Q-3, Q-5, Q-7, Q-8, Q-17, Q-23, Q-25.
- **Informs:** Q-2, Q-6, Q-10, Q-19.
- **PM decisions before recruiting: all decided on 2026-11-28. None remain open.**
  - D-R1: the pre-sale and any public recruiting use a plain description, with no brand name.
  - D-R2: private sessions use the neutral-name build "QuoteBook", keeping "My Biz". "QuoteBook" is private-only: it's close to an App Store app called "Quotation Book" and lapsed "QUOTEBOOKS" trademarks.
  - D-R3: $50 per session (about $500, plus a no-show buffer); unpaid recruits as well, with a founding-member offer, at least half strangers who aren't confident with technology, and the source recorded; the PM moderates.
  - D-R4: practice-job flow only if Round 1 triggers it.
  - D-R5: in person, at most 3 remote.
  - D-R6: Android applicants excluded and counted.
## 12. Detailed design to-do (from the 2026-11-29 update)

**Status, 2026-11-29: all 30 items are designed in `detailed-prototype.html`.** Open the state by its ID
(Prototype controls → Go to any state). Decisions taken while doing them are DD-30 to DD-44; the words are
in `ux-copy.md`.

| Items | State IDs |
|---|---|
| 1–3 (fix first) | `lockNotif` (default "Payment received"; version B under Simulate) · `aiCap` · every job status ("Shared") |
| 4–7 (notifications) | `lockFailed` · `lockRefund` · `notifExpanded` · Simulate → copy version B · `payFailed` |
| 8–14 (AI drafts) | `aiDraftsLow` · `settings` (Plan) · `aiLastDraft` · `aiCap` · `paywallAi` · `aiFairUse` · `aiCapLapsed`, `paywallRenewAi` |
| 15–23 (refunds, profit, lists) | `refunded` · `partRefunded` · `refundSheet` · `refundOver` · `refundDelete` · `profitLoss` · `refundPartPaid` (Q-36) · `jobs12` (badges, filters) · `emptyOwed`, `home` |
| 24–26 (decline, expiry, revise) | `declineSheet` · `declined` · `declinedOffline` · `syncFailed` · `expiringSoon` · `homeExpiring` · `expired` · `acceptExpired` · `revise` · `reviseExtend` · `reviseIssue` · `reviseAccepted` · `revised` · `reviseDiscarded` |
| 27 (customers) | `customers` · `customersEmpty` · `customers12` · `customerSearch` · `customerArchived` · `customer` · `customerNoContact` · `customerAdd` · `customerEdit` · `customerError` · `customerDup` · `customerArchive` · `customerDelete` |
| 28 (notifications permission) | `notifAsk` · `notifPrompt` · `notifDenied` · `notifSettings` · `notifSettingsOff` |
| 29 ("Check this") | `checkThis` · `checkBlock` |
| 30 (F-20) | `costNew` · `homeUnassigned` · `unassigned` · `costAssign` · `costDeleteSt` · `proLapsed` · `paywallRenew` · `privacy` · `deleteAccount` · `deleteConfirm` · `deletePending` · `deletedAccount` |

The original list, as written on 2026-11-29:
These are the screens and states detailed design must cover that `initial-prototype.html` doesn't have yet, or
has wrong. The list was taken from the prototype as it stood on 2026-11-29; the prototype itself wasn't edited.

**Fix first: the prototype contradicts a decision**
1. `lockNotif` shows the amount and invoice number by default (copy version B), and its VoiceOver label reads the amount. Make "Payment received" the default — DD-20, F-18, R-67 (D-33).
2. `aiCap` copy is monthly ("comes back on Dec 1", "Pro raises the allowance"). Replace it with the free total of 10 — DD-22, F-22, R-47 (D-34).
3. `jobStatus()` and the flow guide use "Sent" ("Job: Sent"). Use **Shared** — DD-27, §8.1, R-19, R-35 (D-36).

**New from D-33 to D-36**
4. Lock-screen notification, payment failed ("A payment didn't go through") — DD-20, F-18, R-67.
5. Lock-screen notification, refund ("A refund was recorded") — DD-20, F-18, F-21, R-67.
6. Expanded notification after unlock, with the amount and invoice number — DD-20, F-18, R-67 (Q-39).
7. Copy version B as a switchable variant (amount + invoice number, never the customer) — DD-20, F-18, R-67.
8. Drafts-left line on New, from 3 left — DD-21, F-22, R-47.
9. AI drafts left in My Biz → Plan — DD-21, F-22, R-47, R-66.
10. "That was your last free AI draft" line on the draft screen — DD-21, F-22, R-47.
11. Free cap reached, with the manual editor and See Pro (M-20 free variant) — DD-22, F-22, R-47.
12. Paywall with the AI-drafting reason line and Restore purchases — DD-22, F-22, R-4, R-5.
13. Pro fair use reached: drafting paused until a server date, no upsell (M-20 Pro variant) — DD-23, F-22, R-47.
14. Lapsed Pro, cap reached ("Renew Pro for AI drafting") — DD-22, F-20.2, F-22, R-47 (Q-40).
15. Invoice, **Refunded** — DD-24, F-21, R-24, R-30.
16. Invoice, **Partly refunded**, with the amount refunded and the net received — DD-24, F-21, R-30.
17. Refund timeline rows, verified and **Manual** — DD-24, DD-26, F-21, R-30, R-31.
18. Record a refund, the G-07 sheet ("Keel doesn't send money back") — DD-26, F-21, R-31.
19. Confirmation when a refund is above the net received (M-22) — DD-26, F-21, R-31.
20. Delete a manual refund: destructive confirmation, audited, earlier status restored — DD-26, F-21, R-31, R-48.
21. Profit card with Refunded (−) and Net received rows, plus the loss state in words — DD-25, F-6, F-21, R-37.
22. Refunded and Partly refunded badges in Jobs, search and customer detail — DD-24, §8.1, R-35, R-65.
23. Refunded jobs under All only, and Owed and Home leaving refunded invoices out — DD-24, §8.1, R-33, R-35, R-38. *(Superseded 2026-12-10: refunds are job tags and jobs sit by balance due, D-41, D-57; DD-58.)*

**Designed in `ux-flows.md` but not yet prototyped**
24. Decline: Mark declined (G-07), the Declined card, Undo decline, M-32 — F-14, R-20, R-3.
25. Expiry: expiring soon, the Expired card, Extend — F-15, R-20, R-38.
26. Revise: the version 2 draft with its changes list, the versioned G-04, Superseded, the Versions section — F-16, R-21.
27. Customers under My Biz: list, detail, add and edit, the M-33 duplicate check, archive and delete, the empty state — DD-28, F-17, R-6, R-66.
28. Notifications: the M-34 pre-permission card, permission denied, My Biz → Notifications — F-18, R-67.
29. "Check this" line and its G-03 block (M-31) — F-19, §9.3.
30. Unassigned costs, the Pro lapsed notice and paywall, Privacy and data (export, delete account) — F-20, R-36, R-5, R-51.

## 13. PRD v8.4 alignment (2026-12-10)

Change note for this update. PRD §15 lists ten design-doc tasks for `ux-lead`; each is done here, in
`ux-flows.md` or in `ux-copy.md`. Nothing the PRD leaves open was decided: those are §11 Q-80 to Q-88.

| PRD §15 task | Done in |
|---|---|
| (1) §11 row 41, "Sent" vs "Shared", stale | Q-41 closed |
| (2) `ux-flows.md` §9 doesn't mark C-20 to C-24 | `ux-flows.md` §9: a status column for C-1 to C-24 (C-20 to C-22 confirmed by D-43; C-23 by D-41 and D-57; C-24 with Legal) |
| (3) DD-18's #1F4FB8 superseded | DD-18 struck through; §6, §10.1 and §10.2 say plum #8E2C8A (DD-45, D-45); DD-45 carries the dark-shade contrast figures |
| (4) DD-47, DD-48, DD-49, DD-51 now have PRD decisions; DD-55 "suggests, never writes" | DD-47 (D-53), DD-48 (D-44), DD-49 (D-46), DD-51 (D-42, D-60, D-63), DD-55 (D-52) annotated |
| (5) The source list cites PRD v6 | Front matter and §1 cite v8.4, the decision log and the stories |
| (6) M-38's first-use line and "What Keel sends", from the registered list | `ux-copy.md` §2a.6 (draft for Legal); DD-62; §3.10's old notice retired |
| (7) Not won, Expired and Declined tags, void invoices ignored | §8.1, DD-34, DD-58; `ux-flows.md` F-14, F-15; `ux-copy.md` §2a.5, §3.3 |
| (8) M-40's wording; the change of customer with Undo; void under Invoices → All | `ux-copy.md` §2a.2, M-39; DD-51, DD-59, DD-60; §8.1; F-23 |
| (9) "New customer" and M-33 at confirmation; "Add it yourself", no "send it anyway" | `ux-copy.md` §2a.3, §2a.4; DD-59, DD-60 |
| (10) "Add to which line?"; M-40's Ask AI form; no repeats | `ux-copy.md` §2a.2, §2a.3; DD-60, DD-61; F-24, F-25 |

**Also brought into line** (the PRD changed them; not in §15's list): F-1, F-3, F-5, F-6, F-10, F-13, F-21 and
§8.1 (D-38, D-40, D-44, D-48 to D-54); DD-24, DD-26, DD-31 to DD-34, DD-46; §4 UC-6, UC-14; §5b; §6; §7; §11 rows
closed by earlier decisions (D-15 to D-30) and by D-40 to D-65. New decisions DD-58 to DD-66; new flows F-23 to
F-26 (`ux-flows.md` §8c to §8f).

**Not updated yet (follow-up for `ux-lead`):**
- **`detailed-prototype.html`** still shows #1F4FB8, "Money → Owed", the uncapped refund and payment sheets
  ("Record it anyway?"), refund statuses as job statuses, and no M-36 to M-40. It needs the changes above before the
  Phase 0 sessions. `initial-prototype.html` stays as the PRD v3 record (DD-30).
- **`accessibility-review.md`** reports contrast on #1F4FB8; a note points to DD-45's plum figures.
- **`research-plan.md`** tasks T9 and T12 say "Money → Owed"; the session script should say Invoices before
  recruiting.
