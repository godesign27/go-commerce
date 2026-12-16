---
type: design
product: go-commerce-keel
feature: keel
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft
author: ux-lead (ux-design)
created: 2026-11-28
updated: 2026-12-16 # §8i steps 3 to 6, ways back and the decided list to the PM's slideshow redesign (design doc DD-105, PRD D-111; built in e2f1a37); §10 Q-165, Q-168, new Q-203 to Q-207. Earlier, 2026-12-15: §8i steps 4 to 6 and the decided list to the PM's answers of 15 Dec (design doc DD-104). Earlier, 2026-12-14: §8i steps 4 and 5 to PRD D-98 and D-103 (touching or focusing a slide pauses it; "Show me" on every slide but "coming later"; order M-51 to M-56). Earlier, 2026-12-12: Q-158 closed, the PM: "Say Coming later" (design doc DD-92): §8i, §10. Earlier the same day: Welcome-to-Pro slides auto-advance (the PM, "Auto-advance"; design doc DD-92 revised): §8i steps 4 and 6; §10 Q-167 closed, Q-168. Earlier the same day: Welcome-to-Pro slideshow (design doc DD-92; R-79, D-94): new §8i F-29; §10 Q-158 to Q-167. Earlier, 2026-12-11: iPad two columns built (design doc DD-91): §10 Q-150 to Q-157. Earlier the same day: Invoice convert, extra work and issue built (design doc DD-90): §10 Q-137 to Q-149. Earlier the same day: Accept / decline, expiry and revise built (design doc DD-89): §10 Q-123 to Q-136. Earlier the same day: Issue + share the PDF built (design doc DD-88): §10 Q-118 to Q-122. Earlier the same day: Ask AI is the bottom of the action bar on every tab (DD-86, commit fb8a2c3): conventions, F-24 step 1; §10 Q-111, Q-112, Q-106 widened; D-87 (PRD v9.6) closes Q-110, §8h's conflict notes resolved. Earlier the same day: Four PM decisions (commit 82f221f; design doc DD-82 to DD-85): the chat screens' controls move into the action bar (conventions); §8h a room is flat, any room, and measurements are multiplied and marked Check this; §7 measurements become a Check this trigger; §10 Q-108 to Q-110 (Q-110: conflict with PRD D-82 / S-90 AC 5). Earlier the same day: PM: every way back or close is the top of the action bar, one level at a time (design doc DD-78 to DD-80; commit 1c3b6c9): conventions gain the navigation rule; chat screens excepted (Q-105); §10 Q-105, Q-106. Earlier the same day: D-86 (PRD v9.5): every approximate quantity is marked Check this; §7 and §8h cite it, Q-102 closed in §10. Earlier the same day: PRD v9.2, D-82 (per-unit rates, quantities said in a unit): new §8h F-28, the unit question when the unit said differs from the saved rate's and the quantity question when only measurements are said (DD-73), with room-type matching as a design option only (Q-100); §7 F-19 gains approximate quantities as a Check this trigger (S-19 AC 7, DD-74); §1 index row; §10 Q-99 to Q-103. All [H]; no prices or rates added. Earlier the same day: Free plan tightened (log rows 42 to 45): new §8g F-27, the Pro upgrade and the view-only Free state, with this test build's steps (DD-69 to DD-71) [H]; §8b moved to 3 free AI drafts, the cap now opens the upgrade; §8.2 step 4; §10 Q-92 to Q-98. Earlier the same day: PM decisions on PRD v8.8 (log rows 37 to 39): §8b's "What counts" now applies only-AI-work-counts to both plans, with the undo, delete, failed-run and note-suggestion cases [H]. Earlier the same day: PM decisions on PRD v8.6 (log rows 27 to 30): My Biz → Help stays and opens the written steps (conventions, F-24); the PRD-conflict notes on the "?" cleared (R-62 rewritten in v8.6, D-69); Q-84 closed (rows 28, 29); Q-89, Q-91 narrowed; §8b and F-25 note that only AI work uses up the AI limit (row 30 [H]). Earlier the same day: PM follow-up decisions (decision log rows 20 to 24): F-25 gains "A new line" (Q-80 closed) and the quiet rule for a hand-typed number (Q-81 closed); Ask AI replaces the "?" on each screen (decided by the PM 2026-12-11; PRD R-62 not yet changed): conventions and F-24 noted, Q-85 closed, new Q-89 to Q-91; Q-83 closed; Q-84 narrowed. Earlier, 2026-12-10: aligned with PRD v8.4 (D-40 to D-65): §9 marks C-1 to C-24 against the PRD decisions; F-14, F-15, F-16, F-17, F-19, F-20, F-21 fixed where the PRD changed them (Not won, Invoices, refund and payment caps, R-16 in P0); new F-23 to F-26 (change a draft by talking or typing, Ask AI, a payment number left out with Add to which line?, the suggested note); §10 adds Q-80 to Q-88. Earlier: 2026-11-29 (detailed design: C-20 to C-24 proposed; F-14 to F-22 prototyped in detailed-prototype.html)
source:
  - keel/docs/prd/keel-mvp-1.md v9.14 (commit 8ed769c, 2026-12-12; read only: R-79, D-94, M-51 to M-56, OQ-57; R-5, R-38, R-42, R-44, R-47, R-61, R-62, R-72, R-75, R-78; D-11, D-24, D-34, D-84, D-85, D-92, D-93) and keel/docs/stories/keel-mvp-1-stories.md (commit 5f70227; S-111)
  - keel/docs/prd/keel-mvp-1.md v9.2 and keel/docs/stories/keel-mvp-1-stories.md v9.2 (commit e61570d, 2026-12-11; read only, for D-82, R-7, R-10 to R-13, S-90, S-19 AC 7 and OQ-51)
  - keel/docs/prd/keel-mvp-1.md v8.4 (2026-12-10; D-38 to D-65; R-11, R-16, R-20, R-30, R-31, R-33, R-35, R-51, R-68, R-69; M-36 to M-40; §15)
  - keel/docs/prd/keel-mvp-1-pm-decisions-2026-12-10.md (rows 1 to 19; and "Follow-up decisions, 2026-12-11", rows 20 to 26)
  - PM decisions D-33 to D-37 (2026-11-29), cited by ID as recorded in keel/docs/prd/keel-mvp-1.md v6 §9.6; design consequences in ux-keel-design.md §9 DD-20 to DD-29
  - keel/docs/prd/keel-mvp-1.md (v3; R-3, R-5, R-6, R-17, R-20, R-21, R-29 to R-31, R-35 to R-38, R-44, R-51, R-61 to R-66; §9.1; §9.3)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (§8 F-0 to F-13; §11 Q-2, Q-14, Q-15, Q-16)
  - keel/docs/jtbd/keel-jtbd.md (JS-3 to JS-6; DO-2, DO-10, DO-11, DO-12, DO-19, DO-24)
published: []
---

# UX flows: Keel MVP 1 — the flows not yet designed

**Product:** Keel (GO Commerce) · **Release:** V1 (MVP 1) · **Status:** Draft · **Design system:** GO Mobile
(gaps named, none invented)

This doc designs the **P0 flows that the prototype and design doc §8 left undesigned**. Every element not
stated in PRD v3 is tagged **[H]**. Where a flow needs a new requirement or message ID, the change is listed
in **§9 PRD changes needed**. Message IDs proposed here (**M-31 to M-35**) are **PRD gaps**: proposals for
`product-lead`, not part of the PRD.

> **Change note, 2026-12-10 (PRD v8.4).** The PRD has decided most of what this doc proposed: C-1 to C-14 became
> D-15 to D-22 and R-67; C-15 to C-18 were applied in v6; C-20 to C-23 are confirmed (D-41, D-43, D-57); C-24 is
> with Legal (§9). Where a later decision changed a flow, the flow now says so and cites it: Jobs → **Not won** for
> declined and expired jobs (D-57); **Invoices** (Unpaid · Paid · All) in place of Money → Owed (D-44); manual
> refunds capped at net received (D-48) and manual payments at the balance (D-54); the in-app confirmation for a
> manual payment (D-50); R-16 in V1 with real AI (D-42). New flows **F-23 to F-26** (§8c to §8f) cover the
> P0 AI features added in v8 to v8.4. Where something needs a decision, it's an open question (§10), not decided here.

**Conventions used in every flow:**
- **Gates (G-n):** confirmation steps from PRD §9.3d. Messages (M-n): PRD §9.3e. Copy is draft and `ux-lead`'s; stories cite IDs.
- **iPad (R-63):** at regular width, two columns where the PRD names them (Jobs, Invoices, the editor; D-44). Gates and sheets are form sheets; the share sheet is a popover. Compact width uses the phone layout.
- **First-run tips (R-61) and "?" help (R-62):** tips appear only on the screens R-61 lists, never on gates. "?" help opens that screen's written steps. **R-62 requires the written steps to be updated whenever a flow changes**, so each flow lists the steps it adds. *2026-12-11: **Ask AI replaces the "?" on each screen** (decided by the PM 2026-12-11, decision log row 24; in PRD R-62 since v8.6, D-69).* *2026-12-11 (log row 27): **My Biz → Help stays** and opens the written how-to steps, online or offline; only the "?" on each screen becomes Ask AI.* The '"?" gains' lines in each flow below are still the written steps for that screen: R-62 keeps them, and Ask AI answers how-to questions from them (D-46). They're always reachable from My Biz → Help (and the How-to card while it shows). What Ask AI itself shows offline, whether it opens with the screen's steps, and whether D-10 users find help this way are still open: design Q-89 to Q-91.
- **Accessibility (R-52):** VoiceOver labels; status announced; 44 × 44 pt targets; status never shown by colour alone (DD-09).
- **Ways back (2026-12-11, PM; design doc DD-78 to DD-80) [H].** In every flow below, the way back or out is the **top
  action of the vertical action bar**, under the expand button, and goes **one level at a time**: `chevron.backward`
  "Back to …" (naming where it goes), `xmark` for close, cancel or Not now. No back or close button sits in the page.
  Sample records: Back to Jobs / Back to Invoices (narrow only; the iPad split has no back), Back to My Biz, Back to
  draft, Back to job; at a tab's top level, **Leave sample records** (`rectangle.portrait.and.arrow.right`). Live app:
  My Biz → Help and Plan, Back to My Biz. Pro upgrade (F-27): Not now. Toggles such as the Shared stage's "Hide the
  estimate" / "See the estimate" stay in the page. ~~**Exception:** the chat screens keep Close / Done / Cancel at the top left~~ *2026-12-11 (the PM, Q-105 closed;
  DD-83):* the chat screens (Ask AI, Change this draft, typed capture; F-23, F-24) have their **Close** / **Done** /
  **Cancel** as the bar's only action, pinned at the bottom right just above the message box and moving up with the
  keyboard; messages keep a right gutter so none sits under the bar (Q-108, Q-109 open). *Ask AI (`sparkles`) is the bar's bottom action on every tab, and the bar always shows on the real app's tabs (DD-86).* Sample records show no tag;
  "Leave sample records" is the only sign (DD-82). Where a flow below says "Back" or "Close", read it as this bar action.

## 1. Already designed (index only — not redone here)

| Flow | Where | Prototype states |
|---|---|---|
| F-0 Onboarding · F-1 Quote it · F-2 Send it · F-3 The yes → invoice (accept, convert, void) · F-4 Get paid · F-5 Who owes me · F-6 Job profit · F-7 First job → Pro · F-8 Home · F-10 My Biz · F-11 Learn Keel · F-12 Find a job · F-13 iPad | Design doc §8; prototype "Key task flows" view (11 flows) | 53 states in the prototype's state menu |

