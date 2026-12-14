---
type: decision-log
product: go-commerce-keel
feature: keel
created: 2026-12-10
status: decided by the PM, not yet applied to the PRD
answers: keel/docs/stories/keel-mvp-1-stories.md OQ-01 to OQ-09, CF-01 to CF-11; PRD §15
---

# PM decisions, 2026-12-10

Each was answered by the PM in chat, from a recommendation made as PM and UX designer. These aren't in the PRD yet:
product-lead assigns decision numbers (D-40 onward) and applies them in PRD v8. Anything marked [H] is still a proposal.

| # | Question | Decision | Affects |
|---|---|---|---|
| 1 | Invoice from an estimate with a "Price to follow" line (OQ-01, AG-2) | **Make invoice always works.** The invoice draft opens with the unpriced lines at the top, flagged, each with Set price (saved rate or typed) and Remove. The invoice **can't be issued or get a pay link until every line has a price**; the Issue button says how many lines need one. The accepted estimate is unchanged. Keel never fills in a price | R-12, the invoicing requirements and their gates (product-lead to cite); S-33 AC 6, S-34 AC 5, S-35 AC 8, S-82 AC 3 |
| 2 | Part-paid, partly refunded job and the Open filter (OQ-02, CF-01) | **A job is Open while any invoice on it has money due, or it isn't invoiced yet. Paid = $0 owed.** Refunded is a tag on the job, not a status or filter ("Partly refunded", "Refunded"). A fully refunded job with $0 owed sits under Paid with a Refunded tag. Jobs and Invoices use the same rule | R-30, R-33, R-35; S-43, S-47, S-49 |
| 3 | R-16 change a draft by talking or typing (OQ-03, AG-3) | **Moves into V1 (P0), using real AI.** The AI may receive the draft's lines, quantities, units and saved rates; never the customer's name or contact details, or any payment data [H — data review to confirm]. Needs evals: no invented or unrequested price change | R-16, §9.3, §9.3b evals, §13; S-74 |
| 4 | C-20, C-21, C-22 (OQ-04, OQ-05) | **All three confirmed.** C-20: refund on a part-paid invoice, up to the amount received. C-21: Refunded is final; correct with a new invoice, never void. C-22: drafts made on Pro don't count toward the free 10 after a lapse | R-5, R-25, R-30, R-33, R-47; §9.1, §9.2b; M-16 |
| 5a | Money or Invoices (CF-02) | **Invoices tab, filters Unpaid · Paid · All** (DD-48, DD-50). Part-paid invoices sit in Unpaid with the balance due | R-33, R-39; S-04, S-47 |
| 5b | Accent colour (CF-10) | **Plum #8E2C8A** (DD-45) replaces #1F4FB8 in D-23 and §9.4. Dark-mode shade to be checked for contrast [H] | D-23, §9.4; S-73 |
| 5c | Ask AI (CF-03) | **One Ask AI entry; the AI never sees records.** How-to questions: answered from Keel's help content. Draft changes: R-16. Record questions ("what's outstanding?"): the AI only identifies the intent and opens the right screen (e.g. Invoices → Unpaid); the phone shows the exact numbers. AI reporting (R-56) stays P2 | R-56, R-62, §9.3 data boundaries; DD-49; S-21, S-62, S-66 |
| 5d | AI notice (CF-07) | **One notice per build, stating exactly what's sent.** Release: Apple turns speech into text (on the phone where possible); draft edits, note suggestions and Ask AI questions go to an AI provider [TBD — provider]; customer and payment details never do. Test builds keep "Test · not AI". The AI mark only on features that call a model. Legal approves the release wording before TestFlight | R-51; S-03, S-14, S-15 |
| 5e | Manual refund above received (CF-04) | **Capped at net received.** The field shows "Up to $x"; anything more is added as a cost on the job (linked from the refund sheet). Net received never goes negative | R-25; F-21, DD-26; S-45 AC 4 |
| 5f | Costs prompt M-30 (CF-05) | **Any job paid in full with no costs** gets a quiet card (Add cost · Not for this job). After 3 dismissals it offers "Stop reminding me", which can be turned back on in My Biz [H]. Until costs are added, profit reads "Costs not added" | R-4, M-30; S-57 |
| 5g | M-15 after a manual payment (CF-08) | **In-app confirmation only, no push**: amount recorded, balance still due, Undo while shown. Push stays for provider payments | §9.3f, R-67, M-15; S-44, S-48 |
| 5h | Accept an expired estimate by voice (CF-09) | **Same rule as the app (D-18).** P-04 searches expired estimates too; the confirmation shows "Expired n days ago" above Accept; unexpired matches listed first | §9.3c P-04, D-18, R-20; S-29 |
| 5i | Note to the customer (CF-11) | **Changes D-39: the AI may suggest a note; the operator accepts or edits it.** Labelled as a suggestion until accepted; nothing goes to the customer unaccepted. New eval hard gate: 0 invented facts in notes. Customer name and contact details are removed before the transcript goes to the AI [H — data review] | D-39, DD-55, R-17, R-18, §9.3 evals; S-13, S-74 |
| 5j | Typed capture as chat; may the assistant save (CF-06) | **Chat stays; the draft saves automatically as it's built** ("Draft saved"), with a clear Delete draft. Issue, share and pay links keep their gates. A draft counts toward the free 10 only once it has a customer and at least one line [H] | R-5, R-10, R-11; DD-47; S-14, S-16 |
| 6 | Manual payment above the balance (OQ-08) | **Capped at the balance.** Record up to the balance and mark paid; the extra is noted on the payment ("change given or tip"), not counted as revenue; or fix the amount. No customer credit in V1. Card pay links are for the exact balance | The manual-payment requirement (product-lead to cite); S-44 AC 3 |
| 7 | Engineering-lead questions (OQ-06, OQ-07, OQ-09) | **Provisional [H], owner eng lead:** fees come from the provider (per transaction or published schedule, cited), never typed in; rounded once, half up to the cent (D-29), labelled "estimated" until the provider reports it. AI evals: ≥200 phrasings per prompt type (Phase 0 phrasings replace placeholders); hard gates 0 invented prices, 0 invented facts in notes, 0 customer or payment data to the AI; ≥95% field accuracy. Payment status only moves forward (pending → paid → refunded; a late "failed" can't undo "paid"); each provider event processed once; the pay link stays open after a failed payment | §9.3 evals, NFRs; S-37, S-39, S-41, S-42, S-46, S-72 |

Still open, not the PM's: Legal items (OQ-10: retention, receipt photos, transcript retention, lock-screen version B,
consented eval samples, money transmission). The AI data review for decisions 3, 5c and 5i.

