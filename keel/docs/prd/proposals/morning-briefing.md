---
type: prd-proposal
product: go-commerce-keel
feature: morning-briefing
feature_type: agentic # proposed; only if the briefing's wording is written by an AI. A Keel-only briefing (option 3 in §4) would be traditional. [TBD — PM]
status: merged # into keel/docs/prd/keel-mvp-1.md v9.9 as D-89 (PM, 2026-12-12, "Add to PRD"); R-72 to R-77, M-46 to M-50, OQ-55. The PRD is authoritative.
author: product-lead (prd-generator), for the PM
created: 2026-12-12
target: keel/docs/prd/keel-mvp-1.md (v9.8)
source:
  - keel/docs/next-up.md, item 1 (PM, 2026-12-11: "let's put this on our next things to do. once done with the ipad. make a note and remind me.")
  - keel/docs/prd/keel-mvp-1.md v9.8 (D-58, D-62, D-83, D-85, D-88; R-13, R-24, R-28, R-38, R-46, R-50, R-70, R-71)
  - keel/docs/jtbd/keel-jtbd.md (JS-4, JS-5; DO-10, DO-16, DO-18, DO-19, DO-24; read only)
  - keel/src/estimate.ts (`totals()`, the money engine R-13 refers to)
---

# Proposal PR-8: Morning briefing (read-only, opt-in)

**What this is:** the additions I'd make to the Keel PRD if the PM approves. Nothing here is in the PRD, and nothing
here is decided. **The IDs are proposed as the next free ones** after PRD v9.8, whose highest IDs are D-88, R-71 and M-45,
with OQ-54 in the story set and PR-7 in §9.7. If the PRD moves on before approval, they're renumbered at merge time.

| Kind | Proposed IDs |
|---|---|
| Proposal row (§9.7) | PR-8 |
| Decision recording approval (§9.6) | D-89 (written only after the PM approves) |
| Requirements (§9.2) | R-72 to R-77 |
| Messages (§9.3e; intent only, copy by `ux-lead`) | M-46 to M-50 |
| Open questions (story set) | OQ-55 (1) to (12) |

---

## 1. Problem and the job it serves

**Problem.** Each morning the operator has to open Keel and look around to learn what changed overnight: which
estimates were answered, which invoices fell due or went overdue, and, once D-88 is built, whether a customer asked
for changes or wrote. The ask is for a briefing that reaches them before they do that, in a place they already look
(ChatGPT was the example given). `[H]`: no research yet shows operators want this, or want it in ChatGPT.

**The JTBD it traces to.** This is a partial fit. No job in `keel-jtbd.md` covers a morning briefing on its own.

| JTBD item | How it fits | Fit |
|---|---|---|
| **JS-5** "Know who owes me" · DO-16, DO-18, DO-19 | Due and overdue invoices, with amounts owed | Good fit for the invoice part |
| **JS-4** "Turn the yes into an invoice without retyping" · DO-10 | Learning that an estimate was accepted, so it can be invoiced | Partial: it serves the trigger for JS-4, not the job itself |
| **JS-3** "Look like a real business" · DO-24 | Answering customer change requests and messages promptly (D-88) | Weak `[H]` |
| None | "Tell me what changed while I wasn't looking, without opening the app" | **No job covers this.** It's a candidate new job or step, `[H]`, to validate in the JTBD's switch interviews (§11.1) before build. The JTBD isn't edited here. |

**R-38 (Home)** already answers "what needs action" inside the app. The briefing doesn't add new information. It
**pushes** a summary of Home's facts out to the operator, so whether that is worth building is the main question.
`[H]`

## 2. Scope

**In (if approved):**
- A **read-only daily summary of what changed** since the last briefing, or in the last 24 hours `[TBD — PM]`:
  - estimates answered (approved, declined, approved on the link) (R-20, R-42);
  - invoices **due** today `[H: "due" means within N days, TBD — PM]` and **overdue** (R-24);
  - deposits and payments confirmed by the provider (R-28, R-42) `[TBD — PM: in or out]`;
  - customer **change requests** and **new messages** (D-88, R-70, R-71), as counts and who sent them, never the
    message text `[H]`; whether text is ever included falls under §5.
- **Opt-in per operator**, off by default. It can be turned off at any time, and turning it off stops the next
  briefing.
- A time of day chosen by the operator, in the operator's time zone `[H]`.

**Out:**
- **The bot never takes an action.** It never issues, sends, shares, revises, records a payment, sends a reminder,
  replies to a customer or changes any record. It doesn't even offer to do these on the operator's behalf. A
  link that opens the app is the furthest it goes `[TBD — PM: whether links are allowed]`.
