---
type: brief
status: draft, approved by the PM to send (2026-12-14)
product: go-commerce-keel
feature: keel
audience: Eng lead
author: product-lead, for the PM to send
created: 2026-12-14
source:
  - keel/docs/prd/keel-mvp-1.md (v9.18; §9.2, §9.3, §9.5, §9.6, §9.7, §10, §11, §12, §14, §15)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md §11 (Q-numbers)
  - keel/docs/engineering/sync-design.md (§3 to §12, S-1 to S-11)
  - keel/NEXT-STEPS.md (14 Dec 2026)
---

# Keel MVP 1: decisions we need from the eng lead

**What Keel is:** the GO Commerce iPhone and iPad app for small trades. An operator describes a job by
voice or text, gets an estimate drafted only from their own saved rates, invoices it, gets paid through
Stripe or Square, and sees what the job made.

**How to read this:** `[H]` is an assumption written down but not confirmed; `[TBD — owner]` is an open
question. Tags are copied as the files record them. Where a file doesn't record something (options, a
number, a deadline), this brief says "not recorded" rather than filling it in. IDs: D = PM decision,
R = requirement, S-1 to S-11 = sync design questions, S-nn (two digits or more) = stories, Q = design-doc
question, OQ = PRD open question.

## What's blocked until you answer, and why it matters

Everything in Keel is still on the phone only. **Sign-in, the `keel` schema's exposure and the sync design
gate every server feature:** the estimate link, pay links, the morning briefing, Pro, and backup. After
that, the estimate link and deposit (stories S-91, S-94, S-96, S-97) can't be groomed, and **no prompt can
send data to an AI provider** until the AI data review is done. The briefing stories (S-110 among them) and the
welcome-to-Pro slideshow (S-111) wait on scheduling, staleness, email and reconnect answers.

The questions are ordered by what they unblock:

1. Sign-in, Data API and sync (items 1 to 14): unblock every server feature.
2. Server tables and audit (items 15 to 17): unblock moving payments, costs and receipts off the phone, and the pilot.
3. Estimate link and deposit (items 18 to 23): unblock S-91, S-94, S-96, S-97.
4. AI (items 24 to 38): unblock any real AI call, and the caps on the free account.
5. Morning briefing (items 39 to 44): unblock the briefing stories and S-111.
6. Payments, notifications and the customer thread (items 45 to 54).
7. Client and device checks (items 55 to 63), then risk ownership and two proposals (items 64 to 66).

---

## 1. Sign-in, Data API and sync

### 1. Sign-in on the shared GO Commerce auth (D-92, D-24)
- **Question:** How is sign-in set up on the shared Supabase Auth that Listly also uses?
- **Context and assumption:** D-92: sign-in is asked for only at Pro or a first estimate or pay link; onboarding has no sign-in. NEXT-STEPS: it "needs Listly's agreement on the shared auth setup, and the Apple and Google provider keys entered in the Supabase dashboard by the owner (never in chat or git)". Sync design §12 puts sign-in first `[H]`.
- **Options:** not recorded.
- **What we need back:** confirmation of the approach, and who agrees it with Listly.
- **Where:** PRD §9.6 D-92; sync design §6, §12; NEXT-STEPS "To do next" 1.

### 2. Exposing `keel` in the Data API after sign-in
- **Question:** When, and by whom, is `keel` added to the Data API's exposed schemas?
- **Context and assumption:** a project setting, not a migration. "Do it only once login exists, so nothing is reachable before it's needed." Anonymous users have no access to `keel` and RLS is forced to the owner (both verified on the live project).
- **Options:** not recorded.
- **What we need back:** a yes to the timing (after sign-in), and who changes the setting.
- **Where:** sync design §9 item 5, §12 step 1; NEXT-STEPS "Backend" and "To do next" 1.

### 3. S-1: newer edit wins by which clock?
- **Question:** Does "newer edit wins" use the phone's clock or the server's arrival order?
- **Context and assumption:** R-44: the newer edit wins and the older is kept in the audit trail `[H — eng lead]`. Phone clocks can be wrong; arrival order is simpler but means "newer" is when the edit arrived. "Either way, record which rule was used."
- **Options:** (a) phone clock (`edited_at`), ties to the server; (b) server arrival order.
- **What we need back:** a choice.
- **Where:** sync design §5, §11 S-1; PRD R-44.

### 4. S-2: keep losing edits in `sync_conflicts`
- **Question:** Are losing edits kept in a `keel.sync_conflicts` table until the R-48 audit trail exists?
- **Context and assumption:** proposed, `[TBD — eng lead]`. Whether the user sees a note is the PM's (proposed yes, quiet note; wording ux-lead's).
- **Options:** not recorded beyond the proposal.
- **What we need back:** yes or no to the table.
- **Where:** sync design §5, §11 S-2.