## Follow-up decisions, 2026-12-10 (on PRD v8's CF-12 to CF-14)

Answered by the PM in chat after PRD v8 (D-40 to D-55). Not yet applied to the PRD or stories.

| # | Question | Decision | Affects |
|---|---|---|---|
| 8 | CF-12 / OQ-26: the release AI notice leaves out estimate drafting | **The notice names every feature that sends text to the AI** (estimate drafting P-01/P-02, draft changes, note suggestions, Ask AI), built from **one registered list in the code**; a test fails if any feature calls the AI without being on the list. Apple speech is described as Apple's service, on the phone where the device supports it, otherwise Apple's servers; Keel never receives the audio. First use: one short line plus "What Keel sends" with the full list | D-47, R-51, M-38; S-87, S-03 |
| 9 | CF-13 / OQ-27, OQ-28: customer details in drafting and other AI requests | **Superseded the same day by #11.** (First answer: strip customer details on the phone before every AI call. Replaced when the PM allowed customer details to go to the AI.) What stays from #9: **the customer is always confirmed on the phone before issue**, never set silently by the AI | see #11 |
| 10 | CF-14 / OQ-32: where declined, expired and voided jobs sit | **Ordered rule:** 1) any balance due → Open; 2) paid in full, $0 due → Paid (refund tags per D-41); 3) estimate declined or expired, with no active invoice → Not won; 4) everything else (draft, shared, accepted not yet invoiced) → Open. **Voided invoices are ignored**; the job falls back to the rule. In Not won, expired jobs show an Expired tag and keep Accept anyway (D-18), which moves them back to Open; declined jobs show Declined. All shows everything | D-41, R-35, C-23; S-49 |
| 11 | Customer data and the AI (PM, 2026-12-10: "we can let customer data go to the AI") | **Changes the GO Commerce rule for Keel only.** Customer names, addresses and contact details **may** be sent to the AI provider. **Payment data never is** (cards, bank details, payment-provider records). Listly's rule is unchanged. Conditions: the provider must not retain or train on the data (a provider-selection criterion, OQ-24); Legal signs off before TestFlight (OQ-25); the notice (#8) says plainly that customer names and addresses are sent. The on-phone redaction step is dropped for customer details; the customer is still confirmed on the phone before issue. Eval hard gate becomes: 0 payment data in any outgoing AI request. Logs stay redacted | D-55, D-52/N-18, §9.3 data boundaries, R-51, M-38; every story citing the no-customer-data baseline; S-72, S-87 |