- No answering free-form questions about the business ("how much did I make in March?"). That would be a separate
  proposal, and it overlaps with Ask AI (R-68).
- No briefing for the operator's customers.
- No new money calculation. Every figure comes from the existing money engine (R-13, `totals()`).

## 3. Dependency: a backend (blocks everything)

Today jobs, estimates and invoices live only on the phone ("Invoices are saved on this device"). There's nothing
online for a bot, a connector or a push service to read.

- **Needs:** a backend that the app syncs its records to. The PRD already relies on that same backend for login,
  Pro entitlements, the pay link (R-28), the estimate link (D-83) and customer change requests and the thread
  (D-88, R-70, R-71). This proposal adds a reader of that backend, not a second backend.
- **Nothing in this proposal can be built until the backend exists.** The order in next-up.md is "backend first"
  `[H]`, and that order is the PM's to confirm.
- **Sync freshness:** the briefing can only know what has synced. A phone that hasn't synced since yesterday makes
  the briefing stale. R-76 says how that is labelled.

## 4. Delivery options (listed, not chosen) `[TBD — PM]`

| # | Option | What it means | Notes `[H]` |
|---|---|---|---|
| 1 | **ChatGPT custom GPT with an action** | A GPT the operator adds in ChatGPT; it calls a read-only Keel API with the operator's authorization | Needs the operator to have ChatGPT and to link their Keel account (OAuth). Data goes to OpenAI (§5). Whether a GPT can run on a schedule, or only when the operator asks, is `[TBD — eng lead]`. |
| 2 | **MCP connector** | A read-only Keel MCP server that ChatGPT or another assistant connects to | Same data and authorization questions as option 1; it works with more than one assistant. Scheduling `[TBD — eng lead]`. |
| 3 | **Keel's own push or email briefing, with no third-party AI** | Keel puts the summary together itself and sends it as a push notification or email | No data goes to an AI. R-67 sends only payment notifications today, and Keel sends no email (D-36). Either one would need a decision. |

The options can be combined: for example, 3 first and 1 later. They differ mainly in who sees the data and who
writes the words. See §5.

## 5. Privacy under D-58 `[TBD — PM + Legal]`

**The fixed part (D-58, D-62):**
- Payment data (card, bank or routing numbers) never goes to the AI.
- The AI never invents facts.
- Logs are redacted (R-46, R-50).

Customer names, addresses and contact details *may* go to the AI under D-58. D-58 was decided for drafting inside
Keel, though, and whether it extends to sending a daily summary to OpenAI outside Keel is **not decided**.

**Options (not decided):**

| | What goes to the AI | Example briefing `[synthetic]` | Trade-off `[H]` |
|---|---|---|---|
| **(a)** | Customer names and amounts, sent to OpenAI | "Sam Rivera approved estimate E-0012. Invoice I-0007 to Test Painting Co.'s customer is 5 days overdue." | Most useful. Most data leaves Keel. Needs OpenAI's terms and data handling reviewed `[TBD — Legal]`, and the operator told what's sent. |
| **(b)** | Counts and statuses only: no names, no amounts | "1 estimate approved, 2 invoices overdue, 1 change request." | Least data leaves Keel. Less useful, and the operator still opens Keel for the details. |
| **(c)** | Nothing factual. Keel builds the briefing (facts, figures, names) itself, and the AI only rewords a template, or no AI is used at all | Same content as (a) or (b), with Keel's figures inserted after any AI step | No fact can be invented, because the AI never produces one. If the reworded text goes to OpenAI, what's in it is still (a) or (b). |

Whatever is chosen, these always hold:
- the operator's opt-in screen says what is sent and to whom `[copy — ux-lead]`;
- message text from customers (R-71) is never sent unless OQ-54 (6) and this decision both allow it;
- logs hold counts and IDs, never names, amounts or text (LOG-REDACT).

## 6. Requirements (proposed, §9.2)

Priority for all: `[TBD — PM]`. None is P0 for MVP 1 unless the PM says so.