### 5. S-3: recompute totals on the server at issue?
- **Question:** Should the server recompute totals at issue, or keep the phone's `totals()` figures?
- **Context and assumption:** `[H — eng lead]`. Proposal: no for MVP 1; recomputing would mean porting the money engine to SQL or an edge function.
- **Options:** (a) trust the phone's figures (proposed); (b) recompute on the server.
- **What we need back:** a choice.
- **Where:** sync design §3, §11 S-3.

### 6. S-4: two phones with local-only issued numbers, one account
- **Question:** What happens when two phones that each issued numbers before sign-in sign in to the same account?
- **Context and assumption:** `[TBD — eng lead]`. "Rare in MVP 1." Proposal: refuse the second upload and show a support message rather than renumber issued documents customers may already hold.
- **Options:** only the proposal is recorded.
- **What we need back:** yes to the proposal, or an alternative.
- **Where:** sync design §3, §6, §11 S-4; PRD R-44, D-92.

### 7. S-6: retry limit and tombstone retention
- **Question:** How many sync failures before M-35 shows, and how long are soft-deleted rows kept before purge?
- **Context and assumption:** retry is exponential backoff `[H]`; "after N failures `[TBD — eng lead]`"; tombstone retention period `[TBD — eng lead]`. A change is never discarded.
- **Options:** not recorded.
- **What we need back:** two numbers.
- **Where:** sync design §4, §7, §11 S-6.

### 8. S-7: a test project or Supabase branch for sync testing
- **Question:** Where do two-device sync tests run, apart from the shared CommerceOS data?
- **Context and assumption:** "Branches cost money, so the PM decides." Tests use synthetic data only, never shared production data.
- **Options:** a separate test project, or a Supabase branch.
- **What we need back:** your recommendation to the PM.
- **Where:** sync design §10, §11 S-7.

### 9. S-8: migration order in the shared project
- **Question:** How are Keel's and Listly's migrations kept in one order in the shared project?
- **Context and assumption:** owner "eng lead + Listly". Not recorded beyond the question.
- **Options:** not recorded.
- **What we need back:** the agreed approach.
- **Where:** sync design §11 S-8.

### 10. OQ-56 (2) / S-11: metering a user who isn't signed in
- **Question:** How are the free account's 3 AI drafts, the cost cap (R-47) and the free job (R-3) counted for a user who isn't signed in, including across a reinstall?
- **Context and assumption:** `[TBD — eng lead]`. A user who isn't signed in has no user id; the PRD names device id or App Attest as examples only.
- **Options:** examples recorded: device id, App Attest.
- **What we need back:** a method. **Blocks AI drafting on the free account; needed before the gateway is built.**
- **Where:** PRD §15 OQ-56 (2), R-3, R-47, D-92; sync design §6, §11 S-11.

### 11. Restore purchases and the offline entitlement (R-5)
- **Question:** Does Restore purchases need sign-in, and does the last checked entitlement apply offline until the next check?
- **Context and assumption:** both `[H — eng lead]`. Entitlements are checked on the server.
- **Options:** not recorded.
- **What we need back:** yes or no to each.
- **Where:** PRD R-5.

### 12. D-100: a lapse versus a renewal at the store's edges
- **Question:** What separates a lapse from a renewal (a billing retry or grace period), and so what counts as "Pro active again"?
- **Context and assumption:** `[TBD — eng lead]`. Re-subscribing after a lapse shows the welcome slideshow again; a routine renewal shows nothing.
- **Options:** not recorded.
- **What we need back:** the rule.
- **Where:** PRD D-100, D-104.

### 13. Tips' "seen" state (Q-113)
- **Question:** Where is the first-run tips' "seen" state kept once accounts exist?
- **Context and assumption:** R-61 keeps it on the account; the build keeps it on the device, so tips show again on a second phone or after a reinstall. "Not decided here."
- **Options:** account or device.
- **What we need back:** a choice. Needed before accounts ship.
- **Where:** design §11 Q-113.

### 14. The anon-callable `public.rls_auto_enable()`
- **Question:** Who restricts the pre-existing `public.rls_auto_enable()` function, which anon can call?
- **Context and assumption:** "not Keel's. Its owner should restrict it." The owner isn't named.
- **Options:** not recorded.
- **What we need back:** who owns it and when it's restricted.
- **Where:** NEXT-STEPS "Backend" ("Not done").

## 2. Server tables and audit

