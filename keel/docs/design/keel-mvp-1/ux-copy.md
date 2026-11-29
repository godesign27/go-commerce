---
type: design
product: go-commerce-keel
feature: keel
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft
author: ux-lead (ux-copy)
created: 2026-11-29
updated: 2026-11-29
source:
  - keel/docs/prd/keel-mvp-1.md v6 (§9.3e M-01 to M-35 intents; §9.3d gates; R-19, R-30, R-31, R-47, R-61, R-62, R-67; D-33 to D-37)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (DD-08, DD-20 to DD-29; §8.1 status inventory)
  - keel/docs/design/keel-mvp-1/ux-flows.md (F-14 to F-22)
  - zaidyn-pm-os shared/design-context/voice-and-tone.md (§1 to §3 for all copy; §8 errors; §11 checklist)
published: []
---

# UX copy: Keel MVP 1

**Product:** Keel (GO Commerce) · **Release:** V1 (MVP 1) · **Status:** Draft · **Prototype:** [`detailed-prototype.html`](detailed-prototype.html)

This is the copy deck for every message in PRD §9.3e (M-01 to M-35) and every state the flows define. The
PRD sets each message's **intent**; this deck sets the **words**. Stories cite the **M-ID**, never the
sentence, so the words can change here without touching a story.

Every line is **draft copy [H]** until the Phase 0 prototype sessions. The prototype shows the same text and
tags each message with its ID (`M-nn · draft copy`). Where the two disagree, this deck wins, and the
prototype is fixed.

**The app name.** "Keel" is a working name (DD-29, Q-33). In code, the name is one constant (`APP_NAME`).
Wherever this deck writes "Keel", the build writes that constant. The research build says "QuoteBook" (D-R2).

## 1. Rules for every line

Jess isn't confident with technology (D-10). So:

1. **Plain words first.** Say what happens in everyday words. Use the product term only after it's
   explained once (R-61), and always the same term after that.
2. **Say who did it.** Keel names itself only to separate what Keel did from what someone else did:
   "Keel doesn't send money back", "Stripe refunded $200.00" (identity guideline row 19). Never "I".
3. **Outcome first.** Lead with what happened or what to do, then the detail.
4. **Errors say four things** (voice guide §8): what happened; what didn't happen; whether anything
   changed; what to do next.
5. **Confirmations match the commit boundary** (PRD §9.3d). Issue, Void and deleting something are
   permanent and say so. Recording a payment, a refund, a yes or a no isn't permanent, and says so.
6. **Never imply what Keel can't know.** "Shared", never "Sent", "Delivered" or "Opened" (D-36, DD-27).
   "Payments recorded in Keel, not your bank balance" (R-33).
7. **Money comes from the money engine** and always shows its basis (R-13, D-29). Copy never states a
   figure the engine didn't produce.
8. **Status is a word,** never only a colour (DD-09). A loss is written out: "This job lost $246.60".
9. **No customer name on the lock screen** (D-33). No app name inside a notification (identity row 11).
10. **VoiceOver says what the screen says.** Each control's accessible name starts with its visible
    label (WCAG 2.5.3). Status changes are announced with the same words that appear.

### 1.1 Plain-language terms (R-61, DD-08)

Each term is explained in a few words the first time it appears: in a tip, or, on a gate, in the gate's
own message.

| Term on screen | Plain explanation used the first time | Where it's explained |
|---|---|---|
| Issue | "Issuing makes it final and gives it a number. It doesn't send it." | Review tip; M-06 |
| Share | "Share sends it from your own phone: by text, email or another app." | Invoice tip; share screen |
| Shared | "You sent it from your phone. Keel can't tell whether your customer opened it." | "?" help on the job |
| Pay link | "A web link your customer taps to pay you by card." | M-07; invoice tip |
| Processing fee | "What the card company keeps." | M-07; profit card |
| Void | "Voiding cancels the invoice but keeps it on record." | M-23 |
| Markup | "What you add on top of your cost." Markup = profit ÷ cost, never margin (R-13) | Saved rates |
| Net received | "What you were paid, minus anything you gave back." | Refund rows; profit card |
| Superseded | "Replaced by a newer version. It stays on record." | M-06 (revision); Versions |
| Manual | "Recorded by you, not confirmed by the card company." | Owed tip; payment rows |
| Free job | "Your first job is free, start to finish. No card needed." | Welcome; review |

## 2. Messages M-01 to M-35

**Columns.** *Where* is the prototype state (menu → "Go to any state"). *Announce* is what VoiceOver
says when it appears (a live-region announcement); "—" means the text is read in place, with no
announcement.

### Drafting (P-01, P-02)

