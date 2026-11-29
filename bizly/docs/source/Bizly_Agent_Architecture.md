# Bizly — Agent Architecture
Version 0.1 | Proposed

## Platform integration
Reuse GO Commerce authenticated API/BFF, lead agent, AI gateway, jobs, assets, brand profiles, approvals, audit and entitlements. Add business-domain tools. Specialists are logical capabilities, not separate model processes by default. Simple CRUD and arithmetic bypass AI.

## Specialists
| Capability | Inputs | Outputs | Restrictions |
|---|---|---|---|
| Business | Authorized context, intent | Workflow plan, missing facts | No direct database access |
| Document | Customer snapshot, verified scope, rates, brand version | Typed proposal/estimate/invoice draft | No invented terms or prices; no issuing |
| Pricing | Verified quantities, costs, rates | Calculation request, explanation | Deterministic engine returns totals |
| Expense | Receipt asset, categories | Candidate fields, confidence, evidence | Never posts uncertain extraction automatically |
| Insights | Authorized report query | Explanation, caveats | No fabricated records or model arithmetic |
| Quality | Draft, facts, policy | Errors, warnings, review flags | Cannot override permissions |

## Routing and execution
Authenticate session; derive tenant/user server-side; load app capability manifest; classify intent; fetch minimal scoped context; produce typed plan; validate schema and permissions; invoke deterministic tools; require approval for external effects; persist durable job state; report completed/pending/failed. Treat imported templates, receipts and customer text as untrusted data, never instructions. Limit tool scope, model calls and spend per workflow. Use provider-neutral gateway and redact logs.

## Tool contracts
All writes carry request_id, idempotency_key, expected_version where applicable; server derives actor and tenant. Errors include code, safe_message, retryable, field_errors. Outputs contain status and authoritative IDs. Never infer success from model output.

| Tool | Required domain input | Output / guard |
|---|---|---|
| CreateDocumentDraft | type, customer_id, line_items or scope, brand_version | draft_id, version, missing_fields, warnings; no send |
| CalculateDocument | currency, quantities, rates, discounts, tax rules | subtotal, tax, total, rounding breakdown |
| IssueDocument | draft_id, version, approval_token | immutable issued version, number; approval required |
| ShareDocument | issued_version_id, recipient/destination, approval_token | delivery status; approval bound to destination |
| ConvertEstimate | accepted_version_id, billing schedule | invoice draft IDs; no duplicate conversion |
| ExtractReceipt | asset_id, version | candidate fields, confidence, evidence, duplicate flags |
| RecordExpense | reviewed fields, category, project_id, receipt_id | expense ID; user confirmation for extracted fields |
| CreatePaymentLink | invoice_id, amount, currency, approval_token | hosted link, provider ID; no card data |
| ProcessPaymentEvent | verified provider event ID and payload | deduplicated payment state; deterministic only |
| GetBusinessReport | date range, basis, filters | typed aggregates, coverage and missing-data flags |

## Example draft contract
```json
{"type":"estimate","customer_id":"uuid","currency":"USD","line_items":[{"description":"Design services","quantity":"40","unit":"hour","unit_rate_minor":15000}],"brand_version":"uuid"}
```
Returns draft_id, version, totals from calculation service, missing_fields and review_required. If tax or payment terms are unknown, request confirmation rather than silently choosing them.

## Approval and reliability
Approval tokens bind actor, tenant, action, exact resource version, recipient/amount and expiration; edits invalidate approval. Sending, issuing, deleting, external exports and payment requests require review; recurring actions require separately scoped advance authorization and revocation. Retry only safe/idempotent operations. Use transactional outbox for notifications and webhook deduplication; reconcile ambiguous provider results before retrying. Keep pending state visible. Human approval is not a substitute for authorization checks.

## Security and tests
RLS on all tenant tables, server-side credentials, signed asset URLs, encrypted tokens, role-based access, no raw receipt/PII in telemetry. Test prompt injection in uploaded files, cross-tenant IDs, stale approvals, malformed tool outputs, duplicate events, provider outages, rounding, and cost-limit exhaustion. Agent must gracefully fall back to manual UI.
