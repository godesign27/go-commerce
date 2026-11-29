---
type: design
product: go-commerce-bizly
feature: bizly
aliases: [Bizly MVP 1, Bizly V1, bizly-mvp-1]
status: draft
author: ux-lead (ux-design)
created: 2026-11-28
updated: 2026-11-28
source:
  - bizly/docs/prd/bizly-mvp-1.md (v3; R-3, R-5, R-6, R-17, R-20, R-21, R-29 to R-31, R-35 to R-38, R-44, R-51, R-61 to R-66; §9.1; §9.3)
  - bizly/docs/design/bizly-mvp-1/ux-bizly-design.md (§8 F-0 to F-13; §11 Q-2, Q-14, Q-15, Q-16)
  - bizly/docs/jtbd/bizly-jtbd.md (JS-3 to JS-6; DO-2, DO-10, DO-11, DO-12, DO-19, DO-24)
published: []
---

# UX flows: Bizly MVP 1 — the flows not yet designed

**Product:** Bizly (GO Commerce) · **Release:** V1 (MVP 1) · **Status:** Draft · **Design system:** GO Mobile
(gaps named, none invented)

This doc designs the **P0 flows that the prototype and design doc §8 left undesigned**. Every element not
stated in PRD v3 is tagged **[H]**. Where a flow needs a new requirement or message ID, the change is listed
in **§9 PRD changes needed**. Message IDs proposed here (**M-31 to M-35**) are **PRD gaps**: proposals for
`product-lead`, not part of the PRD.

**Conventions used in every flow:**
- **Gates (G-n):** confirmation steps from PRD §9.3d. Messages (M-n): PRD §9.3e. Copy is draft and `ux-lead`'s; stories cite IDs.
- **iPad (R-63):** at regular width, two columns where the PRD names them (Jobs, Owed, the editor). Gates and sheets are form sheets; the share sheet is a popover. Compact width uses the phone layout.
- **First-run tips (R-61) and "?" help (R-62):** tips appear only on the screens R-61 lists, never on gates. "?" help opens that screen's written steps. **R-62 requires the written steps to be updated whenever a flow changes**, so each flow lists the steps it adds.
- **Accessibility (R-52):** VoiceOver labels; status announced; 44 × 44 pt targets; status never shown by colour alone (DD-09).

## 1. Already designed (index only — not redone here)

| Flow | Where | Prototype states |
|---|---|---|
| F-0 Onboarding · F-1 Quote it · F-2 Send it · F-3 The yes → invoice (accept, convert, void) · F-4 Get paid · F-5 Who owes me · F-6 Job profit · F-7 First job → Pro · F-8 Home · F-10 My Biz · F-11 Learn Bizly · F-12 Find a job · F-13 iPad | Design doc §8; prototype "Key task flows" view (11 flows) | 53 states in the prototype's state menu |

The new flows below are **F-14 to F-20**.

| ID | Flow | Settles | Priority |
|---|---|---|---|
| F-14 | Estimate declined | Q-15 (R-20, D-8) | P0 |
| F-15 | Estimate expired | Q-15 (R-20, D-8) | P0 |
| F-16 | Revise an estimate (new version supersedes the old) | Q-15 (R-21, flow 3a) | P0 |
| F-17 | Customers: list, detail, add, edit, archive, duplicates, search | Q-2 (R-6, R-66 [H]) | P0 |
| F-18 | Notification permission and payment notifications | Q-16 (flow 4, R-29, R-30) | P0 [H] |
| F-19 | "Check this" low-confidence line | Q-14 (§9.3 failure behaviour, P-01 slots) | P0 |
| F-20 | Other P0 gaps: an unassigned cost (R-36), Pro lapsed (R-5), privacy and data (R-51) | Not yet raised; found in this pass | P0 |

---

## 2. F-14 Estimate declined

**Traces to:** R-20, R-3, D-8 **[depends on D-8]**, R-35, R-38, R-48, G-07, M-21 · JS-3, JS-4 · DO-10

**Who records it, and how.** The **operator** records a decline. The client tells them by phone or text; Bizly
has no client-side decline in V1 (online acceptance is R-42, P1). **The client sees nothing new**: they still
have the PDF they were sent, and Bizly never contacts them.

**Steps**
1. Job detail, estimate **Sent** (or Issued, not shared) → **Mark declined** (a secondary action beside Mark accepted).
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
- Jobs shows the status **Declined** (R-35). Declined jobs appear under **All** only, not **Open** [H].
- Home "Needs action" (R-38) never lists declined jobs.

**iPad.** Job detail in the right column. The G-07 sheet is a form sheet.

**Tips and help.**
- No new tip (R-61 lists no tip for this screen).
- "?" on job detail gains steps: *"If the customer says no, tap Mark declined. Only your records change. You can revise it and send a new version."*

---

## 3. F-15 Estimate expired

