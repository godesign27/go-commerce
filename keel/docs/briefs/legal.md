---
type: brief
status: draft, approved by the PM to send (2026-12-14)
product: go-commerce-keel
feature: keel
audience: Legal
author: product-lead, for the PM to send
created: 2026-12-14
source:
  - keel/docs/prd/keel-mvp-1.md (v9.18; D-30, D-33, D-58, D-62, D-83, D-88 to D-91; R-10, R-40, R-51, R-67; §9.3, §9.7, §10, §14, §15)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md §11 (Q-9, Q-12, Q-22, Q-30, Q-48, Q-57, Q-64, Q-67, Q-70, Q-87, Q-163)
  - keel/NEXT-STEPS.md (14 Dec 2026)
---

# Keel MVP 1: decisions we need from Legal

**What Keel is:** the GO Commerce iPhone and iPad app for small trades. An operator describes a job by
voice or text, gets an AI-drafted estimate priced only from their own saved rates, invoices it, and gets
paid through Stripe or Square; the customer can approve, sign and pay a deposit on a Keel-hosted page.

**How to read this:** `[H]` is an assumption written down but not confirmed; `[TBD — owner]` is an open
question. Tags are copied as the files record them. We're asking for your conclusions; this brief draws
none. Where the files don't record options or a position, it says "not recorded".

## What's blocked until you answer, and why it matters

- **TestFlight** waits on your approval of the release AI notice and of D-58's data rule (item 1).
- **Any real AI call** waits on the AI data review, which you share with the eng lead (item 2).
- **The morning briefing's ChatGPT and MCP channels** wait on the privacy option (item 3); **its email**
  waits on compliance (item 8).
- **The estimate link** can't be groomed without the signature answer (item 4, blocks S-93), and the
  customer thread waits on items 6 and 7 (S-98 to S-100).
- **The pilot and launch** wait on money transmission (item 5) and retention (items 9 to 12).
- **Any public use of the name "Keel"** waits on trademark clearance (item 15).

Ordered by what unblocks the most:

---

### 1. Approve the release AI notice and D-58's data rule (Q-87; OQ-25 in the design doc)
- **Question:** Do you approve the release AI notice, and sign off that customer names, addresses and contact details may go to the AI provider while payment data never does?
- **Context and assumption:** D-58: for Keel, customer names, addresses and contact details may go to the AI provider; payment data never does, and a card, bank or routing number said or typed is removed on the phone first and the operator told (D-62). Includes Keel's role as processor of the operator's customers' data. The notice must say plainly that customer names and addresses are sent, and describe Apple's speech recognition as Apple's service, on the phone where supported, otherwise on Apple's servers (D-56). Draft wording: `ux-copy.md` §2a.6 (M-38). The AI provider is `[TBD — PM]`.
- **Options:** not recorded.
- **What we need back:** approval or changes to the notice; sign-off on D-58; and whether D-30's "audio deleted right after transcription" can be promised for Apple's servers (the draft says only that Keel never receives the audio). **Blocks TestFlight.**
- **Where:** PRD §15 (release AI notice row), D-47, D-56, D-58, D-62, R-51, §10; design §11 Q-87 (supersedes Q-57).

### 2. The AI data review, with the eng lead
- **Question:** Does the chosen AI provider's terms meet D-58 (no retention, no training on the data), and does the review confirm no prompt sends payment data?
- **Context and assumption:** the review also checks nothing from the records reaches the model for P-09 and P-10 (D-46). Owner of the review `[TBD — PM]`. Blocking status `[H — proposed]`.
- **Options:** not recorded.
- **What we need back:** your review of the provider's terms once the PM names a provider. **Blocks any prompt that sends data to a provider; before the pilot.**
- **Where:** PRD §15 (AI data review row), D-58; §14 (risk owner `[TBD — eng lead] + Legal`).