| ID | Where | Type · blocks? | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-01** | `capture` (listening, drafting) | progress · no | Listening: **"Listening…"** with the words appearing as you speak. Drafting: **"Drafting your estimate…"** · "Splitting labour and materials · Pricing from your saved rates only · Checking what's missing" | **Tap to stop** · **Cancel — nothing is drafted** (listening) · **Cancel — keeps what you said** (drafting) | "Listening." / "Drafting your estimate. You can cancel; what you said is kept." |
| **M-02** | `clarify` | clarification · yes | Customer, first job: **"Who's the customer?"** "Heard “Pat's living room”. You don't have any saved customers yet, so Pat will be added as a new one. Check the name and add a way to reach them." · Quantity: **"How many holes to patch in the hall?"** "Heard “a few holes”. A number is needed to price the drywall patch line. Say it or type it." · Tax: **"Tax on this job?"** "You chose to set tax per job, and none was said. Keel doesn't check tax rules." · Footer: "Keel asks rather than guesses. Cancel keeps what you said." | **Add customer** · **Continue** · **Use this rate** · **No tax on this job** · **Skip — add the customer later** / **Skip — leave it unpriced for now** / **Skip — decide before issuing** | "A few questions before the draft." |
| **M-03** | `clarifyMatch` | disambiguation · yes | **"Which Pat is this for?"** "Heard “Pat's living room”. Two saved customers match." Each row: name · address (· last job and date when there is one) | Pick one · **+ New customer named Pat** · **Skip — add the customer later** | — |
| **M-04** | `draft`, `noRates`, G-03 | validation · blocks Issue | In the draft: **"1 line has no saved rate"** "Not priced, and nothing was guessed. Set a rate (and save it for next time) or remove the line." On the line: tag **Not priced** · "No saved rate for this, so it isn't priced. Nothing was guessed." At G-03: **"1 line isn't priced"** "Haul away old blinds. Nothing was guessed. Set a rate or remove the line." | **Set rate** (with **Save for next time**, ticked) · **Remove line** | "Draft ready. 1 line not priced." |
| **M-05** | G-03 | validation · blocks Issue | **"Tax isn't set"** "Keel doesn't check tax rules. Choose a rate or “no tax”." | **Use 7.25%** · **No tax** | "Not ready to issue yet." |
| **M-11** | `aiDown` | failure · yes | **"Drafting isn't available right now"** "What you said is kept below. Nothing was drafted. Continue in the manual editor; your saved rates are there." | **Continue in the manual editor** | "Drafting isn't available right now. What you said is kept." |
| **M-12** | `voiceFail` | failure · yes | **"That didn't come through clearly"** "Part of it was caught: “…paint… hall… gallons…”. Try again somewhere quieter, or type it. Nothing was drafted." | **Try again** · **Type instead** | "That didn't come through clearly." |
| **M-18** | `draftCancelled`, `reviseDiscarded` | cancellation · no | Drafting: **"Drafting cancelled"** "What you said is kept. No draft was created, and nothing was issued or shared." · Revision: **"Version 2 discarded"** "Version 1 is still current. Nothing was issued or shared." · At a gate: toast "Cancelled. Your draft is kept as it is." | **Draft it again** · **Build by hand** | "Drafting cancelled. What you said is kept." |
| **M-19** | refusal (not prototyped; voice only) | refusal · yes | One line, then the safe alternative. "Keel doesn't look up prices. Set your own rate; it's saved for next time." · "Keel can't take card payments directly. Add a pay link to the invoice instead." · "Refunds happen in Stripe or Square. Keel shows the refund once they report it, or you can record it here." · "Keel doesn't give tax advice. Check with your accountant." · "Keel sends one thing at a time. Open Owed to share each invoice." · "Keel doesn't bill on a schedule. Issue an invoice now." | The safe alternative as a button | The same sentence |
| **M-20** | `aiCap`, `aiCapLapsed`, `aiFairUse` | failure · yes | **Free cap (DD-22):** **"Your 10 free AI drafts are used"** "Everything you've made is still here. Write this estimate in the manual editor; it does everything except the drafting. Pro includes AI drafting." · "The manual editor is always free." **Lapsed Pro:** **"Your free AI drafts are used"** "Pro has ended, so your account has the free 10 AI drafts, and they're used. Everything you've made is still here. Write this estimate in the manual editor, or renew Pro for AI drafting." **Pro fair use (DD-23):** **"AI drafting is paused until Dec 29"** "You've drafted a lot this month. Everything else works, including the manual editor." (The date comes from the server. No number and no upsell.) | **Write it in the manual editor** (always the main action) · **See Pro** / **Renew Pro for AI drafting** / **Contact support** · **Not now** | "Your free AI drafts are used. The manual editor still works." / "AI drafting is paused. The manual editor still works." |
| **M-25** | `offline` | failure · yes | **"You're offline. Your draft is saved on this phone."** "[Drafting / Issuing / Sharing / Creating a pay link] needs a connection. Keel picks up where you left off when you're back online. You can edit drafts by hand, record costs and record payments offline." | **Try again** · **Build it by hand now** / **Back to the draft** | "You're offline. Your draft is saved on this phone." |
| **M-31** | `checkThis`, `checkBlock` | validation · blocks Issue (D-17) | On the line: tag **Check this** · "Heard “a couple of coats”, set as 2 coats. Keel wasn't sure it heard this right." Draft summary: **"1 line to check · 1 line with no price"** At G-03: **"1 line to check"** "Heard “a couple of coats”, set as 2 coats. Tap Looks right, or fix the line." Never on the PDF. | **Looks right** · **Edit** · at G-03: **Go to the line to check** | — |