### 15. Q-174: payments and costs tables in the `keel` schema
- **Question:** When and how do payments, refunds and costs get tables in the `keel` schema?
- **Context and assumption:** payments, refunds and costs are on the device only `[TBD — eng lead]`. Sync design §8: payment tables go in their own tables, and the briefing reads through a view with no payment columns.
- **Options:** not recorded.
- **What we need back:** the plan.
- **Where:** design §11 Q-174, Q-179; sync design §8; NEXT-STEPS "To do next" 3.

### 16. Q-193: receipt photos in Supabase
- **Question:** How do receipt photos fit the `keel` schema and Supabase storage?
- **Context and assumption:** `[TBD — eng lead]`. Today they're kept on the phone only, re-saved with location data removed, named by SHA-256, never sent to the AI (DD-100). The Supabase costs table is part of Q-179.
- **Options:** not recorded.
- **What we need back:** the plan.
- **Where:** design §11 Q-193, Q-179; DD-100.

### 17. Q-130: no R-48 audit trail for answers, undos, extends and revisions
- **Question:** How does the R-48 audit trail get built for these changes?
- **Context and assumption:** the build records the current state only `[TBD — eng lead]`. **Blocks the pilot.**
- **Options:** not recorded.
- **What we need back:** the plan.
- **Where:** design §11 Q-130; PRD R-48.

## 3. Estimate link and deposit (D-83, D-84)

### 18. The provider flow and the link
- **Question:** Do Stripe and Square each allow a deposit on a hosted checkout from an estimate page, and how are the link's security, expiry, revocation and hosting handled?
- **Context and assumption:** `[TBD — eng lead]`, including how a deposit is refunded and whether R-28's approval token and idempotency rules apply unchanged (`[H — eng lead]` in R-28).
- **Options:** not recorded.
- **What we need back:** a provider answer for each of Stripe and Square, and a link design. **Blocks S-91 AC 6, S-94, S-97.**
- **Where:** PRD §15 (provider flow row), R-28, R-42, §10; D-83.

