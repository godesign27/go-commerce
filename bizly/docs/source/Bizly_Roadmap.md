# Bizly — Delivery Roadmap
Proposed, dependency-based; estimates require codebase review.

| Phase | Scope | Exit gate | Indicative effort |
|---|---|---|---|
| 0 | Review existing shared services, schemas, design tokens, auth; agree financial rules | Architecture and test plan approved | 2–4 days |
| V1 | Profiles, customers, service catalog, estimates, invoices, manual payment recording, PDF/share, AI drafts | End-to-end estimate-to-invoice pilot; no critical defects | 2–3 weeks |
| V1.1 | Proposals/SOW, approvals, projects | Version-bound approval and project linking tested | 1–2 weeks |
| V1.2 | Receipts, expenses, reports | Extraction review, duplicate checks and report accuracy | 1–2 weeks |
| V1.3 | Hosted payments, reminders, recurring billing | Verified webhook, cancellation, failure/retry and compliance tests | 2–3 weeks |

Launch paid V1 only after purchase/restore, privacy, support and App Store review readiness. Estimates assume usable shared infrastructure and focused scope; not commitments or calendar launch dates. Pilot with consultants and tradespeople; compare activation and paid conversion. Defer team collaboration, mileage, time tracking, bank feeds, accounting connectors, web/Android and multi-currency until validated. No payroll or tax filing planned.

## Initial engineering backlog
1. Inventory shared packages and contracts; no folder migration without review.
2. Add tenant-scoped business schema and RLS tests.
3. Implement money engine and document lifecycle fixtures.
4. Build onboarding, customer/service catalog and document editor.
5. Implement PDF rendering and native share; snapshot tests.
6. Wire assistant draft tools and approval UX.
7. Add manual payment recording, dashboard, audit and telemetry.
8. Implement entitlement checks, purchase restore and release QA.
