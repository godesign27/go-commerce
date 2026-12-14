---
type: brief
status: draft
product: go-commerce-keel
feature: keel
audience: Legal
author: product-lead, for the PM to send
created: 2026-12-10
source:
  - keel/docs/prd/keel-mvp-1.md (PRD v8.4; D-1 to D-65; §9.3, §10, §15)
  - keel/docs/stories/keel-mvp-1-stories.md (88 stories; OQ and SG tables)
  - keel/docs/prd/keel-mvp-1-pm-decisions-2026-12-10.md (decision log rows 1 to 19)
---

# Keel MVP 1: what we need from Legal

**What Keel is:** a GO Commerce iPhone and iPad app for solo tradespeople: describe a job by voice or text, get an estimate drafted by AI from their own saved rates, invoice it, get paid through Stripe or Square, and see what the job made.
**What we need:** your approval or advice on the 10 items below. Nothing here blocks design or story grooming.
**By when:** items 1 to 3 before TestFlight; items 4 to 8 before the pilot or launch; items 9 and 10 before release or any public use of the name.

`[H]` = what the PRD assumes today, unconfirmed. IDs: D = PM decision, R = requirement, S = story, OQ = open question, C = design case, SG = spec gap. We're asking for your conclusions; this brief draws none.

| # | What we need from you | What the PRD assumes now | IDs | Blocks | Needed |
|---|---|---|---|---|---|
| 1 | **Approve the customer-data rule (D-58).** For Keel only, customer names, addresses and contact details may be sent to the AI provider; payment data (cards, bank details, payment-provider records) never is. Listly's rule is unchanged, and no Keel data goes to another GO Commerce app. Please also advise on Keel's role as processor of the operator's customers' data when it's sent to an AI provider, and fit with the privacy notice | The PM decided it on the condition of your sign-off; logs stay redacted; the customer is always confirmed on the phone before a document is issued | D-58; OQ-25; §10 | S-15, S-74, S-83, S-84 sending data to a provider; the pilot gate (§13) | Before TestFlight |
| 2 | **Approve the release AI notice (OQ-25).** One notice per build, generated from a registered list of every feature that calls the AI, shown before the first recording. It must disclose: **estimate drafting, draft changes, note suggestions and Ask AI** send text to an AI provider `[TBD — provider]`; **customer names and addresses are sent**; **payment details never are**, and a card or bank number said or typed is **left out before sending**, and the user is told (D-62); **speech to text is Apple's service**, on the phone where the device supports it, otherwise on Apple's servers, and Keel never receives the audio. First use: one short line plus "What Keel sends". Test builds say "Test · not AI". Also advise whether D-30's "audio deleted right after transcription" can be promised for Apple's servers, and on App Store privacy labels to match. **The final wording is ux-lead's (M-38); we're asking you to approve it** | Draft content as above; wording `[H]` until ux-lead finalises it | OQ-25; D-47, D-56, D-58, D-62; R-51; M-38, M-40 | S-87 AC 6; S-03; TestFlight | Before TestFlight |
| 3 | **Review the AI provider's terms (D-58, OQ-24).** The provider must not retain the data or train on it. The provider is still to be chosen | Provider `[TBD — PM]`; engineering won't connect to one until its terms are recorded; this is part of the AI data review (OQ-23, eng lead + Legal) | D-58; OQ-23, OQ-24 | S-66 AC 12; S-87 AC 2 | Before TestFlight (provider choice); the review before the pilot |
| 4 | **Confirm retention defaults (OQ-10, D-30).** Voice audio deleted right after transcription (now Apple's service, see #2); AI logs kept 90 days; issued invoices, payments and audit records kept 7 years and exportable before account deletion. Also: how long **transcripts** are kept after a document is issued, and the "unless the user keeps it" control (SG-13); whether **typed chat text** (D-53's chat capture) follows the same rule, which the PRD doesn't state separately; the voice-session record (ran or failed only, no audio or words, D-61); fit with state privacy laws | D-30 defaults, "pending Legal"; transcript retention `[TBD — Legal]` | OQ-10; D-30, D-53, D-61; R-10, R-46, R-51; SG-13 | S-15, S-65, S-67 AC 4 and 6 | Before the pilot |
| 5 | **Receipt photos on account deletion (C-24).** Kept with the 7-year financial records, or deleted with the account? Photos may show addresses or card fragments | Deleted `[H]`; the delete screen lists them as deleted | OQ-10; C-24; D-30; R-51 | S-65 | Before the pilot |
| 6 | **Consented eval samples (OQ-10).** Evals use recordings collected with consent in Phase 0, then monthly consented production samples. What consent is needed, and may production samples be used? | Monthly production samples `[TBD — Legal]` | OQ-10; §9.3 evaluation | S-72 | Before the pilot |
| 7 | **Money transmission and provider terms (OQ-10, D-28).** With Stripe and Square (the operator picks one; the provider onboards the operator, holds and moves the money; Keel stores references and amounts only), does Keel have any money-transmission or payment-facilitator obligation, and do both providers' terms allow this use? | Keel never holds funds; obligation not assessed | OQ-10; D-28; R-27, R-28 | Launch (not design) | Before the pilot |
| 8 | **Lock-screen notification, version B (D-33).** Default: the lock screen says only that a payment arrived, with no amount, invoice number or customer name. May it show the amount and invoice number (never the customer's name)? | Default ships; copy has both versions | OQ-10; D-33; R-67; M-15, M-16 | S-48 (version B only) | Before launch |
| 9 | **Review other wording and rules (§10).** Processing-fee disclosure to the operator; tax labels ("not checked by Keel"; export as "a record, not tax advice"); App Store rules for keeping client payments separate from the Pro subscription `[PKG]`; "no legal advice" on documents `[PKG]`; whether documents need a licence number, signature line or state notices (SG-15, with the PM) | Wording to Legal; licence, signature and notices not in the PDF spec | §10; R-8, R-40, R-18; SG-15 | S-06, S-26 for SG-15; launch readiness | Before release |
| 10 | **Clear the name (D-32).** Keel is a working name pending a USPTO search in classes 9, 35, 36 and 42; the PRD lists possible conflicts, unverified, and says the search needs a trademark attorney | Working name only; research uses a neutral name privately | D-32; §15 | Any public use of the name (not design or research) | Before any public use |

**Not yours, for context:** the engineering lead owns the AI data review's technical side (what each feature sends, how payment numbers are detected); a separate brief goes there.
