---
type: jtbd
product: go-commerce-keel
feature: keel
feature_type: agentic # V1 includes an assistant that drafts documents from text/voice (B06); a hybrid is agentic. Side-effect type: drafts only, every external action needs approval.
aliases: []
status: draft
author: product-lead (draft for the PM)
created: 2026-11-28
updated: 2026-11-28
source:
  - keel/docs/source/Bizly_PRD.md (v0.1, 2026-11-28)
  - keel/docs/source/Bizly_Roadmap.md (proposed)
  - keel/docs/source/Bizly_Agent_Architecture.md (v0.1)
  - keel/docs/source/GO_Commerce_Product_Roadmap.md (v0.2, 2026-11-28)
  - keel/docs/source/GO_Commerce_Shared_Services.md (v0.2, 2026-11-28)
  - Web research, accessed 2026-11-28 (see Sources)
published: []
---

# Jobs To Be Done: Keel (solo service operators)

> **Renamed:** the product was renamed from Bizly to Keel on 2026-11-28 (PRD D-32). References to Bizly
> below are history (the name check in §11.6) or the source package's file names.

**Prepared by:** product-lead, for the PM · **Date:** 2026-11-28 · **Status:** Draft

## How to read this

**There is no user research behind this document.** Nobody has interviewed a solo consultant, tradesperson
or photographer for Keel. The source package (v0.1, received 2026-11-28, not reviewed by anyone else)
describes a solution, and a solution can't be evidence of a need. So this is a **hypothesis-mode** JTBD,
the same position Listly was in.

Every claim carries one of these tags:

| Tag | Means | How much weight to put on it |
|---|---|---|
| `[H]` | Hypothesis: my reasoning, or what the package assumes about users | Test it before building on it |
| `[PKG]` | The source package says so. It records what was proposed, not what users need | It's a decision input, not evidence |
| `[W-n]` | A public web source, numbered in the Sources list, accessed 2026-11-28 | Mostly vendor pages and third-party pricing aggregators, which often disagree. Confirm on the vendor's own page before you quote a price externally |
| `[TBD — owner]` | Unknown, with the person who should answer it | Open |

No claim about what users do, feel or want is graded higher than `[H]`. Competitor facts are graded
`[W-n]`, and I note where the sources conflict. Most competitor facts come from search-result summaries
of the pages listed; I fetched only Joist's own information page directly. That's weaker than reading
each pricing page, which is why the Sources list says what kind of source each one is.

**What this feeds.** The PRD (next step) traces requirements to the `DO-n` desired outcomes and `JS-n` job
stories below. The initial prototype (the step after) should be built from the beachhead segment's job
stories (§8.1). §10 lists the changes I'd make to the v0.1 PRD scope; it isn't a PRD.

**What I didn't use.** This isn't a ZAIDYN product, so I didn't load the ZAIDYN product-context pack,
personas or design system, and I didn't search Jira or Confluence. GO Commerce has no Keel personas yet
(`docs/personas/` covers Listly only).

---

## Lifecycle & Persona Ownership

There's one job executor per business: the solo operator does every step, from inquiry to tax time.
The executor doesn't change across the lifecycle. **The segment does**, and that's where the jobs
diverge (§1.4).

| Stage | Who does it | Who else touches it |
|---|---|---|
| Inquiry → scope → price | Operator | Client (asks, compares quotes) |
| Quote sent → accepted | Operator | Client (accepts, negotiates, ghosts) |
| Work → costs incurred | Operator | Suppliers (receipts) |
| Invoice → chase → paid | Operator | Client (pays, pays late, pays part) |
| Books → tax time | Operator, often with help `[H]` | Accountant, bookkeeper, or a partner or spouse who "does the books" `[H]` |

---

## 1. Personas

All three come from the package `[PKG]`. None has been validated. They're **proto-personas** `[H]`.

### 1.1 Tradesperson (solo): recommended beachhead (see §9)

A one-person residential trade business, for example a handyman, painter, small remodeler or flooring
installer, who quotes jobs that mix labour and materials `[PKG]`. Works from a truck and a phone, on site
most of the day, and does paperwork at night or on weekends `[H]`. Prices from memory, past jobs and the
supply-house receipt `[H]`. Buys materials per job, so receipts *are* job costs `[H]`.

### 1.2 Consultant or designer (solo)

A freelance consultant, designer or developer who sells engagements scoped in a proposal or statement of
work (SOW) and bills by milestone or retainer `[PKG]`. Works at a laptop `[H]`. Sends a few high-value
documents a month rather than many small ones `[H]`. The main cost is their own time, not materials `[H]`.

### 1.3 Photographer or artist (solo)

Sells packages, takes deposits to hold a date, and cares a lot about branded documents `[PKG]`. Bookings
are seasonal and date-bound `[H]`. The deposit is the moment of commitment, so getting paid *is* the
booking `[H]`.

### 1.4 Where the segments' jobs diverge