**Traces to:** R-20, R-2, R-3, D-8 **[depends on D-8]**, R-35, R-38, R-17 · JS-3 · DO-10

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
   - Proposed [H]: **Mark accepted** stays available on an expired estimate, with a warning: "This estimate expired on Dec 28. Recording a yes means you'll honour its price." It records against that exact version.
   - This is PRD change C-4. The alternative — extend first, then accept — adds a send the client doesn't need.
5. **The free job (R-3, D-8):** if the free job's estimate expires without being converted, the same **M-32** shows, and the same "revising keeps it" rule [H] applies.

**Screen states**

| State | What shows |
|---|---|
| Offline | Expiry is computed on the phone, so the status shows offline. Extend needs a connection to issue (M-25) |
| Error | Extend failing to issue → M-25 (offline) or the standard issue error. The draft is kept |
| Partial data | An estimate with no expiry can't exist: the expiry slot is required and defaults from the profile (§9.3c) |
| Entitlement | Extending is an issue, so after the free job and without Pro it hits the paywall (R-4b, R-5). Viewing never does |

**Lists and Home**
- Jobs shows **Expired** (R-35), under **All**, not **Open** [H].
- R-38's "awaiting an answer for more than 7 days" item stays as specified. After expiry it changes to "Expired — extend or revise?" [H].

**iPad.** Same; the extend draft opens in the editor + preview columns.

**Tips and help.** "?" (job detail) gains: *"An estimate stops being valid after its date. To keep the price open, tap Extend; it sends a new version with a new date."*

---

## 4. F-16 Revise an estimate (new version, old one superseded)

**Traces to:** R-21, R-17, R-18, R-19, R-20, R-3, R-48, G-04, G-05, M-06, M-08, M-09, M-13, M-18, M-25 · flow 3a · JS-3, JS-4 · DO-10, DO-11, DO-24

**Steps**
1. **Entry:** job detail, from an issued estimate that is Sent, Issued not shared, Declined, Expired, or Accepted-not-invoiced → **Revise**. From F-15, "Extend" enters at step 2 with only the date changed.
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
- **Numbering — open question (PRD change C-1):** does a version keep the same number with a version suffix (E-0001 v2), or take a new number (E-0002)?
  - R-17 says issued versions get "a unique tenant-scoped number"; R-21 says the old version keeps "its number".
  - Proposed [H]: **the same number with a version suffix**, so the client sees one estimate changing, and the gap-safe sequence counts estimates, not versions.
- **What the client sees:** only what the operator shares. Bizly can't recall version 1, because sharing isn't reversible (§9.3d), and the G-04 sheet says so.

**Screen states**

| State | What shows |
|---|---|
| Loading | Copying lines into the new draft (instant; no progress needed) |
| Offline | The draft can be edited offline (R-44). Issue and Share need a connection (M-25) |
| Error | Issue fails → the draft is kept, nothing numbered (standard issue error). Share cancelled → M-13 "skipped" |
| Partial data | Unpriced or "check this" lines block Issue, the same as F-1 (G-03, F-19) |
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

**Traces to:** R-6, R-66 [H, PRD §15], R-11, R-19, R-33, R-35, R-44, R-48, R-63 · P-02, G-02, M-02, M-03 · JS-5 · DO-2, DO-19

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
  - Tapping the phone or email opens the phone's own call, text or mail app [H]. That's the user's own action, not a Bizly send.
- **Jobs** for this customer: each row shows status and amount; tapping opens job detail.
- **Documents:** estimate and invoice numbers.
- **Owed:** the balance across open invoices (matches Money → Owed, R-33).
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
  - **Merging duplicates is out of V1** [H]: it touches issued snapshots and audit. It's a later question (§10).
- **Edits:**
  - apply to **drafts and future documents only**;
  - issued estimates and invoices keep the details they were sent with (R-6 snapshot). The save confirmation says so in plain words;
  - each edit is audited [H] (R-48 lists settings changes, but not customer records: PRD change C-7).

### 5.4 Archive (and delete)
- **Archive is always available** (R-6).
  - Archived customers leave the list and the pickers, but stay on their jobs and documents.
  - **Restore** brings them back.
- **Archiving a customer who still owes money** [H]: a warning — "Pat still owes $668.88. The invoice stays open and shows in Owed." Then Archive · Cancel. It isn't blocked.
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

**iPad.** Customers list + detail in two columns [H]. R-63 names only Jobs, Owed and the editor (PRD change C-8);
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
   - "Want a notification when Pat pays? Bizly tells you when a payment comes in or fails. Nothing else."
   - **Turn on notifications** · **Not now**.
2. **Turn on** → the iOS permission prompt (System UI, not Bizly).
   - **Allowed:** done.
   - **Don't Allow:** the in-app result says "Notifications are off. You'll still see payments on Home and on the job. Turn them on in My Biz → Notifications." My Biz has no Notifications row in R-66's list (PRD change C-9).