### Free AI drafts left (DD-21; part of R-47, no M-ID)

| Where | Copy | Rule |
|---|---|---|
| My Biz → Plan (free) | "AI drafts: 7 of 10 left · The manual editor is always free" | Always on a free account; never on Pro |
| New, under Talk and Type | "3 free AI drafts left" · "1 free AI draft left" | From 3 left. Never during the walkthrough, onboarding, a gate or the paywall |
| Draft, after the last one | "That was your last free AI draft." | Once, on the draft that used it |
| Pro | No count anywhere | D-34 |

### Issue and share (P-05)

| ID | Where | Type · blocks? | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-06** | G-04 (`review` → Issue; `reviseIssue`) | confirmation · yes | Estimate: **"Issue estimate E-0001?"** To · Total · Valid until. "Issuing makes it final: it gets a number and can't be edited after." · "This version is fixed and numbered E-0001. The number is never reused." · "To change it later, you revise it into a new version; E-0001 stays on record." · "Issuing doesn't send it. You choose who gets it next." · Disclosure **"Where the prices came from"**: "3 lines from your saved rates, 1 set by you. No price was estimated by the AI. Totals from Keel's money engine." Invoice: the same, with "To correct it later, you void it and reissue; INV-0001 stays on record." **Revision (C-2):** **"Issue version 2 of estimate E-0001?"** "It keeps the estimate's number: E-0001 v2." · "Version 1 will show as replaced (superseded). It stays on record, and Pat Henley still has the copy you shared." If v1 was accepted: **"Pat Henley accepted version 1"** "A yes applies to one exact version, so you'll record Pat Henley's answer again for version 2." | **Issue estimate** / **Issue invoice** / **Issue version 2** · **Edit** · **Cancel** | — (a sheet; focus moves to its first control) |
| **M-08** | `share`, `paylink` | success · no | **"Estimate E-0001 issued"** "Version 1 is fixed and numbered. It hasn't been shared yet." Revision: "…Version 1 now shows as superseded." Invoice: **"Invoice INV-0001 issued"** "It's fixed and numbered. It hasn't been shared yet." | **Share estimate** · **Not now** | "Estimate E-0001 issued. Not shared yet." |
| **M-09** | after the share sheet completes | success · no | Toast: "Shared via Messages at 4:12 PM. Shown as shared, not delivered." Timeline: "Shared via Messages · Nov 28, 4:12 PM" | — | The toast text |
| **M-13** | `shareCancelled`, `linkFail` | final summary · optional | Skipped: **"Issued, not shared"** "Estimate E-0001 is issued and on record. Nobody has it yet. Share it from the job any time." Summary card: Issued · Pay link · Shared. The four outcomes: **completed** "Issued INV-0001 · pay link active · shared" · **pending** "Payment pending at the provider" · **skipped** "Issued · not shared" · **failed** "Issued · pay link failed · not shared yet" | **Share now** · **Go to the job** | "Share cancelled. Issued, not shared." |

### Getting paid (G-06, G-09, payment events)

| ID | Where | Type · blocks? | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-07** | `paylink` (G-06) | confirmation · yes | **"Include a pay link for $1,168.88?"** "A pay link is a web link your customer taps to pay you by card. It's always for the full amount still owed." Amount · **Card fee (processing fee)** "about $34.20 — What the card company keeps: 2.9% + $0.30 — placeholder [H]. Taken from the payment." · **You'd receive about** $1,134.68 · "Pat Henley pays by card on the payment provider's page. Keel never sees card details." · "You can deactivate the link any time until it's paid. A payment made through it can only be refunded at the provider." | **Include pay link** · **Share without a link** · **Cancel** | — |
| **M-10** | `linkFail` | partial success · optional | **"The pay link wasn't created"** "Invoice INV-0001 is issued and valid. The payment provider isn't responding, so no link was made. Nothing was charged." | **Try the pay link again** · **Share without a link** | "The pay link wasn't created. The invoice is issued; nothing was charged." |
| **M-14** | `payment` (pending) | progress · no | **"Payment pending at the provider: $1,168.88"** "It isn't counted as cash until the provider confirms it." | — | "Payment pending at the provider. Not counted until confirmed." |
| **M-15** | `paid`; `lockNotif`, `notifExpanded` | success · no | In the app: **"Payment confirmed: $1,168.88"** "Processing fee $34.20 (reported by the provider) · Balance $0.00 · Paid". Part payment: **"Part-payment confirmed: $500.00"** "Processing fee $14.80 · Balance $668.88 · Part-paid". **Lock screen (D-33):** "Payment received". **After unlock:** "Payment received" · "$1,168.88 for INV-0001" · "Invoice paid · card fee $34.20 (reported by Stripe)". **Version B (held for Legal):** "Payment received: $1,168.88 for INV-0001". Never the customer's name | **Open job** (notification action) | "Payment confirmed: $1,168.88. Invoice paid." |
| **M-16** | `payFailed`, `refunded`, `lockFailed`, `lockRefund` | failure / status · optional | **Failed, in the app:** **"A card payment didn't go through"** "Pat Henley's card payment of $1,168.88 failed at Stripe. Nothing changed: the balance is still $1,168.88, and the pay link still works if they try again." **Refund (verified), in the app:** **"Stripe refunded $200.00"** "Invoice INV-0001 now shows Partly refunded: refunded $200.00 · net received $968.88. Nothing is owed again, and it isn't back in Owed." **Lock screen (D-33):** "A payment didn't go through" · "A refund was recorded" [H]. **After unlock:** "A payment of $1,168.88 for INV-0001 didn't go through" · "Nothing changed: $1,168.88 is still owed" / "Refund of $200.00 on INV-0001" · "Now Partly refunded · net received $968.88 · nothing is owed again". **Version B:** "A payment of $1,168.88 for INV-0001 didn't go through" · "Refund of $200.00 recorded for INV-0001". Verified events only: a refund you record yourself never notifies | **Record a payment** · **See what the job made** · **Open job** | "Stripe refunded $200.00. Invoice Partly refunded." |
| **M-17** | `linkAmbiguous` (G-09) | escalation · yes | **"Checking with the provider"** "The provider didn't confirm whether the pay link was created. Keel is checking before trying again, so no second link is made. The invoice is issued; nothing new is created until the check finishes." Checking: "Checking… this usually takes a few seconds." | **Wait for the check** · **Share without a link** · **Cancel** | "The provider didn't confirm. Keel is checking before trying again." |