The package treats these three as configuration ("terminology, suggested actions and templates by
business type") `[PKG]`. I don't think they're variants of one job. They differ at the steps that matter
most.

| Dimension | Tradesperson | Consultant / designer | Photographer / artist |
|---|---|---|---|
| Core document | Itemised estimate: labour plus materials `[H]` | Proposal / SOW: scope, exclusions, milestones `[H]` | Package quote plus contract `[H]` |
| Where pricing breaks | Forgotten line items, materials prices that move, inconsistent rates `[H]` | Scope creep, unpriced assumptions `[H]` | Discounting packages under pressure `[H]` |
| Device at the moment of quoting | Phone, on site `[H]` | Laptop `[H]` | Either `[H]` |
| Is voice natural? | Plausibly, hands busy on site `[H]` | Weak, they type `[H]` | Weak `[H]` |
| How many documents a month | Many, one estimate plus one invoice per job `[TBD — PM, via interviews]` | Few, high value `[H]` | Seasonal peaks `[H]` |
| Cost side | Materials per job, so receipts matter a lot `[H]` | Their own time, so receipts matter little and time tracking matters more `[H]` | Gear and travel, matters some `[H]` |
| "Getting paid" means | Final invoice, sometimes a deposit `[H]` | Milestones, retainers, net-30 `[H]` | A deposit **before** the work `[H]` |
| Keel V1 fit (package order) | **Good**: estimates, invoices, labour/materials are V1 `[PKG]` | **Poor**: SOW is V1.1 `[PKG]` | **Poor**: deposits need hosted payments (V1.3) `[PKG]` |
| Incumbent set | Joist, Invoice2go, Jobber, Housecall Pro, new AI voice-estimating apps `[W-1,7,8,10,16]` | Bonsai, HoneyBook, FreshBooks, QuickBooks, Word/Docs plus Stripe `[W-11,12,14,15]` | HoneyBook, Dubsado `[W-11,13]` |

### 1.5 Buyer, user and beneficiary

For a solo operator, **buyer and user are the same person**, and that helps: no procurement step. The
conflict sits between the operator and the two people downstream `[H]`:

- **The client** wants a clear, credible quote quickly and an easy way to pay. They judge the operator
  partly by how the documents look `[H]`.
- **The accountant, bookkeeper or partner** wants complete, categorised records once a year or once a
  quarter `[H]`. The operator wants to spend as little time as possible on records.

Keel's "export to accountants rather than replacing accounting software" stance `[PKG]` puts the
accountant's job outside the product. That's right for scope, but it means the export has to be what the
accountant actually asks for. `[TBD — PM, ask 3 accountants who serve sole traders what they ask clients for]`

For the 2–10-employee stage (later), buyer and user separate (owner vs. office manager vs. crew). Leave
that out of this analysis until the solo job is validated.

---

## 2. Core Job

**Terse check (verb + object + clarifier):** "Turn a client's request for work into money in the bank,
without underpricing it or losing track of what it cost."

No solution, technology or emotion in it. It would have been true in 1990.

**Narrative form:**

**When** a client asks me what a job will cost, **I want to** price it confidently, win it, get paid for
it in full and on time, and know what I actually made, **so I can** keep the business profitable without
the paperwork eating my evenings.
*Evidence: `[H]`. No interviews. It's derived from the package's goals (inquiry to quote, approval,
invoice and payment; no repeated entry; understandable project profitability) `[PKG]`.*

**Related jobs (outside the core, but they shape it):**

- **Find the next job** (marketing, leads). Out of scope per the package; Jobber and Housecall Pro sell
  AI receptionists here `[W-9,10]`. `[H]`: out of scope is right.
- **Stay compliant at tax time.** The package excludes tax filing `[PKG]`. The operator still has to hand
  over records, which is the Conclude step below.
- **Run the work itself** (scheduling, dispatch, crew). Jobber and Housecall Pro's home turf. Out of scope
  for a solo beachhead `[H]`.

---

## 3. Emotional & Social Jobs

All `[H]`. In a crowded category, these are probably where the real switching decision gets made, so they
belong in the interview guide (§11).

**Emotional**

- `EJ-1` **When** I'm about to send a price, **I want to feel** sure I haven't forgotten anything or
  priced myself out, **so I can** stop second-guessing it at 11pm. *(price confidence)* `[H]`
- `EJ-2` **When** I think about money, **I want to feel** I know who owes me what and when it's coming,
  **so I can** stop the low-level anxiety about cash. *(money anxiety)* `[H]`
- `EJ-3` **When** a client is late, **I want to feel** the reminder is routine, not personal, **so I can**
  chase without damaging the relationship. *(awkwardness of chasing)* `[H]`
- `EJ-4` **When** tax time comes, **I want to feel** the records are already there, **so I can** avoid
  the shoebox-of-receipts weekend. *(tax-time dread)* `[H]`
- `EJ-5` **When** software does something with my money or my client, **I want to feel** nothing goes out
  without me, **so I can** trust it with my reputation. *(control; the package's "no autonomous sending"
  rule speaks to this)* `[H]`
- `EJ-6` **When** I look back at a month, **I want to feel** I know whether it was a good one, **so I
  can** decide whether to raise prices or take on less. *(being "bad with numbers")* `[H]`

**Social**

- `SJ-1` **When** I send a quote, **I want to come across as** an established, professional business,
  not one person with a text message, **so I can** win against bigger outfits and justify my price. `[H]`
- `SJ-2` **When** my accountant or partner asks for the numbers, **I want to show** organised records,
  **so I can** look in control (and pay less for bookkeeping). `[H]`
- `SJ-3` **When** a client compares quotes, **I want to show** a clear itemised price, **so I can** look
  transparent rather than expensive. `[H]`

---

## 4. Job Steps (Process)

The process for the **beachhead (tradesperson)**. Steps where the other segments differ are marked. All
`[H]`. Workarounds are my guesses at what interviews will find, written down so they can be confirmed or
struck out.

1. **Take the inquiry and work out what's being asked.** Call, text or a neighbourhood app. Often by
   voice, on the move.
   *Breaks down when: details are scattered across texts and calls. Workaround: notes app, memory, a
   photo of a scrap of paper.* `[H]`
2. **See the job and gather what's needed to price it.** Site visit, measurements, photos.
   *Breaks down when: measurements and photos aren't with the quote later.* `[H]`
3. **Work out the price.** Labour hours, materials and quantities, markup, tax.
   *Breaks down when: rates live in the operator's head; materials prices have changed since last time;
   a line item is forgotten. Workaround: last similar quote reused, the supply-house website, a
   spreadsheet.* `[H]`
   *Consultant variant: scope, assumptions and exclusions, then a fee by milestone.* `[H]`
4. **Check the price before sending.** Sanity-check against past jobs and what the client will bear.
   *Breaks down when: there's no record of what similar jobs actually cost.* `[H]`
5. **Send the quote and get a yes.** Professional-looking document, by text or email.
   *Breaks down when: the quote goes out days later and the client has hired someone else; there's no
   clear record of what was accepted. Workaround: a Word template or a free invoicing app.* `[H]`
   *Photographer variant: the yes isn't real until the deposit lands.* `[H]`
6. **Handle changes to the job.** Extra work, changed materials, a change of mind.
   *Breaks down when: the change is agreed verbally and never makes it onto the invoice.* `[H]`
7. **Track costs as the job runs.** Materials runs, supplier receipts.
   *Breaks down when: receipts are lost, or never linked to the job. Workaround: glovebox, photo roll,
   a card statement at year end.* `[H]`
   *Consultant variant: the cost is time, so this step is time tracking, which the package defers.*
   `[PKG]`
8. **Bill the work.** Turn the agreed quote, plus changes, into an invoice.
   *Breaks down when: the operator retypes the quote into a different tool.* `[H]`
9. **Get paid and chase what's late.** Card, bank transfer, cheque, cash, payment apps; partial payments.
   *Breaks down when: the client has no easy way to pay; chasing feels awkward; there's no reliable view
   of who owes what.* `[H]`
10. **Find out what the job actually made.** Price minus materials minus time.
    *Breaks down when: nobody ever does this step. Workaround: "the bank balance looks OK".* `[H]`
11. **Close the books for the period.** Categorised income and expenses to the accountant or tax
    software.
    *Breaks down when: it's done once a year from memory and card statements.* `[H]`

Using the internal Define → Conclude scaffold: steps 3, 9 and 10 (Execute, Monitor, Conclude) are where
I expect the biggest gaps. Step 6 (Modify) is the one demos skip and real jobs always hit `[H]`.

---

## 5. Desired Outcomes

Each ties to a step above. All are `[H]` until interviews and the outcome survey (§11) confirm or remove
them. `DO-n` IDs are stable; the PRD should trace to them.

**Steps 1–2: inquiry and site visit**
- `DO-1` **Reduce** the time it takes to capture job details from a call or site visit into a usable form. `[H]`
- `DO-2` **Reduce** the likelihood that a detail from the site visit (a measurement, a photo, a client
  request) is missing when the quote is priced. `[H]`

**Step 3: pricing**
- `DO-3` **Reduce** the time from finishing a site visit to having a priced quote ready to send. `[H]`
- `DO-4` **Reduce** the likelihood of leaving a billable line item (labour, materials, disposal,
  travel) off a quote. `[H]`
- `DO-5` **Reduce** the variation in the rate charged for the same type of work across quotes. `[H]`
- `DO-6` **Reduce** the likelihood of quoting materials at an out-of-date price. `[H]`

**Step 4: checking**
- `DO-7` **Increase** the confidence that a quote's price matches what similar past jobs actually cost
  and earned. `[H]`

**Step 5: sending and acceptance**
- `DO-8` **Reduce** the time from finishing a quote to the client having it. `[H]`
- `DO-9` **Increase** the likelihood that the client sees the business as professional from the quote
  alone. `[H]`
- `DO-10` **Reduce** ambiguity about exactly which version of a quote the client accepted. `[H]`

**Step 6: changes**
- `DO-11` **Reduce** the likelihood that agreed extra work isn't billed. `[H]`

**Step 7: costs**
- `DO-12` **Reduce** the likelihood that a job cost (receipt) is lost or not linked to its job. `[H]`
- `DO-13` **Reduce** the time it takes to record a job cost while on the move. `[H]`

**Step 8: billing**
- `DO-14` **Reduce** the amount of information re-entered between quote and invoice. `[H]`
- `DO-15` **Reduce** the time from finishing a job to the invoice being in the client's hands. `[H]`

**Step 9: getting paid**
- `DO-16` **Reduce** the time from invoice sent to payment received. `[H]`
- `DO-17` **Reduce** the effort it takes the client to pay. `[H]`
- `DO-18` **Reduce** the effort and awkwardness of chasing a late payment. `[H]`
- `DO-19` **Increase** the certainty of how much each client owes right now. `[H]`

**Step 10: profit**
- `DO-20` **Increase** the confidence in knowing what a finished job actually made, including what
  wasn't recorded. `[H]`
- `DO-21` **Reduce** the time it takes to see whether a month was profitable. `[H]`

**Step 11: books**
- `DO-22` **Reduce** the time it takes to hand the accountant a complete, categorised record for the
  period. `[H]`
- `DO-23` **Reduce** the likelihood that a business expense is missed at tax time. `[H]`

**Cross-cutting (trust in an assistant)**
- `DO-24` **Reduce** the likelihood that anything reaches a client that the operator didn't approve. `[H]`
- `DO-25` **Reduce** the time spent correcting what the assistant drafted. `[H]` *(If correcting takes
  longer than typing it, the assistant loses. This is the outcome the AI has to win on.)*

---

## 6. Pain Points

**No verbatims exist.** These are the pains I'd expect interviews to surface, written as hypotheses to
test, not as quotes. Don't put them in a deck as findings.

- Quotes get done at night, from memory, after a full day on site `[H]`.
- Losing jobs because the quote went out days later than a competitor's `[H]`.
- Underquoting and only realising when the job's finished `[H]`.
- Retyping the same job from the quote into the invoice, and again into a spreadsheet for taxes `[H]`.
- Not knowing who owes what without scrolling through texts and the bank app `[H]`.
- Hating chasing money `[H]`.
- Receipts faded, lost or mixed with personal spending `[H]`.
- Paying for a big field-service tool and using 10% of it, or trying a free tool and finding it doesn't
  handle labour plus materials well `[H]`.

---

## 7. Supporting Quotes / Data

**User verbatims:** none. `[TBD — PM, from the interviews in §11]`

**Market data used** (competitor facts, not user evidence) is in §7c and the Sources list.

**Reference artifacts:** the five source files (frontmatter); the Listly strategy review
(`docs/strategy/strategy-review-2026-11.md`) and recommendation
(`docs/strategy/listly-recommendation-2026-11.md`) for the pricing precedent.

---

## 7b. Request Phrasings

**Empty on purpose.** `feature_type` is `agentic` (the V1 assistant drafts from text and voice), so the
PRD's prompt-surface section will need real phrasings. None exist. Writing examples here would be exactly
the mistake this section exists to prevent: they'd come out too formal and too close to the feature's
name.

**Capture in every interview (§11):** ask the operator to describe their last job "as if you were leaving
a voicemail for someone who'll write the quote", and record it word for word. Also record how they'd ask
"how did that job do?" and "who owes me?" in their own words.

| Utterance (verbatim) | Who said it | Source + date |
|---|---|---|
| `[TBD — PM, from interviews]` | | |

---

## 7c. Competing Alternatives and the Differentiation Test

### What the operator uses today instead

| Alternative | What it gets right | Where it fails the job | Evidence |
|---|---|---|---|
| **Do nothing** (verbal price, a text message, memory) | Zero effort, zero cost, fast | DO-4, DO-9, DO-10, DO-19, DO-20; looks unprofessional | `[H]` |
| **Word or Google Docs templates** plus email | Free, familiar, looks fine | Retyping (DO-14), no payment status (DO-19), no job cost | `[H]` |
| **Spreadsheets** | Flexible, holds rates and past jobs | Not client-facing; manual; breaks on the phone | `[H]` |
| **A general AI chat app** used to draft a quote | Free or already paid for; fluent | No rate memory, no record, no invoice or payment; it can't do the arithmetic you'd trust | `[H]`; I didn't research usage |
| **Free invoicing: Wave** | Free Starter plan with unlimited invoices and estimates; Pro about $19/mo (one Wave page shows $16, possibly a promotion); cards 2.9% + $0.60 on Starter | Wave branding on free invoices; not built for labour plus materials quoting `[H]` | `[W-4]` |
| **Free invoicing: Square Invoices** | No monthly fee on the free tier; you pay processing; Plus about $49/mo | No AI features found in the results; general-purpose `[H]` | `[W-5]` |
| **Free invoicing: Zoho Invoice** | Described by Zoho as "forever free"; Zia AI generates insights and reminder email text; third-party says natural-language invoice creation (unconfirmed) | Third-party reports caps (users, projects, invoices a year), unverified | `[W-6]` |
| **Trades: Joist** | Estimates and invoices for contractors; Basics $10/mo with online payments (card, ACH, Tap to Pay, deposits, milestone payments) included; AI note improver; no free plan, 14-day trial | AI estimate tools reportedly added to Basics in early October 2026 (a pricing tracker); Joist's own page didn't list them; **conflicting** | `[W-1,2,3]` |
| **Trades: Invoice2go** | Mobile invoicing; Starter about $6–8/mo; 30-day trial | No AI pricing or features found; aggregators disagree on price | `[W-7]` |
| **Trades: Jobber** | Full field-service; **Jobber Voice** (beta) builds quotes by voice in the mobile app, across all plans, since 2025; quote automations on higher plans; AI receptionist add-on about $29/mo | Built for crews; more than a solo operator needs `[H]`; prices higher than solo tools | `[W-8,9]` |
| **Trades: Housecall Pro** | Field-service; Basic about $59/mo on annual billing ($79 monthly); AI "team" (analyst, coach, marketing) reportedly included; CSR AI call answering is an add-on | Expensive for one person `[H]`; sources conflict on AI inclusion | `[W-10]` |
| **New AI voice-estimating apps** (Smart Scope, WalkQuote, EZ-Estimates, QuoteIQ, Clear Estimates) | Spoken or typed job description to a line-item estimate, some matched to the contractor's price book or a cost database | Mostly estimate-only, not quote → invoice → paid → profit `[H]`; claims are vendor marketing | `[W-16]` |
| **Creatives: HoneyBook** | Proposals, contracts, invoices, payments; HoneyBook AI included on all plans; about $36/$59/$129 a month; card fee on top | Expensive for low-volume freelancers `[H]`; a community thread complains about a price rise tied to AI features | `[W-11]` |
| **Creatives: Bonsai** | Proposals, contracts, invoices from the Essentials plan, about $25/mo monthly or $19 annually | AI features: sources conflict | `[W-12]` |
| **Creatives: Dubsado** | Workflows, proposals, contracts; about $335/yr Starter, $525/yr Premier since a December 2025 restructure | No AI found in results | `[W-13]` |
| **Accounting: FreshBooks** | Invoicing plus accounting; Lite about $21–23/mo after a March 2026 price rise; Lite caps at 5 clients; proposals need Plus | No AI on Lite found | `[W-14]` |
| **Accounting: QuickBooks** | Solopreneur about $10–20/mo (promotions vary); Intuit Assist AI agents draft invoices for review and send reminders with approval (beta) on Essentials and above, which suggests not Solopreneur | Accounting-first; not a quoting tool `[H]` | `[W-15]` |

### Is Keel's proposed edge actually differentiated?

| Proposed edge | Who already does it (2026-11-28) | Verdict |
|---|---|---|
| **Voice or text "describe the job → priced estimate"** | Jobber Voice (all plans, beta) `[W-8]`; Smart Scope, WalkQuote, EZ-Estimates, QuoteIQ `[W-16]`; Joist reportedly `[W-2]`, conflicting `[W-1]`; any AI chat app `[H]` | **Not differentiated.** It's becoming table stakes in trades within about a year `[H]`. Like Listly's photo → listing: the way in, not the product. |
| **Rate memory** | Price books and saved items exist in trade tools; Smart Scope matches to the contractor's price book `[W-16]`. Whether anyone *learns* rates from past quotes and flags drift automatically: `[TBD — PM, hands-on check of Joist, Jobber, Smart Scope]` | **Weak.** Saved rates are table stakes. "It noticed you charged $45/hr last time and $60 this time" might be different; unverified. |
| **Quote → invoice → paid, no retyping** | Every tool converts an estimate to an invoice; Joist, Wave, Square, Zoho, HoneyBook all take payment `[W-1,4,5,6,11]` | **Table stakes**, and **Keel V1 falls short of it** because it has no way to take payment (see §7d). |
| **Honest profit per job** (materials and costs against price, with missing data shown) | Field-service tools offer job costing on higher tiers `[TBD — PM, verify Jobber and Housecall Pro tier]`; free invoicing tools don't appear to do per-job profit `[H]` | **The most plausible differentiator**, especially at a solo price point and on a phone. The package's "no implied completeness" rule (show what's missing) is a real honesty difference `[PKG]`. Needs receipts linked to jobs, which the package puts in V1.2. |
| **An assistant that never sends without approval** | QuickBooks' AI drafts invoices for review and sends reminders with approval `[W-15]` | **Necessary, not differentiating.** It's the trust floor. Users won't choose Keel for it, but they'd leave over its absence `[H]`. |
| **One app instead of four** (the consolidation thesis) | Wave, QuickBooks and FreshBooks already combine invoicing with expenses `[W-4,14,15]`; Joist and Jobber combine quotes, invoices and payments `[W-1,8]` | **Not new on its own.** Consolidation helps the builder (one codebase) more than the user `[H]`. |

**Judgment `[H]`:** no single feature differentiates Keel. The defensible position, if there is one, is a
narrow combination for a narrow segment: **"Quote it from the driveway, get paid, and know what you
actually made on every job, for one person, on a phone, for less than a field-service tool."** The proof
point is DO-20 (honest job profit). The voice estimate is how people come in.

### 7d. Is an invoice tool without payments credible at V1?

**Probably not, for this market `[H]`.** The evidence is structural:

- Every free alternative already lets the client pay: Wave (Starter, with fees) `[W-4]`, Square (free
  tier, processing fees only) `[W-5]`, Zoho Invoice (payment gateways) `[TBD — verify on Zoho's page]`.
- Joist includes online payments, deposits and milestone payments on its $10 Basics plan `[W-1]`.
- The photographer segment's job (deposit holds the date) can't be done without payments at all.
- DO-16 and DO-17 (get paid faster, easier to pay) are arguably the outcomes the operator cares about
  most, and V1 doesn't touch them.

The package defers hosted payments to V1.3 for good reasons: verified webhooks, partial and refund
states, provider choice, compliance `[PKG]`. **Two cheaper options for V1 `[H]`:**

1. **"Pay with what you already use."** The operator adds their existing payment link or handle (a
   card-payment link, a bank-transfer detail, a payment app) to the business profile. It's printed on
   every invoice. The operator marks it paid by hand; the package already includes manual payment
   recording in V1 `[PKG]`. Almost no engineering, no webhook risk, no card data. It doesn't reconcile
   automatically, and the UI must say so.
2. **A single hosted payment link per invoice through one provider**, with one verified "paid" webhook
   and nothing else (no partials, refunds or recurring). More engineering, but it closes DO-16 properly.
   `[TBD — engineering, effort estimate after Phase 0]`

I'd do option 1 in V1 and option 2 as the first follow-up, not V1.3. That's the PM's call (§12).

> **Decided 2026-11-28 (PRD D-3):** the PM put option 2, hosted payment links from one provider with
> verified webhooks, into V1. Manual payment recording stays. See `keel/docs/prd/keel-mvp-1.md` §9.6.

---

## 8. Job Stories

Each traces to a step (§4) and outcome (§5). All are `[H]`; evidence is "none yet" for every one, so I
haven't repeated it per story. The PRD should copy the `JS-n` IDs.

### 8.1 Tradesperson (beachhead): build the prototype from these

**JS-1. Quote it before I leave the driveway**
**When** I've just walked a job and I'm back in the truck, **I want to** say what the job is and get a
priced, itemised quote I can check and send, **so I can** get it to the client before anyone else does.
Traces to: steps 2–3, 5 · Outcomes: DO-1, DO-3, DO-8, DO-25
Acceptance criteria:
- A spoken or typed description produces a draft with separate labour and materials lines, quantities
  and units.
- Every price on the draft comes from the operator's saved rates or is visibly marked "no saved rate,
  please set one"; nothing is priced from a guess without saying so.
- The draft asks for missing facts (client, tax, a quantity) rather than filling them in silently.
- Totals are calculated by the deterministic money engine, never by the model.
- The operator can edit any line, and the edit is faster than retyping the line `[TBD — target from
  usability test]`.
- Nothing is sent until the operator chooses the recipient and approves it.
- Without a network connection, the draft is saved and can be finished later.

**JS-2. Don't forget anything, don't undercharge**
**When** I'm pricing a job like ones I've done before, **I want to** be reminded what I charged and
included last time, **so I can** avoid leaving money on the table.
Traces to: steps 3–4 · Outcomes: DO-4, DO-5, DO-6, DO-7
Acceptance criteria:
- The draft shows the rate used on the most recent similar job, with its date.
- A rate that differs from the saved rate by more than a threshold the operator sets is highlighted.
- Line items that usually appear on this type of job, but are missing, are suggested, never added
  without approval.
- Materials prices show when they were last updated.
- Suggestions can be dismissed, and a dismissed suggestion isn't repeated on the same quote.

**JS-3. Look like a real business**
**When** I send a quote, **I want to** send something that looks as professional as a big company's,
**so I can** justify my price and win the job.
Traces to: step 5 · Outcomes: DO-9, DO-10
Acceptance criteria:
- The quote is a branded PDF with business name, logo if provided, contact details, terms and expiry.
- It goes out through the phone's own share options to a recipient the operator picks.
- The issued version is fixed; later edits create a new version and the old one stays on record.
- The record shows which version was sent, to whom and when.
- No platform branding on a paid plan `[TBD — PM, pricing decision]`.

**JS-4. Turn the yes into an invoice without retyping**
**When** the client says yes, or the job's done, **I want to** turn the accepted quote, plus any extras,
into an invoice in a couple of taps, **so I can** bill the same day.
Traces to: steps 6, 8 · Outcomes: DO-11, DO-14, DO-15
Acceptance criteria:
- An accepted quote converts to an invoice with every line carried over; nothing is retyped.
- Extra work can be added as clearly labelled additional lines before issuing.
- A quote can't be converted twice by accident.
- The invoice gets a unique number and the operator's default payment terms.
- How the client can pay (the operator's payment details or link) appears on the invoice.

**JS-5. Know who owes me**
**When** I'm wondering about cash, **I want to** see who owes me, how much and how late, **so I can**
chase the right people without digging through texts.
Traces to: step 9 · Outcomes: DO-16, DO-18, DO-19
Acceptance criteria:
- One view lists unpaid and part-paid invoices by client, with amount owed and days overdue.
- Recording a payment, full or partial, updates the balance immediately.
- A manually recorded payment is labelled as manual.
- A polite reminder can be drafted for an overdue invoice and sent only after approval.
- The view never presents itself as a bank balance.

**JS-6. Know what the job actually made**
**When** a job's finished, **I want to** see what I charged, what it cost me and what's missing,
**so I can** tell whether I priced it right.
Traces to: steps 7, 10 · Outcomes: DO-12, DO-13, DO-20
Acceptance criteria:
- A job cost can be recorded on the phone in under `[TBD — target]` seconds, with a photo of the receipt
  attached.
- The job shows price, costs recorded and the difference, with the basis (billed or cash received)
  stated.
- If no costs are recorded, the job says so rather than showing 100% profit.
- Markup and margin are labelled correctly and never interchanged (package rule).
- The original receipt photo is kept.

**JS-7. Hand over the year without the dread**
**When** my accountant asks for the year's records, **I want to** export everything categorised in one
go, **so I can** avoid the receipt-sorting weekend.
Traces to: step 11 · Outcomes: DO-22, DO-23
Acceptance criteria:
- One export covers income and expenses for a chosen date range.
- Expenses are categorised, flagged business or personal, and linked to their receipts.
- The export format matches what accountants say they want `[TBD — PM, accountant check in §11]`.
- Uncategorised items are listed, not silently dropped.

### 8.2 Consultant or designer (second segment)

**JS-8. Scope it so it can't creep**
**When** a prospective client describes an engagement, **I want to** turn the call into a proposal with
clear scope, exclusions and milestones, **so I can** stop doing unpaid extra work later.
Traces to: steps 3, 6 · Outcomes: DO-4, DO-10, DO-11
Acceptance criteria: the draft separates scope, assumptions and exclusions; milestones carry amounts
that total to the fee; unclear assumptions are flagged as questions, not filled in; the accepted version
is fixed and recorded; a change of scope creates a new version, not an edit.

**JS-9. Bill each milestone without rebuilding it**
**When** I hit a milestone, **I want to** invoice exactly what the accepted proposal said for it, **so I
can** bill on time without rereading the contract.
Traces to: step 8 · Outcomes: DO-14, DO-15
Acceptance criteria: each milestone converts to an invoice once only; the invoice references the
proposal version; remaining milestones and balance are visible; partial payment is supported.

### 8.3 Photographer or artist (later)

**JS-10. The deposit is the booking**
**When** a client picks a package and a date, **I want to** send a quote they can accept and pay a
deposit on in one go, **so I can** lock the date without chasing.
Traces to: steps 5, 9 · Outcomes: DO-10, DO-16, DO-17
Acceptance criteria: the client can accept and pay the deposit from the same link; the date isn't shown
as held until payment is confirmed; the balance and due date are clear on both sides; a failed deposit
is visible as failed.
*This story can't be met without hosted payments, which is why the segment doesn't fit V1.*

---

## 9. Beachhead Recommendation

**Recommend: solo residential tradespeople who quote labour-plus-materials jobs and currently use paper,
templates, free tools or a cheap invoicing app, not a field-service suite. This is the PM's decision;
the reasoning is below, and all of it is `[H]`.**

**Why trades**

1. **The V1 scope already fits them.** Estimates with labour and materials, conversion to invoices, PDF
   and share are all V1 `[PKG]`. Consultants need SOWs (V1.1) and photographers need deposits (V1.3).
   Picking either of them means re-sequencing the roadmap.
2. **Phone-first and voice make sense for them.** Quoting happens on site, away from a desk `[H]`. For
   consultants at a laptop, voice is a gimmick `[H]`.
3. **More documents per job and per month means a paywall gets reached.** One estimate plus one invoice
   per job, several jobs a month `[TBD — PM, confirm in interviews]`. A consultant sending two proposals
   a month may never reach any limit, which is the Listly "Maya" problem again `[H]`.
4. **"Know what the job made" is concrete for them.** Materials are real, per-job costs, so job profit
   is a calculation, not a timesheet. For consultants, profit is mostly their own time, and the package
   defers time tracking `[PKG]`.
5. **The roadmap already pilots them** (alongside consultants) `[PKG]`.

**Why it's still risky**

- **It's the most crowded segment for AI quoting.** Jobber Voice, Joist, and at least five voice-estimate
  apps target exactly this person `[W-1,2,8,16]`. Keel can't win on "voice to estimate".
- **Joist is a direct, cheap competitor**: $10/mo with payments and deposits included `[W-1]`. Keel's
  proposed Pro at $14.99 with no payments in V1 is more expensive and does less on the most important
  step `[PKG]` vs `[W-1]`.
- **Android share among trades** may be high, and Keel is iOS-only at launch `[PKG]`.
  `[TBD — PM, screener question in §11; no data found]`
- **Materials pricing is hard.** If the assistant prices materials it doesn't have a saved rate for, it
  will be wrong in ways that cost the operator money. The architecture's rule ("no invented terms or
  prices") `[PKG]` is right, and it limits how magical the first quote can feel.

**Why not consultants (the close second)**

They're a cleaner fit for AI drafting (long-form scope writing is something models are good at), and
less crowded with *cheap* tools. But their document volume is low, so a monthly free allowance covers
them indefinitely; their key document (SOW) isn't in V1; and their profit job needs time tracking.
**If interviews show consultants' pain is much sharper than trades', switch, and move B07 (SOW) into V1.**

**Why not photographers**

The job runs through the deposit, which needs payments; HoneyBook and Dubsado own the segment's
workflow `[W-11,13]`. Revisit after hosted payments ship.

**How to decide quickly:** run the §11 interviews with trades and consultants in parallel (photographers
optional), score the top outcomes, and pick by which segment has (a) the highest-scoring underserved
outcomes, (b) the weakest current tool and (c) the most documents a month.

---

## Optional deepening

### Opportunity ranking: qualitative, not scored

No importance or satisfaction data exists, so I can't compute opportunity scores. This is a
**qualitative ranking** on frequency × severity × workaround cost, for the tradesperson segment, all
`[H]`. The §11 outcome survey replaces it with real scores.

| Rank | Outcome | Frequency | Severity | Workaround cost | Served by incumbents? |
|---|---|---|---|---|---|
| 1 | `DO-20` Know what a job actually made, including what's missing | Every job | High: underpricing compounds | High: usually not done at all | Poorly at solo price points `[H]` |
| 2 | `DO-4` / `DO-6` Don't leave items off or use stale materials prices | Every quote | High: comes out of profit | Medium: memory, old quotes | Partly (price books) `[W-16]` |
| 3 | `DO-16` / `DO-19` Get paid faster; know who owes what | Every invoice | High: cash | Medium: texts, bank app | Well, by tools with payments `[W-1,4,5]`; **Keel V1 doesn't serve it** |
| 4 | `DO-3` / `DO-8` Priced quote to client fast after the site visit | Every quote | Medium–high: lost jobs | Medium: evenings | Increasingly well (voice quoting) `[W-8,16]` |
| 5 | `DO-12` / `DO-23` Job costs captured and not lost by tax time | Weekly | Medium: tax and profit | High: shoebox weekend | Partly (expense apps, accounting tools) `[W-4,15]` |
| 6 | `DO-14` No retyping quote → invoice | Every job | Medium | Low–medium | Well: table stakes |
| 7 | `DO-25` Correcting AI drafts takes less time than writing them | Every AI draft | Make-or-break for the assistant | n/a | Unknown: no independent accuracy data `[W-16]` |

**Top 5 underserved outcomes (for the report):** DO-20, DO-4/DO-6, DO-16/DO-19, DO-12/DO-23, DO-3/DO-8.
Note that #3 is "underserved by Keel V1", not by the market.

**Cheapest way to get real scores:** a 15-question outcome survey (importance and satisfaction, 1–10, for
DO-1 to DO-25) to 50–100 screened solo tradespeople, recruited through trade communities. It costs a
week and a small incentive budget. `[TBD — PM, budget]`

### Forces of progress (tradesperson switching from their current tool)

| Force | What it is here | Evidence |
|---|---|---|
| **Push** (today is intolerable) | Quotes at night; lost jobs to faster quoters; underpricing found too late; not knowing who owes what; tax-time receipt sorting | `[H]` |
| **Pull** (the new way attracts) | Quote from the truck by talking; it remembers my rates; it tells me what the job made; it never sends anything without me | `[H]` |
| **Anxiety** (fear of switching) | "Will it price wrong and cost me money?"; "Will it send something to a client I didn't mean?"; "Will my old quotes and clients come with me?"; "Another subscription I'll forget to cancel"; "Will it look worse than what I send now?" | `[H]` |
| **Habit** (keeps them where they are) | The Word template that works; the free tool already set up with clients' details; a spouse or partner who runs the books their way; "the bank balance tells me enough" | `[H]` |

**Judgment `[H]`:** anxiety about pricing errors and unapproved sending, plus the habit of a free tool
already set up, will beat pull for most of them. To reduce anxiety, rather than adding pull:

- **Show the basis of every price** (saved rate, last job, or "not set") so the operator never wonders
  where a number came from. That's JS-2's acceptance criteria.
- **Make "nothing goes out without you" visible** on every send screen, not just true in the backend.
- **Import clients and saved items** from a CSV or the current tool on day one, so switching costs
  minutes, not an evening. `[TBD — PM, which import sources matter, from interviews]`
- **Let the first job be done end to end free**, so the operator sees a whole job, including profit,
  before paying (see the pricing tension in §10).

---

## 10. Implications for the PRD (scope changes, not a PRD)

### Keep

| Item | Why |
|---|---|
| B03 Estimates, B04 Invoices, B05 Documents/exports | Core of the beachhead job (JS-1, JS-3, JS-4) |
| B02 Service catalog and reusable rates | Rate memory is how DO-4/DO-5 get served (JS-2) |
| B06 Assistant, drafts only, asks for missing facts, never sends | Trust floor (EJ-5, DO-24); keep the architecture's "no model arithmetic" and "no invented prices" rules exactly |
| Manual payment recording in V1 | JS-5 needs it |
| The business rules (money arithmetic, immutable issued versions, markup ≠ margin, no implied completeness) | They're the honesty that makes DO-20 credible |
| The quality and launch gates | Financial and cross-tenant defects would end trust permanently `[H]` |

### Change

| Item | Change | Why |
|---|---|---|
| **B12 Payments (V1.3)** | Add a minimal "how to pay" to V1 (operator's own payment link or details on the invoice, manual mark-paid). Move one-provider hosted links with a single verified paid event to the next release, ahead of receipts | §7d: every competitor takes payment; DO-16/DO-17 |
| **B09/B10 Receipts and expenses (V1.2)** | For trades: move a **minimal job-cost capture** (amount, job, photo attached, no extraction) into V1. Keep OCR extraction, duplicate checks and categories in V1.2 | DO-20 is the main differentiator and needs costs linked to jobs; OCR is the expensive part, not the record |
| **B11 Insights (V1.2)** | Replace with one V1 "job profit" card per job (price, recorded costs, what's missing). Keep dashboards and the assistant's "how profitable was X" for later | Narrower, deterministic and cheap; it carries the positioning |
| **B08 Projects (V1.1)** | For trades, a quote is the job. Treat "job" as the quote's lifecycle in V1, without a separate project object | Smaller data model and UI; projects matter more for multi-document consultant engagements |
| **Personas and onboarding** | Pick one segment for V1 (recommended: trades). Drop "configure terminology, suggested actions and templates by business type" from V1 | Configuration for three segments is scope that serves none of them well |
| **Monetization hypothesis** | Reconcile with Listly's decision (see below) | Free tier tension |
| **Pilot plan** | "Consultants and tradespeople" becomes "tradespeople", or a deliberate two-segment comparison with the decision rule in §9 | Two segments in a 5–10 business pilot is about 3–5 each: too few to read anything `[H]` |

### Cut from V1, or defer further

- **Versioned style.md and brand profiles**, beyond logo, colours and business details. Keep the
  approval rule for when it returns. `[H]`: operators need "looks professional", not brand governance.
- **The Business tier** (multiple brands, recurring) until the solo job converts. The package already says
  "release only when capabilities exist" `[PKG]`.
- **B13 Recurring billing.** Not a trades job `[H]`; consultants' retainers can wait.
- **Tenant membership roles** for 2–10 employees. Solo first.

### The free-tier tension: flagged, not resolved

- **Keel v0.1 proposes** a free tier of 3 documents a month, 5 receipt scans and a limited assistant
  `[PKG]`.
- **For Listly, the PM rejected a generous free tier** and went paid from launch: 3 free items, then a
  plan. The reasoning was that the free version competes with free built-in tools and doesn't produce
  payers (`docs/strategy/listly-recommendation-2026-11.md`).
- **Keel's situation is the same and arguably sharper.** Wave, Square and Zoho give unlimited invoicing
  for free `[W-4,5,6]`. A *monthly* allowance of 3 documents is worse than free, so it won't win
  free-seekers. One quote plus one invoice is 2 documents, so 3 a month is about 1.5 jobs, which is
  not enough to run a trade business on, so it won't retain them either. And it's a permanent cost line
  for AI and OCR `[PKG]`.
- **Options for the PM:** (a) Listly's pattern: a one-time allowance (for example, the first 3 documents,
  or the first job end to end), then paid; (b) a time-limited trial; (c) keep the monthly free tier as
  acquisition and accept low conversion. I lean (a), framed as "your first job free", because it shows
  the job-profit payoff before the paywall `[H]`. This is the PM's decision.
- **Price check:** Pro at $14.99 sits above Joist ($10, payments included) and Invoice2go (about $6–8),
  and below Jobber and Housecall Pro `[W-1,7,9,10]`. At $14.99 without payments, the price needs the
  job-profit feature to justify it. `[TBD — PM, pre-sale test]`

### A smaller first release

The roadmap estimates V1 at 2–3 weeks `[PKG]`, and the package itself says estimates need a codebase
review `[PKG]`. V1 as written includes profiles, customers, service catalog, estimates, invoices, manual
payments, PDF and share, AI drafting from text and voice, entitlements and App Store purchase/restore,
plus the full quality gates. **That's large for 2–3 weeks `[H]`**, mainly because of the assistant (voice
input, typed tool contracts, approval tokens) and the money engine's test fixtures.

The jobs suggest a smaller V1 that still delivers the whole loop for one segment. *(Superseded in two
places by the PM's 2026-11-28 decisions: voice drafting is in V1 (PRD D-4), and hosted payment links are
in V1 (PRD D-3). The PRD's §9.6 records the V1 scope.)*

1. Business profile, clients (minimal), saved rates.
2. Estimate: manual entry first, AI draft from **text** first; add voice once the text draft is accurate
   enough (DO-25).
3. Branded PDF, share, fixed issued versions.
4. Convert to invoice; "how to pay" details on it; manual mark-paid and part-paid.
5. Job cost capture (amount plus photo) and the job profit card.
6. Purchase and restore, privacy, support (launch gates).

**Out of that V1:** proposals/SOW, projects as a separate object, OCR, insights dashboards, recurring
billing, brand profile versioning, business-type configuration, team roles.

Whether even that fits in 2–3 weeks depends on how much of the shared platform exists.
`[TBD — engineering, after Phase 0]`

---

## 11. Research to Validate (do before or alongside the PRD)

Ordered by what's cheapest and changes the most decisions.

### 11.1 Switch interviews (2 weeks)

- **Who:** 10 solo tradespeople and 6 solo consultants or designers. Optional: 4 photographers.
- **Focus:** the last job they quoted, end to end, and the last time they started or stopped using an
  invoicing or quoting tool (the switch moment).
- **Capture:** job steps and workarounds (§4); the forces (push, pull, anxiety, habit); the emotional jobs
  (§3); verbatim request phrasings (§7b); what their accountant asks them for.
- **Output:** replace `[H]` tags with evidence or strike the claim; confirm or replace the beachhead.

**Screener criteria (all segments)**

| Criterion | Include | Why |
|---|---|---|
| Business size | Sole operator; no employees (subcontractors OK, note it) | Solo is the V1 executor |
| Market | US-based, bills in USD | V1 defaults `[PKG]` |
| Activity | Sent at least 3 quotes or proposals in the past 30 days | Frequency; excludes hobbyists |
| Phone | Record iPhone or Android, and whether they'd switch for a tool | iOS-only V1 risk |
| Current tool | Mix across: nothing/paper/text, Word/Docs/spreadsheet, a free invoicing tool, a paid trades or creative tool | Covers all competing alternatives |
| Recent switch | At least 4 per segment who started or stopped a tool in the past 6 months | Switch interviews need a recent switch |
| Exclude | Uses a full field-service suite with a crew; works for one of the vendors in §7c; is a friend or relative of the team | Bias and segment fit |

**Trades-specific:** quotes labour plus materials; buys materials per job; does at least some quoting
on site or from the truck.
**Consultant-specific:** sells scoped engagements, not hourly-only; bills by milestone or retainer at
least some of the time.

Recruit through trade and freelancer online communities and local trade suppliers' noticeboards, with a
small incentive. `[TBD — PM, channels and budget]` Don't recruit through the PM's own clients or network
in a way that exposes real client data; anonymise every verbatim to role and segment.

### 11.2 Outcome survey (1 week, after interviews)

Importance and satisfaction (1–10) for DO-1 to DO-25, 50–100 screened respondents per segment. Replaces
the qualitative ranking with opportunity scores. See "Optional deepening".

### 11.3 Side-by-side quoting test (1 week, no code needed)

Five tradespeople each quote the same two jobs with (a) their current method, (b) Jobber Voice or a voice
estimate app, and (c) a concierge Keel: they send a voice memo and the PM returns a draft built from
their saved rates. Measure time to a sendable quote, number of corrections, missing line items. That
tests DO-3, DO-4 and DO-25, and whether voice drafting is worth building first.

### 11.4 Job profit diary (2 weeks)

Five tradespeople log each job's price and costs (a simple form plus receipt photos). At the end, show
them the job-profit view. Does it change a pricing decision? This is the test of the main
differentiator (DO-20).

### 11.5 Pricing and trial pre-sale (2 weeks, can run in parallel)

A landing page with a pre-order, split between "first job free, then $X/month" and "3 documents a month
free". Same approach as Listly's pre-sale. Settles the free-tier tension with data instead of argument.

### 11.6 Desk checks (a day)

- **Name:** search results show an existing company called Bizly in corporate event and venue booking,
  with review-site listings, press coverage since 2017, and reported availability through a major travel
  booking platform's business product in 2025 `[W-17]`. Whether that blocks the name for a small-business
  finance app (trademark classes, App Store name availability, domain, search confusion) isn't checked.
  **Open risk.** `[TBD — PM, trademark search before any public use of the name]` *Superseded: the product
  is now Keel (2026-11-28); Keel's availability is tracked in the PRD's §15 name row.*
- **Competitor hands-on:** set up trial accounts on Joist, Jobber and Wave and quote one job in each.
  Resolve the conflicts in §7c (Joist AI estimates; job costing tiers; Zoho payment gateways).

---

## 12. Decisions the PM needs to make before the PRD

> **Status, 2026-11-28:** the PM decided D1, D2 and D3 below, and decided D5 the other way: voice is in
> V1, with eval gates. They're recorded as D-1 to D-4 in `keel/docs/prd/keel-mvp-1.md` §9.6. D2 became "first
> job free, then Pro" (no free monthly tier). D3 became hosted payment links in V1. D4, D6 and D9 are
> carried into the PRD as PM-proposed, to confirm; D7 and D8 are open questions in the PRD's §15.

| # | Decision | Recommendation | Owner |
|---|---|---|---|
| D1 | Beachhead segment | Solo tradespeople (§9); or run the §11.1 interviews first and decide with the rule in §9 | PM |
| D2 | Free tier vs paid from launch | Listly pattern: first job (or first 3 documents) free, then paid; confirm with the §11.5 pre-sale | PM |
| D3 | Payments at V1 | "How to pay" details and manual mark-paid in V1; one-provider hosted link next | PM, with engineering |
| D4 | V1 scope | The smaller V1 in §10, including job cost capture and the job profit card | PM, with engineering after Phase 0 |
| D5 | Voice in V1 or text first | Text first; voice once correction time is below typing time (§11.3) | PM |
| D6 | Positioning | "Know what you actually made on every job", with voice quoting as the way in, not the headline | PM |
| D7 | Name | Run a trademark search before any public use | PM |
| D8 | iOS-only for a trades beachhead | Keep iOS for V1 unless the screener shows a large Android share | PM |
| D9 | Research before PRD, or in parallel | In parallel: write the PRD against the beachhead with `[H]` tags, and update it as interviews land | PM |

---

## Open Questions

| Question | Owner |
|---|---|
| How many quotes and invoices does a solo tradesperson send a month? | PM, interviews (§11.1) |
| What share of target tradespeople use Android? | PM, screener |
| Does Joist include AI estimate tools on Basics today? Sources conflict `[W-1]` vs `[W-2]` | PM, hands-on check |
| Which tiers of Jobber and Housecall Pro include job costing, and at what price? | PM, hands-on check |
| Does Zoho Invoice's free plan include online payment gateways? | PM, desk check |
| What do accountants who serve sole traders want handed to them, and in what format? | PM, 3 accountant conversations |
| Is "Keel" available for this category? Now tracked in `keel/docs/prd/keel-mvp-1.md` §15 (the name row; USPTO search pending). *History: "Bizly" was dropped (PRD D-31, D-32).* | Founder + Legal (see PRD §15) |
| Which payment provider, and what are its fees? (Package open decision) | PM, with engineering |
| How much of the shared platform exists, and what's V1's real effort? (Package Phase 0) | Engineering |
| Is `feature_type: agentic` right? Recorded as agentic because the V1 assistant drafts from text and voice; the side-effect type is drafts only, with approval for every external action. Confirm at the PRD stage | PM |
| What correction time makes an AI draft worth it vs typing? | PM, side-by-side test (§11.3) |
| Is the trades segment's pain sharp enough to switch from a free or $10 tool? | PM, interviews and pre-sale |

---

## Sources

All accessed **2026-11-28**. "Search summary" means I read a search result summary of the page, not the
page itself; treat those as leads to verify. Prices change often and the sources disagree; confirm on the
vendor's own page before quoting any of them externally.

1. Joist, "Official Information About Joist" (vendor; fetched directly; prices stated as of April 2026).
   https://www.joist.com/llm-info/
2. PricingSaaS, Joist pricing diff 2026W41 (third-party tracker; search summary; reports AI estimate,
   invoice and note tools added to Basics, Sep 28–Oct 5, 2026).
   https://pricingsaas.com/companies/joist/diffs/2026W41
3. QuoteIQ, Joist comparison (a competitor's site; search summary). https://myquoteiq.com/compare/joist/
4. Wave, pricing (vendor; search summary) https://www.waveapps.com/pricing ; tech.co, "Wave Invoicing Fees
   and Prices" (third-party; search summary) https://tech.co/accounting-software/wave-invoicing
5. Square, Invoices pricing (vendor; search summary) https://squareup.com/us/en/invoices/pricing ;
   CostBench, Square Invoices plans (third-party; search summary)
   https://costbench.com/software/invoicing/square-invoices/
6. Zoho, "Zoho Invoice free" (vendor KB; search summary)
   https://www.zoho.com/za/invoice/kb/general/zoho-invoice-free.md ; Zoho Invoice AI features (vendor
   help; search summary) https://www.zoho.com/in/invoice/help/ai/ai-features.md
7. PricingSaaS, Invoice2go (third-party; search summary) https://pricingsaas.com/companies/invoice2go ;
   Toolradar, Invoice2go pricing (third-party; search summary) https://toolradar.com/tools/invoice2go/pricing
8. Jobber, "Jobber AI voice and chat (beta)" (vendor help; search summary)
   https://help.getjobber.com/en/articles/jobber-ai-voice-and-chat-beta/ ; MarTech Edge, Jobber AI voice
   campaigns and automated quotes (press; search summary)
   https://martechedge.com/news/jobber-ai-expands-with-voice-campaigns-and-automated-quotes-for-service-pros
9. Contractor ToolStack, Jobber pricing (third-party; search summary; AI receptionist about $29/mo,
   verified September 2026 per the site) https://contractortoolstack.com/software/jobber/pricing/
10. SchedulingKit, Housecall Pro pricing (third-party; search summary)
    https://schedulingkit.com/pricing-guides/housecall-pro-pricing ; Housecall Pro LLM info (vendor;
    search summary) https://www.housecallpro.com/llm-info/
11. Agiled, HoneyBook pricing 2026 (a competitor's blog; search summary)
    https://agiled.app/blog/honeybook-pricing ; HoneyBook pricing (vendor; search summary)
    https://www.honeybook.com/pricing ; HoneyBook community, "Price increase due to sketchy AI features"
    (user forum; search summary)
    https://community.honeybook.com/honeybook-product-talk-7/price-increase-due-to-sketchy-ai-features-6417
12. Bonsai, pricing (vendor; search summary) https://www.hellobonsai.com/pricing ; Taskip, Bonsai pricing
    (third-party; conflicting on AI; search summary) https://taskip.net/bonsai-pricing/
13. Agiled, Dubsado pricing 2026 (a competitor's blog; search summary) https://agiled.app/blog/dubsado-pricing
14. FreshBooks, "Price Change 2026 FAQ" (vendor; search summary) https://www.freshbooks.com/faq-price-change ;
    Lilach Bullock, FreshBooks pricing (third-party; search summary)
    https://www.lilachbullock.com/freshbooks-pricing/
15. Intuit QuickBooks, plans (vendor; search summary) https://quickbooks.intuit.com/money/see-plans/ ;
    NerdWallet, QuickBooks pricing 2026 (third-party; search summary)
    https://nerdwallet.com/business/software/learn/quickbooks-pricing ; Intuit, "AI agents coming to
    QuickBooks Online" (vendor help; search summary)
    https://quickbooks.intuit.com/learn-support/en-us/help-article/alerts-notifications/innovations-ai-agents-coming-quickbooks-online/L3AxZPc8R_US_en_US
16. AI voice-estimating apps (vendor listings and marketing; search summary): Smart Scope
    https://mwm.ai/apps/smart-scope-ai-estimating/6761380768 ; WalkQuote https://apps.apple.com/us/app/id6763958303 ;
    EZ-Estimates https://peerpush.net/p/ez-estimates ; QuoteIQ https://myquoteiq.com/?p=15433 ;
    Clear Estimates https://go.clearestimates.com/ai-estimating
17. Existing "Keel" company (press and review sites; search summary): Skift, 2017
    https://skift.com/2017/04/19/bizly-wants-to-kill-the-traditional-booking-process-for-small-corporate-events/ ;
    Capterra listing https://www.capterra.com/p/169628/Keel/ ; FSR Magazine
    https://www.fsrmagazine.com/industry-news/bizly-brings-corporate-event-expertise-gather-booking-network/
