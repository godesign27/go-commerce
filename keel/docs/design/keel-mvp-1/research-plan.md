---
type: design
product: go-commerce-keel
feature: keel
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft
author: ux-lead (user-research)
created: 2026-11-28
updated: 2026-11-28 (all PM decisions D-R1 to D-R6 recorded; incentive, free recruiting, moderator tips, working-title limits)
source:
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (§5 H-1 to H-35, §11 Q-1 to Q-25)
  - keel/docs/prd/keel-mvp-1.md (v3; §9.5, §12, §13 Phase 0, §15)
  - keel/docs/jtbd/keel-jtbd.md (§11 research plan; forces of progress)
  - keel/docs/design/keel-mvp-1/initial-prototype.html (the stimulus)
  - keel/docs/personas/tradesperson.md (the primary persona; recruited against and validated)
published: []
---

# Research plan: Keel MVP 1 — Phase 0 prototype test

**Product:** Keel (GO Commerce) · **Release:** V1 (MVP 1) · **Phase:** PRD §13 Phase 0 · **Owner:** [TBD — owner] · **Status:** Draft

## 1. What this study is, and what it isn't

This plan adds **one study** to Phase 0: a **moderated prototype usability test** of the initial prototype.
In the JTBD's numbering it's **study 11.7**. It doesn't repeat the JTBD's other studies; it takes
participants and evidence from them:

| JTBD study (§11) | What it settles | How this plan uses it |
|---|---|---|
| 11.1 Switch interviews (10 trades, 6 consultants) | The job, forces, beachhead | Our sessions open with a **short** switch interview (15 min). Their verbatims feed §9.3b phrasings. 11.1 participants who meet our screener can be invited back |
| 11.2 Outcome survey | DO-1 to DO-25 opportunity scores | Not repeated. Our screener questions on job volume and devices can be added to it |
| 11.3 Side-by-side quoting test (5 trades) | **D-4: does voice drafting beat their current method?** Time, corrections, missed lines (DO-3, DO-4, DO-25) | **Owns the quantitative D-4 answer.** Our sessions only check whether people *trust and can fix* a draft (RQ-8). The prototype's transcript is canned, so it can't test voice accuracy |
| 11.4 Job-profit diary (5 trades, 2 weeks) | Does the profit view change a pricing decision (DO-20, D-7) | Our sessions test whether the profit card is *understood*. The diary tests whether it's *used* |
| 11.5 Pricing pre-sale | Pro price and first-job-free framing (D-2, KR1) | **Blocked by the name (Q-9)** until cleared. Our sessions test the *moment* of the paywall, not the price |
| 11.6 Desk checks | Name, competitors | The trademark search must finish before any public recruiting or pre-sale that uses the name |

**Goal, in persona terms:** can **Jess** (`keel/docs/personas/tradesperson.md`) — a solo tradesperson who isn't confident with technology — take a first job from description to paid, and understand what it made, with only the app's own help? Does that confirm or correct Jess's proto-persona?

**Evidence status:** there's no user research yet. Everything this study produces is small-sample and
qualitative (n = 10). It tells us what to keep, change or test again. It doesn't validate the business case.

## 2. The name blocker (Q-9)

The product is now **Keel** (PRD D-32, 2026-11-28). It was Bizly until then, a name that clashed with a corporate event booking company [W-17]. Keel still needs a USPTO search (classes 9, 35, 36, 42) and App Store and domain checks; other apps and companies already use "Keel". Until Keel clears, **neither "Keel" nor "QuoteBook" is used in anything public.** The session working title "QuoteBook" stays, for private sessions only.
- **Recruiting materials:** recruitment posts, flyers at suppliers, screener pages and emails say *"a new
  quoting and invoicing app for tradespeople"*. No brand name, no logo, no domain.