## Follow-up decisions, 2026-12-10 (on PRD v8.1)

Answered by the PM in chat after PRD v8.1 (D-56 to D-58). Not yet applied to the PRD or stories.

| # | Question | Decision | Affects |
|---|---|---|---|
| 12 | "Active invoice" in the ordered Jobs rule (#10, D-57) | **Confirmed: any invoice that isn't voided.** A voided invoice is ignored and the job falls back to the rule: accepted estimate → Open (ready to invoice again); declined or expired → Not won. The voided invoice stays in the job's history and under Invoices → All | D-57, R-35; S-49 |
| 13 | R-16 changing a draft's customer by talking or typing (after #11) | **Allowed, with guards.** The AI may only pick a customer already saved in Keel, or start a new one from details the operator gave; it never fills in an address or contact detail it can't find. The change is highlighted with Undo like any other, and the customer is still confirmed on the phone before issue (#9) | R-16, D-58; S-74 |
| 14 | CF-15: R-46/R-47 log, meter and cap speech-to-text, but speech is Apple's (D-56) | **Meter AI calls only.** R-46 and R-47 cover the AI requests Keel pays for (drafting, draft changes, note suggestions, Ask AI): counted, logged redacted, cost-capped. For speech, Keel records only that a voice session ran and whether it worked: no audio, no words | R-46, R-47, D-56 |
| 15 | OQ-37: payment data spoken or typed into free text | **Remove and tell.** Before any AI call, the phone checks outgoing text for anything that looks like a card, bank account or routing number; it removes the number, sends the rest, and tells the operator ("Card number left out. Keel doesn't send payment details to the AI." — wording [H], ux-lead to finalise). The number isn't stored in the draft or logs. Detection method: eng lead [H]. The eval gate (0 payment data in outgoing AI requests) tests it with planted numbers | D-58, §9.3 data boundaries and evals, R-51; S-72, S-87 |

## Follow-up decisions, 2026-12-10 (on PRD v8.2's OQ-39, OQ-40)

Answered by the PM in chat after PRD v8.2 (D-59 to D-62). Not yet applied to the PRD or stories.

| # | Question | Decision | Affects |
|---|---|---|---|
| 16 | OQ-39: when a customer started by talking or typing (D-60) is saved to the customer list | **Saved only when confirmed.** Until then it lives only on the draft, marked "New customer". It's confirmed at the latest at the customer confirmation before issue. The duplicate check runs at that point ("You already have a Dana Ruiz. Use her?", wording [H], ux-lead). Undo removes it from the draft, and nothing is left in the customer list | D-60, R-16; S-74 |
| 17 | OQ-40: a number D-62 removed that wasn't payment data (part, permit or serial number) | **Add it by hand; the AI never gets it.** M-40 offers "Add it yourself", which opens the line or note for the operator to type the number. What's typed by hand stays on the phone and isn't sent to the AI. There's no "send it anyway". Detection should use checks that real payment numbers pass, such as the card checksum, to keep false alarms rare [H — eng lead]. Wrinkle to settle: on a later AI change (R-16), the hand-typed number is still removed from the outgoing request, so the AI's change must not overwrite or drop a field it couldn't see [TBD — eng lead] | D-62, M-40, R-16; S-88, S-74 |

## Follow-up decisions, 2026-12-10 (on PRD v8.3)

Answered by the PM in chat after PRD v8.3 (D-63, D-64). Not yet applied to the PRD or stories.

| # | Question | Decision | Affects |
|---|---|---|---|
| 18 | Product-lead's reading of D-64's "stays on the phone" | **Confirmed: never sent to the AI; otherwise normal.** A number the operator types by hand after M-40 is never in any AI request, now or later. It is saved, synced (R-44) and printed on the issued estimate or invoice like any other field the operator types. Removes D-64's [H — PM to confirm] | D-64; S-88 AC 9 |
| 19 | OQ-42: how M-40's "Add it yourself" behaves | **(a) Keel doesn't guess where it goes:** "Add it yourself" asks "Add to which line?" (wording [H], ux-lead), listing the draft's lines plus the note, with nothing picked in advance. **(b) Ask AI** (no line to add to): M-40 only says the number was left out and the question was asked without it; no "Add it yourself". **(c) No repeats:** M-40 doesn't show again for a number the operator typed in themselves; it is left out of later AI requests quietly. M-40 shows only for new numbers said or typed in a message | D-64, M-40, R-16, R-68; S-88, S-74 |

## Follow-up decisions, 2026-12-11 (on PRD v8.4)

Answered by the PM in chat on 2026-12-11, from recommendations made as PM and UX designer (design doc §11 Q-80, Q-81, Q-83 to Q-85). Not yet applied to the PRD or stories, except row 25, which the PM approved for the PRD.

| # | Question | Decision | Affects |
|---|---|---|---|
| 20 | OQ-43 / design Q-80: "Add to which line?" when the number has no line yet | **Add "A new line" as the last row.** It adds an empty, unpriced line and opens it for the number. On a draft with no lines, the sheet lists "Note to the customer" and "A new line". The new line has no price, so it goes out as "Price to follow" on an estimate (D-38) and blocks invoice issue until priced (D-40); Keel never fills in a price | D-65; S-88 AC 8; design DD-61 |
| 21 | D-65's [H] / design Q-81: a payment-like number typed straight into a line or the note | **Confirmed: left out of AI requests quietly, with no M-40.** It counts as a number the operator typed in themselves (D-65(c)). Removes D-65's [H — PM to confirm]. A later AI change must not overwrite or drop that field (eng lead, Q-82 / OQ-41, still open) | D-65; S-88 |
| 22 | Design Q-83: Invoices filters for draft and void invoices | **Both under All only.** A draft invoice shows under All with its Draft tag, never in Unpaid or its amount-owed total. A void invoice shows under All only, never under Paid | D-44, D-59; R-33; Invoices stories |
| 23 | Design Q-84: where the quiet costs card (M-30) sits | **On the job and on Home.** Dismissing it in either place ("Not for this job" or "Stop reminding me") clears it in both, and clears Home's "finished jobs with no costs" item for that job (R-38). **Still open:** whether skipping the free job's first-job M-30 counts toward the 3 dismissals [TBD — PM] | D-49; M-30; R-38; costs-card stories |
| 24 | Design Q-85: Ask AI and the "?" help | **Ask AI replaces the "?" on each screen.** This changes R-62 (P0 "?" help). **Consequences to resolve [TBD — PM + ux-lead]:** the written how-to steps worked offline and Ask AI needs a connection, so what Ask AI shows offline; whether Ask AI opens with the current screen's how-to steps; and how less confident users (D-10) find help | R-62; D-46; DD-49; help stories |
| 25 | Dark-mode accent (D-45's [H]) | **Cleared.** The design team's accessibility review found #F09AE9 passes against the dark backgrounds at 7.11 to 10.01:1 (WCAG AA needs 4.5:1). PM approved applying this to the PRD | D-45; §9.4; §15 row |
| 26 | Example card fees in the design copy ($34.20, $14.80) | **Marked as made-up.** Keep the figures, label each "example fee, not a real rate [H]", remove the 2.9% + $0.30 formula and the provider's name, and say the real fee comes from the provider. Design copy only; no PRD change | `ux-copy.md` M-07, M-15 |

## Follow-up decisions, 2026-12-11 (on PRD v8.6)

Answered by the PM in chat on 2026-12-11, from questions product-lead raised while applying v8.6. Not yet applied to the PRD or stories.

| # | Question | Decision | Affects |
|---|---|---|---|
| 27 | My Biz → Help after D-69 (PRD keeps it; design DD-49 replaced it with Ask AI) | **Keep it.** My Biz → Help still opens the written how-to steps, giving offline users and less confident users (D-10) a way in that doesn't depend on AI. Only the "?" on each screen becomes Ask AI. The design follows the PRD: ux-lead updates DD-49 | R-62, D-69; DD-49; design Q-89, Q-91 |
| 28 | Row 23's open part: does skipping the free first job's costs prompt (M-30) count toward the 3 dismissals? | **No.** Only dismissals on paid jobs count toward the 3 [H]. Closes row 23's [TBD — PM] | D-68; M-30; costs-card stories |
| 29 | D-68: a dismissal made on Home clears the card in both places. How many times does it count? | **Once.** One tap is one dismissal, wherever it happens. Confirms product-lead's assumption; to be written into the costs-card stories' acceptance criteria | D-68; M-30; costs-card stories |
| 30 | "A new line" (D-66) vs D-53 [H]: a draft counts toward the AI limit once it has a customer and a line | **Only AI work counts.** A draft counts toward the monthly AI limit only once AI has drafted or changed something in it. Lines added or typed by hand, including "A new line", never use up the limit [H — eng lead to confirm it can be tracked] | D-53, D-66; AI-limit stories |

## Follow-up decisions, 2026-12-11 (on PRD v8.7)

Answered by the PM in chat on 2026-12-11, from questions raised by product-lead and ux-lead while applying v8.7 (D-71's edge cases, OQ-47; the design doc's empty-state wording note). Not yet applied to the PRD, stories or design docs.

| # | Question | Decision | Affects |
|---|---|---|---|
| 31 | D-71 (row 30) said "monthly AI limit", but the free plan's 10 AI drafts are a lifetime total (D-34) | **D-71 applies to Pro's monthly limit only.** The free 10 keep D-53's rule: a draft counts once it has a customer and a line. The free 10 stay a lifetime total. **Consequence to note:** on Free, a draft built by hand (including with "A new line") can still use up one of the 10 [TBD — PM, if that's unwanted] | D-71, D-53, D-34, D-66; R-47 |
| 32 | D-71 edge case: an AI change the operator then undoes | **Still counts.** The AI work ran; undo only changes the draft [H] | D-71; OQ-47 |
| 33 | D-71 edge case: an accepted AI note suggestion (R-69) | **Counts as AI changing the draft** [H] | D-71, R-69; OQ-47 |
| 34 | D-71 edge case: a draft deleted after AI drafted or changed something in it | **Still counts** toward that month's limit; deleting doesn't give it back [H] | D-71, D-53; OQ-47 |
| 35 | D-71 edge case: a drafting run cancelled or failed before anything was drafted | **Doesn't count.** Confirms product-lead's reading [H] | D-71; OQ-47 |
| 36 | Empty-state wording: the app's titles differ from the copy deck (ux-copy §3.1), and filtered lists have no how-to line | **The deck follows the app.** Keep the app's titles ("No saved drafts yet", "No jobs in this view", "No unpaid invoices" and the rest). ux-lead adds them to the copy deck and writes a short how-to line for each filtered list [H]; the app then uses those lines. Design copy and app only; no PRD change | `ux-copy.md` §3.1; DD-67; `App.tsx`, `src/DraftWorkspace.tsx` |

## Follow-up decisions, 2026-12-11 (on PRD v8.8)

Answered by the PM in chat on 2026-12-11, from OQ-48 (product-lead, v8.8) and ux-lead's open items on the copy deck (90d8cdf). Not yet applied to the PRD, stories, design docs or app.

| # | Question | Decision | Affects |
|---|---|---|---|
| 37 | OQ-48 (1): on Free, a draft built entirely by hand uses one of the 10 (D-72) | **No: only AI work counts on Free too.** A free draft counts only once AI has drafted or changed something in it; hand-built drafts, including with "A new line", never use one of the 10. The free 10 stay a lifetime total (D-34). Reverses D-72's keeping of D-53's rule on Free; D-71 now applies to both plans. Settles OQ-48 (4): the "AI drafts left" counter and "last free draft" message stay accurate, since only AI work uses a draft | D-71, D-72, D-53, D-34, D-66; R-47; S-22, S-88; `ux-copy.md` §2 |
| 38 | OQ-48 (2): do D-73 to D-75 and D-71's failed-run rule apply on Free? | **Same as Pro.** Once AI has drafted or changed something, the draft has used one of the 10 even if the change is undone or the draft is deleted; it is never given back. A cancelled or failed run doesn't count [H] | D-71, D-73, D-74, D-75; S-22 |
| 39 | OQ-48 (3): a note suggestion that's edited before saving, or dismissed | **Edited counts; dismissed doesn't.** If any of the AI's text goes into the draft, even edited, it counts as AI changing the draft. A dismissed suggestion leaves the draft unchanged and doesn't count [H] | D-74, R-69; S-83 |
| 40 | ux-lead: the real app's empty Invoices tab describes converting an estimate, which this build can't do | **Say it's coming.** "Invoices aren't in this version yet. Your estimate drafts are on Home." [H, ux-lead wording]. The sample records keep their own line. App and design copy only; no PRD change | `src/DraftWorkspace.tsx`; `ux-copy.md` §3.1; DD-67 |
| 41 | ux-lead: "How Keel works" in the real app shows steps that aren't built yet (invoice, get paid, see what you made) | **Show all six, and mark the ones not in this version "Coming soon"** [H]. The sample records show the six steps unmarked. App and design copy only; no PRD change | `src/HowItWorks.tsx`; `ux-copy.md` §5.1; DD-68 |

## Free plan tightened, 2026-12-11

The PM's direction, in chat: free users get only a taste, with little room to work in the app, and are pushed to Pro sooner. Answered by the PM from recommendations. Not yet applied to the PRD, stories, design docs or app.

| # | Question | Decision | Affects |
|---|---|---|---|
| 42 | How many AI drafts Free includes (D-34: 10 in total) | **3 AI drafts in total**, not 10. Still a lifetime total and a setting the eng lead can tune after the Phase 0 cost test [H — eng lead]. Counting follows D-71 and rows 37 to 39 | D-34, D-71; R-47; M-20; S-22, S-05; `ux-copy.md` §2 |
| 43 | How much of the job path Free includes (D-2) | **Keep D-2: one job free, estimate to paid.** Everything after that first job needs Pro | D-2; R-3, R-4, R-5 |
| 44 | What a free user can do once the free job is done or the 3 AI drafts are used | **View only; Pro to do more.** They can open and read their records, change their business profile and use Help. Starting a new estimate, issuing, sharing or invoicing opens the Pro upgrade. Nothing they made is held back. **Open [TBD — PM]:** if the 3 AI drafts run out before the free job is finished, can they still finish that job (by hand, issue, invoice, get paid)? Recommendation to confirm: yes, the free job can always be finished | D-2, D-34; R-3 to R-5, R-47; upgrade/paywall states; `ux-flows.md`, `ux-copy.md` |
| 45 | Row 44's open part: the 3 AI drafts run out before the free job is finished | **The free job can always be finished.** With no AI drafts left, the operator can still finish the free job by hand: edit lines, issue, share, invoice and record payment. Only AI drafting is blocked. PM approved in chat, 2026-12-11 | D-2, D-34; R-3 to R-5, R-47; S-22 |