The new flows below are **F-14 to F-20**, plus **F-21** (refunds) and **F-22** (AI drafting allowance), added on 2026-11-29 for D-34 and D-35.

**2026-11-29 changes (D-33 to D-37):** F-14 and F-16 use the status **Shared**, not "Sent" (D-36, DD-27). F-17 is confirmed under My Biz (D-37). F-18's lock-screen copy changes (D-33, DD-20). F-20.2 takes the D-34 cap. §8.1 of the design doc is the status inventory every flow now uses.

| ID | Flow | Settles | Priority |
|---|---|---|---|
| F-14 | Estimate declined | Q-15 (R-20, D-8) | P0 |
| F-15 | Estimate expired | Q-15 (R-20, D-8) | P0 |
| F-16 | Revise an estimate (new version supersedes the old) | Q-15 (R-21, flow 3a) | P0 |
| F-17 | Customers: list, detail, add, edit, archive, duplicates, search | Q-2 (R-6, R-66 [H]) | P0 |
| F-18 | Notification permission and payment notifications | Q-16 (flow 4, R-29, R-30) | P0 [H] |
| F-19 | "Check this" low-confidence line | Q-14 (§9.3 failure behaviour, P-01 slots) | P0 |
| F-20 | Other P0 gaps: an unassigned cost (R-36), Pro lapsed (R-5), privacy and data (R-51) | Not yet raised; found in this pass | P0 |
| F-21 | Refunds: verified and recorded by hand; Refunded and Partly refunded (§8a) | D-35; Q-13 (R-30, R-31) | P0 |
| F-22 | AI drafting allowance: free drafts left, free cap reached, Pro fair use reached (§8b) | D-34 [H] (R-47) | P0 |
| F-28 | Quantities said in a unit: the unit question, measurements only, approximations, several per-room items (§8h; added 2026-12-11) | D-82; S-90 AC 3 to 8 (OQ-51 (2) to (4) stay open) | P0 |

---

## 2. F-14 Estimate declined

**Traces to:** R-20, R-3, D-8 (confirmed 2026-11-28), R-35, R-38, R-48, G-07, M-21 · JS-3, JS-4 · DO-10

**Who records it, and how.** The **operator** records a decline. The client tells them by phone or text; Keel
has no client-side decline in V1 (online acceptance is R-42, P1). **The client sees nothing new**: they still
have the PDF they were sent, and Keel never contacts them.

**Steps**
1. Job detail, estimate **Shared** (or Issued, not shared) → **Mark declined** (a secondary action beside Mark accepted).
2. **G-07** sheet, M-21 (decline variant): "Record that Pat Henley declined estimate E-0001 (version 1, $1,113.88)?"
   - Date (default today).
   - Optional reason [H]: Price · Timing · Went with someone else · No answer · Other. The reasons feed later pricing insight.
   - Plain-language line: "This only changes your records. Pat isn't told."
   - Options: **Record decline** · Cancel.
3. The job's status becomes **Declined**. The terminal-state card (PRD §9.1 "each shows why and what's possible next"):
   - "Declined on Nov 30 (recorded by you · reason: price)."
   - What's possible: **Revise and send a new version** (→ F-16) · **Undo decline** [H] · leave it.
4. **The free job (R-3, D-8)** — if this estimate was the free job and nothing has been invoiced from it:
   - Show **M-32** [H, PRD gap]: "Your free job is still available. The next estimate you issue will use it."
   - The counter in My Biz → Plan updates.
   - **Revising this same job keeps it as the free job** [H]. The free job moves to another job only when the next issued estimate belongs to a different job (PRD change C-3).

**Branches and decisions**
- **Undo decline** [H] (R-20 allows reverting acceptance, but says nothing about declines): allowed until a newer version is issued. Audited (R-48). Cancel changes nothing.
- **Accepted estimate:** "Mark declined" isn't offered. The user undoes the acceptance first (R-20), so a job can't flip straight from yes to no.
- **Invoice already issued from it:** decline isn't offered. Correction is void and reissue (R-25).
- **Several open versions:** only the current version can be declined. Superseded versions are read-only (F-16).

**Screen states**

| State | What shows |
|---|---|
| Loading | Job detail skeleton (GO gap: no skeleton component) |
| Offline | Mark declined works offline (a `write` record), queued and synced (R-44 [H] — R-44 lists costs and manual payments; PRD change C-5). Banner: "Saved on this phone. It syncs when you're back online." |
| Error (sync failed) | "The decline wasn't saved to your account yet. It's kept on this phone. Try again." (Escalation; no message ID: PRD change C-5) |
| Partial data | A decline with no reason shows "No reason recorded" |
| Entitlement | Recording a decline is never behind Pro (R-4: the paywall never blocks issued records) |

**Lists and Home**
- Jobs shows the status **Declined**, with a **Declined** tag, under **Not won** and **All**, not **Open**, while it has no invoice that isn't void (R-35, D-57, D-59).
- Home "Needs action" (R-38) never lists declined jobs.

**iPad.** Job detail in the right column. The G-07 sheet is a form sheet.

**Tips and help.**
- No new tip (R-61 lists no tip for this screen).
- "?" on job detail gains steps: *"If the customer says no, tap Mark declined. Only your records change. You can revise it and send a new version."*

---

## 3. F-15 Estimate expired

**Traces to:** R-20, R-2, R-3, D-8 (confirmed 2026-11-28), R-35, R-38, R-17 · JS-3 · DO-10

