# Persona: Jess, the solo painter

> **Status:** Proto-persona (hypothesis).
> - **Built from:** the Bizly JTBD (§1.1, §1.5, §3, §4 to §6, §8.1, forces of progress) and PRD v3 (D-1, D-2, D-10, D-11, D-13).
> - **Not from:** interviews. Every claim is **[H]** unless it cites a decision or `[PKG]`.
> - **Validated by:** the Phase 0 prototype sessions, which recruit against this persona (`bizly/docs/design/bizly-mvp-1/research-plan.md`). See "Research gaps".
>
> **App:** Bizly, first job free, then Pro
> **Role:** **Primary persona, the beachhead (D-1).** V1's wording, flows, tips and walkthrough are designed for Jess.

---

## Snapshot

**Jess** runs *Cedar & Pine Painting* (invented; the same synthetic business as the prototype). It's a
one-person residential painting business, with a subcontractor for drywall now and then. Jess walks jobs
during the day, paints most days, and does quotes and invoices at night or on Sunday [H] (JTBD §1.1).

*Photo description:* the cab of a work van, a clipboard and a paint-stained phone on the dash, a supply-house
receipt tucked behind the sun visor.

> *Illustrative [H], not a verbatim:* "I know what I charge. I just don't want to type it all out again at ten at night."

## Context

| | |
|---|---|
| **Trade** | Residential interior and exterior painting; small drywall patching. Labour plus materials on every job `[PKG]` |
| **Business** | Sole operator, no employees; occasional subcontractor (JTBD §11.1 screener) |
| **Tech comfort** | **Low to moderate (2 of 5)** (D-10). Uses the phone every day for texts, photos, maps, the bank app and a supplier's app. Gets someone to help set up anything new. Abandons apps that ask too many questions up front [H] |
| **Devices** | **iPhone**, always with them, often with dusty or gloved hands. **Sometimes an iPad** at home for paperwork, bigger text and the bank (D-11) [H — the Phase 0 screener counts how many really do] |
| **Volume** | Several quotes a week; many documents a month: one estimate and one invoice per job [TBD — PM, via interviews] (JTBD §1.4) |
| **Help at home** | A partner sometimes does the books their own way; an accountant once a year (JTBD §1.5, forces: habit) [H] |

## How Jess quotes today [H] (JTBD §4, §6, forces)

1. Walks the job with the homeowner and takes a few photos. Measurements go on the back of an envelope or in the Notes app.
2. Back in the van, or more often at night, works the price out from memory, the last similar job and the supply-house receipt (JTBD §1.1).
3. Types it into a Word template, a free invoicing app, or a text message (JTBD §11.1 screener mix).
4. When the client says yes, **retypes** the same lines into an invoice (DO-14).
5. Gets paid by cheque, cash, a bank transfer or a payment app. Checks the bank app and old texts to see who still owes (DO-19).
6. Rarely works out what a job actually made after paint and supplies. Receipts fade in the van (DO-12, DO-20).

**Workarounds:** reusing an old quote as a template; a notes file of "my prices"; the bank balance as a
rough profit check ("the bank balance tells me enough", JTBD forces: habit) [H].

## Goals

**End goals (what Jess wants done)**
- Get a priced, itemised quote to the client **before leaving the driveway**, before a competitor does (JS-1; DO-3, DO-8).
- Not forget a line, and not undercharge (JS-2; DO-4, DO-5, DO-6).
- Turn a yes into an invoice without retyping (JS-4; DO-14, DO-15).
- Get paid, and know who still owes (JS-5; DO-16, DO-17, DO-19).
- Know what each job actually made (JS-6; DO-20).
- Hand the accountant the year without a lost weekend (JS-7, P1; DO-22, DO-23).

**Experience goals (how it should feel)**
- **"Nothing goes out without me"**: in control of anything that reaches a client or touches money (EJ-5; DO-24).
- Confident in the price, not second-guessing it at 11 p.m. (EJ-1).
- **Not made to feel slow** by the app. Plain words, one thing at a time, help that's there when needed and gone when it isn't (D-10).

**Life goals**
- Evenings back. A business that pays properly for the hours. Raising prices with confidence, not guesswork (EJ-6) [H].

