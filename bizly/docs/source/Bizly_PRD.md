# Bizly — Product Requirements Document
Version 0.1 | 2026-11-28 | Proposed for review

## Vision and positioning
Run your business, not your business software. Bizly consolidates Billly/Billy, ScopeWriter, JobQuote and Receiptly into one AI-native business workspace. Cliently is not a standalone product; customer records are supporting functionality, not a full CRM. Target solo operators first, then businesses with 2–10 employees. Initial market: US, USD, English, iOS; these are proposed defaults. Web and Android later.

## Goals and non-goals
Reduce time from inquiry to quote, approval, invoice and payment; eliminate repeated entry; make recorded project profitability understandable. Do not implement payroll, tax filing, double-entry accounting, bank reconciliation or legal advice in MVP. Export to accountants rather than replacing accounting software.

## Personas and onboarding
Consultants/designers need SOWs and milestone invoices; tradespeople need labor/material quotes and mobile receipt capture; photographers/artists need packages, deposits and branded documents. Ask business name, type, currency, timezone, contact details, default terms and optional logo. Allow skipping optional fields. Configure terminology, suggested actions and templates by business type without separate codebases. Support versioned style.md and brand profiles. Require explicit approval of permanent style changes.

## Information architecture
Home (cash collected, outstanding invoices, recorded expenses, actions); Projects (customers, jobs, milestones); Documents (proposals, estimates, invoices); Expenses (capture, review, export); More (customers, services, settings, insights). Persistent assistant entry point. Every AI action has a conventional UI equivalent. Support accessibility labels, Dynamic Type, VoiceOver, keyboard navigation where applicable, clear error states and draft recovery.

## Functional requirements
| ID | Requirement | Release | Acceptance |
|---|---|---|---|
| B01 | Business profile and customer records | V1 | Create/edit/archive; tenant-scoped search; historical document snapshots remain intact |
| B02 | Service catalog and reusable rates | V1 | Save units, rate, tax treatment; historical line items unchanged |
| B03 | Estimates | V1 | Manual or AI draft, itemized labor/materials, discounts, markup, tax, expiration; editable preview |
| B04 | Invoices | V1 | Unique tenant numbering; convert approved estimate without retyping; partial payment and balance tracking; PDF |
| B05 | Documents and exports | V1 | Branded PDF, share sheet, versioned drafts; user controls recipient and destination |
| B06 | Assistant | V1 | Create drafts from text/voice; ask for missing customer, rate or tax facts; no autonomous sending |
| B07 | Proposals/SOW | V1.1 | Editable scope, exclusions, milestones, terms; customer approval linked to exact version |
| B08 | Projects | V1.1 | Link customer, approved documents, expenses and invoices; archive without deleting records |
| B09 | Receipts | V1.2 | Preserve original; extract merchant/date/total/currency/tax; highlight uncertainty and duplicates; confirm before posting |
| B10 | Expenses | V1.2 | Manual entry, categories, project allocation, business/personal flag; CSV/PDF exports |
| B11 | Insights | V1.2 | Distinguish billed revenue, cash received, outstanding balances and recorded costs; show incomplete data warnings |
| B12 | Payments | V1.3 | Hosted payment links, verified webhooks, partial/refund states, manual reconciliation; never store card data |
| B13 | Recurring billing/reminders | V1.3 | Explicit schedule and authorization, preview, cancellation, delivery status |

## Core workflows
1. Select/create customer → describe job → generate estimate → review rates/taxes → issue/share → record acceptance → convert to invoice → record payment.
2. Describe engagement → draft proposal/SOW → review assumptions and terms → issue immutable version → approval → project and milestones → invoices.
3. Photograph receipt → extraction → duplicate check → review uncertain fields → allocate to project/category → save → export.
4. Ask how profitable a project was → retrieve authorized records → deterministic calculation → show basis, date range and missing costs.

## Business rules
Use integer minor units or decimal money arithmetic; quantities/rates use fixed precision. Define rounding and tax calculation explicitly and test them. Markup = profit/cost; margin = profit/revenue; never interchange. Taxes are user-configured, not inferred as legally correct. Issued documents are immutable snapshots; corrections use void/reissue or credit notes as appropriate. Drafts editable. Estimate states draft/issued/accepted/declined/expired/superseded; invoice states draft/issued/partially_paid/paid/void, overdue derived from due date and balance. Payment states pending/confirmed/failed/refunded; only verified events or explicitly labeled manual records affect cash totals. Do not count estimates as revenue. Cash flow is recorded inflows minus recorded outflows, not a bank balance. No implied completeness without reconciliation.

## Data model
Tenant-scoped business_profiles, customers, service_items, projects, documents, document_versions, document_lines, approvals, invoices, payments, expenses, receipt_assets, expense_categories, notification_jobs, audit_events. Each record has tenant_id, ID, timestamps, version; monetary records have currency. Documents snapshot customer/brand/terms/rates. Payments link invoice and provider event ID; expense receipt hashes support duplicate detection. Archive rather than silently delete issued financial records; retention/deletion policy must be reviewed. Keep business records separate from product catalog while sharing identity, assets and profiles.

## Monetization hypothesis
Free: 3 documents/month, 5 receipt scans, limited assistant. Pro $14.99/month: document workflows, branding, projects, expense reporting and bounded AI allowance. Business $24.99/month: recurring workflows, multiple brands and higher allowance; release only when capabilities exist. Test annual pricing later. Meter AI and OCR separately, prevent unbounded provider cost. Verify App Store subscription rules and payment processing separation before release. Prices are hypotheses, not validated demand.

## Quality and launch gates
Tenant isolation tests, calculation fixtures, document version and numbering concurrency tests, duplicate webhook/receipt tests, offline draft recovery, accessibility review, PDF rendering tests, consent and audit tests. No external action reported successful until confirmed. Provide privacy notice, export/deletion process, support channel and restore purchases. Pilot with 5–10 businesses; proposed success targets: first document in under 5 minutes, 80% of pilot users complete quote-to-invoice without re-entry, zero critical financial calculation or cross-tenant defects. Track activation, conversion, retention, AI cost per active user and support burden without logging sensitive document contents.

## Open decisions
Naming/trademark availability, payment provider and fees, tax configuration UX, document acceptance mechanism, tenant membership roles, retention policy, AI allowance and exact pricing. Existing codebase and service readiness must be assessed before estimating delivery.