**What it is.** Expiry is **derived** from the version's "valid until" date (R-20). Nothing is sent to anyone, and
**no event or notification fires** [H]. **The client sees** the date printed on their PDF ("Valid until Dec 28,
2026"); nothing changes for them.

**Steps**
1. **Before expiry** [H]: from 3 days before the date, job detail shows "Expires in 3 days", and Home "Needs action" shows "Estimate for Pat expires Dec 28". Not in R-38's list (PRD change C-6). The actions: **Extend** · **Mark accepted** · **Mark declined**.
2. **On expiry**, the status becomes **Expired** (derived). The terminal-state card:
   - "Expired on Dec 28. The price was valid until then."
   - What's possible: **Extend with a new date** · **Revise and send a new version** (F-16) · leave it.
3. **Extend** = issue a new version with the same lines and a new expiry. It's a shortcut into F-16:
   - the new draft opens with only the date changed (default: today + the profile's expiry days, R-2);
   - Review → **G-04** (M-06) → share (G-05).
4. **The client says yes after expiry:** R-20 lets an expired estimate be revised or extended, but doesn't say whether it can be accepted.
   - **Decided (D-18):** **Mark accepted** stays available on an expired estimate, with a warning: "This estimate expired on Dec 28. Recording a yes means you'll honour its price." It records against that exact version.
   - **By voice (D-51):** P-04 searches expired estimates too; unexpired matches are listed first; the confirmation (M-21) shows "Expired n days ago" above Accept.
   - Recording a yes moves the job from **Not won** back to **Open** (D-57, rule 4).
5. **The free job (R-3, D-8):** if the free job's estimate expires without being converted, the same **M-32** shows, and the same "revising keeps it" rule [H] applies.

**Screen states**

| State | What shows |
|---|---|
| Offline | Expiry is computed on the phone, so the status shows offline. Extend needs a connection to issue (M-25) |
| Error | Extend failing to issue → M-25 (offline) or the standard issue error. The draft is kept |
| Partial data | An estimate with no expiry can't exist: the expiry slot is required and defaults from the profile (§9.3c) |
| Entitlement | Extending is an issue, so after the free job and without Pro it hits the paywall (R-4b, R-5). Viewing never does |

**Lists and Home**
- Jobs shows **Expired**, with an **Expired** tag, under **Not won** and **All**, not **Open**, while it has no invoice that isn't void (R-35, D-57). It keeps **Mark accepted** (D-18).
- R-38's "awaiting an answer for more than 7 days" item stays as specified. After expiry it changes to "Expired — extend or revise?" [H].

**iPad.** Same; the extend draft opens in the editor + preview columns.

**Tips and help.** "?" (job detail) gains: *"An estimate stops being valid after its date. To keep the price open, tap Extend; it sends a new version with a new date."*

---

## 4. F-16 Revise an estimate (new version, old one superseded)

**Traces to:** R-21, R-17, R-18, R-19, R-20, R-3, R-48, G-04, G-05, M-06, M-08, M-09, M-13, M-18, M-25 · flow 3a · JS-3, JS-4 · DO-10, DO-11, DO-24

**Steps**
1. **Entry:** job detail, from an issued estimate that is Shared, Issued not shared, Declined, Expired, or Accepted-not-invoiced → **Revise**. From F-15, "Extend" enters at step 2 with only the date changed.
2. A **new draft version** opens in the estimate editor: "Version 2 (draft) — from version 1".
   - Every line is copied and editable.
   - Lines changed from version 1 carry a "Changed" tag, and a **Changes from version 1** list sits above the totals (the same pattern as the invoice's changes list, R-23).
   - Price sources stay labelled (R-12). New lines follow the same rules as F-1 (G-01, G-03, F-19).
3. **Review** → **Issue** → **G-04** (M-06), with the version wording:
   - "Issue version 2 of estimate E-0001 for $1,240.00 to Pat Henley?"
   - "Version 1 will show as replaced (superseded). It stays on record, and Pat still has the copy you sent."
   - *If version 1 was accepted* [H]: "Pat accepted version 1. A yes applies to one exact version, so you'll record Pat's answer again for version 2." This extends M-06's intent (PRD change C-2).
4. **Issued** (M-08): version 2 is current; version 1 shows **Superseded** (readable, with its number and date, R-21). Acceptance on version 1, if any, stays on version 1's record and doesn't carry over [H].
5. **Share version 2** (G-05) → M-09. The PDF header reads "Estimate E-0001 · Version 2 · replaces version 1 of Nov 28" [H], so the client can tell which is current (DO-10).

**Branches and decisions**
- **Cancel the revision:** the version 2 draft stays saved, and version 1 stays current. **Discard draft** deletes version 2 (it was never issued, so nothing is numbered). M-18: "Version 2 discarded. Version 1 is still current."
- **Invoice already issued from version 1:** Revise isn't offered. The invoice path is void and reissue (R-25), or a credit note (R-26, P1).
- **An earlier version's draft is open:** only one draft version at a time [H]. Revise opens the existing draft.
- **Numbering — decided (D-15, from C-1):** a version keeps the estimate's number with a version suffix (E-0001 v2); the gap-safe sequence counts estimates, not versions.
- **What the client sees:** only what the operator shares. Keel can't recall version 1, because sharing isn't reversible (§9.3d), and the G-04 sheet says so.

**Screen states**

| State | What shows |
|---|---|
| Loading | Copying lines into the new draft (instant; no progress needed) |
| Offline | The draft can be edited offline (R-44). Issue and Share need a connection (M-25) |
| Error | Issue fails → the draft is kept, nothing numbered (standard issue error). Share cancelled → M-13 "skipped" |
| Partial data | Unchecked "check this" lines block Issue, the same as F-1 (G-03, F-19, D-17). **Unpriced lines don't block (D-38):** they go out as "Price to follow" and the total leaves them out (M-04); a missing quantity and unset tax still block |
| Entitlement | Revising the free job's estimate stays inside the free job [H] (PRD change C-3). Revising any other job's estimate needs Pro at Issue (R-4b) |

**Lists and Home.** Jobs shows one row per job (R-35) with the current version's status and total. Job detail
gets a **Versions** section: v2 Current · v1 Superseded (tap to view the read-only snapshot).

**iPad.**
- Editor + live preview columns (R-63). The preview shows the version label.
- **Compare v1 / v2** side by side in the detail column [H] (a convenience, not required).

**Tips and help.**
- No new tip (R-61's draft tips still apply to the editor).
- "?" (draft editor and job detail) gains: *"To change a sent estimate, tap Revise. You send a new version; the old one is kept and marked as replaced."*

---

## 5. F-17 Customers

**Traces to:** R-6, R-66, **D-37** (2026-11-29: the list stays under My Biz, confirmed; DD-28), R-11, R-19, R-33, R-35, R-44, R-48, R-63 · P-02, G-02, M-02, M-03 · JS-5 · DO-2, DO-19

**Entry points**
- My Biz → **Customers** (count).
- Job detail → tap the customer's name.
- The clarifying question (F-1) creates customers inline (R-11, fix 2).

### 5.1 List
- **Rows:** name · phone or email · amount owed (if any) · last job and date. Sorted A–Z [H].
- **Search:** R-6 requires tenant-scoped search on name, phone and email.
  - The field shows **from 10 customers** [H], to match R-65's job threshold.
  - Below 10 customers there's no field. With a hardware keyboard, ⌘F focuses it (R-64, DD-13).
  - Matches are highlighted. "No customers match" offers **Clear search** (the same pattern as F-12).
- **Filter:** Active · Archived [H].
- **Add customer** button.

### 5.2 Detail
- **Contact:** name, phone, email, address, notes.
  - Tapping the phone or email opens the phone's own call, text or mail app [H]. That's the user's own action, not a Keel send.
- **Jobs** for this customer: each row shows status and amount; tapping opens job detail.
- **Documents:** estimate and invoice numbers.
- **Owed:** the balance across unpaid invoices (matches Invoices → Unpaid, R-33, D-44).
- **Actions:**
  - **New estimate for this customer** [H]: opens New with the customer prefilled, so the customer question is skipped (R-11: never ask for a fact it already has).
  - **Edit**.
  - **Archive**.

### 5.3 Add and edit
- **Fields** (R-6): name (required), phone, email, address, notes.
- **Validation:** name required (M-02 pattern); phone and email format checked on save, with the error naming the field and the fix (R-52).
- **Duplicates** [H — PRD gap]: on save, if the name, phone or email matches an existing active customer → **M-33** [H]:
  - "Pat Henley may already be saved (same phone number)."
  - Options: **Open the saved one** · **Save as a new customer** · Cancel.
  - **Merging duplicates is out of V1 (D-21):** it touches issued snapshots and audit.
  - **A new customer started by a change by talking or typing (D-60, D-63):** the duplicate check runs when it's confirmed, not when the change makes it; see F-23 (§8c).
- **Edits:**
  - apply to **drafts and future documents only**;
  - issued estimates and invoices keep the details they were sent with (R-6 snapshot). The save confirmation says so in plain words;
  - each edit is audited [H] (R-48 lists settings changes, but not customer records: PRD change C-7).

### 5.4 Archive (and delete)
- **Archive is always available** (R-6).
  - Archived customers leave the list and the pickers, but stay on their jobs and documents.
  - **Restore** brings them back.
- **Archiving a customer who still owes money** [H]: a warning — "Pat still owes $668.88. The invoice stays open and stays under Invoices → Unpaid." Then Archive · Cancel. It isn't blocked.
- **Delete:** offered **only for a customer with no issued documents** (R-6: "never hard-deleted while they have issued documents").
  - A destructive confirmation: "Delete Pat Henley? This can't be undone. Their draft estimates will have no customer."
  - There's no PRD gate for this (PRD change C-7). It uses the G-08 pattern, not a new design.

**Screen states**

| State | What shows |
|---|---|
| Empty | "No customers yet. They're added when you quote a job, or you can add one here." + Add customer (the first-job account has 1 after F-1) |
| Loading | List skeleton (GO gap) |
| Offline | List and detail come from the phone's cache, with the note "Showing customers saved on this phone". Add and edit save on the phone and sync (R-44 [H], PRD change C-5) |
| Error | A sync conflict (edited on iPhone and iPad offline) [H]: the newer edit wins, and the older one is kept in the audit trail. Rare; flag to eng |
| Permission-denied | Not applicable in V1. There's no phone-contacts import (R-41 CSV import is P1) |
| Partial data | A customer with no phone or email shows "Add a phone or email to send them estimates" (F-1's fix 2 requires one before issue) |
| Entitlement | Customers are always viewable and editable, with or without Pro (R-4, R-5: records stay readable) [H] |

**iPad.** Customers list + detail in two columns [H]. R-63 names only Jobs, Invoices and the editor (PRD change C-8);
this follows the same pattern.

**Tips and help.**
- No tip (not an R-61 screen).
- "?" (Customers): *"Customers are added when you quote a job. Edit details here; anything already sent keeps the details it was sent with. Archive hides a customer without losing their jobs."*

---

## 6. F-18 Notification permission and payment notifications

**Traces to:** §9.1 flow 4 ("a notification"), R-29, R-30, R-1, R-50, R-52, R-66, M-15, M-16, M-30 · JS-5 · DO-16, DO-19 · **no requirement exists (PRD change C-9)**

**When to ask** [H]:
- **Not in onboarding.** R-1 is already six steps for users who aren't confident with technology (D-10).
- Ask **at the moment it's useful**: right after the first invoice is shared with a pay link (end of F-4), or after the first manual-payment invoice is shared.

**Steps**
1. After the invoice share completes, a pre-permission card shows (**M-34** [H, PRD gap]):
   - "Want a notification when Pat pays? Keel tells you when a payment comes in or fails. Nothing else."
   - **Turn on notifications** · **Not now**.
2. **Turn on** → the iOS permission prompt (System UI, not Keel).
   - **Allowed:** done.
   - **Don't Allow:** the in-app result says "Notifications are off. You'll still see payments on Home and on the job. Turn them on in My Biz → Notifications." My Biz has no Notifications row in R-66's list (PRD change C-9).
3. **Not now:** asked again **once**, after the next invoice with a pay link. After that, only from My Biz → Notifications [H].
4. **Notifications sent:**
   - **payment confirmed** (M-15);
   - **payment failed or refunded** (M-16), from verified events only; a refund recorded by hand never notifies (F-21);
   - **free job paid** — deep-links to the paid job, where **M-30** asks for costs.
   - **A payment recorded by hand never sends a push (D-50):** it shows M-15's in-app manual confirmation (the amount recorded, the balance still due, Undo while it shows).
   - No marketing, no reminders (R-34 reminders are one-off and in-app, P1).
5. **Lock-screen content (PRD flow 17, D-33, 2026-11-29; DD-20):**
   - **Default:** the body says only what happened — "Payment received" · "A payment didn't go through" · "A refund was recorded" [H]. No amount, no invoice number, no customer name. The customer is a third party (PRD §10);
   - **after unlock:** the amount and invoice number show in the expanded notification [H — eng: a notification content extension; Q-39], and on the job the notification opens;
   - **copy version B, held for Legal:** "Payment received: $1,168.88 for INV-0001". It sits behind one copy switch [H — eng], so it can go live without a redesign. The customer's name is never in either version;
   - the VoiceOver label matches the visible text;
   - it respects iOS preview settings (previews hidden → iOS shows "Notification").

**Screen states**

| State | What shows |
|---|---|
| Permission denied | In-app only; the My Biz row shows "Off — turn on in iOS Settings", with a link to Settings |
| Locked (default, D-33) | "Payment received" (or the failed or refund wording) with the app icon and name supplied by iOS; nothing else |
| Unlocked / expanded | Amount and invoice number [H — eng, Q-39]; tapping opens the job |
| Version B (held) | Amount + invoice number on the lock screen; off until Legal says otherwise |
| Previews hidden | iOS shows only the icon and "Notification" |
| Offline | Push needs a connection on the device. Payments are reconciled when the app opens (R-29); nothing is lost |
| Error | A notification for a payment the app later shows differently (out-of-order events): the app is the source of truth (R-29 state precedence) |
| Entitlement | Notifications work with or without Pro [H] |

**iPad.** Same permission flow. Notifications arrive on every signed-in device [H] (R-5: one account across devices).

**Tips and help.**
- No tip.
- "?" (job detail) and Help gain: *"Turn on notifications in My Biz to hear when a customer pays."*
- **Instrumentation:** R-50 already has "microphone permission outcome". Add "notification permission outcome" (PRD change C-9).

---

## 7. F-19 "Check this" — a line the system isn't sure about

**Traces to:** §9.3 failure behaviour ("low confidence … shows the line as 'check this' [H], never as settled"), §9.3c P-01 slot "line items: ambiguous → flagged 'check this'", R-10, R-12, G-03, M-04 · JS-1 · DO-24, DO-25 · **no message ID (PRD change C-10, proposed M-31)**

**What it is.** A drafted line where the **interpretation** is uncertain — the quantity, the unit, or which saved
item it maps to. It's different from an **unpriced** line, which has no saved rate (M-04). A line can be both.

**What triggers it** (*list added 2026-12-11*):
- low confidence on the quantity, the unit or the saved-item mapping (S-19 AC 1);
- **an approximate quantity** ("about 400 square feet" [H — placeholder phrasing; replace with Phase 0's]), **added
  2026-12-11 (D-82; S-19 AC 7, S-90 AC 4; DD-74) [H]:** the number is kept exactly as said (400 sq ft, never rounded
  or adjusted) and the line carries Check this with M-31's approximation variant: "Heard “about 400 square feet”, set
  as 400 square feet. Check the number: it was said as “about”." (`ux-copy.md` §2b). **Every approximation is marked**,
  with no confidence threshold (**D-86**, PRD v9.5, 2026-12-11; design Q-102 closed). The quantity, the saved
  rate and the line total are still the money engine's (R-13); the flag changes nothing but the review.

- **measurements worked out by code** (*added 2026-12-11; the PM, "Multiply and mark Check this"; DD-85*) [H]: "12 by
  14" sets 168 sq ft, always marked Check this with the sum: "Heard “12 by 14”, worked out as 168 square feet (12 ×
  14). Check it's the area you want to price." (`ux-copy.md` §2b). *Matched by D-87 (PRD v9.6; Q-110 closed).*

Not a trigger: a missing quantity, a measurement that doesn't multiply out exactly, or a unit that differs from the
saved rate's. Those are questions (M-02, F-28), and the line has no total until they're answered.

**Steps**
1. The draft (F-1) shows the line with a **"Check this"** tag, a plain reason, and two actions (**M-31** [H, PRD gap]):
   - the reason: "Heard 'a couple of coats' — set as 2 coats" · "Heard 'the trim' — matched to Painting labour";
   - **Looks right** clears the flag;
   - **Edit** opens the line.
2. The draft's top summary counts these lines alongside unpriced lines: "1 line to check · 1 line with no price".
3. **At Review → Issue (G-03):**
   - unchecked "check this" lines **block Issue** [H], listed with unpriced lines;
   - the user taps **Looks right** or edits each one;
   - this enforces "never as settled" and DO-24 (nothing reaches a client unapproved);
   - the alternative — a non-blocking warning with "Issue anyway" — is PRD change C-10, the PM's call.
4. Cleared flags are recorded (who and when) with the draft's AI run (R-46) [H]. That feeds the eval's "correction" measure (DO-25).

**Branches**
- **Several candidates for one line:** the saved-item list (M-03, G-02) rather than "check this".
- **A change by talking or typing (R-16, P0 since D-42):** a changed line shows the highlighted-edit pattern ("Just changed") with Undo (M-39). Not "check this". See F-23.
- **Unpriced and uncertain:** both tags show. Set rate and Looks right are separate actions.
- **Approximate and several candidates** (*2026-12-11*): the M-03 list comes first; once an item is picked, the line keeps the approximate number and its Check this (F-28).

**Screen states**

| State | What shows |
|---|---|
| Offline | Clearing flags works offline (a draft edit, R-44) |
| Partial data | Every line flagged (a vague description) → the summary suggests "Edit the description and draft again" [H] |
| Error / entitlement | None specific; manual drafts (R-9) never carry the flag |

**What the client sees:** never. The flag is internal, and the PDF preview and issued PDF never show it.

**iPad.** Same tag in the editor column. The live preview omits it.

**Tips and help.**
- R-61 caps the draft screen's tips at the price source and Set rate, so there's **no tip** [H]. It's covered by the walkthrough's step 2 sentence ("check any line marked Check this") and "?" (draft):
  *"A line marked Check this is one Keel wasn't sure it heard right. Tap Looks right or fix it before you send."*

---

## 8. F-20 Other P0 flows found undesigned

These are short specs. Each is P0 in the PRD but absent from the prototype and from design doc §8.

### 8.1 An unassigned cost (R-36, R-38)
**Traces to:** R-36, R-38, R-48, P-08, G-02, M-02, M-03 · JS-6 · DO-12, DO-13

**Steps**
1. **New** (centre tab) → **Cost**, beside Talk, Type and Manual (R-36: "or from New → Cost").
2. Fill the cost form (same as F-6). **Job** is optional: "Not sure yet" saves it **unassigned**.
3. Home "Needs action" lists "2 costs not linked to a job" (R-38) → a list → **Assign to job** (a job picker; with several matches by name, M-03).
4. Edit or delete a cost from the job or the list. The delete confirmation uses the G-08 pattern ("This can't be undone"), and it's audited (R-36, R-48).

**Screen states**
- **Offline:** recording works offline (R-44).
- **Partial data:** an unassigned cost never counts toward any job's profit card [H].
- **Empty:** the unassigned list disappears from Home when empty (R-38: an empty section is hidden).

**iPad.** The cost form is a form sheet.

**Help.** "?" (Home) gains a line about unassigned costs.

### 8.2 Pro lapsed (R-5, §9.1 Entitlement)
**Traces to:** R-4, R-5, R-47

**Steps**
1. When Pro ends (cancelled or payment failed in the App Store), Home shows a notice: "Pro has ended. Your jobs and records are all still here. To issue new estimates or invoices, renew Pro."
2. **Viewing, sharing again, recording payments, recording costs and export** keep working (R-4, R-5).
3. **Issue** on an estimate or invoice → the **paywall** (R-4b variant: "Renew Pro to issue"). "Not now" returns to the saved draft.
4. **AI drafting** follows the free account's cap: ~~10~~ **3** AI drafts in total (R-47, D-34 [H]; log row 42). *Whether lapsed Pro is also view only (§8g) is open, Q-98.* If they're used, the F-22 cap-reached state shows, with the Pro wording "Renew Pro for AI drafting". **Drafts made on Pro don't count toward the 10 (D-43, C-22).**
5. Restore purchases (R-5) is on the paywall and in My Biz → Plan.

**Screen states**
- **Error:** a renewal fails → "You weren't charged" (R-5).
- **Offline:** the cached entitlement applies until the next check [H — eng].

### 8.3 Privacy and data (R-51, R-66)
**Traces to:** R-51, R-66, R-40, PRD §10

**Steps**
1. My Biz → **Privacy and data**.
2. **Export all data:** a file to save or share (the system share sheet) [H on the format; R-40's accountant export is P1 and separate].
3. **Delete account:**
   - an explanation first: "Issued estimates, invoices and payment records are kept for [TBD — Legal] because they're financial records. Everything else is deleted." It names exactly what's kept;
   - a destructive confirmation (G-08 pattern), plus re-authentication [H — eng];
   - after deletion: signed out, with a confirmation.
4. **The AI and voice notice** (R-51, M-38) can be re-read here: the first-use line and "What Keel sends", built from the registered list (D-56), saying customer names and addresses are sent and payment details never are (D-58), and that speech to text is Apple's service (copy: `ux-copy.md` §2a.6, a draft for Legal).

**Screen states**
- **Offline:** export and delete need a connection.
- **Pending:** deletion in progress [H — eng].

**Copy and retention:** wording to Legal (PRD §10, Q-22).

---

## 8a. F-21 Refunds (added 2026-11-29)

**Traces to:** R-24, R-29, R-30, R-31, R-32, R-33, R-35, R-37, R-48, R-67, G-07, M-16, M-22 · **D-35** · JS-5, JS-6 · DO-12, DO-19 · design doc DD-24 to DD-26, §8.1

**What it is.** Keel never sends money back in V1. Refunds are issued in Stripe or Square (R-30; starting one from
Keel is R-60, P2). Keel **records** a refund in one of two ways, and **a refund never reopens the invoice**.

**Steps: a verified provider refund**
1. The provider reports a refund (a verified event, R-29). Nothing is asked of the user.
2. The invoice status becomes **Refunded** (the whole of net received) or **Partly refunded**.
3. A timeline row: "Refund $200.00 · Stripe · Dec 3".
4. A notification if they're on (M-16; lock-screen wording per F-18 step 5, D-33).

**Steps: a refund recorded by hand (R-31)**
1. Invoice (with a confirmed or manual payment) → **Record a refund**.
2. **G-07** sheet: amount, date, note.
   - The plain line: "This only changes your records. Keel doesn't send money back; refund your customer yourself, or in Stripe or Square."
   - Options: **Record refund** · Cancel.
   - **Capped at net received (D-48):** the amount field shows "Up to $x"; anything more can't be recorded as a refund, and the sheet links to **Add the extra as a cost** on the job (R-36). Net received never goes below $0.00 (M-22).
3. The status changes as above. The row reads "Refund $200.00 · **Manual** · Dec 3".
4. No notification (R-67: manual records never notify).
5. **Delete** the manual refund: a destructive confirmation (G-08 pattern), audited (R-48). The invoice goes back to its earlier status.

**What changes on each screen**

| Screen | Refunded | Partly refunded |
|---|---|---|
| Invoice header | Badge **Refunded**; "Refunded $1,168.88 · Net received $0.00" | Badge **Partly refunded**; "Refunded $200.00 · Net received $968.88" |
| Invoice actions | No Reopen, no pay link, no Record a payment [H]. Share again stays (the PDF shows the refund) [H] | Record a refund stays available up to the net received. No Reopen |
| Job row (Jobs, search, customer detail) | **Refunded tag** (D-41), not a status; under **Paid** when $0.00 is owed | **Partly refunded tag** (D-41); under **Open** while part is still owed, otherwise **Paid** (D-41, D-57) |
| Invoices (D-44) | Under **Paid** ($0.00 owed) | Under **Paid**, or under **Unpaid** while the part never paid is still owed (C-20, D-43) |
| Home | Never in Needs action; "this month" received figures use net received [H] | Same |
| Profit card (DD-25) | Received · Refunded (−) · Net received $0 · Costs · Fees → a loss stated in words | Net received used for profit |

**Screen states**

| State | What shows |
|---|---|
| Offline | Recording a manual refund works offline (a `write` record, queued and synced) [H — R-44 lists manual payments, not refunds: PRD change C-17] |
| Error | The sync fails → "The refund wasn't saved to your account yet. It's kept on this phone. Try again." |
| Out-of-order events | A refund event before its payment event: state precedence per R-29; the app shows the reconciled status |
| Partial data | A provider refund with no fee report → the fee stays as a cost, marked "estimated" (R-32, Q-38) |
| Entitlement | Recording a refund is never behind Pro (R-4: records stay usable) |

**Edge cases, decided (D-43):** a refund on a part-paid invoice leaves the part never paid as the balance due (C-20); Refunded is final, corrected with a new invoice, never voided (C-21).

**iPad.** The invoice in the right column beside Invoices or Jobs; the G-07 sheet is a form sheet.

**Tips and help.** No tip. "?" (invoice) gains: *"If you give money back, refund it in Stripe or Square, or record it here if you paid it back yourself. The invoice shows Refunded; it doesn't go back to owed."*

---

## 8b. F-22 AI drafting allowance (added 2026-11-29)

**Traces to:** R-47, R-5, R-9, R-45, M-11, M-18, M-20 · **D-34 [H]** · design doc DD-21 to DD-23

**The rule (D-34, provisional; log row 42, 2026-12-11).** The free account gets ~~10~~ **3 AI drafts in total** (not per month). Once they're used, Free is **view only** (row 44; §8g), except that the free job can still be finished by hand (row 45). Pro has **no
visible cap**, with a fair-use limit of **300 a month** handled server-side. The manual editor is always available.

**Steps: free account**
1. **Drafts left** shows in:
   - **My Biz → Plan**, always: "AI drafts: 2 of 3 left" (row "Free · 2 AI drafts left"); *the manual-editor clause is dropped (row 44)*;
   - **New**, under Talk and Type, **always** on Free: "3 free AI drafts left".
2. After the draft that uses the last one, the draft screen shows one line: "That was your last free AI draft."
3. **Cap reached** (0 left): tapping Talk, Type, or Ask AI on a draft opens the **Pro upgrade screen** (DD-69) with the reason line **"Your 3 free AI drafts are used"** "Everything you've made is still here." (+ "You can still finish “Fence stain” by hand." while the free job is open). **Upgrade to Pro** · **Not now**. *(Was: M-20 with Write it in the manual editor as the main action; that no longer applies to a new estimate, row 44.)*
4. **Buys Pro** → back to New with drafting on, and the indicator gone.
5. **Never shown:** on gates, onboarding, the paywall itself, or during the walkthrough.

**Steps: Pro**
1. No count anywhere.
2. **Fair use reached** (the server says so): the M-20 Pro variant:
   - "AI drafting is paused until Dec 29. You've drafted a lot this month. Everything else works, including the manual editor." (the date comes from the server, Q-35)
   - **Write it in the manual editor** · **Contact support**. No upsell and no number.

**Steps: Pro lapsed** (F-20.2): the free rule applies. If the 10 are used, the cap-reached state shows with "Renew Pro for AI drafting". Drafts made on Pro don't count (D-43).

**What counts** (proposed, Q-34): a drafting run that returns a draft counts, including Draft again. Cancelled (M-18), failed (M-11, M-12) and manual drafts don't. **D-53 [H]:** a draft counts only once it has a customer and at least one line. Whether changes (R-16), note suggestions (R-69) and Ask AI count is open (PRD §15). **Log row 30 (2026-12-11) [H — eng lead to confirm it can be tracked]:** only AI work counts. A draft counts toward the AI limit only once AI has drafted or changed something in it; lines added or typed by hand, including "A new line" (F-25), never use up the limit. So a draft built entirely by hand never counts, and the drafts-left indicator doesn't move for it. *How this sits with D-53's "customer and a line" rule, and whether one draft can count more than once, is for product-lead to write into R-47 [TBD — PM + eng lead].* **Log rows 37 to 39 (2026-12-11, on PRD v8.8) [H]:** the rule holds **on both plans**: a free draft uses one of the 10 (still a lifetime total, D-34) only once AI has drafted or changed something in it, and a draft built by hand, including with "A new line", never does (this replaces D-53's customer-and-line rule on Free). AI work that's later undone, or a draft that's later deleted, still counts and is never given back; a cancelled or failed run that drafted nothing doesn't (rows 32 to 35, 38). A note suggestion (F-26) counts once any of its text is saved into the draft, even edited; a dismissed one doesn't (row 39). So the drafts-left indicator and "That was your last free AI draft." only ever move for AI work, and their wording stands (`ux-copy.md` §2, OQ-48 (4)). Still open: whether a later AI change to a draft that already counted uses another one, and whether Ask AI answers count (design Q-34) [TBD — PM + eng lead].

**Screen states**

| State | What shows |
|---|---|
| Offline | Drafting needs a connection anyway (M-25). The cached count shows in My Biz → Plan |
| Error | The count can't be checked → drafting proceeds and the server decides; if it refuses, the cap or fair-use state shows. Work is never lost |
| Cross-device | A run started before the cap was hit on another device finishes [H — eng] |
| Entitlement | Free: 3 in total (row 42), then view only (§8g). Pro: fair use only. Lapsed: free (Q-98) |

**iPad.** The cap and fair-use states are form sheets; the paywall is a centred column (DD-11).

**Tips and help.** No tip. The written steps (New) gain: *"A free account includes one job, estimate to paid, and 3 AI drafts. After that, you can open and read everything you've made; Pro starts new estimates."* (`ux-copy.md` §5, rows 42 to 44 [H])

---

## 8c. F-23 Change a draft by talking or typing (added 2026-12-10)

**Traces to:** R-16 (P0, D-42), R-11, R-12, R-13, R-6, P-03, G-01, G-02, G-03, M-02, M-03, M-33, M-39, M-40 ·
**D-42, D-58, D-60, D-63, D-64, D-65** · design doc DD-51, DD-59, DD-60, DD-61 · copy `ux-copy.md` §2a.1 to §2a.4

**Steps**
1. Open draft (AI or by hand) → **Ask AI** in the editor's action stack (DD-51, DD-53) → the edit chat, with a mic
   and a text box.
2. The operator says or types a change ("add two more hours and take off the disposal"). Before the request goes to
   the AI, the phone removes anything that looks like a card, bank account or routing number (D-62) → **M-40**,
   drafting form, inline under the message (F-25).
3. The change applies at once. Changed lines carry **Just changed**; **M-39** shows what changed, with **Undo** and
   **Keep changing**. Undo puts the draft back exactly as it was.
4. **Prices follow R-12:** only a saved rate or a price said in this request ("you said"); a whole-line price on a
   line of several hours asks "per hour or for the whole line?" and changes nothing (G-01).
5. **A change of customer (D-60):**
   - a customer **already saved** → found on the phone by deterministic search (R-6); several matches → G-02 list
     (M-03). It's marked unconfirmed until the operator confirms it (R-11, D-58) [H — Q-88 on how];
   - a **new customer** started only from details the operator gave → on the draft only, marked **New customer**
     (D-63, DD-59). Details not given stay "not given"; Keel never fills them in (D-60);
   - **Confirm customer** (on the row, or at the latest at G-03 before issue) runs R-6's duplicate check → **M-33**
     at confirmation (§2a.4): Use the saved one · Save as a new customer · Cancel. Only then is it saved to the
     customer list;
   - **Undo** takes the new customer off the draft; nothing is left in the customer list (D-63).

**Branches**
- **Not understood**, or a price nobody said → M-02 / M-03; nothing changes.
- **A number the operator typed by hand** in a line or the note (F-25) → left out of this request quietly, with no
  M-40 (D-65; confirmed by the PM 2026-12-11, log row 21, Q-81 closed). Whether the change can overwrite or drop that field is the eng lead's open question (PRD §15;
  design Q-82). The design shows nothing extra until it's answered.

**Screen states**

| State | What shows |
|---|---|
| Working | "Changing the draft…" in the thread; Cancel keeps the draft as it was |
| Offline | M-25: the change needs a connection; the draft stays as it was and can be edited by hand |
| AI unavailable | M-11 pattern: "Changes with Ask AI aren't available right now. Nothing changed. Edit the draft by hand." |
| Test build | "Test · not AI" (DD-51) |

**iPad.** The edit chat is a form sheet beside the editor; the editor stays visible.

---

## 8d. F-24 Ask AI (added 2026-12-10)

**Traces to:** R-68 (P0), R-62, R-65, R-6, P-09, P-10, M-19, M-25, M-37, M-40 · **D-46, D-58, D-62, D-65** ·
design doc DD-49 · copy `ux-copy.md` §2a.1, §2a.2

**Steps**
1. **Ask AI** (one entry, D-46; *2026-12-11: on every tab it's the bottom button of the action bar, nearest the thumb, not a header pill; DD-86*; DD-49 placed it in the header and in My Biz, and on each screen in place of the
   "?": decided by the PM 2026-12-11; in PRD R-62 since v8.6, D-69) → a full-screen chat with suggested questions.
   **My Biz keeps Help beside it** (log row 27): Help opens the written how-to steps, not Ask AI.
   Whether it opens with the current screen's how-to steps is open (Q-90).
2. The operator types or says a question. Any card, bank account or routing number is removed first → **M-40, Ask
   AI form**: "your question was asked without it", **no "Add it yourself"** (D-65).
3. **How-to** (P-09) → the answer from Keel's help content, with **Open the steps** (M-37).
4. **Record question** (P-10) → "Opening Invoices → Unpaid" and the screen opens with that filter; **the screen shows
   the figures, from the records on the phone; the reply states none** (D-46, M-37). A job or customer named in the
   question is resolved on the phone by deterministic search; several matches → M-03.
5. **A change request on an open draft** → R-16 (F-23), with its own M-40 form and "Add it yourself".
6. **Can't answer or route** → M-37: "Ask AI can't answer that", with the written steps and contact support.

**What the AI receives (D-46, D-58):** the question and Keel's help content. Never records. A name in the
question may go with it.

**Screen states.** Offline: M-25, with the written steps still available (R-62). **The offline way to the steps is My Biz → Help** (log row 27), which doesn't depend on AI or a connection. *What a tap on Ask AI itself shows offline is still open (Q-89); not designed here.* AI unavailable: the written steps
and contact support. Test build: "Test · not AI" (DD-49).

**Decided 2026-12-11 (log row 24; Q-85 closed):** Ask AI replaces the "?" on each screen. Decided by the PM
2026-12-11; PRD v8.6 rewrote R-62 (3) and (4) as D-69, so the earlier conflict with the PRD is gone. **Log row 27:**
My Biz → Help stays and opens the written steps; it's the path for offline and less confident users.
**Open (§10):** what Ask AI itself shows offline (Q-89, narrowed); whether it opens with the current screen's how-to
(Q-90); whether less confident users (D-10) find help through My Biz → Help and Ask AI (Q-91, narrowed). Each has a recommendation in the design doc §11; none is designed here.

---

## 8e. F-25 A payment number left out, and "Add it yourself" (added 2026-12-10)

**Traces to:** N-18, M-40, R-16, R-44, R-51, R-68, R-69 · P-01 to P-03, P-09 to P-11 · **D-58, D-62, D-64
(reading confirmed, log row 18), D-65** · decision log rows 20 and 21 (2026-12-11) · design doc DD-60, DD-61 · copy `ux-copy.md` §2a.2, §2a.3

**Steps (drafting, a draft change, or the text for a note suggestion)**
1. The operator says or types a message with a number that looks like a card, bank account or routing number.
2. Before the AI call, the phone removes it and sends the rest (D-62). The number isn't kept in the draft or logs.
3. **M-40** (drafting form) shows inline under the message; the message reads "[number left out]".
4. **OK** → carry on. Nothing else happens.
5. **Add it yourself** (when it wasn't payment data: a part, permit or serial number, D-64) → **"Add to which
   line?"** (DD-61): the draft's lines, then the note, then **"A new line"** last (log row 20); **nothing picked in
   advance** (D-65). On a draft with no lines it lists "Note to the customer" and "A new line". **Add it here** stays
   disabled until one is picked.
6. The chosen line or the note opens for typing. **"A new line"** adds an empty, unpriced line and opens it the
   same way; it goes out as "Price to follow" on an estimate (D-38) and blocks invoice issue until it's priced (D-40).
   Keel never fills in a price. Adding "A new line" by hand never uses up the AI limit (log row 30 [H — eng lead]). The opened field shows the hint "It's saved on your draft and printed on the
   estimate, and it's never sent to the AI". **There's no "send it anyway"** (D-64).
7. What's typed by hand is **saved, synced (R-44) and printed** on the issued estimate or invoice like any field, and
   is **never in any AI request, now or later** (D-64, log row 18). **M-40 doesn't show again for it** (D-65).

**Ask AI (P-09, P-10):** M-40's Ask AI form only: the question was asked without the number; **no "Add it
yourself"** (D-65).

**Open (§10):**
- **Q-80: closed 2026-12-11** (PM, log row 20): "A new line" as the last row; on a draft with no lines, "Note to the
  customer" and "A new line" (steps 5 and 6). `detailed-prototype.html` isn't updated yet.
- **Q-81: closed 2026-12-11** (PM, log row 21): confirmed as written. A number typed straight into a line or the
  note, without M-40, is one "the operator typed in themselves"; if it looks like payment data it's left out of AI
  requests quietly, with no M-40.
- **Q-82:** a later AI change and a hand-typed field it couldn't see [TBD — eng lead].

---

## 8f. F-26 A suggested note to the customer (added 2026-12-10)

**Traces to:** R-69 (P0), R-17, R-18, P-11, G-10, M-36, M-40 · **D-39 (in part), D-52, D-58** · design doc DD-55,
DD-63 · copy `ux-copy.md` §2a.1

**Steps**
1. A draft made by talking or typing (it has a transcript or chat text) → when the draft opens, the Notes field
   shows a **Suggested** note (M-36), if one was produced [H — DD-63, Q-86].
2. **Use this note** or **Edit** → it becomes the operator's note (D-39): up to 1,000 characters, printed as written.
   **Dismiss** → the Notes field stays empty.
3. Until it's used or edited, it isn't the note: **not on the preview, the PDF, the share text or the issued
   snapshot** (D-52).
4. The assistant never changes a note the operator wrote or accepted.

**Branches.** No suggestion produced, or AI unavailable → the Notes field is empty, as for a draft built by hand.
A payment number in the source text → removed first (F-25); M-40 shows in the thread it came from.

---

## 8g. F-27 Pro upgrade and the view-only Free state (added 2026-12-11)

**Traces to:** D-2, D-34, R-3, R-4, R-5, R-47 · **PM decision log rows 42 to 45** · design doc DD-69, DD-70, DD-71 ·
copy `ux-copy.md` §3.5a. All [H] until Phase 0. **No price anywhere; [Price TBD — PM].**

**When Free becomes view only.** On a free account, once **the free job is done** (paid in full, D-2) **or the 3 AI
drafts are used** (row 44), whichever comes first.

**Steps: full product**
1. The trigger happens (the free job's last payment is recorded, or the draft that uses the third AI draft).
   - Free job done: after the first job summary (F-7), Home shows the plan card "Your free job is done".
   - AI drafts used: the draft shows "That was your last free AI draft."; Home shows the plan card "Your 3 free AI
     drafts are used" with **Open your free job**.
2. **Everywhere afterwards** (DD-70): Home's plan card; a one-line banner on Jobs and Invoices; the free job's row
   tagged **Free job**; My Biz → Plan reads "Free · view only". Locked actions keep their labels, show `lock.fill` and
   "Needs Pro", and stay enabled.
3. **What still works:** open and read every record; the business profile; Help (My Biz → Help); Ask AI's questions
   (Q-94); the free job, finished by hand: edit lines, issue, share, convert to invoice, record payments and costs
   (row 45); sharing again what the free job issued (Q-95).
4. **Tap a locked action** → the **Pro upgrade screen** opens as a full-screen sheet, with that action's reason line
   (DD-69): New / New estimate / Start an estimate → "Starting another estimate needs Pro"; Issue → "Issuing another
   estimate needs Pro"; Share → "Sharing this needs Pro"; Convert to invoice → "Invoicing another job needs Pro";
   Talk, Type, Ask AI on a draft → "Your 3 free AI drafts are used".
5. **Not now** (or close, or swipe down) → back to the exact place, nothing changed, focus on the control tapped.
6. **Upgrade to Pro** → Apple's purchase sheet. **Bought** → the sheet closes and the tapped action carries on (New
   opens the capture screen; Issue opens the issue gate); the plan card, banner and locks go. **Cancelled** → back to
   the upgrade screen. **Failed** → "The purchase didn't go through" "You weren't charged…" (§3.5).

**Steps: this test build** (DD-71 [H]; Q-97 for the PM; only local estimate drafts, no issuing or invoicing)
1. **No saved draft yet:** New opens the capture screen as today. New shows "3 free AI drafts left" under Talk and Type.
2. A talk or chat run that returns a draft uses one AI draft (saved or not; a cancelled or failed run doesn't).
3. **The first saved draft is the free job.** It stays fully editable by hand; Share draft PDF stays on it; Ask AI on it
   uses an AI draft only if it hasn't used one yet.
4. **Once a draft is saved:** New (the pill) and Ask AI's Start an estimate show `lock.fill` and open the upgrade with
   "Starting another estimate needs Pro" "Your free job is “Fence stain”. Everything you've made is still here."
   Home shows the plan card "“Fence stain” is your free job"; Jobs shows the banner "Free: one estimate."
5. **At 0 AI drafts:** Talk and Type (if no draft is saved yet) and Ask AI on a draft that hasn't used one open the
   upgrade with "Your 3 free AI drafts are used". The free job stays editable by hand.
6. **Upgrade to Pro** shows the alert "Buying Pro isn't in this test build" "Nothing was charged and nothing
   changed. Your drafts are all still here." OK leaves the upgrade screen open; Not now returns.
7. **Drafts saved before this rule:** the oldest is the free job; the others open read-only, with Ask AI and Share
   draft PDF locked.
8. **My Biz** gains a **Plan** row: "Free · 2 AI drafts left", opening the plan card.
9. **Sample records (practice):** unlimited. No locks, no plan card, no upgrade, no count; practice never uses a free
   AI draft. My Biz → Plan reads "Practice: no limits here. Nothing you do here uses your free AI drafts."

**Screen states**

| State | What shows |
|---|---|
| Offline | Locks and the plan card come from the cached plan; the upgrade screen opens; Upgrade to Pro needs a connection (M-25 wording, "Buying Pro needs a connection") [H] |
| Error | The plan can't be checked → the cached plan applies; the server's answer wins [H — eng] |
| Entitlement | Free before a trigger: no locks. Free view only: DD-70. Pro: no locks, no count. Lapsed: Q-98 |
| Test build | No price, no purchase; the alert says so (DD-71) |

**iPad.** The upgrade screen is a centred column, max 640 pt (DD-11); the plan card sits at the top of Home's column.

**Tips and help.** No tip on the upgrade screen (DD-06). The written steps for New say what Free includes (`ux-copy.md` §5).

**Accessibility.** `accessibility-review.md` §2.4: locked controls named "…, needs Pro", never disabled; the sheet's
first focus is the reason line; Not now returns focus.

---

## 8h. F-28 Quantities said in a unit: sq ft, linear ft, room (added 2026-12-11)

**Traces to:** **D-82** (PR-4, accepted 2026-12-11) · R-7, R-10, R-11, R-12, R-13, R-16 · P-01, P-03 · G-01, G-02,
G-03 · M-02, M-03, M-04, M-31 · D-17, D-38 · **S-90** AC 2 to 9, S-16, S-17, S-19 AC 7 · **OQ-51** (2) to (4) ·
design doc DD-72 to DD-75, Q-99 to Q-103 · copy `ux-copy.md` §2b. All [H] until Phase 0. **No prices or rates are
added;** every rate is the operator's own saved rate. The phrasings below are S-90's placeholders
[H — replace with Phase 0's].

**The rule the flow keeps (D-82).** The model only extracts the number and the unit as said, and the saved-item
candidates. Code (the money engine, R-13) does every multiplication. Nothing is converted from one unit to another,
no area is worked out from measurements, and no quantity or rate is ever filled in.

**Steps: a quantity in a unit that matches a saved item**
1. On New, the operator talks or types the job (F-1; P-01): "about 400 square feet of wall, three bedrooms".
2. Drafting (M-01). Each line whose unit matches one of the operator's saved items in that unit is drafted with the
   **quantity exactly as said** (number and unit), the saved item's rate and the source **saved rate**; the line
   total comes from the money engine (S-90 AC 2). The line shows the short unit ("400 sq ft", "3 rooms", "per room");
   VoiceOver reads it in full ("400 square feet", "3 rooms", "per room"; DD-75).
3. An **approximate** quantity ("about 400") keeps the number as said and carries **Check this** with M-31's
   approximation variant (F-19, DD-74). A count of rooms ("three bedrooms") with one per-room saved item is 3 rooms.
4. The draft summary counts lines to check, lines with a quantity missing and unpriced lines together:
   "1 line to check · 1 line needs a quantity · 1 line with no price" [H].
5. **At Issue (G-03):** an unchecked Check this line and a missing quantity both block; an unpriced line doesn't
   (D-38, "Price to follow").

**Branches**
- **The unit said differs from the saved item's unit** (square feet said; the saved item is per room; S-90 AC 6;
  DD-73 (a)). Nothing is converted. Keel asks, as an M-02 question (the clarify step on a talk draft; the next
  message in the thread on a chat draft, D-53): **"Rooms or square feet for Interior painting?"** with what was
  heard. Answers [H, Q-103]:
  - **Say how many rooms** → the number field, in the saved item's unit (rooms); the line is priced from the saved
    rate; nothing from the square feet is used;
  - **Set a rate per sq ft** → the existing Set rate (M-04 pattern), in the unit said, with Save for next time
    ticked; the line keeps the square feet as said;
  - **Skip — add it before issuing** → the line shows **"Quantity missing"** and no total, and blocks Issue.
  Until answered, the line has no quantity and no total (S-90 AC 6).
- **Only measurements are said** (*2026-12-11: the PM, "Multiply and mark Check this"; DD-85 replaces the text below
  it*) [H]: code multiplies them ("12 by 14" → 168 sq ft), the line keeps "12 × 14" with the sum and is **always
  marked Check this** (F-19); unchecked, it blocks Issue. If the product isn't exact to 3 decimal places, nothing is
  set and the square feet are asked for ("Keel couldn't work out the area exactly. Say or type the square feet."). A
  rate is never set from a measurement. *Matched by D-87 (PRD v9.6; Q-110 closed).* *Superseded
  (DD-73 (b)):* ~~("twelve by fourteen"; S-90 AC 5; DD-73 (b)). Keel never multiplies them. The line's
  quantity stays missing and Keel asks for it in the saved item's unit: **"How many square feet for the bedroom
  floor?"**, repeating the measurements heard and saying it doesn't work out areas. **Continue** with a number, or
  **Skip — add it before issuing**. A measurements-to-area helper is **OQ-51 (3), undecided** (design Q-101); build
  none.~~
- **No saved item in the unit said** (S-90 AC 7): not a question. The line is **unpriced and flagged** as any line
  with no saved rate (M-04): Set rate (in the unit said, optionally saved) · Remove · leave it as "Price to follow".
  No rate is borrowed from an item in another unit.
- **A missing or unclear quantity** (S-90 AC 8): asked for (M-02 quantity, as today), never filled in; it blocks
  Issue (G-03; D-38 keeps a missing quantity blocking).
- **Several saved items could fit** (S-90 AC 3; S-17): the candidates are listed (M-03 item variant,
  `ux-copy.md` §2b), never picked. A pick drafts the line; Skip leaves it unpriced (M-04).
- **A room is flat, any room** (*2026-12-11: the PM, "Flat per room, any room"; DD-84*) [H]: a count with a room name
  (bedrooms, bathrooms, kitchen, living / dining / family room, hallway, office, closet, nursery, den, study) sets the
  unit to **room**; so does a whole-line price said with a room name (1 room at that price). The room's name stays in
  the description. A room named alone ("Redo the bathroom tile") makes no priced line. This answers the option
  question below for this build; D-87 (PRD v9.6) records it (Q-110 closed).
- *Earlier (kept for history):* **A room type is said ("three bedrooms") — OQ-51 (2), undecided (design Q-100).** Until the PM and ux-lead decide,
  a room type matches only through the existing saved-item match (S-90 AC 3). **Design options, not a decision
  [H]:**
  - *Option A, a room type is a count of rooms:* every per-room saved item is a candidate, listed with M-03's item
    variant ("Which saved item for “three bedrooms”?"; each row the item's name and "per room"); the operator
    picks one, or skips and the line is unpriced (M-04).
  - *Option B, room types are their own items:* "bedroom" matches only a saved item with "bedroom" in its name;
    otherwise the line is unpriced (M-04), with Set rate in rooms.
  Phase 0's phrasings should show which operators say and which they set up.
- **A change by talking or typing** (P-03; S-90 AC 9; F-23): the same branches apply; a changed quantity is
  highlighted with Undo (M-39), and a unit question comes in the edit chat.
- **Room size** ("a large bedroom"): no size is kept or asked about; a room is one unit until OQ-51 (1) decides
  (design Q-99). The size words stay in the transcript only [H].

**Screen states**

| State | What shows |
|---|---|
| Working | M-01, unchanged |
| Partial data | Answers already given stay on the draft (S-16); a skipped unit or quantity question leaves "Quantity missing" on the line and in the summary |
| Offline | Answering with a number, Set rate and clearing Check this work offline (draft edits, R-44); drafting needs a connection (M-25) |
| Error | Drafting fails → M-11, transcript kept; the manual editor has the room unit (DD-72) |
| Test build | Commit c27d6cb already never multiplies measurements and reads units in full; approximations are marked Check this (commit 6a3ffbe, D-86); there's no unit question (no saved rates in this build). See design doc §13.1 |

**What the client sees:** the quantity and unit as set ("400 sq ft", "3 rooms") and the engine's line total. Never
Check this, the heard words, or a question.

**iPad.** The questions sit in the clarify sheet or the chat column, as F-1; the editor column shows the line's
"Quantity missing" state live.

**Tips and help.** No new tip (R-61 caps the draft screen's tips). The written steps for the draft (R-62, via
My Biz → Help and Ask AI) gain one sentence [H]: *"Say areas, lengths or rooms in the unit you saved the rate in.
Keel doesn't convert units or work out areas, so it asks when they don't match."*

**Accessibility.** `accessibility-review.md` §2.5: units read in full; the unit question's answers are buttons with
their visible labels as names; "Quantity missing" is read with the line.

---

## 8i. F-29 Welcome to Pro on Home (added 2026-12-12; design doc DD-92, DD-105; prototype for test builds, e2f1a37) [H]

**Job:** "I've just paid for Pro; show me what I can do now, without getting in the way of my work." (S-111)

1. **Pro verified** (R-5) → sign-in and the first-sign-in upload finish (D-92). If Pro was bought at a gate mid-task
   (for example Issue, R-4 (b)), the user carries on with that task; nothing pops up.
2. **Home next shown** → if the walkthrough is running, or Home's first-run tips haven't been seen, those come first
   (DD-92; OQ-57 (6)).
3. **Home** → Needs action first, unchanged → the **welcome-to-Pro card** below it (first on Home when Needs action is
   empty) → "Pro · 1 of N", M-51.
4. **Each slide stays 10 seconds, then the next shows** → M-52, M-53, M-54, M-55, M-56 (R-79's order, D-98) → back to
   M-51, and round again (the PM, 2026-12-15; DD-105, PRD D-111). **Swipe sideways** for the next slide or the one
   before, or **tap the right or left half of the picture** (the PM, 2026-12-16, "Add the tap"; Q-203). There are no Back,
   Next, Done, Play or Pause buttons. *Until 2026-12-15 it played once, each slide for its
   own interval, paused on a touch or focus and resumed only on Play.* Our additions [H]:
   - **A finger held on the card** stops it changing; lifting it gives the slide a fresh 10 seconds.
   - **VoiceOver on:** it never moves by itself; swiping up or down on the slide steps through them ("2 of 6").
   - **Reduce Motion on:** slides change without sliding in, and still move on by themselves.
   - **It waits** while less than half the card is on screen, under a tip, or while the app isn't active, and comes back
     at the slide last shown.
   - Switch Control, Voice Control and keyboard focus don't stop it (Q-204).
5. **"Show me"**, an icon on the picture since 2026-12-16 (the PM, 2026-12-15; Q-197 closed): M-52 → **New**; M-53 → **New**; M-54 → **the latest estimate**,
   or **New** if there's none. None on M-51, M-55 or the "coming later" briefing slide. The live briefing slide's
   "Show me" → the briefing opt-in (R-72, M-46); nothing is on until the user turns it on there. The "back on" variant's
   → the briefing settings (D-104). Back from any returns to Home, card at the same slide,
   with a fresh 10 seconds (DD-105; *until 2026-12-15: paused*).
6. **The X** (top right, any slide; "Close" to VoiceOver) → the card is gone, on every device signed in to the account
   (Q-166; *not built: the prototype remembers it on this phone only*). The X alone is what "seen" means (DD-105; *until
   2026-12-15: Close or Done*); an unclosed card never retires by itself (the PM, 2026-12-15; Q-165 closed).

**Ways back:** the X on every slide; any tab; My Biz → Plan → "What Pro gives you" to see it again, from M-51; a task opened from a slide returns to Home.
**Decided:** while no channel is live, M-56 says "Coming later" (Q-158, the PM, "Say Coming later"), so six slides,
"of 6"; the live version replaces it once a channel is live. **Not decided:** seeing the briefing slide again after
closing, when a channel goes live (product-lead's new open question); reopening (Q-160); renewal, restore and re-subscribing
(Q-161); the timings, to test (Q-168). *Decided 2026-12-15: an unclosed card never retires (Q-165).*

## 9. PRD changes needed

Proposals for `product-lead`. The PRD isn't edited here. **Status, 2026-12-10 (PRD v8.4):** every change below
is now answered except C-8 (still a proposal) and C-24 (with Legal); the last column says where. No new change
requests are raised here: the open items that need a decision are questions in §10, for the PM, Legal or the
eng lead, not proposals to `product-lead`.

| # | Change | Why | Affects | Status (PRD v8.4, 2026-12-10) |
|---|---|---|---|---|
| C-1 | **Version numbering:** a revised estimate keeps its number with a version suffix (E-0001 v2), or gets a new number? R-17 ("unique number" per issued version) and R-21 ("keeps … its number") read both ways | F-16 | R-17, R-21, R-18 (PDF header) | **Decided: D-15** (same number, version suffix) |
| C-2 | **Re-acceptance after revision:** when an accepted version is revised and the new version issued, acceptance doesn't carry over. Extend **M-06**'s intent to say so | F-16; DO-10 | R-20, R-21, M-06 | **Decided:** M-06 carries it (PRD §9.3e) |
| C-3 | **The free job and revisions:** revising the free job's estimate keeps it the free job. The D-8 replacement applies only when the next issued estimate belongs to a different job. Add **M-32** (new): "your free job is still available" after a decline or expiry | F-14, F-15, F-16 | R-3, D-8 (PM-proposed), new M-32 | **Decided: D-16**; M-32 in the PRD |
| C-4 | **Accepting an expired estimate:** allow Mark accepted on an expired version, with a warning, or require Extend first | F-15 | R-20, M-21 | **Decided: D-18**; by voice too, D-51 |
| C-5 | **Offline scope:** add decline, customer add/edit and flag-clearing to R-44's offline list; add an escalation message for "saved on this phone, not synced yet" | F-14, F-17, F-19 | R-44, §9.3e | **Applied:** R-44 offline list; M-35 |
| C-6 | **Expiry on Home:** add "estimates expiring within 3 days" and "expired, no answer" to R-38 Needs action [H] | F-15 | R-38 | **Applied:** R-38 Needs action [H] |
| C-7 | **Customers:** duplicate check on save (new **M-33**); delete only without issued documents, with a destructive confirmation; audit customer edits; "New estimate for this customer" | F-17; Q-2 | R-6, R-48, R-66 | **Applied:** R-6, M-33; no merge (D-21) |
| C-8 | **iPad two columns for Customers** (list + detail), beyond R-63's named three | F-17 | R-63 | Still a proposal [H]; R-63 names Jobs, Invoices and the editor only |
| C-9 | **Notifications:** a new requirement covering permission asked in context (after the first shared invoice, not in onboarding), pre-permission **M-34** (new), the notification types, lock-screen privacy (no customer name), a My Biz → Notifications row, and the R-50 event | F-18; Q-16 | New R-67 [H], R-50, R-66 | **Applied:** R-67, M-34 (D-20, D-33) |
| C-10 | **"Check this":** a new message **M-31** for the low-confidence line; decide whether unchecked lines **block Issue** (proposed) or warn; add to G-03 | F-19; Q-14 | §9.3 failure behaviour, §9.3e, G-03 | **Decided: D-17**; M-31 |
| C-11 | **Decline reasons** (optional list) and **Undo decline** | F-14 | R-20, R-50 | **Decided: D-19** |
| C-12 | **Pro lapsed paywall variant** ("Renew Pro to issue"); the AI cap after lapse | F-20.2 | R-4, R-5, R-47 | **Decided: D-22**; paywall variant in R-5 |
| C-13 | **Help content:** R-62's written steps need the new sections above (decline, extend, revise, customers, notifications, check this, unassigned costs) | All | R-62 | **Applied:** R-62's written steps |
| C-14 | **Jobs filter for declined and expired jobs:** they show under All only; consider a "Not won" filter [H] | F-14, F-15 | R-35 | **Superseded by C-23 and D-57** (Not won) |
| C-15 | **[Applied in PRD v6]** **"Sent" → "Shared"** (2026-11-29): R-35 still lists "sent" as a job status; D-36 removes sent, delivered and opened states. Use "shared" | D-36; DD-27 | R-35 | **Applied (v6).** Design Q-41 closed |
| C-16 | **[Closed: PRD v6 R-67 carries D-33]** **R-67 lock-screen text:** R-67 still says the lock screen shows the amount and invoice number. D-33 makes "Payment received" the default, with details after unlock; record version B as held for Legal | D-33; F-18; DD-20 | R-67 | **Closed (v6)** |
| C-17 | **[Applied in PRD v6]** **Refunds offline and in the message set:** add the hand-recorded refund to R-44's offline list; give the refund G-07 sheet ("no money moves") an M-22 variant | D-35; F-21 | R-44, R-31, M-22 | **Applied (v6)** |
| C-18 | **[Closed: PRD v6 R-47 carries D-34; indicator placement is DD-21]** **Split M-20 into its two variants:** free cap reached (with the Pro path) and Pro fair use reached (no upsell, a reset date); add the drafts-left indicator and its rules to R-47 | D-34; F-22 | R-47, M-20 | **Closed (v6)** |
| C-20 | **A refund on a part-paid invoice** (Q-36): adopt DD-32 into R-30: Partly refunded takes precedence over Part-paid; the part never paid stays as the balance due and stays in Owed (now Invoices → Unpaid, D-44); the refund adds nothing to Owed | DD-32; user chose the proposed answer for design (2026-11-29) | R-30, R-33, §9.2b invoice states | **Confirmed: D-43** (2026-12-10); R-30, R-33 |
| C-21 | **Refunded is final** (Q-37): adopt DD-31 into R-25: a fully Refunded invoice can't be voided; Partly refunded follows R-25's existing rule (confirmed payments block void) | DD-31 | R-25, §9.2b | **Confirmed: D-43** (2026-12-10); R-25 |
| C-22 | **Lapsed Pro and the free drafts** (Q-40): drafts made on Pro don't count toward the free 10 (*3 since log row 42*) (R-47) | DD-33 | R-47, R-5, D-22 | **Confirmed: D-43** (2026-12-10); R-47 |
| C-23 | **Jobs filters:** add a **Paid** chip to R-35's Open and All, and confirm the proposed "Not won" [H]. With Open as the default, a paid job leaves the default view; the empty state points to All (Q-42) | DD-34 | R-35, R-65 | **Confirmed: D-41, ordered by D-57** (2026-12-10); R-35. Filter label and tag wording are ux-lead's (Q-44; `ux-copy.md` §2a.5) |
| C-24 | **Receipt photos on account deletion** (Q-48): R-51 and D-30 name invoices, payments and audit records as kept 7 years; say whether receipt photos on costs are kept or deleted. Design assumes deleted [H] | DD-40; to Legal | R-51, D-30 | **Open, with Legal** (PRD §15). R-51 says deleted [H] |
| C-19 | **[Open: PRD §15]** **Refund edge cases:** a refund on a part-paid invoice, and void after a refund (PRD §15) | D-35; F-21 | R-30, R-25 | **Closed: D-43, D-41** |

## 10. New open questions

These are added to design doc §11 as Q-26 to Q-32 (and, on 2026-11-29, Q-33 to Q-41).

- **Q-26** Version numbering (C-1).
- **Q-27** Accepting an expired estimate (C-4).
- **Q-28** Do unchecked "check this" lines block Issue (C-10)?
- **Q-29** Merging duplicate customers — later, or never?
- **Q-30** When to ask for notification permission, and is the lock screen allowed to show amounts (C-9; Legal on privacy)?
- **Q-31** Undo decline — allowed, and until when (C-11)?
- **Q-32** The free job and revisions (C-3; D-8 confirmed 2026-11-28).

Added 2026-11-29 (design doc §11 Q-33 to Q-41):
- **Q-33** Name conflict with "Keel Mobile"; clearance pending a trademark attorney (DD-29).
- **Q-34** What counts as one AI draft (F-22)?
- **Q-35** Pro fair-use reset date and behaviour (F-22).
- **Q-36** A refund on a part-paid invoice (F-21, C-19).
- **Q-37** Voiding after a refund (F-21, C-19).
- **Q-38** Processing fees on a refunded payment (F-21).
- **Q-39** Details after unlock on the lock screen (F-18).
- **Q-40** Lapsed Pro and the free drafts (F-20.2, F-22).
- **Q-41** "Sent" vs "Shared" in the PRD (C-15).

Added 2026-12-10 (design doc §11 Q-80 to Q-88; PRD v8.4). **Not decided here;** each carries `ux-lead`'s
recommendation in the design doc, marked as a recommendation only:
- **Q-80** "Add to which line?": offer a new line too, and what to show on a draft with no lines (PRD §15; OQ-43 in the story set) — PM + `ux-lead`. **Closed 2026-12-11** (log row 20): "A new line" last; "Note to the customer" and "A new line" on an empty draft (F-25).
- **Q-81** D-65's [H]: a number typed straight into a line or the note, without M-40, is left out of AI requests quietly — PM. **Closed 2026-12-11** (log row 21): confirmed as written.
- **Q-82** A later AI change and a hand-typed field it couldn't see (PRD §15) — eng lead.
- **Q-83** Which Invoices filter holds draft invoices; does a void invoice also show under Paid (PRD §15) — PM + design. **Closed 2026-12-11** (log row 22): both under All only.
- **Q-84** The costs card: where it sits, its effect on Home's item, and whether skipping the free job's M-30 counts as a dismissal (PRD §15) — PM + design. **Narrowed 2026-12-11** (log row 23): on the job and on Home; either dismissal clears both and Home's item for that job (not ux-lead's recommendation, job only). **Closed 2026-12-11** (log rows 28 and 29): skipping the free first job's M-30 doesn't count toward the 3 dismissals; only dismissals on paid jobs count [H]. One tap is one dismissal, wherever it happens: a dismissal on Home clears the card in both places and counts once.
- **Q-85** Ask AI and the "?" help: replace or sit beside (PRD §15) — PM + design. **Closed 2026-12-11** (log row 24): Ask AI replaces the "?" on each screen; in PRD R-62 since v8.6, D-69. My Biz → Help stays (log row 27).
- **Q-86** When a note is suggested (PRD §15) — `ux-lead`, proposed in DD-63, confirmed by Phase 0.
- **Q-87** M-38's release wording (PRD §15, OQ-25) — Legal.
- **Q-88** How a single customer match is confirmed on screen (R-11) — `ux-lead`, proposed in DD-64.

Added 2026-12-11 (design doc §11; consequences of log row 24, Ask AI in place of the "?"). **Not decided or designed
here;** each carries a recommendation in the design doc, marked as one:
- **Q-89** What Ask AI shows offline, now that the "?" whose written steps worked offline is gone (F-24) — PM + `ux-lead`. **Narrowed 2026-12-11** (log row 27): My Biz → Help opens the written steps offline, so help is always reachable. Still open: what a tap on Ask AI itself shows with no connection.
- **Q-90** Whether Ask AI opens with the current screen's how-to steps (F-24) — PM + `ux-lead`.
- **Q-91** How less confident users (D-10) find help without a "?" (F-11) — PM + `ux-lead`. **Narrowed 2026-12-11** (log row 27): My Biz → Help (written steps, no AI) is their way in, with the walkthrough and the How-to card. Still open: whether they find it, and whether first-run tips point to it or to Ask AI; the Phase 0 test decides.

Added 2026-12-11 (design doc §11 Q-92 to Q-98; Free plan tightened, log rows 42 to 45). **Not decided here;** each
carries a recommendation in the design doc, marked as one:
- **Q-92** Which draft is the free job when the 3 AI drafts run out before anything is issued (F-27) — PM.
- **Q-93** Editing or deleting drafts other than the free job in view-only Free (F-27) — PM.
- **Q-94** Whether Ask AI's questions stay on Free in view-only (F-24, F-27) — PM.
- **Q-95** Sharing again what the finished free job issued (F-27) — PM.
- **Q-96** Pro's price, shown nowhere: [Price TBD — PM]; conflicts with PRD R-5 and D-26 — PM, product-lead.
- **Q-97** This test build's free-job rule (first saved draft; a second New opens the upgrade), stricter than R-3 and row 44 — PM.
- **Q-98** Whether lapsed Pro is view only like Free (F-20.2, F-27) — PM.

Added 2026-12-11 (design doc §11 Q-99 to Q-103; PRD v9.2, D-82, OQ-51). **Not decided here;** Q-100 lists two design
options without choosing:
- **Q-99** Does "room" need a size qualifier (OQ-51 (1); DD-72 shows no size field until decided) — PM.
- **Q-100** Does a room type said ("bedroom") match a per-room saved item named otherwise, or need its own (OQ-51 (2); F-28 options A and B) — PM + `ux-lead`.
- **Q-101** A measurements-to-area helper, or quantities only as an area or count (OQ-51 (3); F-28 asks until decided) — PM + eng lead.
- **Q-102** Every approximation marked Check this, or only below a confidence threshold (OQ-51 (4)) — PM + eng lead. **Closed 2026-12-11 by D-86** (PRD v9.5): every one is marked, no threshold.
- **Q-103** Whether the unit question's answers (Say how many rooms · Set a rate per sq ft · Skip) are the right set (F-28; DD-73) — `ux-lead`, Phase 0.

Added 2026-12-11 (design doc §11 Q-105, Q-106; PM: every way back in the action bar). **Not decided here:**
- **Q-105** Whether the chat screens (Ask AI, Change this draft, typed capture) should follow the action-bar rule, or keep their top-left control — PM + design team.
- **Q-106** The action bar covering the right edge of list rows at a tab's top level in sample records — design team check.

Added 2026-12-11 (design doc §11 Q-108 to Q-110; four PM decisions, commit 82f221f). Q-104 and Q-105 closed (DD-82,
DD-83); Q-99 to Q-101 answered for this build (DD-84, DD-85). **Not decided here:**
- **Q-108** The chat bar and its gutter at large text sizes (DD-83) — design team.
- **Q-109** Change this draft's Done as `xmark` rather than `checkmark` (DD-83) — PM + design team.
- **Q-110** Conflict: PRD D-82 and S-90 AC 5 say measurements are never multiplied; the PM chose to multiply and mark Check this (DD-85), and "Flat per room, any room" answers OQ-51 (1), (2) (DD-84) — PM; product-lead for the PRD.

Added 2026-12-11 (design doc §11 Q-111, Q-112; Ask AI in the action bar, DD-86). **Q-110 closed** by D-87 (PRD v9.6):
measurements are multiplied and marked Check this, and any room counts; the "Conflicts with PRD" notes in §7 and §8h
are resolved. Q-99 to Q-101 fully answered. **Not decided here:**
- **Q-111** One "Ask AI" label and icon for two jobs on different screens: the tabs' question chat and the draft editor's change-this-draft. They never share a screen, so it's a consistency question, not an accessibility one (DD-86) — PM + design team.
- **Q-112** Whether a 52 pt target is enough with the phone mounted in a car (DD-86) — design team.
- **Q-106** (widened) The bar now always shows on the real app's tabs and covers more of Home, beside "Try with sample records" — design team.

Added 2026-12-11 (design doc §11 Q-118 to Q-122; issue and share built, DD-88, commit 638f531). **Not decided here:**
- **Q-118** Customer confirmation (D-58) treated as the typed customer name in this build — PM.
- **Q-119** A complete business profile required to issue — PM.
- **Q-120** "Did you send it?" after PDF to another app — ux-lead + design team.
- **Q-121** The free job stays the free job once issued, with "Free job" beside the issued tag — PM.
- **Q-122** Fixed copy in place of M-06's revise line until Revise exists — ux-lead.

Added 2026-12-11 (design doc §11 Q-123 to Q-136; accept / decline, expiry and revise built, DD-89, commit 2350794; F-3, F-14 to F-16). **Not decided here:**
- **Q-123** The "Record their answer" chooser copy — ux-lead + design team.
- **Q-124** The Accepted card copy — ux-lead.
- **Q-125** The date stepper as the date control — Design team.
- **Q-126** The undo confirmations' wording — ux-lead.
- **Q-127** The "Version N (draft) is open" card — Design team.
- **Q-128** The "unlocks Convert" line is left out — ux-lead.
- **Q-129** An expired estimate's status reads "Expired" with no date — ux-lead.
- **Q-130** No R-48 audit trail for answers, undos, extends and revisions — Eng lead.
- **Q-131** Lines are matched by description between versions — Design team + eng lead.
- **Q-132** Cancel on the extend confirmation discards the version draft — ux-lead.
- **Q-133** M-32 isn't built for the free job — PM.
- **Q-134** Accept by voice (P-04) isn't built — PM.
- **Q-135** The superseded row doesn't say a version was accepted — ux-lead.
- **Q-136** Home lists issued estimates under "Estimate drafts" — PM + design team.

Added 2026-12-11 (design doc §11 Q-137 to Q-149; invoices built, DD-90, commit cd5205a; F-3, F-5). **Not decided here:**
- **Q-137** Void and reissue isn't built, but M-06's invoice confirmation promises it — PM.
- **Q-138** Pricing an unpriced line means typing a price — ux-lead.
- **Q-139** Revise is blocked once any invoice exists, draft or issued — PM.
- **Q-140** Undoing the acceptance deletes the invoice draft — PM.
- **Q-141** The invoice draft delete copy — ux-lead.
- **Q-142** The invoice share message copy — ux-lead.
- **Q-143** "Bill to" on the invoice document — ux-lead.
- **Q-144** The due-days control — Design team.
- **Q-145** The Paid filter stays empty until payments exist — PM + design team.
- **Q-146** The Home row and its "E-0001 v2 · Accepted" tag once invoiced — ux-lead + eng.
- **Q-147** Ask AI's job records still pass `invoice: null` — Eng lead.
- **Q-148** Changes against the estimate are matched by line description — Design team + eng lead.
- **Q-149** The job-header copy for Invoice draft, Invoiced and Invoice shared — ux-lead.

Added 2026-12-11 (design doc §11 Q-150 to Q-157; iPad two columns built, DD-91, commit b23f517; F-13). **Not decided here:**
- **Q-150** Is 700 pt the right regular-width threshold? — Design team.
- **Q-151** Is a list column of 38%, 320 to 420 pt, the right width? — Design team.
- **Q-152** An item opened from Home switches to the Jobs tab with the list beside it — PM + design team.
- **Q-153** Should the invoice draft editor get a live preview? — Design team.
- **Q-154** No Customers list is built — PM.
- **Q-155** Share-sheet popover anchoring on iPad hasn't been verified — Eng lead.
- **Q-156** Keyboard shortcuts and pointer support (R-64) aren't built — PM + eng lead.
- **Q-157** First-run tips re-anchoring at regular width hasn't been verified — Design team + eng.
- **New, 2026-12-12 (welcome-to-Pro slideshow, design doc DD-92; R-79, D-94, S-111):**
  - **Q-158** ~~OQ-57 (1): M-56 while no channel is live, left out or "what's coming"~~ **Closed 2026-12-12: the PM, "Say Coming later"**; variant (b) chosen, (a) not chosen.
  - **Q-159** OQ-57 (2): which slides, how many, what order — PM + ux-lead.
  - **Q-160** OQ-57 (4): shown once, or reopenable from My Biz → Plan — PM + ux-lead.
  - **Q-161** OQ-57 (5): renewal, restore on a new device, re-subscribing after a lapse — PM.
  - **Q-162** ~~Where M-54's "Try it on an estimate" goes~~ **Closed 2026-12-15: replaced by "Show me" → the latest estimate, or New.**
  - **Q-163** Whether M-53 names the fair-use limit — PM.
  - **Q-164** Channel names in M-56's live version, matching the opt-in — PM.
  - **Q-165** ~~Whether an unclosed card retires by itself~~ **Closed 2026-12-15: it never does; seen = ~~Close or Done~~ the X only (DD-105).**
  - **Q-166** The closed state kept with the account — Eng lead.
  - **Q-167** ~~PM to confirm no auto-advance~~ **Closed 2026-12-12: the PM, "Auto-advance"**; DD-92 revised. The briefing-slide half of the question stays open (Q-158).
  - **Q-168** Auto-advance timing ~~and the stop-for-good rule~~, tested in Phase 0 — Research. *2026-12-15: now 10 seconds a slide, looping (DD-105).*
- **New, 2026-12-16 (slideshow redesign, design doc DD-105; PRD D-111; findings in `accessibility-review.md` §2.7):**
  - **Q-203** ~~A single-tap way to change slide~~ **Closed 2026-12-16: the PM, "Add the tap"**; tap the right or left half of the picture.
  - **Q-204** Whether it stops for Switch Control, Voice Control and keyboard users (PRD D-111, OQ-57 (7)) — PM, eng lead.
  - **Q-205** Whether 10 seconds, with a held finger for longer, is enough — PM, Research.
  - **Q-206** Whether it still moves on by itself with Reduce Motion — PM.
  - **Q-207** Whether the placeholder illustrations stay — PM, Design System team.