### Recording things (G-07, G-08)

| ID | Where | Type · blocks? | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-21** | `accept` → G-07; `declineSheet`; `acceptExpired` | confirmation · yes | **Yes:** **"Record that Pat Henley accepted?"** Estimate E-0001 · version 1 · Total · How did they accept? (Verbal · Text · Email · Signed) · Date. "This only changes your records; Pat Henley isn't told. It unlocks Convert to invoice. You can undo it until an invoice is issued." **Expired (D-18):** adds **"This estimate expired on Dec 28, 2026"** "Recording a yes means you'll honour its price." **No (F-14):** **"Record that Pat Henley declined?"** Estimate · Total · Date · "Why did they say no? (optional)" Price · Timing · Went with someone else · No answer · Other · "This only changes your records. Pat Henley isn't told." · "You can undo this until you issue a newer version." | **Record acceptance** / **Record decline** · **Cancel** | "Acceptance recorded." / "Decline recorded." |
| **M-22** | `manualPay`; `refundSheet`, `refundOver`, `partRefunded` | confirmation · yes | **Payment:** **"Record a payment"** "Against invoice INV-0001 · Pat Henley · balance $1,168.88" · Amount · Method (Cash · Cheque · Bank transfer · Other app · Other) · Date · Note · "Labelled manual everywhere it appears and counted as cash collected. You can delete it later; the deletion is recorded." Over the balance: **"That's more than the balance"** "$1,300.00 is $131.12 over the $1,168.88 owed. Record it anyway?" **Refund (DD-26):** **"Record a refund on INV-0001?"** **"This only changes your records"** "Keel doesn't send money back. Refund Pat Henley yourself (cash, cheque, transfer), or in Stripe or Square, then record it here." · Received so far · Amount refunded · Date · Note · "The invoice will show Partly refunded. It doesn't go back to owed." · "Labelled manual everywhere it appears. You can delete it later; the deletion is recorded." · "No notification is sent for a refund you record yourself." Over net received: **"That's more than you received"** "$1,500.00 is $331.12 more than the $1,168.88 you received on this invoice. Record it anyway?" After: **"Refund recorded: $200.00 · Manual"** "Only your records changed: Keel didn't send any money. Invoice INV-0001 now shows Partly refunded." | **Record $1,168.88 payment** / **Record $1,300.00 anyway** · **Record $200.00 refund** / **Record $1,500.00 refund anyway** · **Cancel** | "Manual payment recorded: $1,168.88." / "Refund recorded: $200.00, manual." |
| **M-23** | `voidConfirm`, `voidBlocked` | confirmation · yes | **"Void invoice INV-0001?"** "Voiding cancels the invoice but keeps it on record. It can't be undone." · "INV-0001 stays on record, marked void. Its number isn't reused." · "The pay link is deactivated, so Pat Henley can't pay it." · "You can reissue the work as a new invoice." **Blocked:** **"This invoice can't be voided"** "It has a confirmed payment of $1,168.88. Refund the payment in the payment provider's dashboard first. Keel shows the refund when the provider reports it. Nothing was changed." | **Void invoice** · **Cancel** / **OK** | "Invoice voided. Its number stays on record." |
| **M-24** | P1 (R-14), not prototyped | warning · no | "You charged $50.00 an hour for this on the Miller job, Oct 2. Your saved rate is $55.00." | **Use $50.00** · **Keep $55.00** | — |

### Learning (R-61, R-62)

