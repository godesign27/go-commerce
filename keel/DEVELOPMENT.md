# Keel mobile development

Keel is the working name. The MVP is a universal Expo iPhone and iPad app for a solo tradesperson to go from estimate to invoice to paid, then see what the job made. [PRD v6](docs/prd/keel-mvp-1.md) governs behavior. The [detailed design](docs/design/keel-mvp-1/ux-keel-design.md), [interactive prototype](docs/design/keel-mvp-1/detailed-prototype.html) and [UX copy](docs/design/keel-mvp-1/ux-copy.md) govern flows and wording. The detailed prototype is the broad state inventory. The older prototype and Bizly source material are historical inputs.

## What runs now

The app opens saved estimate drafts. New estimates and edits are stored in SQLite on this device and can be reopened after restart. Each draft holds one fixed-quantity line, a customer name, and a rate in integer cents. Save errors keep the form open. An edit based on an outdated version prompts a reload. The practice flow is available through **Try with sample records**.


- **Implemented UI.** Five tabs, contextual help, a one-line manual draft editor, document review, confirmation gates, job filters, search from 10 jobs, Owed, a customer list in My Biz, and an adaptive job/invoice list and detail. The app consumes GO Mobile's GoButton and GoCard with Keel's blue accent.
- **Simulated.** The seeded records, issuing, sharing, acceptance, invoice conversion, full manual payment, costs and cash-based profit. State stays in memory. Draft pricing uses one amount entered by the operator. The confirmation screens affect synthetic records only.
- **Deferred.** Account sync, issued records, real onboarding, first-run tips, full walkthrough, production document math and PDF, iOS share sheet, payment providers, voice and AI, entitlements, notifications, and legal/privacy actions. Decline, expiry, revision, part payments, refunds, past-due amounts, and customer management still need native flows.

## Milestones

| Milestone | Deliverable | Exit check |
|---|---|---|
| 1. UI skeleton | Navigation, compact and regular-width layouts, and the synthetic manual estimate-to-paid loop (F-1 to F-6, F-12, F-13, F-17) | Run the loop on iPhone and iPad and confirm that cancelled gates leave the record unchanged |
| 2. Complete local UI | Onboarding, learning, editor and version states, customer CRUD, plan and privacy screens, manual payment and cost variations, and fixture coverage for F-14 through F-22 | Map each implemented native state to the detailed prototype and copy IDs. Exercise empty, offline, error, cancel, and resume paths |
| 3. Records and documents | Shared account, tenant-scoped records and offline drafts, deterministic tax and rounding, immutable issuance and numbering, PDF, iOS sharing | Exercise repeated writes and stale approvals. Prove share cancellation preserves “Issued, not shared” and incomplete or conflicting money inputs block issuance |
| 4. Integrations | Provider-neutral payment adapter, Stripe/Square checkout and verified ledger events, voice and AI draft-only workflow, then StoreKit and privacy-safe notifications | Provider contract and replay tests, reconciliation before retry, no AI-originated price, and correct free-job and draft allowances |
| 5. Release | Privacy and deletion, accessibility, TestFlight, App Store assets and name clearance | VoiceOver, accessibility text sizes, iPad multitasking, pointer and keyboard, offline recovery, privacy/entitlement checks and device-based acceptance |

GO Mobile’s local stage of reuse covers the button and card. App identity uses the documented Keel accent and light appearance. Document editor and preview, line items and flags, status timeline, approval, voice capture, and scalable type and iPad presentation stay tracked as GO Mobile gaps in design §10.2. Review any shared-package additions separately.

Product decisions C-20 through C-24 remain in the flow document for product review. Keep unresolved [H] questions in design §11, especially fair-use reset, refunded fees, after-unlock detail feasibility, and privacy/deletion wording. The stub uses the PRD working name while public name clearance is pending.

## Run locally

Use the Node version supported by the same Expo SDK as Listly. Run `npm install` from this directory with the sibling GO Mobile package present in the checkout, then `npm run ios`. Use `npm run typecheck` and `npm run bundle:ios` for build checks.