| ID | Title | Requirement | Trace |
|---|---|---|---|
| R-72 | **Opt in, opt out** | The briefing is off by default. The operator turns it on in My Biz, choosing the delivery option (whichever are approved), the time, and seeing what will be sent and to whom (M-46). Turning it off stops the next briefing and, for options 1 and 2, revokes Keel's access token for that connection. | PR-8; D-58 |
| R-73 | **What the briefing covers** | Since the last briefing, or the last 24 hours `[TBD — PM]`: estimates answered (by type); invoices due and overdue, with the amount owed and days overdue; payments confirmed (if in scope); change requests and new messages (counts, D-88). An empty day says nothing changed (M-47); it never sends filler. | JS-5, JS-4; DO-16, DO-18, DO-19, DO-10; R-38 |
| R-74 | **Figures match Keel exactly** | Every amount in the briefing comes from the money engine (R-13, `totals()` and the balance rules built on it), computed by Keel, never by the AI. A figure in the briefing equals the figure the app shows for the same record at the same sync point, to the cent. Unpriced lines are never totalled as zero: they're named as unpriced (D-38). | R-13; D-42 |
| R-75 | **Read only** | The connector and the briefing can only read. No endpoint, tool or action in options 1 to 3 can create, change, send or delete anything. A request to act ("send the reminder") gets M-48 and nothing happens. | PR-8; DO-24 |
| R-76 | **Stale and missing data are labelled** | The briefing states when Keel last synced each device (M-49). If the last sync is older than the threshold `[TBD — eng lead]`, the briefing says so and counts only what it has; it never implies the list is complete. Data it can't read (sync failed, backend unavailable) is reported as missing (M-50), never left out silently. | R-44 (offline) |
| R-77 | **Privacy and logging** | Only the data allowed by the §5 decision goes to the AI. Payment data never goes (D-58, D-62). Logs and analytics hold counts and record IDs, never names, amounts or customer text (R-46, R-50). The AI is told to use only the facts supplied and adds none; any text it returns is checked against the facts Keel supplied before sending `[H — eng lead: how]`. | D-58, D-62; R-46, R-50 |

### Acceptance criteria

**R-72 Opt in, opt out**
1. Given a new operator, then no briefing is sent until they turn it on.
2. Given the opt-in screen, then it shows which data goes where (M-46) for the option chosen, before it's turned on.
3. Given the operator turns it off, then no further briefing is sent, and a GPT action or MCP connection loses
   access at once `[H — eng lead]`.

**R-73 Coverage**
1. Given an estimate approved on the link overnight, then the next briefing lists it under estimates answered.
2. Given an invoice whose due date has passed and which has a balance, then it's listed as overdue with days overdue
   and the amount owed, as on the Invoices → Unpaid view (D-44).
3. Given a change request or a new customer message (R-70, R-71), then it's counted. Its text isn't included unless
   §5 and OQ-54 (6) allow it.
4. Given nothing changed, then the briefing says so (M-47), or isn't sent `[TBD — PM]`.

**R-74 Figures**
1. Given any amount in the briefing, then it equals the app's figure for that record from `totals()` and the
   balance rules, at the same sync point, exactly (integer minor units, no rounding difference).
2. Given an invoice with an unpriced line, then the briefing never shows a total that treats it as zero.
3. Given the AI rewords a briefing (options a or c), then every figure in the output matches a figure Keel
   supplied, character for character; otherwise the reworded text is discarded and the plain Keel version is sent
   `[H — eng lead]`.
4. Test: the eval set gains briefing rows using the existing synthetic fixtures (MF-n); the targets are 0 invented
   figures and 0 mismatched figures.

**R-75 Read only**
1. Given any call to the connector, then it can't change a record (the API exposes read scopes only).
2. Given the operator asks the bot to act, then it replies with M-48 and makes no call that writes.

**R-76 Stale or missing**
1. Given the last sync is older than the threshold, then the briefing opens with when Keel last synced (M-49).
2. Given the backend can't be read, then the briefing (or the failure notice) says the data is missing (M-50) and
   sends no figures.
3. Given two devices, one of them stale, then that's stated `[H]`.

**R-77 Privacy**
1. Given a card or bank number in any record or message, then it never appears in what's sent to the AI (D-62's
   removal applies).
2. Given option (b), then no name or amount is sent to the AI (eval check).
3. Given any log line or analytics event from the briefing, then it holds no name, amount or customer text.

## 7. States (proposed, §9.1)

- **Off:** the default; nothing is sent.
- **Loading:** the connector is fetching. A GPT action or MCP call that's slow says so `[copy — ux-lead]`.
- **Empty:** nothing changed (M-47).
- **Partial or stale:** the last sync is old, or one device hasn't synced (M-49).
- **Error:** the backend is unavailable or the operator's access has expired (M-50, plus a way to reconnect).
- **Offline:** not applicable on the bot side. The phone being offline is what makes the briefing stale (R-76).

## 8. Messages (proposed, §9.3e; intent only, copy by `ux-lead`)

| ID | Trigger | Type | Intent |
|---|---|---|---|
| M-46 | R-72 opt-in | confirmation request | What will be sent, to whom (OpenAI or no one), how often; it can be turned off at any time |
| M-47 | R-73 nothing changed | information | Nothing changed since the last briefing |
| M-48 | R-75 asked to act | information | The briefing can only read; open Keel to do that |
| M-49 | R-76 stale | warning | Keel last synced at a given time; anything after that isn't included |
| M-50 | R-76 missing or error | failure | The briefing couldn't read Keel; no figures are shown; what to try |