| ID | Where | Type | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-26** | walkthrough bar (`capture` to `profit`) | progress | **"Walkthrough · Step 1 of 6"** then one sentence: 1 "Describe the job: tap the microphone and say what the work is." 2 "Check the draft: each line shows where its price came from. Add a price to any blank line." 3 "Send it: check the preview, tap Issue to make it final, then share it with your customer." 4 "When your customer says yes, mark it accepted and turn it into an invoice — no retyping." 5 "Get paid: add a pay link so your customer can pay by card, then send the invoice." 6 "See what you made: add what the job cost you, and Keel shows your profit." Hidden on questions, gates and approvals | **Leave** | "Walkthrough, step 1 of 6. Describe the job…" |
| **M-27** | `wtPractice` | acknowledgement | **"This is practice"** "Nothing will be sent, numbered or charged, and it doesn't use your free job. It's deleted when you finish." | **Use my real first job instead** · **Back** | — |
| **M-28** | `wtLeft` | cancellation | **"You left the walkthrough"** "Everything on your job is kept: your draft. Nothing was deleted. Start it again from My Biz → Help, and tap ? on any screen for its steps." Practice variant [H]: "The practice job is deleted. Nothing was sent or charged." | **Carry on** | "Walkthrough stopped. Your work is kept." |
| **M-29** | `profit` (walkthrough done) | final summary | **"Walkthrough done: you've taken a job from quote to paid."** "You can now quote a job by talking, send it, invoice it, get paid and see what you made — on your own." · "Stuck? Tap ? on any screen for the steps, or go to My Biz → Help for the video." | **Finish** | The title |

### Moments and records (M-30 to M-35)

| ID | Where | Type · blocks? | Copy | Actions | Announce |
|---|---|---|---|---|---|
| **M-30** | `paid` | clarification · no | **"This job is paid. Add what it cost you?"** "Materials, supplies, anything you paid for this job — so your profit is real. Skipping is fine: the profit will say “no costs recorded yet”." Not shown on a refunded invoice | **Add costs** · **Skip for now** | — |
| **M-32** | `declined`, `expired` (free job) | acknowledgement · no | **"Your free job is still available"** "The next estimate you issue for a different job will use it. Revising or extending this one keeps it as your free job." | — | — |
| **M-33** | `customerDup` | validation · yes | **"Pat Henley may already be saved"** "A saved customer has the same name and phone number: Pat Henley, (555) 010-0187." (The reason names what matched: name, phone number or email.) | **Open the saved one** · **Save as a new customer** · **Cancel** | — |
| **M-34** | `notifAsk` (after the first shared invoice) | confirmation · no | **"Want a notification when Pat Henley pays?"** "Keel tells you when a payment comes in, doesn't go through, or is refunded. Nothing else." · "You can turn this on later in My Biz → Notifications." Asked once more after the next invoice; then only in My Biz | **Turn on notifications** · **Not now** | — |
| **M-35** | `syncFailed` | escalation · no | **"The decline isn't saved to your account yet"** "It's kept on this phone. Keel tries again when you're back online, or you can try now." The noun changes with what failed: the decline, the cost, the payment, the refund, the customer, the change | **Try again** | The title |

## 3. Copy for every state

### 3.1 Empty states

| State | Copy | Action |
|---|---|---|
| Home, new account (`emptyHome`) | **"Describe your first job"** "Say what the job is and get a drafted estimate, priced from your saved rates." "Your first job is free, start to finish." | **New estimate** · **Watch how Keel works** |
| Jobs, none (`emptyJobs`) | **"No jobs yet"** "Each estimate you start becomes a job here, with its invoice, payments and costs." | **Describe your first job** |
| Jobs, filter empty | **"No open jobs"** | **Show all jobs** |
| Owed, nothing (`emptyOwed`) | **"Nothing owed"** "Invoices you send show here until they're paid." / "Every invoice you sent is paid." | — |
| Draft, no saved rates (`noRates`) | Every line: "No saved rate for this, so it isn't priced. Nothing was guessed." | **Set rate** |
| Profit card, no costs (`noCosts`) | **"Not known yet"** "No costs recorded yet. This isn't 100% profit." | **Add a cost** |
| Customers, none (`customersEmpty`) | **"No customers yet"** "They're added when you quote a job, or you can add one here." | **Add customer** |
| Customer, no contact (`customerNoContact`) | **"Add a phone or email to send them estimates"** "Keel needs one before you issue an estimate to Pat Henley." | **Add one** |
| Costs not linked, none | **"Every cost is linked to a job"** | — |

### 3.2 Search (R-65)

| State | Copy |
|---|---|
| Field placeholder | "Search name, job, address or number" (customers: "Search name, phone or email") |
| Under 10 jobs | "Search appears once you have 10 jobs." |
| No match (`jobsNoMatch`) | **"No jobs match “gutter”"** "The “Open” filter is also narrowing the list." · **Clear search** |
| Offline | "Offline — searching the jobs saved on this device." |
| List footer | "12 jobs. Open: draft to part-paid. Declined, expired, refunded and partly refunded jobs are under All." |

### 3.3 Status words (design doc §8.1)

Shown as a tag with a border, never colour alone. The same words in lists, badges, filters, the job
header, VoiceOver and notifications.

- **Estimate:** Draft · Issued, not shared · Shared · Accepted · Declined · Expired · Superseded
- **Invoice:** Draft · Issued, not shared · Shared · Part-paid · Paid · Partly refunded · Refunded · Void · (Overdue, derived)
- **Payment row:** Card payment · verified · Manual payment · [method] · Pending
- **Refund row:** Refund · Stripe · verified · Refund · **Manual**
- **Filters:** Open · Paid · Not won [H] · All
- **Retired, never shown:** Sent · Delivered · Opened · Viewed · Read