### 3. OQ-55 (3): the briefing's privacy option (Q-64 is closed)
- **Question:** For the morning briefing sent through ChatGPT or MCP, which data may go to the third-party AI, and does D-58 extend to an external assistant?
- **Context and assumption:** `[TBD — PM + Legal]`. Under D-58, customer names and contacts may go to Keel's AI provider, payment data never. Keel's own push and email need not use any AI. Design Q-64 (Ask AI and customer data) was closed on 2026-12-10 by D-46 and D-58; this is the open AI-privacy question that remains.
- **Options:** (a) names and amounts sent to OpenAI; (b) counts and statuses only; (c) Keel builds the briefing and the AI only rewords it; or no AI.
- **What we need back:** which options are acceptable. **Blocks the GPT and MCP channels** (push and email only if they use AI).
- **Where:** PRD §15 OQ-55 (3), R-77, R-78, D-89, D-90, §14; design §11 Q-64; NEXT-STEPS "To do next" 3.

### 4. The signature on the estimate link (D-83)
- **Question:** Is a typed name enough, or a drawn signature, or both, and what record is kept and for how long?
- **Context and assumption:** `[TBD — Legal]`. Record candidates listed: the version, time, name, signature image, device or IP details. Also the page's privacy notice, and whether a deposit changes the money-transmission question (item 5).
- **Options:** typed name, drawn signature, or both.
- **What we need back:** a choice, the record and its retention, and the privacy notice. **Blocks S-93 AC 3.**
- **Where:** PRD §15 (signature row), R-42, §10 (customer-facing estimate page), D-83.

### 5. Money transmission and provider terms (Q-12)
- **Question:** With both Stripe and Square (D-28), does Keel have any money-transmission or payment-facilitator obligation, and do both providers' terms allow this use?
- **Context and assumption:** the provider holds and moves the money and onboards the operator; Keel stores references and amounts only and never holds funds. A deposit taken on the estimate page may change the answer `[TBD — Legal]`.
- **Options:** not recorded.
- **What we need back:** your conclusion, including for deposits. **Blocks launch; before the pilot.**
- **Where:** PRD §15 (money-transmission row), D-28, D-83, §10 (Payments); design §11 Q-12.

### 6. Customer comments and messages: retention, moderation, abuse, AI (with the PM and eng lead)
- **Question:** How long are customer comments and messages kept, can either side delete or report one, what happens to a payment number typed in, and may a thread go to the AI?
- **Context and assumption:** `[TBD — PM + Legal + eng lead]`. If a thread goes to the AI, D-62's removal and the untrusted-text rule apply.
- **Options:** not recorded.
- **What we need back:** retention and moderation rules. **Blocks S-98 to S-100.**
- **Where:** PRD §15 (D-88 retention row), R-70, R-71, §10.

### 7. Is the customer on the link identified? (with the PM)
- **Question:** Must a customer give a name, phone or email before writing on the link, or can it stay anonymous?
- **Context and assumption:** anyone with the link can write today `[TBD — PM + Legal]`. Ties to item 4.
- **Options:** identified, or anonymous.
- **What we need back:** your view. **Blocks S-98, S-100.**
- **Where:** PRD §15 (D-88 identity row).

