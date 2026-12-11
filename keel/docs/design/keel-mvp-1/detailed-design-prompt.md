You're the detailed-design agent for **Keel** (formerly Bizly), a GO Commerce iPhone and iPad app for solo residential tradespeople: quote → invoice → paid → what the job made. Start the detailed design from the initial prototype.

## Repo and branch
- Repo: `go-commerce` (GitHub `godesign27/go-commerce`).
- Branch off **`product/keel-mvp-1`** into a new branch, `design/keel-mvp-1-detailed`. Use your own git worktree: the main checkout is on the Listly design branch with uncommitted work, so don't switch it or touch it.
- Everything for Keel lives under **`keel/`**. Ignore any `bizly/` path in older prompts or notes.
- Don't modify Listly, SellerStudio or `listly/packages/` without approval.

## Read first, in this order
1. `keel/docs/prd/keel-mvp-1.md`: **PRD v6**, the source of truth. Read:
   - §9.1, the flows and states;
   - §9.2b, the state machines;
   - §9.3, the AI gates G-01 to G-09, the side effects and messages M-01 to M-35;
   - §9.6, decisions D-1 to D-37;
   - §15, the open questions.
2. `keel/docs/design/keel-mvp-1/ux-keel-design.md`: the working design doc. DD-01 to DD-29 are decisions; §8.1 is the status inventory; §11 is the open questions.
3. `keel/docs/design/keel-mvp-1/ux-flows.md`: flows F-14 to F-22.
4. `keel/docs/design/keel-mvp-1/initial-prototype.html`: your starting point. Refine it; don't start over.
5. `keel/docs/personas/`: Jess (tradesperson, primary), Sam, Noor, and Pat (the client who receives the quote).
6. `docs/design/go-commerce-app-identity.md`: the suite identity guideline. Keel's accent is `#1F4FB8`; the wordmark appears on Home only; "from GO Commerce" appears only in About.
7. The GO Mobile Design System in `listly/packages/go-mobile-design-system` (Tamagui). Only GoButton and GoCard exist. Name every other component you need as a **GO Mobile gap**; don't invent a one-off.

## Fixed decisions — design to these, don't reopen them
- **Navigation:** the tabs are Home, Jobs, the central New action, and **My Biz**, a business-profile avatar tab in place of More (D-13). The customer list lives under My Biz (D-37).
- **Jobs search** appears once there are 10 jobs (R-65).
- **iPhone and iPad** are both first-class: one universal app, with iPad layouts, keyboard and pointer support, and multitasking (D-11, R-63, R-64).
- **Users aren't confident with technology.** First-run learning is P0, a suite standard:
  - tips on every main screen, at most 3 per screen, never on a gate or the paywall;
  - the guided first-job walkthrough;
  - a "?" help button on every main screen;
  - plain-language terms;
  - a how-to video with offline steps (R-61, R-62).
- **Every outside-world action is approval-gated.** Issue, share and pay link each go through their G-gate. V1 shares only through the iOS share sheet, and the status is **"Shared"**, with no delivered or opened states (D-36, DD-27).
- **The lock screen** shows only "Payment received", with the details after unlock. Keep a version B, with the amount and invoice number, behind one copy switch (D-33, DD-20).
- **AI drafts:**
  - the free account gets 10 in total, with drafts-left shown in My Biz → Plan and on New from 3 left; *(superseded 2026-12-11, PM decision log row 42: 3 in total, then view only; design doc DD-69 to DD-71)*
  - the free cap-reached state keeps the manual editor as the main action;
  - Pro has no visible count, and reaching the fair-use limit pauses drafting.

  The numbers are provisional config values (D-34, DD-21 to DD-23).
- **Refunds:**
  - **Refunded** and **Partly refunded** are statuses; a refund never reopens the invoice;
  - profit uses net received;
  - a refund recorded by hand is labelled Manual (D-35, DD-24 to DD-26).
- **Money and totals come from the deterministic engine**, never the model. Show the basis on every document (R-13, D-29).
- **Name:** "Keel" is a working name pending trademark clearance (a close conflict, "Keel Mobile", exists). Keep the app name as one swappable string and wordmark, never baked into artwork. Research sessions use the neutral build **"QuoteBook"** (DD-29, D-R2).

## What to produce
1. **A detailed-design prototype** in `keel/docs/design/keel-mvp-1/`, evolved from `initial-prototype.html`. Work through the 30-item list in the design doc's **§12, "Detailed design to-do"**, in its order:
   - **Fix first:**
     - the lock-screen default;
     - the old monthly AI-cap copy;
     - "Sent" → "Shared".
   - **New from D-33 to D-36:**
     - the failed, refunded and expanded notifications;
     - drafts left;
     - the cap-reached, paywall-reason and fair-use states;
     - Refunded and Partly refunded invoices, refund timeline rows, the Record a refund sheet, and the profit card with net received and a loss state;
     - the badges and filters.
   - **Designed in ux-flows but not yet prototyped:**
     - F-14 decline, F-15 expiry, F-16 revise and versions;
     - F-17 customers, F-18 notifications permission;
     - F-19 "Check this", F-20 unassigned costs, Pro lapsed, and Privacy and data.
2. **Updates to the design doc** (never a rewrite):
   - new DD-IDs from DD-30;
   - the component and token record in §9 and §10;
   - GO Mobile gaps listed;
   - new questions in §11.
3. **UX copy for every message ID** (M-01 to M-35) and every state, written to the PRD's §9.3e intents. Keep the IDs. Avoid jargon; the users aren't technical.
4. **An accessibility pass:**
   - VoiceOver labels that match the visible text;
   - Dynamic Type;
   - 44pt targets;
   - contrast on `#1F4FB8`;
   - tips that are announced and re-anchor on resize.

## Stop and ask before
- changing any PRD requirement, decision or price (propose it as a C-nn change for product-lead instead);
- adding a component to the shared GO Mobile package;
- anything that touches Listly.

## Working rules
- Trace every design decision to a PRD R-, D- or M-ID, or tag it `[H]`.
- Use synthetic data only; no real names or businesses.
- Commit to `design/keel-mvp-1-detailed` in small, described commits. Push when a coherent step is done. Don't merge to `main`.
- At the end, report:
  - what's covered;
  - what's still `[H]`;
  - the GO Mobile gaps;
  - any proposed PRD changes.
