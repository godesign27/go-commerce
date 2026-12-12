# Keel: next things to do

PM's running list. Remind the PM of the top item when the current build is done.

## 1. Morning briefing from a ChatGPT bot (queued 2026-12-11, after the iPad layouts)

PM, 2026-12-11: "let's put this on our next things to do. once done with the ipad. make a note and remind me."

**Ask:** a ChatGPT bot that reads Keel and gives the operator a morning briefing.

**Why it can't work today:** jobs, estimates and invoices live only on the device ("Invoices are saved on this
device"). There is nothing online for a bot to connect to.

**What it needs:**
- **A backend** that the app syncs its records to. The PRD already expects one for login, Pro entitlements, the
  pay link (R-28), the estimate link (D-83) and now customer change requests and the thread (D-88, R-70, R-71).
- **A read-only connector**, for example a ChatGPT custom GPT action or an MCP server, that summarizes what
  changed overnight.

**Decisions for the PM before building** (none made):
- **D-58:** payment data never goes to the AI. Is sending customer names and amounts to OpenAI acceptable
  (privacy and terms)? The alternative is a briefing that uses counts and statuses only ("2 invoices overdue,
  1 estimate accepted"). [TBD — PM + Legal]
- **Scope:** this is new. It needs a PRD entry (product-lead) with the PM's approval before anything is built.
  [TBD — PM]
- **Order:** build the backend first. It unblocks this, the estimate link, the pay link and customer change requests.
  [H]