**Partly refunded always shows both figures:** "Refunded $200.00 · Net received $968.88".

### 3.4 Refunds and profit (F-21, DD-24, DD-25)

| Place | Copy |
|---|---|
| Invoice card, after a refund | "Balance due $0.00 — A refund doesn't create a new balance" · rows "Refund · Stripe · verified · Dec 3" / "Refund · **Manual** · Dec 3 · Delete" · "Refunded −$200.00 — Back to the customer" (manual only: "Refunded (manual)") · "**Net received** $968.88 — Payments minus refunds" |
| Part-paid with a refund (Q-36 [H]) | "Balance due $668.88 — The part never paid is still owed" · Owed: "…partly refunded: only the unpaid part is owed" |
| Timeline | "Refund $200.00 · Stripe (verified)" · "Refund $200.00 · Manual (recorded by you)" · "Invoice INV-0001: Partly refunded · net received $968.88. Not reopened; nothing new is owed" · "Manual refund of $200.00 deleted by you; invoice back to Paid" |
| Delete a manual refund | **"Delete this manual refund?"** "The invoice goes back to Paid. This can't be undone, but the deletion is recorded on the timeline." "If you did give the money back, keep the refund so your profit stays right." **Delete refund** · **Cancel** |
| Profit card rows | Billed (before tax) · Received (before tax) · Refunded / Refunded (manual) · **Net received** "Used for profit after a refund: payments minus refunds" · Costs recorded · Card fees (processing fees) · **Profit before your own time** |
| Profit card, loss | Tag **Loss** · "−$246.60" · **"This job lost $246.60 before your own time."** "After the refund, what you kept doesn't cover the costs and card fees." · Total row "Loss before your own time" |
| What's missing, refund | "Card fee on the refunded payment: kept as a cost unless Stripe reports it returned" [H — Q-38] |
| Home "this month" | "Cash collected — Payments minus refunds (net received)" |
| Simulate (prototype only) | "You refund part or all of a card payment in Stripe's dashboard. Keel shows it once Stripe reports it (a verified event)." |

### 3.5 Plan, paywall and Pro (R-4, R-5, DD-21 to DD-23)

| Place | Copy |
|---|---|
| Paywall reason lines | **"Issuing a second job needs Pro"** "Your draft “Fence stain” for Pat Ruiz is saved. Nothing was issued." · **"AI drafting is part of Pro"** "Your 10 free AI drafts are used. Everything you've made is still here, and the manual editor stays free." · **"Renew Pro to issue"** "Pro has ended. Your draft “Fence stain” is saved and nothing was issued. Everything you've already issued still works: view it, share it again, and record payments and costs." · **"Renew Pro for AI drafting"** "Pro has ended, so your account has the free 10 AI drafts, and they're used. The manual editor stays free." |
| Paywall body | **"Every job, quote to paid — and what each one made"** · "$14.99 a month" · "Unlimited estimates, invoices and pay links" · "AI drafting on every job" · "Costs and the profit card on every job" · "Auto-renews monthly through the App Store until you cancel. Cancel any time in Settings." · "Without Pro, everything you've issued stays readable, shareable and exportable, and you can still record payments on it. Issuing new estimates or invoices needs Pro. The manual editor is always free." |
| Paywall buttons | **Start Pro — $14.99/month** / **Renew Pro — $14.99/month** · **Restore purchases** · **Not now** |
| Purchase failed | **"The purchase didn't go through"** "You weren't charged. Check your App Store payment method, then try again." |
| Restore, nothing found | "No previous purchase found for this Apple ID." |
| Home, Pro ended | Needs action: **"Pro has ended — your records are all here"** "To issue new estimates or invoices, renew Pro". Header tag "Pro ended" |
| My Biz → Plan | Free: "Free job: in use · Estimate E-0001 · AI drafts: 7 of 10 left · The manual editor is always free" · Pro: "Keel Pro · $14.99/month · one subscription covers your iPhone and iPad" · Lapsed: "Keel Pro ended · records kept · Renew Pro to issue · AI drafts: 0 of 10 left…" |

### 3.6 Notifications (F-18, R-67, D-33)

| Place | Copy |
|---|---|
| iOS prompt (system) | “Keel” Would Like to Send You Notifications (iOS writes this; Keel supplies nothing) |
| Denied | **"Notifications are off"** "You'll still see payments on Home and on the job. To turn them on later, go to My Biz → Notifications." |
| Not now | Toast: "OK. Keel asks once more after your next invoice. Turn them on any time in My Biz → Notifications." |
| My Biz → Notifications | "Payment notifications: On / Off — turn on in iOS Settings / Not turned on yet" · **"What Keel tells you about"** A payment comes in (confirmed by Stripe) · A payment doesn't go through · A refund Stripe reports · Your free job is paid · "Nothing else: no marketing, no reminders. Payments you record yourself don't send one." · **"On the lock screen"** "Only what happened, like “Payment received”. The amount and invoice number show after you unlock. Your customer's name is never shown." |
| Lock-screen VoiceOver | "Keel, now. Payment received. Opens the job after you unlock." — the same words as the screen, so it never reads out a hidden amount |
| Previews hidden | iOS shows "Notification" |