## Frustrations [H] (JTBD §6)
- Quoting at night from memory after a full day on site.
- Losing jobs because the quote went out days after someone else's.
- Finding out a job was underpriced only when it's finished.
- Retyping the quote into an invoice, and again into a spreadsheet for taxes.
- Not knowing who owes what without scrolling texts and the bank app.
- Chasing money, and the awkwardness of it (EJ-3).
- Faded or lost receipts mixed with personal spending.
- Tools that are too big (paying for a field-service suite and using 10% of it) or too thin (free tools that don't handle labour plus materials well).
- **New apps that assume Jess knows the jargon.** "Issue", "void" and "payment link" mean nothing yet (D-10, R-61) [H].

## What "looking professional" means to Jess [H] (SJ-1, SJ-3; JS-3)
- A **branded PDF** with the business name, logo, contact details, terms and a clear expiry, not a text message (R-18; DO-9).
- An **itemised** price that looks transparent rather than expensive (SJ-3).
- Fast: the client has it the same day (DO-8).
- The client can **pay by card** from the invoice, like a bigger company (D-3, R-28; DO-17).

## Money anxiety [H] (EJ-2, EJ-6)
- A low-level worry about cash: who owes, when it's coming, whether the month was good.
- **Distrust of anything that touches money without asking.** Fear that an app will "price it wrong and cost me money" or send something the client shouldn't see (JTBD forces: anxiety).
- Doesn't want another subscription to forget to cancel (forces: anxiety). That's why the first job is free, with no card (D-2).
- **What Bizly does about it:**
  - money is shown as recorded payments, **never as a bank balance** (R-33, R-38);
  - a part payment is labelled as part-paid;
  - a manual payment says "manual" (R-31).

## Tax-time dread [H] (EJ-4; DO-22, DO-23)
- The shoebox-of-receipts weekend.
- Wants costs recorded *as they happen* — a photo of the receipt, against the job (R-36) — so the year is already there.
- The export (R-40) is P1, so V1 eases the dread by **keeping receipts and costs on the job**, not yet by producing the accountant's file.

## Jobs and top outcomes

| Job story (JTBD §8.1) | Top outcomes | Where it lives in V1 |
|---|---|---|
| JS-1 Quote it before I leave the driveway | DO-1, DO-3, DO-8, DO-25 | Flow 1: voice draft, clarifying questions (R-10, R-11) |
| JS-2 Don't forget anything, don't undercharge | DO-4, DO-5, DO-6, DO-7 | Prices only from saved rates, unpriced lines flagged (R-12). Rate hints and missing-line suggestions are P1, and don't appear on a first job |
| JS-3 Look like a real business | DO-9, DO-10 | Branded PDF, fixed versions (R-17, R-18, R-21) |
| JS-4 Turn the yes into an invoice without retyping | DO-11, DO-14, DO-15 | Convert, extra work (R-22, R-23) |
| JS-5 Know who owes me | DO-16, DO-18, DO-19 | Pay link, Owed, manual payments (R-28, R-31, R-33). Reminders P1 |
| JS-6 Know what the job actually made | DO-12, DO-13, DO-20 | Costs and the profit card (R-36, R-37) |
| JS-7 Hand over the year without the dread | DO-22, DO-23 | Export, P1 (R-40) |

**The outcome the AI has to win on: DO-25.** Correcting the draft must be faster than typing it. If it
isn't, Jess goes back to the Word template (JTBD §5).

## What Bizly must do for Jess
1. **Never invent a price.** Every price comes from Jess's saved rates or what Jess said, labelled with its source. Anything else is left blank and flagged (R-12, D-4).
2. **Ask, don't guess**, one question at a time, and only for what's missing (R-11).
3. **Nothing reaches a client or money moves without a clear yes from Jess.** The confirmation says in plain words what becomes permanent (G-04 to G-08; M-06, M-07, M-23; EJ-5).
4. **Show its working.** Every total says how it was calculated; profit says what's missing, never 100% when costs aren't recorded (R-13, R-37).
5. **Work without signal:** drafts, costs and manual payments save on the phone (R-44).
6. **Explain itself the first time, then get out of the way.**
   - A walkthrough of the first real job (R-62).
   - At most 3 tips per screen, skippable (R-61).
   - "?" on every main screen, and Help under **My Biz** (R-62, R-66).
7. **Work on the iPad at the kitchen table** as well as the phone in the van: two columns for Jobs, Owed and the editor (R-63, R-64).

## What Bizly must not do for Jess
- Price from "the going rate" or market data (D-4, ambiguity library).
- Suggest or check a tax rate (R-8). Taxes are set by Jess, and Bizly says it doesn't check them.
- Send anything automatically: no automatic reminders or bulk sends (D-3, R-34, §9.3 autonomy boundary).
- Pretend to be the bank or the accountant: no bank balance, no tax advice (R-33, R-40, PRD §8 non-goals).
- Bury Jess in setup. Every optional onboarding step can be skipped and done later from My Biz (R-1).
- Use jargon without explaining it (R-61 wording rule).

## Tips and help Jess needs (R-61, R-62; DD-06 to DD-08)
- **The walkthrough on the first real job** ("Step n of 6", one plain sentence each, Leave at any time). Whether a **practice job** would feel safer is RQ-1 in the research plan.
- **First-run tips, one at a time,** on:
  - Home (Needs action; New);
  - New job (the microphone; Type instead);
  - the draft (where a price came from; Set rate on a blank line);
  - Review ("Issue makes it final");
  - the invoice (what a pay link is; Share);
  - the profit card;
  - Money → Owed (manual vs confirmed).
- **Plain-language first explanations** of issue, void, pay link, markup and processing fee (R-61). RQ-9 checks they land.
- **"?" on every main screen** for the written steps; the **How-to card** and 2-minute video (captions on), plus written steps that work offline (R-62).
- **Larger text:** some tradespeople use larger text or VoiceOver (R-52). Two of the ten research participants will (research plan §5).

## Scenario: Thursday, after the site visit [H]

Jess finishes walking a living room and hallway at Pat's house and gets back in the van. Jess taps New and
the microphone, and says the job:
- two coats, about twelve hours;
- six gallons of the eggshell;
- patch a few holes;
- haul away the old blinds.

Bizly asks two things, one at a time:
1. "Pat" is new, so it asks for Pat's details.
2. "A few holes" isn't a number, so it asks how many.

The draft shows each price with where it came from. "Haul away" has no saved price, so it's left blank and
flagged. Jess sets $40 and leaves "Save for next time" ticked.

On Review, a tip explains that Issue makes the estimate final. Jess issues it and shares it by text from the
driveway.

Pat says yes the next week. Jess converts the estimate to an invoice, adds an hour of caulking, and includes
a pay link. Pat pays by card. Bizly asks what the job cost. Jess snaps the supply-house receipt, and sees:
**$901.40 profit before your own time**, with nothing missing.

## What success looks like for Jess
- The first estimate is issued within 5 minutes of install (KR2) and finished unaided, with or without the walkthrough (PRD §12).
- Quote → invoice with no line retyped (KR3).
- At least one cost recorded on every finished job (KR6).
- Converts to Pro after the first job, because the summary showed something no other tool did (D-7) [H].

## Risks with this persona
- **Voice may not be natural for every trade or every site** (noise, dust, a client nearby). Typing and the manual editor must be as good (R-9, R-45). The side-by-side test (JTBD §11.3) checks voice.
- **Costs may not get recorded**, which leaves the profit card empty and breaks the positioning (PRD §14).
- **The help may feel patronising** to the more confident users in the segment. Skip on everything, and at most 3 tips per screen (PRD §14).
- **Android:** the share among tradespeople may be large (PRD §15). The screener counts it.
- **"Low tech comfort" may be wrong** for the people active in online trade communities, where we recruit. Research plan §12 notes the recruiting skew.

## Research gaps
- How many quotes a month, and how many jobs reach 10 (the search threshold, R-65; research plan RQ-7).
- Whether Jess really uses an iPad for work, and where (D-11; RQ-5).
- Whether correcting a voice draft beats typing it (DO-25; JTBD §11.3).
- Whether the profit card changes a pricing decision (DO-20; JTBD §11.4).
- Whether the walkthrough helps, or a practice job would feel safer (RQ-1); whether the tips are read (RQ-2).
- What "looking professional" actually requires on the PDF (JS-3).
- The real words Jess uses for the job (JTBD §7b), which replace the placeholder phrasings in PRD §9.3b.

**Sources behind the assumptions:**
- Bizly JTBD (2026-11-28): §1.1, §1.4, §1.5, §3, §4 to §6, §8.1, forces of progress.
- Bizly PRD v3 (2026-11-28): D-1 to D-4, D-10, D-11, D-13; R-1, R-3, R-8, R-12, R-18, R-28, R-33, R-36, R-37, R-61 to R-66.
- The source package `[PKG]`.
- No interviews yet.