### 19. How a deposit taken on the link is recorded (with the PM)
- **Question:** Is the deposit a deposit invoice created at approval, or a payment held against the estimate until the invoice exists?
- **Context and assumption:** `[TBD — PM + eng lead]`; also how it shows in Invoices, Jobs, the profit card and exports.
- **Options:** (a) deposit invoice at approval (R-43's model); (b) payment held against the estimate.
- **What we need back:** your recommendation. **Blocks S-94, S-96.**
- **Where:** PRD §15 (deposit recording row).

### 20. Deposit percentage: range and decimal places (with the PM)
- **Question:** What range and how many decimal places does the deposit percentage allow?
- **Context and assumption:** `[TBD — PM + eng lead]`. No default or range is set.
- **Options:** not recorded.
- **What we need back:** a range and a precision. **Blocks S-91 AC 2.**
- **Where:** PRD §15 (deposit rule row, item (1)); D-84.

### 21. Deposit rounding to the cent (with the accountant advisor)
- **Question:** How is the deposit rounded to the cent?
- **Context and assumption:** proposed `[H]`: once, half up, on the total, as the money engine rounds tax (D-29) `[TBD — eng lead + accountant advisor]`.
- **Options:** only the proposal.
- **What we need back:** yes to the proposal, or an alternative. **Blocks S-94 AC 2.**
- **Where:** PRD §15 (deposit rule row, item (2)); D-84.

### 22. How a refund of the deposit difference is issued
- **Question:** Is a refund of the difference issued through the original provider, or recorded as paid outside Keel, and what are the refund fees?
- **Context and assumption:** `[TBD — eng lead]`. Through the provider would bring part of R-60 (P2) into V1; recording it outside Keel fits R-31.
- **Options:** (a) through the provider; (b) recorded outside Keel.
- **What we need back:** a choice and the fee facts. **Blocks S-96.**
- **Where:** PRD §15 (deposit rule row, item (6)); D-84.

### 23. A link whose version is superseded (R-21, with ux-lead)
- **Question:** What does an open link show once its version is superseded: revoked, or pointing to the new version?
- **Context and assumption:** `[TBD — eng lead + ux-lead]`.
- **Options:** revoked, or pointing to the new version.
- **What we need back:** a choice.
- **Where:** PRD R-21.

## 4. AI

### 24. The AI data review (with Legal)
- **Question:** Who runs the review, and does it confirm no prompt sends payment data, the provider doesn't retain or train on data, and nothing from records reaches the model for P-09 and P-10?
- **Context and assumption:** owner of the review `[TBD — PM]`. Includes D-62's detection method for card, bank and routing numbers said or typed, `[H — eng lead]`, using checks real payment numbers pass, such as the card checksum. Blocking status `[H — proposed]`.
- **Options:** not recorded.
- **What we need back:** the review, and the detection method. **Blocks any prompt that sends data to a provider; before the pilot.**
- **Where:** PRD §15 (AI data review row; D-62 row), D-58, D-62, D-64, §9.3; §14.

### 25. Choosing the AI provider (the PM's, with you)
- **Question:** Which AI provider drafts estimates, changes drafts, suggests notes and answers Ask AI?
- **Context and assumption:** none named (D-47, D-56). D-58: the provider must not retain or train on the data.
- **Options:** not recorded.
- **What we need back:** your recommendation. **Blocks the release AI notice and the data review; before TestFlight.**
- **Where:** PRD §15 (AI provider row); design §11 Q-56, Q-87.

### 26. Q-56: when the AI gateway slice starts
- **Question:** When does the server AI gateway slice start, replacing the on-phone stand-in drafter?
- **Context and assumption:** the build drafts with rules on the phone, labelled "Test drafter · not AI". Provider `[TBD — PM]`. Owner "PM + engineering".
- **Options:** not recorded.
- **What we need back:** a start point. **Blocks any AI claim shipping.**
- **Where:** design §11 Q-56; DD-46.

### 27. AI caps and tracking AI work (D-34, D-79, D-71)
- **Question:** Do the numbers hold (3 free drafts in total, 300 a month on Pro), and can "only AI work counts" be tracked, on the free account too?
- **Context and assumption:** caps provisional `[H — eng lead]`, configurable. D-71 and D-76 `[H — eng lead to confirm it can be tracked]`, including telling whether any of the AI's text went into a saved note (OQ-49 item (3)).
- **Options:** not recorded.
- **What we need back:** confirmed numbers from the AI cost test, and a yes or no on tracking. End of Phase 0.
- **Where:** PRD §15 (AI caps row; v8.9 row item (3)); D-34, D-71, D-76, D-79; R-47.

### 28. What counts toward the caps (with the PM; Q-34)
- **Question:** Does each change by talking or typing, each note suggestion, or each Ask AI question count separately, or have its own cap?
- **Context and assumption:** all are metered. Settled so far: a draft a change alters counts as a draft (D-71); an accepted or edited suggestion makes a draft count (D-74, D-78).
- **Options:** not recorded.
- **What we need back:** your input to the PM's decision. Phase 0 AI cost test.
- **Where:** PRD §15 (R-16/R-69/R-68 row); design §11 Q-34.

### 29. Q-35: Pro fair-use reset
- **Question:** Does Pro's limit reset by calendar month, billing month or rolling 30 days, and is 300 a hard stop or a slowdown?
- **Context and assumption:** not recorded beyond the question. Owner "Eng lead + PM".
- **Options:** calendar month, billing month, rolling 30 days; hard stop or slowdown.
- **What we need back:** a choice. Before the R-47 stories.
- **Where:** design §11 Q-35.

### 30. A later AI change and a field it couldn't see (D-64; Q-82)
- **Question:** How do we make sure a later AI change can't overwrite or drop a hand-typed field it never saw?
- **Context and assumption:** `[TBD — eng lead]`. ux-lead recommends a visible rule: a change never alters hand-typed text, and M-39 lists only what changed.
- **Options:** not recorded.
- **What we need back:** a mechanism. Blocks S-74 AC 16 and S-88 AC 11.
- **Where:** PRD §15 (D-64 row), D-64, D-65, §9.3; design §11 Q-82.

### 31. OQ-51 (5): is "0 invented quantities" a hard gate?
- **Question:** Is "0 invented quantities and 0 model-converted units" a hard eval gate?
- **Context and assumption:** `[H — eng lead]`.
- **Options:** hard gate or scored threshold.
- **What we need back:** a choice. Before S-90 is groomed.
- **Where:** PRD §15 (D-82 row, item (5)), D-82, §9.3f.

### 32. OQ-51 (6): quantity precision and limit
- **Question:** How many decimal places does a quantity keep, and is 99,999.999 the line quantity limit?
- **Context and assumption:** precision `[TBD — eng lead]`; the build's limit `[H — eng lead to confirm]`.
- **Options:** not recorded.
- **What we need back:** two numbers.
- **Where:** PRD §15 (D-82 row, item (6)), R-13, D-87.

### 33. Ask AI eval: hard gate or threshold?
- **Question:** Is "no record figure in an Ask AI reply" a hard gate or a scored threshold?
- **Context and assumption:** `[H — eng lead, §15]`.
- **Options:** hard gate or scored threshold.
- **What we need back:** a choice. Before the pilot.
- **Where:** PRD §15 (Ask AI eval row), §9.3 evaluation.

### 34. Eval sizes and thresholds (D-55)
- **Question:** Do the eval set size and pass numbers hold, and what are the open thresholds?
- **Context and assumption:** at least 200 phrasings per prompt type and at least 95% field accuracy, both provisional `[H — eng lead]`; transcription and Ask AI routing thresholds `[TBD — eng lead]`; false-alarm threshold for removed numbers `[TBD — eng lead]`.
- **Options:** not recorded.
- **What we need back:** confirmed or new numbers, from the Phase 0 baseline before beta.
- **Where:** PRD §9.3 evaluation, D-55, §12.

### 35. Phase 0 measurements
- **Question:** What are the AI cost per draft, draft latency, unit economics, median corrections before issue, and site-noise speech accuracy?
- **Context and assumption:** cost per draft `[TBD — eng lead, measured in Phase 0 on two model tiers]`; latency `[TBD — eng lead; proposed ≤ 15 s for a 10-line job, H]`; unit economics `[TBD — eng lead + PM after the Phase 0 cost test]`; median corrections `[TBD — eng lead, from Phase 0]`; speech accuracy `[TBD — eng lead, measured in Phase 0]`.
- **Options:** not applicable.
- **What we need back:** the measured figures.
- **Where:** PRD §9.3 cost and latency, §9.4 voice, §11, §12.

### 36. R-15: when missing-line suggestions start
- **Question:** How many issued estimates must a user have before missing-line suggestions appear?
- **Context and assumption:** `[TBD — eng lead, proposed 3 H]`.
- **Options:** only the proposal.
- **What we need back:** a number.
- **Where:** PRD R-15.

### 37. A confidence threshold for "Check this" (D-86; S-19)
- **Question:** Is a confidence threshold needed later, and what is S-19's threshold for other low-confidence lines?
- **Context and assumption:** non-blocking note; S-19's threshold `[TBD — eng lead]`.
- **Options:** not recorded.
- **What we need back:** a view, when the eval or pilot shows how many flags there are.
- **Where:** PRD §15 (D-82 row, item (4)), D-86.

### 38. Where the voice-session record is kept (R-46)
- **Question:** Where is the record that a voice session ran (no audio, no words) kept, and for how long?
- **Context and assumption:** follows the AI request log `[H — eng lead]`.
- **Options:** not recorded.
- **What we need back:** yes, or an alternative.
- **Where:** PRD R-46, D-61.

## 5. Morning briefing (D-89 to D-105)

### 39. OQ-55 (2): scheduling the GPT and MCP channels
- **Question:** Can the briefing be scheduled through a ChatGPT custom GPT action and an MCP connector?
- **Context and assumption:** `[TBD — eng lead]`. D-90 offers every channel.
- **Options:** not recorded.
- **What we need back:** yes or no for each. **Blocks the GPT and MCP channels.**
- **Where:** PRD §15 OQ-55 (2), R-78, D-90.

### 40. OQ-55 (5): window, time of day and time zones (the PM's, with you)
- **Question:** Does the briefing cover since the last briefing or the last 24 hours, at what time, and how are time zones handled?
- **Context and assumption:** `[TBD — PM]`; owner "PM; eng lead".
- **Options:** since the last briefing, or the last 24 hours.
- **What we need back:** your input on time zones. **Blocking** the briefing stories.
- **Where:** PRD §15 OQ-55 (5), R-73.

### 41. OQ-55 (11) / S-9: stale-data threshold and several devices
- **Question:** After how long is synced data called stale, and how are several devices handled?
- **Context and assumption:** `[TBD — eng lead]`. Sync design §7 proposes the oldest `last_pull_at` across active devices.
- **Options:** not recorded.
- **What we need back:** a threshold and a rule. **Blocking.**
- **Where:** PRD §15 OQ-55 (11), R-76; sync design §7, §11 S-9.

### 42. OQ-55 (13): briefing email compliance and provider (with Legal)
- **Question:** Who is the email from, how is it authenticated, how does unsubscribe work, and which provider sends it?
- **Context and assumption:** `[TBD — eng lead / Legal]`. D-91, confirmed by D-102: the briefing email is the one exception to D-36.
- **Options:** sender: Keel, or the operator's business name. Provider not recorded.
- **What we need back:** sender identity, domain authentication, unsubscribe, provider. **Blocks S-110.**
- **Where:** PRD §15 OQ-55 (13), D-91, D-102, R-78.

### 43. OQ-57 (11)(a) / Q-198: do GPT and MCP access survive a Pro lapse?
- **Question:** Does a GPT action or MCP connection keep its access through a lapse, or must it be reconnected on renewal, and so what can the "back on" slide say?
- **Context and assumption:** D-97's `[TBD — eng lead]`; the slide wording `[TBD — eng lead + ux-lead]`. R-79 AC 2: the slide must stay true.
- **Options:** keeps access, or must reconnect.
- **What we need back:** which it is. **Blocks S-111 AC 6c.**
- **Where:** PRD §15 OQ-57 (11)(a), D-97, D-104, R-72 AC 4; design §11 Q-198.

### 44. Briefing assumptions to confirm
- **Question:** Can GPT and MCP access be revoked at once, and how is the AI's output checked against Keel's figures?
- **Context and assumption:** revoke at once `[H — eng lead]` (R-72 AC 3, R-78 AC 4); every figure must match Keel's, else Keel's plain version is sent `[H — eng lead]` (R-74 AC 3); how the output is checked `[H — eng lead: how]` (R-77).
- **Options:** not recorded.
- **What we need back:** yes or no to each, and the checking method.
- **Where:** PRD R-72, R-74, R-77, R-78.

## 6. Payments, notifications and the customer thread

### 45. Part payments through a pay link (with the PM)
- **Question:** Do Stripe and Square each allow a payment below the link amount?
- **Context and assumption:** card pay links are for the exact balance (D-54). R-28 `[TBD — eng lead: whether Stripe and Square each allow this]`.
- **Options:** not recorded.
- **What we need back:** yes or no per provider. At provider choice.
- **Where:** PRD §15 (part payments row), R-28, D-54; design §11 Q-12, H-23.

### 46. Q-12: pay links while "Pending verification"
- **Question:** Can pay links be made while the provider account is "Pending verification" (R-27)?
- **Context and assumption:** still open with the eng lead and Legal. **Blocks R-27 to R-32.**
- **Options:** not recorded.
- **What we need back:** yes or no per provider.
- **Where:** design §11 Q-12.

### 47. Q-38: fees on a refunded payment
- **Question:** Do Stripe and Square return the processing fee on a refund?
- **Context and assumption:** decides whether the profit card keeps the fee as a cost (DD-25). Processing fees aren't built (Q-179).
- **Options:** not recorded.
- **What we need back:** the answer per provider. Before R-32 is built.
- **Where:** design §11 Q-38, Q-179.

### 48. D-55's payment rules (Q-46)
- **Question:** Do D-55's provisional payment rules hold: fees from the provider, status only moves forward, each event processed once, and the pay link stays open after a failed payment?
- **Context and assumption:** D-55 is provisional `[H]`, owner the eng lead.
- **Options:** not recorded.
- **What we need back:** yes or no to each. Before the R-29 stories.
- **Where:** PRD D-55, R-28, R-29, R-32; design §11 Q-46.

### 49. Two providers inside V1's effort
- **Question:** Can hosted payments ship inside V1's effort?
- **Context and assumption:** the §9.5 assumption reads "One-provider hosted payments can ship inside V1's effort", validated in the Phase 0 platform review, `[TBD — eng lead]`. D-28 now offers both Stripe and Square.
- **Options:** not recorded.
- **What we need back:** the platform review's answer.
- **Where:** PRD §9.5, D-3, D-28; §14.

### 50. Q-39: notification details after unlock (R-67)
- **Question:** Can the expanded notification show the amount and invoice number once unlocked, on the Expo stack, or only in the app?
- **Context and assumption:** how iOS delivers locked and unlocked content `[TBD — eng lead]`.
- **Options:** a notification content extension, or details in the app only.
- **What we need back:** which is possible. Before the R-67 stories.
- **Where:** PRD R-67; design §11 Q-39.

### 51. Q-30: switching lock-screen copy without an app update (with Legal)
- **Question:** If Legal loosens the lock-screen copy to version B, how is it switched without an app update?
- **Context and assumption:** D-33's default ships; version B (amount and invoice number) is held.
- **Options:** not recorded.
- **What we need back:** a mechanism.
- **Where:** design §11 Q-30; PRD §15 (lock-screen row).

### 52. Customer comments and messages: retention, moderation, payment numbers and AI (with the PM and Legal)
- **Question:** How long are comments and messages kept, can either side delete or report one, what happens to a card or bank number typed in, and is a thread ever sent to the AI?
- **Context and assumption:** `[TBD — PM + Legal + eng lead]`.
- **Options:** not recorded.
- **What we need back:** your part: storage, removal of payment numbers, deletion. **Blocks S-98 to S-100.**
- **Where:** PRD §15 (D-88 retention row), R-70, R-71, §10.

### 53. R-70: comment length limit
- **Question:** What is the comment length limit?
- **Context and assumption:** `[TBD — eng lead]`.
- **Options:** not recorded.
- **What we need back:** a number.
- **Where:** PRD R-70.

### 54. Photos in comments (only if the PM says yes)
- **Question:** If customers can attach photos, what are the storage, size and retention?
- **Context and assumption:** whether photos are allowed is `[TBD — PM]`; text only until decided. Storage, size and retention `[TBD — eng lead + Legal]`.
- **Options:** not recorded.
- **What we need back:** nothing until the PM decides.
- **Where:** PRD §15 (D-88 photos row).

## 7. Client and device checks

### 55. Q-191: keyboard shortcuts need a native module (Q-4, Q-156)
- **Question:** How are keyboard shortcuts, Escape, the shortcut overlay and right-click built?
- **Context and assumption:** they need a native module `[TBD — eng lead]`. Q-4 (ux-lead + eng lead): confirm ⌘N, ⌘F, ⌘S, Esc; ⌘N clashes with the browser in web-based tests. Q-156: R-64 isn't built `[TBD — PM]`. R-64 keys `[H — ux-lead]`.
- **Options:** not recorded.
- **What we need back:** the approach and an estimate.
- **Where:** design §11 Q-4, Q-156, Q-191; PRD R-64.

### 56. Q-74: talking in the edit chat on a real iPhone
- **Question:** Does the mic work on a real iPhone?
- **Context and assumption:** on the simulator the mic reported no audio input, and once crashed iOS audio after two quick taps; a guard allows one start at a time `[TBD — engineering]`.
- **Options:** not applicable.
- **What we need back:** a device check. Before release.
- **Where:** design §11 Q-74.

### 57. Q-147: Ask AI passes `invoice: null`
- **Question:** When can Ask AI answer about invoices?
- **Context and assumption:** job records still pass `invoice: null` `[TBD — eng lead]`.
- **Options:** not recorded.
- **What we need back:** a fix plan.
- **Where:** design §11 Q-147.

### 58. Q-169: proving the test-only Pro switch is absent
- **Question:** Should release checks prove the test-only Pro switch is absent?
- **Context and assumption:** hidden and its flag ignored when `__DEV__` is false `[TBD — eng lead]`.
- **Options:** a test on a release build, or a search of the release bundle.
- **What we need back:** yes or no, and which check.
- **Where:** design §11 Q-169; DD-93.

### 59. Q-49: real Dynamic Type check (with ux-lead)
- **Question:** Does every sheet still show its main action at iOS AX5 (about 3×)?
- **Context and assumption:** the prototype simulates only 1.35× and 2×. Needs the built app. Phase 1.
- **Options:** not applicable.
- **What we need back:** a device check.
- **Where:** design §11 Q-49.

### 60. Q-117: is the tips layer non-blocking? (with design)
- **Question:** Does it matter that a tap outside a tip is used up closing it, and that VoiceOver focus moves into it?
- **Context and assumption:** "Not decided here." Alternative: a non-modal bubble that lets the tap through.
- **Options:** as built, or non-modal.
- **What we need back:** a device check and a view.
- **Where:** design §11 Q-117.

### 61. Q-131 and Q-148: lines matched by description (with design)
- **Question:** Is matching lines by description between versions and against the estimate acceptable, or does each line need a stable id?
- **Context and assumption:** a renamed line shows as removed plus new `[H]`.
- **Options:** description match, or stable line ids.
- **What we need back:** a choice.
- **Where:** design §11 Q-131, Q-148.

### 62. Q-146 and Q-157: Home row tag and tip re-anchoring (with ux-lead)
- **Question:** Should the Home row still say "Accepted" with the estimate total once invoiced (Q-146), and do tips re-anchor correctly at regular width and on window resize (Q-157)?
- **Context and assumption:** both `[H]`, "Not decided here".
- **Options:** not recorded.
- **What we need back:** a view on Q-146; a check on Q-157.
- **Where:** design §11 Q-146, Q-157.

### 63. Target times (Q-23; with design)
- **Question:** What is the target time to record a cost, and to correct a draft?
- **Context and assumption:** the prototype and side-by-side test decide. Phase 0.
- **Options:** not recorded.
- **What we need back:** targets after the test.
- **Where:** PRD §15 (target times row); design §11 Q-23.

## 8. Risk ownership and proposals

### 64. Owning the engineering risks (§14)
- **Question:** Will you own the risks whose owner is `[TBD — eng lead]`?
- **Context and assumption:** slow corrections, an unpriced or wrong line reaching a client, a double-counted payment, iPad scope, the client stack on iPad, two payment integrations, payments delaying the release, AI cost, AI work in the pilot, and (with Legal) customer data to the AI.
- **Options:** not applicable.
- **What we need back:** yes, or who should.
- **Where:** PRD §14.

### 65. PR-2: optional lines (only if the PM accepts it)
- **Question:** What calculation fixtures cover every combination of options and tax?
- **Context and assumption:** `[TBD — eng lead]`. PR-2 is an undecided proposal.
- **Options:** not applicable.
- **What we need back:** nothing until the PM accepts PR-2.
- **Where:** PRD §9.7 PR-2.

### 66. PR-5: importing the rate sheet (only if the PM accepts it)
- **Question:** Can Excel be parsed on the phone, and should columns be mapped by rules or sorted by AI?
- **Context and assumption:** Excel parsing `[TBD — eng lead]`; rules or AI `[TBD — PM + eng lead]`. PR-5 is an undecided proposal.
- **Options:** rules-based mapping, or AI sorting.
- **What we need back:** nothing until the PM accepts PR-5.
- **Where:** PRD §9.7 PR-5.

---

## Already decided (for reference, no answer needed)

- S-5: sign-in only for Pro and links (D-92). S-10: the briefing is Pro-only (D-93).
- Q-11 (Expo, D-25), Q-13 (rounding, D-29), Q-155 (iPad popovers, built), Q-166 (the account remembers the slideshow was seen, D-100) are closed.

## Reply checklist

Please reply with the item number and your answer. Items in **bold** block grooming or a release gate.

- [ ] **1** Shared auth approach and who agrees it with Listly
- [ ] **2** Data API exposure: timing and who changes it
- [ ] **3** S-1 clock rule
- [ ] **4** S-2 `sync_conflicts`
- [ ] **5** S-3 recompute totals
- [ ] **6** S-4 two phones
- [ ] **7** S-6 retry limit and tombstone retention
- [ ] **8** S-7 test project or branch (recommendation)
- [ ] **9** S-8 migration order
- [ ] **10** OQ-56 (2) / S-11 metering without sign-in
- [ ] 11 Restore purchases and offline entitlement
- [ ] 12 D-100 lapse versus renewal
- [ ] 13 Q-113 tips seen state
- [ ] 14 `public.rls_auto_enable()` owner
- [ ] 15 Q-174 payments and costs tables
- [ ] 16 Q-193 receipts in Supabase
- [ ] **17** Q-130 audit trail (before pilot)
- [ ] **18** Provider flow and link
- [ ] **19** Deposit recording (with the PM)
- [ ] **20** Deposit range and decimals
- [ ] **21** Deposit rounding (with the accountant advisor)
- [ ] **22** Deposit refund mechanism
- [ ] 23 Superseded link
- [ ] **24** AI data review and detection method
- [ ] **25** AI provider recommendation
- [ ] **26** Q-56 gateway start
- [ ] 27 AI caps and tracking
- [ ] 28 What counts (input)
- [ ] 29 Q-35 fair-use reset
- [ ] 30 D-64 later change mechanism
- [ ] 31 OQ-51 (5) hard gate
- [ ] 32 OQ-51 (6) precision and limit
- [ ] 33 Ask AI gate
- [ ] 34 Eval sizes and thresholds
- [ ] 35 Phase 0 measurements
- [ ] 36 R-15 minimum issued estimates
- [ ] 37 Confidence threshold
- [ ] 38 Voice-session record
- [ ] **39** OQ-55 (2) GPT and MCP scheduling
- [ ] **40** OQ-55 (5) time zones (input)
- [ ] **41** OQ-55 (11) / S-9 stale threshold
- [ ] **42** OQ-55 (13) email (with Legal)
- [ ] **43** OQ-57 (11)(a) / Q-198 reconnect after lapse
- [ ] 44 Briefing assumptions
- [ ] 45 Part payments per provider
- [ ] **46** Q-12 pay links while pending verification
- [ ] 47 Q-38 fees on refunds
- [ ] 48 D-55 payment rules
- [ ] 49 Hosted payments inside V1's effort
- [ ] 50 Q-39 details after unlock
- [ ] 51 Q-30 switching lock-screen copy
- [ ] **52** Comment and message storage (with the PM and Legal)
- [ ] 53 Comment length limit
- [ ] 54 Photos in comments (only if the PM says yes)
- [ ] 55 Q-191 keyboard shortcuts
- [ ] 56 Q-74 mic on a real iPhone
- [ ] 57 Q-147 Ask AI invoices
- [ ] 58 Q-169 release check
- [ ] 59 Q-49 Dynamic Type
- [ ] 60 Q-117 tips layer
- [ ] 61 Q-131 / Q-148 line matching
- [ ] 62 Q-146 / Q-157
- [ ] 63 Target times
- [ ] 64 Risk ownership
- [ ] 65 PR-2 fixtures (only if accepted)
- [ ] 66 PR-5 import (only if accepted)