### 3.7 Decline, expiry and revise (F-14 to F-16)

| Place | Copy |
|---|---|
| Declined card | **"Declined"** "Declined on Nov 30 (recorded by you · reason: price)." / "…· no reason recorded" · "Only your records changed. Pat Henley wasn't told." · **Revise and send a new version** · **Undo decline** |
| Offline decline | **"Saved on this phone"** "It syncs to your account when you're back online." |
| Expires soon | Job: **"Expires in 3 days"** "This estimate is valid until Dec 28, 2026. To keep the price open, extend it with a new date." · Home: **"Estimate for Pat Henley expires Dec 28, 2026"** "Paint living room and hallway · extend it to keep the price open" |
| Expired card | **"Expired"** "Expired on Dec 28, 2026. The price was valid until then. Nothing was sent to Pat Henley." "To keep the price open, extend it with a new date. You can also revise it, or record a yes and honour this price." · Home: **"Expired — extend or revise?"** |
| Revise / Extend screen | **"Version 2 (draft) · from version 1"** · "Every line is copied from version 1. Change what you need; changed lines are marked." / "Only the date changes. Every line is the same as version 1." · tag **Changed** "was 12 hours" · **"Changes from version 1"** "Paint living room and hallway: 12 hours → 14 hours" / "Valid until: Dec 28, 2026 → Jan 29, 2027 (today + 30 days, from your profile)" · "Version 1 total · Version 2 total · Difference" · **Review and issue version 2** · **Discard draft** |
| Versions | **"Versions"** "v2 · current — Issued Nov 30 · valid until …" · "v1 · Superseded — Issued Nov 28, 2026 · $1,168.88 · replaced Nov 30. Read only" |
| PDF header (client sees) | "Estimate E-0001 · Version 2 · replaces version 1 of Nov 28" [H] |

### 3.8 Customers (F-17)

| Place | Copy |
|---|---|
| List footer | "[n] active customers, A to Z." · "Search appears once you have 10." |
| Row | "Casey Lund · (555) 010-0205 · Last job: Garage floor epoxy, Oct 8 · Owes $620.00" · "No phone or email" · "No jobs yet" |
| Detail | "Tapping the phone or email opens your own phone, messages or mail app." · Owed: "Across open invoices · the same as Money → Owed" |
| Field errors | "Add a name. It's the only thing Keel needs." · "Check the phone number: it needs 10 digits, like (555) 010-0187." · "Check the email: it needs an @ and a domain, like name@example.com." |
| Edit note | "Changes apply to drafts and new estimates and invoices. Anything already issued keeps the details it was issued with." · Toast: "Saved. Anything already issued keeps the details it was issued with." |
| Archive | **"Archive Pat Henley?"** **"Pat Henley still owes $668.88"** "The invoice stays open and stays in Owed." · "Archived customers leave your list and the pickers. Their jobs and documents stay as they are. You can restore them any time." · Toast: "Archived. Find them under Archived." · "Restored. They're back in your list and pickers." |
| Delete | **"Delete Riley Chen?"** "This can't be undone. Their draft estimates will have no customer." "Only offered for a customer with no issued estimates or invoices." |

### 3.9 Costs not linked to a job (F-20a)

| Place | Copy |
|---|---|
| New, under Talk and Type | **Record a cost instead** |
| Job picker | "Which job? (optional)" · "[job] · Pat Henley" · "Not sure yet" · "Not sure yet? It's kept on Home until you link it to a job. It doesn't count toward any job's profit until then." |
| After saving | Toast: "Cost saved. It's on Home until you link it to a job." |
| Home | **"2 costs not linked to a job"** "Link them so each job's profit is right" |
| List | **"Costs not linked to a job"** "These don't count toward any job's profit until you link them." · tag **Not linked** · **Link to a job** · **Delete** |
| Linked | Toast: "Linked to Paint living room and hallway. Its profit card now counts it." |
| Delete | **"Delete this cost?"** "$35.00 · Fuel and travel. This can't be undone. The deletion is recorded." |

### 3.10 Privacy and data (F-20c, R-51, D-24, D-30)

| Place | Copy |
|---|---|
| Export | **"Export all your data"** "A file with your jobs, estimates, invoices, payments, refunds, costs and customers, to save or share." "Needs a connection." |
| AI and voice notice | "What you say is turned into text and processed by an outside AI company to draft your estimate." · "The recording is deleted right after it's turned into text." · "Nothing is issued, shared or charged without your OK. You can always type, or build an estimate by hand." [wording to Legal] |
| Delete, explanation first | **"What's kept, and why"** "Issued estimates, invoices, payments, refunds and their history are kept for 7 years, because they're tax records. Nobody else can see them." **"What's deleted"** "Drafts, customers, saved rates, costs, receipt photos, and your settings." [H — Legal, D-30] |
| Delete, the choice | "What do you want to delete?" · **Keel only** "— your GO Commerce account and Listly stay" · **Everything** "— your GO Commerce account, and your data in Keel and Listly" |
| Confirm | **"Delete your Keel data?"** "This can't be undone. Your GO Commerce account and Listly stay." "Issued records are kept for 7 years for tax. Next, confirm it's you with Face ID or your password." **Delete Keel data** · **Cancel** |
| Pending | **"Deleting your Keel data…"** "This can take a minute. It carries on if you close the app." [H — eng] |
| Done | **"You're signed out"** **"Your Keel data is deleted"** "Issued records are kept for 7 years for tax, as explained. Your GO Commerce account and Listly are unchanged." |
| Offline | "Deleting your account needs a connection." · "Exporting needs a connection. Try again when you're back online." |

