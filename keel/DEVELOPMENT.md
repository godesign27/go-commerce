# Keel mobile development

Keel is the working name. The MVP is a universal Expo iPhone and iPad app for a solo tradesperson to go from estimate to invoice to paid, then see what the job made. [PRD v6](docs/prd/keel-mvp-1.md) governs behavior. The [detailed design](docs/design/keel-mvp-1/ux-keel-design.md), [interactive prototype](docs/design/keel-mvp-1/detailed-prototype.html) and [UX copy](docs/design/keel-mvp-1/ux-copy.md) govern flows and wording. The detailed prototype is the broad state inventory. The older prototype and Bizly source material are historical inputs.

## What runs now

The app opens saved estimate drafts. New estimates and edits are stored in SQLite on this device and can be reopened after restart. A draft holds a job name, a customer name, any number of lines and a tax choice. Each line has a description, a quantity, a unit, an optional rate in integer cents, and a taxable flag. Drafts saved by the earlier one-line editor open as one line: quantity 1 × the saved rate, with tax not set. Save errors keep the form open. An edit based on an outdated version prompts a reload. The practice flow is available through **Try with sample records**.

Draft math comes from `src/estimate.ts`, the deterministic money engine (R-13, D-29):
- Cents are whole numbers, quantities are kept in thousandths, and tax rates in thousandths of a percent.
- Each line is rounded to the cent, half up. Tax is computed once on the taxable subtotal and rounded once.
- A line with no rate or no quantity stays visibly unpriced and isn't counted in the total, which then reads "Total so far".
- Tax is either a rate the operator enters or an explicit "No tax". Keel never suggests one.

Run `npm run test:money` for the calculation fixtures.

- **Implemented UI.**
  - Multi-line draft editor: add, edit, reorder, duplicate and remove lines; set unit, quantity, rate and taxable on each line.
  - Totals with "How this is calculated".
  - A review screen with the draft document preview (DRAFT watermark) and the G-03 readiness list.
  - In the practice flow: five tabs, contextual help, confirmation gates, job filters, search from 10 jobs, Owed, a customer list in My Biz, and an adaptive job/invoice list and detail.
  - Styling follows the GO mobile design system (`listly/packages/go-mobile-design-system/DESIGN.md`), loaded once at the root with `createGoConfig('keel')`: plum accent (DD-45), theme roles only, pill `GoButton`s with one primary per screen, the main action in `GoGlassFooter`, `GoBrandMark` on Home, grouped lists of cards. Screen pieces the package doesn't provide (text styles, field, choice, tag, notice, list group, money row) are composed from its roles and tokens in `src/ui.tsx`. The practice tab bar is still drawn in JavaScript until the native-tabs slice.
- **Simulated.** In the practice flow: the seeded records, issuing, sharing, acceptance, invoice conversion, full manual payment, costs and cash-based profit. That state stays in memory, and the confirmation screens affect synthetic records only. On a saved draft, Issue is shown but turned off.
- **Deferred.**
  - Platform: account sync, real onboarding, first-run tips, the full walkthrough, payment providers, voice and AI, entitlements, notifications, and legal/privacy actions.
  - Documents: issued records and numbering, the PDF, the iOS share sheet, and the business profile on the document.
  - Estimate editor: saved rates (R-7), discounts and markup (R-9), expiry and notes, custom units, and saved customers in the editor.
  - Native flows still needed: decline, expiry, revision, part payments, refunds, past-due amounts and customer management.

## Milestones

| Milestone | Deliverable | Exit check |
|---|---|---|
| 1. UI skeleton | Navigation, compact and regular-width layouts, and the synthetic manual estimate-to-paid loop (F-1 to F-6, F-12, F-13, F-17) | Run the loop on iPhone and iPad and confirm that cancelled gates leave the record unchanged |
| 2. Complete local UI | Onboarding, learning, editor and version states, customer CRUD, plan and privacy screens, manual payment and cost variations, and fixture coverage for F-14 through F-22 | Map each implemented native state to the detailed prototype and copy IDs. Exercise empty, offline, error, cancel, and resume paths |
| 3. Records and documents | Shared account, tenant-scoped records and offline drafts, deterministic tax and rounding, immutable issuance and numbering, PDF, iOS sharing | Exercise repeated writes and stale approvals. Prove share cancellation preserves “Issued, not shared” and incomplete or conflicting money inputs block issuance |
| 4. Integrations | Provider-neutral payment adapter, Stripe/Square checkout and verified ledger events, voice and AI draft-only workflow, then StoreKit and privacy-safe notifications | Provider contract and replay tests, reconciliation before retry, no AI-originated price, and correct free-job and draft allowances |
| 5. Release | Privacy and deletion, accessibility, TestFlight, App Store assets and name clearance | VoiceOver, accessibility text sizes, iPad multitasking, pointer and keyboard, offline recovery, privacy/entitlement checks and device-based acceptance |

Keel uses the package's GoButton, GoCard, GoBrandMark and GoGlassFooter. App identity uses the plum accent (`goThemes.keel`, added on the package branch `design/go-ds-keel-accent`) and light appearance (Q-20; the dark theme is ready). Document editor and preview, line items and flags, status timeline, approval, voice capture, and scalable type and iPad presentation stay tracked as GO Mobile gaps in design §10.2. Review any shared-package additions separately.

Product decisions C-20 through C-24 remain in the flow document for product review. Keep unresolved [H] questions in design §11, especially fair-use reset, refunded fees, after-unlock detail feasibility, and privacy/deletion wording. The stub uses the PRD working name while public name clearance is pending.

## Run locally

Use the Node version supported by the same Expo SDK as Listly. Run `npm install` from this directory with the sibling GO Mobile package present in the checkout, then `npm run ios`. `expo-glass-effect` is a native peer of the package, so rebuild the native app (Xcode: `xed ios`) after installing it. Keep the checkout out of iCloud-synced folders such as Desktop and Documents. iCloud stalls file reads there, and Expo may never start. For setup on a new computer and the current to-do list, see [NEXT-STEPS.md](NEXT-STEPS.md). Use `npm run typecheck` and `npm run bundle:ios` for build checks.