3. **Not now:** asked again **once**, after the next invoice with a pay link. After that, only from My Biz → Notifications [H].
4. **Notifications sent:**
   - **payment confirmed** (M-15);
   - **payment failed or refunded** (M-16);
   - **free job paid** — deep-links to the paid job, where **M-30** asks for costs.
   - No marketing, no reminders (R-34 reminders are one-off and in-app, P1).
5. **Lock-screen privacy** [H]:
   - the notification shows the amount and invoice number, not the customer's name — "A payment came in: $1,168.88 (INV-0001)". The customer is a third party (PRD §10);
   - the full detail opens in the app;
   - it respects iOS preview settings.

**Screen states**

| State | What shows |
|---|---|
| Permission denied | In-app only; the My Biz row shows "Off — turn on in iOS Settings", with a link to Settings |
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
- **Voice change (R-16, P1):** a line changed by voice shows the highlighted-edit pattern with Undo. Not "check this".
- **Unpriced and uncertain:** both tags show. Set rate and Looks right are separate actions.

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
  *"A line marked Check this is one Bizly wasn't sure it heard right. Tap Looks right or fix it before you send."*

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
4. **AI drafting** follows the free account's cap (R-47) [H].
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
4. **The AI and voice notice** (R-51) can be re-read here.

**Screen states**
- **Offline:** export and delete need a connection.
- **Pending:** deletion in progress [H — eng].

**Copy and retention:** wording to Legal (PRD §10, Q-22).

---

## 9. PRD changes needed

Proposals for `product-lead`. The PRD isn't edited here. Each is [H] until the PM decides.

| # | Change | Why | Affects |
|---|---|---|---|
| C-1 | **Version numbering:** a revised estimate keeps its number with a version suffix (E-0001 v2), or gets a new number? R-17 ("unique number" per issued version) and R-21 ("keeps … its number") read both ways | F-16 | R-17, R-21, R-18 (PDF header) |
| C-2 | **Re-acceptance after revision:** when an accepted version is revised and the new version issued, acceptance doesn't carry over. Extend **M-06**'s intent to say so | F-16; DO-10 | R-20, R-21, M-06 |
| C-3 | **The free job and revisions:** revising the free job's estimate keeps it the free job. The D-8 replacement applies only when the next issued estimate belongs to a different job. Add **M-32** (new): "your free job is still available" after a decline or expiry | F-14, F-15, F-16 | R-3, D-8 (PM-proposed), new M-32 |
| C-4 | **Accepting an expired estimate:** allow Mark accepted on an expired version, with a warning, or require Extend first | F-15 | R-20, M-21 |
| C-5 | **Offline scope:** add decline, customer add/edit and flag-clearing to R-44's offline list; add an escalation message for "saved on this phone, not synced yet" | F-14, F-17, F-19 | R-44, §9.3e |
| C-6 | **Expiry on Home:** add "estimates expiring within 3 days" and "expired, no answer" to R-38 Needs action [H] | F-15 | R-38 |
| C-7 | **Customers:** duplicate check on save (new **M-33**); delete only without issued documents, with a destructive confirmation; audit customer edits; "New estimate for this customer" | F-17; Q-2 | R-6, R-48, R-66 |
| C-8 | **iPad two columns for Customers** (list + detail), beyond R-63's named three | F-17 | R-63 |
| C-9 | **Notifications:** a new requirement covering permission asked in context (after the first shared invoice, not in onboarding), pre-permission **M-34** (new), the notification types, lock-screen privacy (no customer name), a My Biz → Notifications row, and the R-50 event | F-18; Q-16 | New R-67 [H], R-50, R-66 |
| C-10 | **"Check this":** a new message **M-31** for the low-confidence line; decide whether unchecked lines **block Issue** (proposed) or warn; add to G-03 | F-19; Q-14 | §9.3 failure behaviour, §9.3e, G-03 |
| C-11 | **Decline reasons** (optional list) and **Undo decline** | F-14 | R-20, R-50 |
| C-12 | **Pro lapsed paywall variant** ("Renew Pro to issue"); the AI cap after lapse | F-20.2 | R-4, R-5, R-47 |
| C-13 | **Help content:** R-62's written steps need the new sections above (decline, extend, revise, customers, notifications, check this, unassigned costs) | All | R-62 |
| C-14 | **Jobs filter for declined and expired jobs:** they show under All only; consider a "Not won" filter [H] | F-14, F-15 | R-35 |

## 10. New open questions

These are added to design doc §11 as Q-26 to Q-32.

- **Q-26** Version numbering (C-1).
- **Q-27** Accepting an expired estimate (C-4).
- **Q-28** Do unchecked "check this" lines block Issue (C-10)?
- **Q-29** Merging duplicate customers — later, or never?
- **Q-30** When to ask for notification permission, and is the lock screen allowed to show amounts (C-9; Legal on privacy)?
- **Q-31** Undo decline — allowed, and until when (C-11)?
- **Q-32** The free job and revisions (C-3, depends on D-8).