## 4. First-run tips (R-61)

At most 3 per screen; one at a time; "Tip n of N"; **Next** / **Got it**; **Skip tips**. Never on a gate,
the paywall, onboarding or during the walkthrough. Announced when shown: "Tip 1 of 2: …".

| Screen | Control | Tip |
|---|---|---|
| Home | Needs action | "Things that need you show here first — like a job with no costs added yet." |
| Home | New | "Tap New to start an estimate. You can talk, type or build it by hand." |
| New job | Microphone | "Tap here and say what the job is. Keel writes it down and drafts the estimate for you." |
| New job | Type instead | "Rather type? Tap here to type the job instead." |
| Draft | A price source | "This says where the price came from — one of your saved prices. Keel never makes up a price." |
| Draft | Set rate | "No saved price for this line, so it's left blank. Tap Set rate to add yours — it's saved for next time." |
| Review | The preview | "This is what your customer will see. Issue makes it final and gives it a number — after that you change it by making a new version. Issuing doesn't send it." |
| Invoice | Pay link status | "A pay link is a web link your customer taps to pay you by card. This shows whether it's working." |
| Invoice | Share | "Share sends the invoice from your own phone — by text, email or another app." |
| Profit | The profit line | "This is what you billed, minus your costs and the card company's fees. Your own hours aren't counted." |
| Profit | What's missing | "Anything Keel doesn't know yet is listed here, so the number is never better than it really is." |
| Money → Owed | A row | "Payments you record yourself say “manual”. Card payments say “confirmed” once the card company confirms them." |

No new tips for D-33 to D-37 or F-14 to F-22: those screens aren't on R-61's list. Their teaching is in
"?" help (§5) and in the gate messages themselves.

## 5. "?" help steps added in detailed design (C-13, R-62)

R-62 says the written steps change whenever a flow changes. These are the sections added:

| Screen | New steps |
|---|---|
| Job (estimate) | "If the customer says no, tap Mark declined. Only your records change. You can revise it and send a new version." · "An estimate stops being valid after its date. To keep the price open, tap Extend; it makes a new version with a new date." · "To change an estimate you've shared, tap Revise. You share a new version; the old one is kept and marked as replaced." · "Turn on notifications in My Biz to hear when a customer pays. Keel can't tell whether your customer opened what you shared." |
| Invoice | "If you give money back, refund it in Stripe or Square, or record it here if you paid it back yourself." · "The invoice then shows Refunded or Partly refunded. It doesn't go back to owed." |
| Draft | "A line marked “Check this” is one Keel wasn't sure it heard right. Tap Looks right, or fix it, before you issue." |
| New | "A free account includes 10 AI drafts. After that, write estimates in the manual editor, or get Pro for AI drafting." |
| Home | "A cost you haven't linked to a job shows here. Tap it to link it, so the job's profit is right." |
| Customers (new) | "Customers are added when you quote a job. You can also add one here." · "Edit details here. Anything already issued keeps the details it was issued with." · "Archive hides a customer without losing their jobs. Restore brings them back." |

The how-to video doesn't change for these: its six sections still cover the main loop (D-27).

## 6. Checklist (voice guide §11, applied)

- [x] Product terms are the PRD's and the status inventory's (§8.1); "Sent" is gone.
- [x] No first person. Keel names itself only to say who did what.
- [x] The outcome comes first in every message.
- [x] Short and scannable: one sentence per idea; bullets on gates.
- [x] Detail on demand: "Where the prices came from", "How this is calculated", "Cash view".
- [x] Sources and basis: price source per line; totals and profit show their basis.
- [x] Uncertainty stated: "Check this", "estimated fee", "[H]" where Legal or eng decides.
- [x] Actions stay in the user's hands: every outside-world action has its gate.
- [x] Irreversible actions say so: Issue, Void, Delete. Reversible ones say they're reversible.
- [x] Every error has a recovery path.
- [ ] **Not checked:** reading level (target: about grade 6 [H]) and length on a real device at the
      largest text size. Both are Phase 0 checks.

## 7. Open copy questions

These are in the design doc §11 as Q-42 to Q-48.

- Is "Superseded" plain enough as a status word, or should the tag read "Replaced" (with "superseded" in
  help only)? (Q-43)
- "Not won" as a filter name (R-35 [H]). (Q-44)
- "Net received" vs "Kept" on the profit card. "Net received" matches the PRD; "Kept" may read more
  plainly to Jess. (Q-45)