- **The pre-sale (11.5):** runs under a **plain description with no brand name** — not "Keel", and not the working title either (**D-R1, decided by the PM, 2026-11-28; refined the same day**).
- **The working title "QuoteBook" is for private sessions only** (PM, 2026-11-28). It never goes in a public post, the pre-sale or recruiting. It's close to existing names:
  - an App Store app called "Quotation Book" (https://apps.apple.com/us/app/id1444719529, accessed 2026-11-28);
  - lapsed "QUOTEBOOKS" trademark filings for sales quoting (https://markinton.com/trademark/quotebooks-87021297, accessed 2026-11-28).

  Fine as a placeholder in a room; not as a public name.
- **Inside sessions:** the prototype uses a **session build** that swaps "Keel" for a neutral working title, **"QuoteBook" [H — working title]**, across the product UI, the PDFs, prompts and copy (**D-R2, decided by the PM, 2026-11-28**).
  - It's a switch in the prototype's controls ("Session build: neutral name"), not a separate file, so the PM's default view still says "Keel".
  - **Private sessions only** (see above). It's a placeholder, not a candidate name.
- **"My Biz" stays in the session build.** It's the PM's label decision (D-13), and RQ-6 tests it.
  - *Does "Biz" hint at the real name?* Faintly. A participant who later sees "Keel" might connect it, but "My Biz" is ordinary trade slang for "my business", and no session material links it to the real name.
  - Recommendation [H]: **keep "My Biz"** in the session build. Changing it would stop RQ-6 testing the label the PM chose. The product is now Keel (D-32), and "My Biz" stays for now. The PRD has a new, non-blocking open question on whether "My Biz" still fits a product called Keel, and RQ-6 tests the label.

## 3. Research questions and decision rules

Each question names what it settles, how it's measured, and a **decision rule**:
- **Keep:** no change needed.
- **Change:** fix it before Round 2 or before stories.
- **Test again:** not enough signal; run it again in Round 2 or the pilot.

"Unaided" means without moderator help; using in-app tips, "?" or Help still counts as unaided.

| ID | Research question | Settles | Measures | Decision rule |
|---|---|---|---|---|
| RQ-1 | **Walkthrough shape.** Does a guided walk through the *real* first job help less tech-confident users finish it, or would they rather practise on a made-up job first? | Q-1, H-10, R-62, DD-05 | Between-subjects in Round 1: half take "Show me", half "Skip". Unaided completion of T2–T4. Leave usage. Preference after seeing the practice intro (M-27) | **Keep the real-job walkthrough** if ≥ 4 of 5 "Show me" participants finish T2–T4 unaided and ≤ 1 voices fear of a real quote going out while learning. **Change to the practice job** (build it for Round 2) if ≥ 2 voice that fear, or the walkthrough group does worse than the Skip group. **Test again** in the pilot if split |
| RQ-2 | **Tips.** Do first-run tips help, or get skipped? | R-61, H-11, Q-7, DD-06, DD-07 | The Skip group (tips on): each tip read (≥ 2 s dwell, or the next action matches), Next, tap-outside, or Skip tips; unaided success on tipped screens vs the walkthrough group; any tip covering something they needed | **Keep** if ≥ 60% of tips are read, Skip tips is used by ≤ 2 of 5, and tipped participants succeed at least as often as untipped ones. **Change** the content or placement of any tip skipped by ≥ 3 of 5. **Change DD-07** if walkthrough participants later get stuck on a screen whose tip was suppressed |
| RQ-3 | **First job summary timing and M-30.** Does "Add what this job cost you?" feel like a natural step after being paid, or a block before the reward? | Q-8, H-26, R-4a, M-30, DD-04 | T7: add a cost or skip on purpose; time to reach the summary; can they state what "profit before your own time" means (0–2) | **Keep costs-first** if ≥ 4 of 5 add a cost or skip knowingly, and ≥ 4 explain profit correctly. **Change** (summary first, costs on the summary) if ≥ 2 see the prompt as an obstacle |
| RQ-4 | **Approval Request density on a phone.** At the Issue and pay-link confirmations, do people know what they're agreeing to *before* tapping? | Q-17, H-18, DD-01, G-04, G-06, M-06, M-07 | Pause at each gate and ask: "What happens if you tap this? Can you change it after? Has the customer got it yet?" Score 0–2 per item | **Keep Rich** if ≥ 4 of 5 score 2 on "fixed and numbered" and "not sent yet" (G-04), and on "full amount, card fee comes off, Keel never sees the card" (G-06). **Change** by moving the missed fact into the sheet's headline if ≥ 2 miss the same item |
| RQ-5 | **iPad.** Do tradespeople use an iPad for quoting or paperwork, and where? On iPad, does the top tab bar work, or would a sidebar? | Q-3, H-31, D-11, R-39, R-63, PRD §15 | Screener device questions (all applicants). iPad block (T12) with 4 iPad users: first-click success on navigation, finding "New" from the Jobs two-column view, preference between the top bar and the sidebar variant | **Keep the top bar** if ≥ 3 of 4 find "New" and "My Biz" on first click and none prefer the sidebar strongly. **Change to the sidebar** in landscape if ≥ 2 miss "New" or prefer it. If < 15% of screener applicants use an iPad for work, **flag to the PM** that iPad-specific design beyond R-63 isn't earning its cost |
| RQ-6 | **"My Biz."** Is it clear what's there, and is "Biz" too casual? | Q-25, H-34, D-13, R-66, DD-15 | T10 first-click: "Change your tax rate", "Get help using the app". Unprompted reactions to the label. Ask what they'd expect under it | **Keep** if ≥ 8 of 10 (both rounds) first-click My Biz for both, and ≤ 1 objects to the tone unprompted. **Change** the label (take "My Business" back to the PM) if ≥ 3 object or ≥ 3 miss it |
| RQ-7 | **Search threshold.** Is 10 jobs the right time for search to appear, and do drafts count? | Q-5, H-33, R-65, D-12 | Screener: jobs quoted per month. T11 with the 12-job account: find a customer's invoice; recover from no match. Probe: "With only a few jobs, would you look for a search?" | **Keep 10** if most participants quote ≥ 10 jobs within ~6 weeks (they reach search soon) and none hunt for search in the 1-job account. **Lower it** if ≥ 3 look for search in T9 with fewer jobs. The drafts-count rule goes to the PM with the job-volume data |
| RQ-8 | **Trusting and fixing a draft.** Do people believe the prices came from *their* rates, and can they fix a blank line? (Voice vs current method: owned by 11.3) | D-4, R-12, JS-1, JS-2, DO-25, H-15, H-17 | T3: point to where a price came from; set the missing rate; time to a clean draft; reactions to "Nothing was guessed" | **Keep** if ≥ 4 of 5 point to the source unaided and set the rate in < 60 s [H]. **Change** the source label or the unpriced flag if ≥ 2 can't. Report trust concerns verbatim to 11.3 |
| RQ-9 | **Plain language.** Do people understand "issue", "void" and "pay link" from the in-app explanations? | R-61 wording rule, H-13, DD-08, M-06, M-07, M-23 | After each term's first appearance: "In your own words, what does this do?" Scored 0 (wrong), 1 (partial), 2 (right) | **Keep** a term's wording if ≥ 8 of 10 score 2. **Rewrite** any term with ≥ 3 zeros. "Void" is the riskiest: a permanent action |
| RQ-10 | **First job free, then Pro.** Does the summary feel like the value of the free job, and the Pro offer like a fair next step rather than a trap? | D-2, R-3 to R-5, H-27 | T8 reactions; "What happens if you tap Not now?" (does it block their records?); words used about the offer. Price isn't tested (11.5 does that) | **Keep** if ≥ 4 of 5 describe the summary as useful and correctly say "Not now" keeps their records. **Change** the paywall copy if ≥ 2 believe their records are locked |
| RQ-11 | **What the research can say about D-5 to D-9.** | Q-10, D-5 to D-9 | See §4: each is a probe, not a pass/fail | Evidence summary per decision, handed to the PM before stories. The PM decides; the research informs |
| RQ-12 | **Accessibility.** Can someone using large text or VoiceOver complete the core path? | R-52 | T2–T4 with 2 participants who use these settings | **Change** anything that blocks them. Every blocker is severity "blocks task". Not a WCAG certification (see §7) |

## 4. RQ-11: how the study informs the unconfirmed decisions D-5 to D-9

| Decision (PM-proposed) | What the sessions can show | Where it comes from |
|---|---|---|
| D-5 V1 scope | Features participants reach for that aren't there (reminders, export, import of past customers, deposits) | Unprompted requests; switch interview "what would stop you switching" |
| D-6 A quote is the job | Whether they think in "jobs" that hold quote, invoice, costs and profit together, or in separate documents | T9 (finding who owes) and T11 language; "Where would you look for…?" |
| D-7 Positioning on job profit | Whether the profit card is the screen they value most | End-of-session: "Which part would make you pay for this?", ranked |
| D-8 Free-job replacement | How often their quotes are declined or go quiet (if often, the replacement rule matters) | Switch interview: last 5 quotes, how many won |
| D-9 Refunds at the provider | Whether refunds happen at all in their work, and where they'd expect to do one | Switch interview probe; reaction to "void blocked" in T9b |

## 5. Participants

### 5.1 Who and how many
**Recruit against the primary persona: Jess, the solo painter** (`keel/docs/personas/tradesperson.md`, a proto-persona).
- **Profile:** solo, residential, labour plus materials, tech comfort around 2 of 5, iPhone, sometimes an iPad.
- **Validation:** the sessions test the persona's [H] claims as well as the design. The persona's "Research gaps" list is a checklist for the switch-interview block (§6.3).
- **10 solo residential tradespeople**, in **two rounds of 5**, so Round 2 tests the fixes from Round 1.
  - **Rounds of 5:** enough to find most of the problems that block a task. Not enough to measure rates.
  - **Trades:** at least 3 of handyman, painter, small remodeler, flooring installer; no trade above 4 of 10.
  - **Comfort with technology:** **at least 7 of 10 rate themselves 1–3 of 5** ("I usually need help setting up a new app"). This is D-10's audience. Include up to 3 more confident users as a check.
- **iPhone required** for the phone tasks, since V1 is iOS (D-11). **4 of the 10 also use an iPad for work**: they do the iPad block.
- **Android users:** screened out of the sessions, but **counted** from the screener, which feeds the PRD's iOS-only question (§15).
- **Accessibility:** **2 of the 10** use larger text or VoiceOver day to day. If none can be found through trade channels, record that and add an assistive-technology session in the pilot.
- **No consultant comparison group.** Consultants aren't designed for in V1 (D-1), and 11.1 already interviews 6 of them. A comparison wouldn't change any V1 design decision.
- **Variant split in Round 1** (RQ-1, RQ-2): 3 + 2 between "Show me" and "Skip", swapped in Round 2 so each arm gets 5 across the study.

### 5.2 Screener (draft — wording [H])
Builds on the JTBD 11.1 screener, and screens for the primary persona (Jess, `keel/docs/personas/tradesperson.md`). Answers are anonymised to role and segment, and no real names appear in this plan or in notes.

| # | Question | Include | Disqualify |
|---|---|---|---|
| S1 | Which best describes your work? | Residential trade (handyman, painter, remodeler, flooring, other residential) | Commercial-only; not a trade |
| S2 | How many people work in the business, including you? | Just me (subcontractors occasionally is fine — note it) | Any employees on payroll |
| S3 | In the last 30 days, how many quotes or estimates did you send? | 3 or more | Fewer than 3 |
| S4 | About how many jobs do you quote in a typical month? | Record a number (for RQ-7) | — |
| S5 | How do you quote today? | Mix across: paper or text; Word, Docs or a spreadsheet; a free invoicing app; a paid trades app (quota: no more than 4 of 10 from any one) | Uses a full field-service suite with a crew |
| S6 | What phone do you use for work? | iPhone | Android only (thank, record, exclude) |
| S7 | Do you use an iPad or tablet for work? Where? (van, desk, home, on site) | Record. Quota: 4 iPad users | — |
| S8 | How comfortable are you setting up a new app on your phone? (1 = I usually need help · 5 = no problem) | Quota: ≥ 7 of 10 at 1–3 | — |
| S9 | Do you use larger text, VoiceOver or another accessibility setting on your phone? | Quota: 2 of 10 | — |
| S10 | Do you, or a close friend or relative, work for a software company that makes quoting or invoicing apps, or for this project's team? | No | Yes |
| S11 | Are you in the US and do you bill in US dollars? | Yes | No |
| S12 | Could you come to a 75-minute session (in person, or video with your phone) in [dates]? | Yes | No |

## 6. Method and sessions

### 6.1 Format
- **Method:** moderated, think-aloud, **75 minutes** (longer than usual, because less tech-confident participants need time).
- **Where:** in person, at a supplier counter, a coffee shop or the participant's van/home office [H].
- **Stimulus devices:** the prototype runs on a **moderator-supplied iPhone** (and iPad for the iPad block). It loads the local prototype file, so nothing is published.
- **Remote fallback:** a video call where the participant views the moderator's shared phone screen and directs the taps. That's weaker for touch, so remote sessions are capped at 3 of 10.
- **Team:** **the PM moderates** (D-R3, decided 2026-11-28), with 1 note-taker.
  - **Agents prepare:** the discussion guide (§6.3), a moderator cheat sheet (§6.5), the note-taking template (§8), draft consent forms (Legal approves the wording), and the synthesis (`research-synthesis`).
  - **The risk:** the PM knows the design and wants it to work. §6.4 and §6.5 are there to keep the sessions neutral.
- **Stimulus limits to tell participants:**
  - the voice transcript is pre-recorded (they tap the mic, but the words are fixed);
  - the client paying is simulated;
  - prices and names are invented.

### 6.2 Prototype set-up per task
The tasks use the prototype's existing states and Simulate options, so no new build is needed for Round 1, apart from the variants below.

**Prep before Round 1** (owner: ux-lead):
1. **Sidebar variant for iPad landscape** (RQ-5). Done: Simulate → "iPad navigation".
2. **Neutral name in the stimulus** (D-R2). Done: Simulate → "Session build: neutral name". Turn it **on** for every session.
3. **Practice-job flow:** only if Round 1 triggers RQ-1's "change" rule (D-R4).

| Task | Scenario (read to the participant) | Prototype start (Key task flow) | Settings | RQs |
|---|---|---|---|---|
| T1 | "You've just downloaded this app. Set it up for your business." | Onboarding → walkthrough offer (flow 1, flow 9) | Round 1: half pick "Show me", half "Skip" (moderator assigns) | RQ-1, RQ-2 |
| T2 | "You've just walked a painting job at Pat's house. Get a price ready to send." | New job by voice (flow 1) | Default | RQ-1, RQ-2, RQ-8, RQ-12 |
| T3 | "Check the price and get it ready for Pat." | Draft with the unpriced line → Set rate → review | Default | RQ-4, RQ-8, RQ-9 ("issue") |
| T4 | "Send it to Pat." | Issue (G-04) → share (flow 2) | Default | RQ-4, RQ-9 |
| T5 | "Pat said yes by text, and you added an hour of caulking. Bill Pat." | Accept → convert → extra work → issue invoice (flow 3) | Default | RQ-11 (D-6) |
| T6 | "You'd like Pat to be able to pay by card." | Pay link (G-06) → share (flow 4) | Default | RQ-4, RQ-9 ("pay link") |
| T7 | "Pat has paid. Find out what this job made you." | Paid → M-30 → cost → profit card (flows 6, 7) | The moderator triggers "client pays" | RQ-3 |
| T8 | (continues) | First job summary → Pro offer | Default | RQ-10, RQ-11 (D-7) |
| T9 | "A week later: who still owes you money?" + 9b "You made a mistake on an invoice that's been paid. What can you do?" | Money → Owed (flow 5); void blocked | State `owed`; then `voidBlocked` | RQ-9 ("void"), RQ-11 (D-6, D-9) |
| T10 | First clicks: "Change your tax rate" · "Get help using the app" | Home (flow 8) | State `home` | RQ-6 |
| T11 | "You've been using the app for a few months. Find the invoice for Pat Henley." Then: "Find the job at the gutter repair." (no match) | Jobs search (flow 10) | Simulate "Account with 12 jobs" | RQ-7 |
| T12 (iPad users) | "Back home at your desk on the iPad: see who owes you, then start a new estimate." | iPad landscape, Owed beside the invoice (flow 11) | Device: iPad landscape; then the sidebar variant | RQ-5 |

**Rotation:** T1–T8 run for everyone. T9–T11 rotate so each participant does at least two, with every task done by at least 5 of 10. T12 runs only for iPad users and replaces one rotating task.

### 6.3 Discussion guide (75 min)
| Time | Block | Content |
|---|---|---|
| 0:00–0:05 | Welcome and consent | Purpose (a new app idea, not finished; testing the app, not them); recording consent; incentive; it's fine to say "I'd give up here" |
| 0:05–0:20 | **Short switch interview** | "Walk me through the last job you quoted, from the site visit to getting paid." Tools, workarounds, who else is involved (spouse, accountant). Last 5 quotes: how many won (D-8). Last time they tried, kept or dropped an app, and why (forces: push, pull, anxiety, habit). Do they use an iPad, where? Any refunds in the last year (D-9)? |
| 0:20–0:30 | T1 | Onboarding and the walkthrough offer |
| 0:30–0:50 | T2–T6 | The quote-to-invoice path, think-aloud. Pause at G-04 and G-06 for the RQ-4 questions and the RQ-9 comprehension check |
| 0:50–1:00 | T7–T8 | Paid → costs → profit → summary → Pro |
| 1:00–1:08 | Rotating tasks (T9–T12) | As assigned |
| 1:08–1:13 | Debrief | Single Ease Question (1–7) for the whole job; "Which part would make you pay?" (rank: voice draft, prices from my rates, pay link, who owes me, profit card); "What would stop you using this?"; "What were you looking for that wasn't there?" (D-5); My Biz label reaction (if not already raised) |
| 1:13–1:15 | Close | Thanks, incentive, can we contact you for the pilot? |

**Moderator rules:**
- Neutral prompts only ("What are you looking for?", "What do you expect that to do?").
- Don't explain a term before the RQ-9 check.
- Let them struggle for **60 seconds** before offering help, then record the assist.

### 6.4 Moderating tips for a first-time moderator

The PM moderates, so these are the habits that matter most.
- **Neutral prompts only.**
  - Use: "What are you looking for?" · "What do you expect that to do?" · "What would you do next?" · "Tell me more about that."
  - Never: "Did you see the button?" · "Was that easy?" · "Would you use this?"
- **No leading questions,** and don't name the thing they're looking for. Say "Find out who still owes you", not "Open Money → Owed".
- **Let silence work.** Count to ten in your head before speaking. People fill silence with what they're really thinking.
- **Never help unless the protocol says so.**
  - The rule is **60 seconds of struggle**, then one neutral nudge ("Where else might it be?"). After that, help and **record the assist**.
  - Helping early hides the problem the session is there to find.
- **Don't defend or explain the design.** If they criticise it, say "That's really useful — what would you expect instead?" You're not there to persuade them.
- **Don't explain a term before the RQ-9 check** ("issue", "void", "pay link"). Ask what they think it means first.
- **Watch, don't only listen.** What people *do* beats what they *say* they'd do. Note hesitations over 5 seconds and where their eyes or finger go.
- **Ask about the past, not the future.** "Tell me about the last quote you sent" beats "Would you quote by voice?"
- **Keep to time.** If a task runs long, end it kindly ("Let's move on — that's exactly what we wanted to see") and record it as not completed.
- **Thank them for the problems.** "You're not being tested; the app is."

### 6.5 Moderator cheat sheet (one page, printed for each session)
- **Before:** prototype on the test iPhone or iPad; **Simulate → "Session build: neutral name" on**; the right device and navigation setting; state menu at "Research session build: first launch"; recording on; consent signed; incentive or founding-member offer ready.
- **Arm:** "Show me" or "Skip" at T1 (from the rotation sheet), and which rotating tasks (T9–T12).
- **Scenario cards:** T1–T12, read verbatim (§6.2).
- **Pauses:**
  - at G-04: "What happens if you tap this? Can you change it after? Has the customer got it yet?"
  - at G-06: "How much is the link for? Who pays the card fee? Does this app see the card?"
  - after the first "void" and "pay link": "In your own words, what does this do?"
- **Help ladder:** silence → "What are you looking for?" → after 60 s, "Where else might it be?" → help, and mark H.
- **Close:** SEQ 1–7; "Which part would make you pay?"; "What would stop you using this?"; "What were you looking for that wasn't there?"; pilot contact OK?

### 6.6 What to observe and measure (per task)
- **Task success:** Unaided (in-app tips, "?" or Help still count as unaided) · With moderator help · Fail.
- **Time on task**, from the scenario read to its end state.
- **Errors**, and the recoveries they took.
- **Hesitations over 5 seconds**, and where they happened.
- **Help used:**
  - tip read / Next / tap-outside / Skip tips;
  - "?" opened;
  - My Biz → Help;
  - Leave (walkthrough).
- **Comprehension scores** (0–2) for G-04, G-06, "void", and "profit before your own time".
- **First-click correctness** (T10, T12).
- **Verbatims**, anonymised to trade and comfort level (for example "painter, comfort 2/5").

## 7. Accessibility
- **Participants:** two participants use larger text or VoiceOver (S9), on their own settings where possible.
- **Caveat:** the HTML prototype doesn't follow iOS Dynamic Type. Use browser text zoom as a proxy, and note it as a limit.
- **What this finds:** blockers in the flow (order, labels, announcements of drafting and payment status, R-52). It **doesn't** certify WCAG conformance. The `accessibility-review` step comes later and is separate.

## 8. Logistics
- **Recruitment channels** [H]:
  - trade Facebook groups and subreddits;
  - local paint and building supply houses (counter flyers, with the supplier's permission);
  - trade associations' newsletters;
  - re-invites from JTBD 11.1.
  - Never through the PM's own clients in a way that exposes their data.
  - Under the working title only (§2).
- **Incentive (D-R3, decided 2026-11-28):** **$50 per 75-minute session**.
  - 10 sessions come to about **$500**.
  - Budget about **$650–700**, to cover 2–3 no-shows or over-recruits [H].
  - Participants recruited unpaid (§8b) may take the founding-member offer instead, or as well.
- **Every participant's recruiting source is recorded** (paid or free; which channel; stranger or network) in the screener record and the notes, so synthesis can compare groups.
- **Consent and recording:**
  - a written consent form [TBD — Legal wording]: screen and audio recording, use of anonymised quotes, the right to stop at any time;
  - no name-related non-disclosure line is needed: the session build hides the product name (D-R2);
  - recordings kept [TBD — Legal], then deleted;
  - no real customer names or prices captured — if a participant shows their own quote, note its shape, not its contents.
- **Note-taking template** (one row per observation):

  | Session | Participant (trade, comfort 1–5, device, arm, **source: paid/free · stranger/network · channel**) | Task | Observation | Verbatim | Success (U/H/F) | Time | Help used | RQ | Severity |
  |---|---|---|---|---|---|---|---|---|---|

- **Synthesis approach:**
  - Within 24 hours of each session, the note-taker cleans the row set.
  - After each round, an affinity cluster by RQ produces a per-task outcome table (success, time, help) and a decision-rule check per RQ, recorded as keep / change / test again.
  - The output feeds **`research-synthesis`**, which updates the design doc's §5 hypothesis statuses and §11 question statuses.
  - Each insight carries its source (session ID) and the insight format: finding · evidence · impact · recommendation · confidence.

## 8b. Recruiting unpaid participants as well

The PM asked whether we can find people for free. We can, but free recruits come with a bias that works
against the research's main audience (D-10). This section is honest about both.

**Where to find them** [H]:
- **The PM's own network and past contractors:** trades the PM has hired or worked with. Not the PM's own customers in a way that exposes their data.
- **Local trade groups** on Facebook and Nextdoor.
- **Supply-house counters and noticeboards:** paint stores, building suppliers. Ask the manager first.
- **Trade-school instructors:** they know working tradespeople, and recent graduates starting solo.
- **Trade associations:** local painting, remodeling and handyman groups.

**A non-cash offer: "founding member"**:
- **12 months of Pro free at launch**, instead of the $50 or as well as it.
- **It can't be redeemed until launch** (PRD §13 Phase 2). Say so plainly, and don't promise a date.
- **It needs Legal's OK** on terms, and on how it's recorded against entitlements (R-5) [TBD — Legal].
- **Any public post** offering it must use the plain description, with no brand name (§2). The name and working-title question has to be settled before it goes anywhere public.

**The risks, and how to manage them:**
- **Unpaid and network recruits skew** towards friendly (they like the PM and won't criticise), motivated (they already want the product) and **tech-comfortable** people (active in online groups). That's the opposite of D-10's audience, and it flatters the design.
- **Recommendation:**
  - **at least half of the 10 (5 or more) are strangers who aren't confident with technology** (tech comfort 1–3), recruited through paid or neutral channels;
  - **the screener applies to every recruit, paid or free,** with the same disqualifiers and quotas;
  - **no more than 2 of the 10 from the PM's own network**, and the PM doesn't moderate someone they know well (the note-taker leads that session, or swap) [H].
- **Every participant's source is recorded** (§8), so synthesis can check whether free or network participants answered differently. If they did, the strangers' results carry more weight.

## 9. Timeline (inside Phase 0, about 4 weeks)

| Week | This study | Runs in parallel (JTBD §11, PRD §13) |
|---|---|---|
| 0 (prep, 3–5 days) | PM decisions D-R1 to D-R6; screener live; consent form; prototype prep (iPad sidebar variant; optional name swap); pilot session with a non-participant | 11.6 desk checks: **name and trademark search starts (Q-9)**; competitor hands-on |
| 1 | Recruit and schedule; first Round 1 sessions | 11.1 switch interviews; eng platform review; provider shortlist |
| 2 | **Round 1** (5 sessions); quick synthesis at the end of the week | 11.3 side-by-side quoting test; 11.4 diary starts; 11.5 pre-sale **only if the name is cleared or a neutral title is approved** |
| 3 | Prototype changes from Round 1 (2–3 days); **Round 2** (5 sessions) | 11.4 diary continues; 11.2 outcome survey drafted |
| 4 | Synthesis (`research-synthesis`); readout to the PM; design doc §5 and §11 updated | 11.2 survey in field; Phase 0 gate review |

If the name search is slow, nothing here waits on it: the study recruits under the working title.

## 10. Questions this plan will close

| Design doc §11 question | Closed by | Expected output |
|---|---|---|
| Q-1 Walkthrough shape | RQ-1 | Keep real-job / change to practice / test again |
| Q-3 iPad navigation | RQ-5 | Top bar or sidebar on iPad landscape |
| Q-5 Search threshold | RQ-7 (+ screener S4) | Threshold and the drafts rule, as a recommendation to the PM |
| Q-7 Tips after the walkthrough | RQ-2 | DD-07 kept or changed |
| Q-8 First-job summary timing | RQ-3 | DD-04 kept or changed |
| Q-17 Approval Request density | RQ-4 | DD-01 kept or changed |
| Q-23 Target times (cost, draft correction) | RQ-8 (+ 11.3) | Observed times as a starting target |
| Q-25 "My Biz" tone | RQ-6 | Keep or return to the PM |
| Q-10 D-5 to D-9 | RQ-11 | Evidence per decision; **the PM decides** |

**Informed, not closed:**
- Q-6 (M-30 for later jobs) — RQ-3 reactions.
- Q-19 (cost categories) — T7 observations; the 11.4 diary closes it.
- Q-2 (customer management) — T5 and switch-interview language about clients.

**Not touched:**
- Q-9 (name): Legal.
- Q-11 (stack), Q-12 (provider), Q-13 (rounding): engineering.
- Q-21 (video owner), Q-22 (retention): founder and Legal.

## 11. Decisions the PM must make before recruiting

The PM accepted the recommendations on 2026-11-28 ("Accept recommendations"), then decided D-R3 the same day ("Let's do $50, also can we find FREE users?"). **No research decisions remain open.**

| ID | Decision | Options | Status and answer |
|---|---|---|---|
| D-R1 | Pre-sale (11.5) naming while the name isn't cleared | Wait for clearance · a neutral working title approved by the founder | **Decided (PM, 2026-11-28): a neutral working title.** The founder approves the title |
| D-R2 | Product name inside private sessions | Keep "Keel" under consent · swap to a neutral working title in the stimulus | **Decided (PM, 2026-11-28): swap.** Built as the prototype's "Session build: neutral name" option (QuoteBook [H]); "My Biz" kept (§2) |
| D-R3 | Incentive amount and budget; who moderates | [TBD] | **Decided (PM, 2026-11-28): $50 per 75-minute session** (about $500 for 10, plus a no-show buffer); unpaid recruits as well, with a founding-member offer (§8b); **the PM moderates**, with agents preparing the guide, the cheat sheet, the notes template, draft consent forms and the synthesis (§6.1, §6.4, §6.5) |
| D-R4 | Build the practice-job flow before Round 1, or only if Round 1 triggers it | Before Round 1 · only if needed | **Decided (PM, 2026-11-28): only if Round 1 triggers RQ-1's "change" rule** |
| D-R5 | In-person vs remote mix | In person · up to 3 remote | **Decided (PM, 2026-11-28): in person, at most 3 of 10 remote** |
| D-R6 | Android applicants | Exclude but count · include with a loaner iPhone | **Decided (PM, 2026-11-28): exclude from sessions and count** (for PRD §15's iOS-only question) |

**Round 1 prototype prep:**
- **Done (2026-11-28):**
  - the session build with the neutral name (D-R2);
  - the iPad navigation switch, top tab bar vs sidebar on iPad landscape (RQ-5).

  Both are in the prototype's Prototype controls → Simulate, with matching entries in the state menu.
- **Not built:** the practice-job flow (D-R4).

## 12. Limits of this study
- n = 10 is qualitative. Percentages here are decision thresholds for a small sample, not population rates.
- The stimulus is an HTML prototype on a phone. Voice is canned, payment is simulated, and Dynamic Type isn't honoured. Voice accuracy and real-world drafting time belong to 11.3 and the eval set (PRD §9.3).
- A participant's first job here isn't their own job. Reactions to the profit card are about comprehension, not real money; 11.4 covers that.
- Recruiting through trade channels skews toward people active online. Note the channel per participant.