### 8. OQ-55 (13): briefing email compliance (with the eng lead)
- **Question:** What do sender identity, unsubscribe and CAN-SPAM (and other jurisdictions') require for the opt-in briefing email?
- **Context and assumption:** `[TBD — eng lead / Legal]`. The briefing email is the only email Keel sends (D-91, confirmed by D-102).
- **Options:** sender: Keel, or the operator's business name.
- **What we need back:** the requirements. **Blocks S-110.**
- **Where:** PRD §15 OQ-55 (13), D-91, D-102, R-78.

### 9. Retention defaults (D-30; Q-22)
- **Question:** Do you confirm D-30's defaults and their fit with state privacy laws?
- **Context and assumption:** voice audio deleted right after transcription; AI logs kept 90 days; issued invoices, payments and audit records kept 7 years and exportable before account deletion. "Pending Legal."
- **Options:** not recorded.
- **What we need back:** yes, or changes. **Blocks launch; before the pilot.**
- **Where:** PRD §15 (retention row), D-30, R-46, R-51, §10; design §11 Q-22.

### 10. Transcripts after issue (R-10)
- **Question:** May the transcript be deleted when the draft is issued unless the user keeps it?
- **Context and assumption:** "The transcript is kept with the draft until it's issued, then deleted unless the user keeps it `[TBD — Legal]`."
- **Options:** not recorded.
- **What we need back:** yes, or a different rule.
- **Where:** PRD R-10.

### 11. Consented production samples for evals
- **Question:** What consent is needed to use production samples monthly in AI evals?
- **Context and assumption:** evals run before the pilot, before launch, on every model or prompt change, and monthly on consented production samples `[TBD — Legal]`.
- **Options:** not recorded.
- **What we need back:** the consent requirement. Before the pilot.
- **Where:** PRD §9.3 evaluation, §10, §15 (retention row).

### 12. Receipt photos on account deletion (Q-48)
- **Question:** Are receipt photos attached to costs kept with the 7-year financial records, or deleted with the account?
- **Context and assumption:** the design assumes deleted `[H]`; R-51 is written that way until you answer.
- **Options:** kept, or deleted.
- **What we need back:** a choice. **Blocks launch; before the pilot.**
- **Where:** PRD §15 (receipt photos row), R-51; design §11 Q-48.

### 13. Q-67: licence number and signature line on the estimate (with the PM)
- **Question:** Should the estimate PDF carry an optional contractor licence (and insurance) field, and an "Accepted by / date / signature" line?
- **Context and assumption:** R-2 and R-18 don't name a licence number, but the design's research notes CA, MD and NY require it on home-improvement contracts, and an accepted estimate can become one. Would change R-2 and R-18 `[TBD — PM]`.
- **Options:** add the field and line, or not.
- **What we need back:** your advice. **Blocks the final PDF layout.**
- **Where:** design §11 Q-67; `estimate-document-research.md`.

### 14. Q-70: state-required notices (with the PM)
- **Question:** Does Keel provide state-required notices (for example a right-to-cancel notice), leave them to the footer note, or say nothing?
- **Context and assumption:** "Keel isn't a legal advisor `[TBD — Legal]`."
- **Options:** (a) Keel provides them per state; (b) left to the footer note; (c) say nothing.
- **What we need back:** a choice. Before release in each state.
- **Where:** design §11 Q-70.

### 15. Name clearance: "Keel" (Q-9; with the founder)
- **Question:** Is "Keel" clear to use in the software and financial-services classes (9, 35, 36, 42)?
- **Context and assumption:** working name pending a USPTO search (D-32); "the clearance search needs a trademark attorney". The PRD lists possible conflicts, including "Keel Mobile" (Keel Solutions, LLC), the closest so far, and trademark aggregator records unverified on USPTO. The App Store name needs a distinctive subtitle `[H]`.
- **Options:** not recorded.
- **What we need back:** a clearance opinion. **Blocks any public use of the name**, not design or the private sessions.
- **Where:** PRD §15 (name row), D-32; design §11 Q-9.

### 16. App Store billing separation
- **Question:** Do App Store rules allow Pro as an App Store subscription alongside client payments for real-world services through the payment provider?
- **Context and assumption:** "confirm App Store rules for that separation before release". §14 lists App Store rejection as a risk with owner `[TBD — Legal]`.
- **Options:** not recorded.
- **What we need back:** your confirmation, and whether you own the risk. Before release.
- **Where:** PRD §10 (Billing), §14.

### 17. Lock-screen content (D-33; Q-30)
- **Question:** May the payment notification on a locked phone show the amount and invoice number (never the customer's name)?
- **Context and assumption:** D-33's default ships: "a payment arrived", with no amount, invoice number or name. The copy has both versions (R-67). Who confirms a switch, and how it's switched without an app update, is open (Legal + eng).
- **Options:** (a) the default; (b) amount and invoice number.
- **What we need back:** a choice. Before launch.
- **Where:** PRD §15 (lock-screen row), D-33, R-67; design §11 Q-30.

### 18. Wording on tax, the export and fees
- **Question:** Do you approve the wording of "a record, not tax advice" on the export, the tax-settings label, and the processing-fee disclosure to the operator?
- **Context and assumption:** taxes are user-configured, labelled "set by you; Keel doesn't check tax rules" (R-8); the export is labelled "a record, not tax advice" (R-40). "Wording to Legal." The fee disclosure wording isn't drafted in these files.
- **Options:** not recorded.
- **What we need back:** approval or changes.
- **Where:** PRD §10 (Payments, Tax), R-8, R-40.

### 19. Recording that a customer viewed the estimate (with the PM)
- **Question:** What does "viewed" mean, and is recording views acceptable to the customer?
- **Context and assumption:** `[TBD — PM + Legal]`. Not blocking build.
- **Options:** not recorded.
- **What we need back:** your view. Before the pilot.
- **Where:** PRD §15 (D-83 "the rest" row, item (2)).

### 20. Photos in customer comments (only if the PM says yes)
- **Question:** If customers can attach photos, what retention applies?
- **Context and assumption:** whether photos are allowed is `[TBD — PM]`; text only until decided. Storage, size and retention `[TBD — eng lead + Legal]`.
- **Options:** not recorded.
- **What we need back:** nothing until the PM decides.
- **Where:** PRD §15 (D-88 photos row).

### 21. "Fair use" wording on the Pro slide (Q-163; only if it's a commitment)
- **Question:** If the M-53 slide says a fair-use limit applies, is that wording a commitment that needs your review?
- **Context and assumption:** owner "PM (Legal if the wording is a commitment)". The draft never says "unlimited"; an alternative line, "Fair use applies.", is in `ux-copy.md` §3.17. The 300-a-month limit is provisional `[H — eng lead]`.
- **Options:** with or without "Fair use applies."
- **What we need back:** only if the PM asks.
- **Where:** design §11 Q-163.

### 22. PR-3: hiding line prices (only if the PM accepts it; with the accountant advisor)
- **Question:** Is a total-only estimate or invoice acceptable where tax must be itemised?
- **Context and assumption:** PR-3 is an undecided proposal `[H]`; `[TBD — accountant advisor + Legal]`. R-13 and D-29 say every document shows the tax basis.
- **Options:** not recorded beyond the proposal.
- **What we need back:** a view, only if the PM takes PR-3 forward.
- **Where:** PRD §15 (PR-3 row), §9.7 PR-3.

---

## Reply checklist

Please reply with the item number and your answer. Items in **bold** block TestFlight, a story, the pilot or launch.

- [ ] **1** Release AI notice approved; D-58 signed off; Apple-servers audio statement
- [ ] **2** AI provider's terms reviewed (once named)
- [ ] **3** OQ-55 (3): acceptable privacy options
- [ ] **4** Signature: form, record, retention, privacy notice
- [ ] **5** Money transmission and provider terms, including deposits
- [ ] **6** Customer comments and messages: retention and moderation
- [ ] **7** Customer identified or anonymous
- [ ] **8** Briefing email compliance
- [ ] **9** D-30 retention defaults
- [ ] 10 Transcript deletion after issue
- [ ] 11 Consent for production eval samples
- [ ] **12** Receipt photos on deletion
- [ ] **13** Q-67 licence field and signature line
- [ ] 14 Q-70 state notices
- [ ] **15** "Keel" trademark clearance
- [ ] 16 App Store billing separation; risk owner
- [ ] 17 Lock-screen content
- [ ] 18 Tax, export and fee wording
- [ ] 19 "Viewed" recording
- [ ] 20 Photos in comments (only if the PM says yes)
- [ ] 21 Fair-use wording (only if asked)
- [ ] 22 PR-3 (only if the PM takes it forward)