## 9. Analytics (proposed addition to R-50)

Events:
- briefing turned on or off (by delivery option);
- briefing sent;
- briefing opened, where the channel can tell;
- briefing stale;
- briefing failed;
- reworded text discarded (R-74 AC 3);
- asked to act (R-75).

Events hold counts and IDs only (LOG-REDACT).

## 10. Metrics (proposed, all `[H]`)

| Metric | Type | Baseline | Target | How measured |
|---|---|---|---|---|
| Operators who turn the briefing on, of active operators | Leading | n/a | `[H]` `[TBD — PM]` | R-50 |
| Operators still opted in after 30 days | Leading | n/a | `[H]` `[TBD — PM]` | R-50 |
| Time from an estimate being accepted to the invoice being issued, opted in vs not | Leading | n/a | `[H]` lower for opted in | R-50 |
| Days from invoice due to paid, opted in vs not | Lagging | n/a | `[H]` lower for opted in | R-50 |
| Briefings with a mismatched or invented figure | Quality | n/a | 0 (R-74) | Eval set and the discard event |
| Briefings sent while stale, and whether labelled | Quality | n/a | 100% labelled (R-76) | R-50 |

No market figures, prices or rates are assumed. Whether the briefing is Free or Pro is OQ-55 (9).

## 11. Risks (proposed, §14)

| Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|
| Sending customer names and amounts to OpenAI breaks the operator's or customer's privacy expectations, or OpenAI's terms don't fit | Medium `[H]` | High | Decide §5 with Legal first; option (b) or (c) as a fallback | `[TBD — PM + Legal]` |
| The AI rewords a figure wrongly or adds a fact | Medium `[H]` | High | R-74 AC 3: check figures and discard on mismatch; option (c) | eng lead |
| A stale briefing is trusted as complete ("no overdue invoices" when the phone hasn't synced) | Medium `[H]` | Medium | R-76 labelling | eng lead, `ux-lead` |
| The briefing repeats Home (R-38) and nobody keeps it on | Medium `[H]` | Low | Validate the job first (§1); measure 30-day opt-in | PM |
| It competes with the backend for build time | High `[H]` | Medium | Build after the backend and the link work it unblocks | PM |

## 12. Open questions (proposed as OQ-55)

| # | Question | Owner | Blocks build? |
|---|---|---|---|
| (1) | Approve PR-8 at all, and in which release? | PM | Yes |
| (2) | Delivery: GPT action, MCP connector, Keel push or email, or a combination (§4)? | PM; eng lead (feasibility, scheduling) | Yes |
| (3) | Privacy option (a), (b) or (c) (§5); does D-58 extend to an external assistant? | PM + Legal | Yes |
| (4) | Is a validated job behind this? Add it to the switch interviews (JTBD §11.1)? | PM | No (recommended before build) `[H]` |
| (5) | Window: since the last briefing, or the last 24 hours? Time of day, and time zone handling? | PM; eng lead | Yes |
| (6) | What counts as "due": today, or within N days? | PM | Yes |
| (7) | Are payments and deposits in the briefing? | PM | No |
| (8) | Does an empty day send "nothing changed", or nothing? | PM; `ux-lead` | No |
| (9) | Free or Pro? Does it follow D-85? | PM | Yes |
| (10) | Can the briefing link into the app (deep link), or is it text only? | PM; `ux-lead` | No |
| (11) | Stale-data threshold, and how several devices are handled | eng lead | Yes |
| (12) | For option 3: does R-67 extend beyond payment notifications, and does D-36 (no email from Keel) change? | PM | Yes, for option 3 |

## 13. What changes in the PRD if approved (for the merge)

- **§9.7:** add PR-8, marked accepted.
- **§9.6:** add D-89, quoting the PM's words.
- **§8:** a non-goal clarification. The bot never acts, and there's no general Q&A over business data.
- **§9.2:** add R-72 to R-77, with the priority the PM sets.
- **Elsewhere:**
  - §9.1: add the states;
  - §9.3: data boundaries, plus eval rows for R-74 and R-77;
  - §9.3e: add M-46 to M-50;
  - R-50: add the events;
  - §12: add the metrics;
  - §14: add the risks;
  - §15: add OQ-55's rows.
- **Version** bump and changelog line.
- **Story set:** new stories for opt-in, coverage, figure checks, read-only, stale labelling and privacy, starting at
  S-101.
