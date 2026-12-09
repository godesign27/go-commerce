# What a sent estimate looks like: market research

Desk research, 9 Dec 2026. It answers: what does a small trade business's estimate look like when the client gets it, and what is Keel missing? It was prompted by the practice job card ("Replace porch steps · Pat Henley · $850.00 · One line · rate set by you · Share estimate"), which reads as an internal record, not something to send a client.

Sources are help-centre and product pages, not hands-on use of each app. Plan limits and prices change, so treat them as indicative. Legal notes are not legal advice.

## 1. Summary

- **The client never sees the card.** In every app, the client gets a **document**: a branded PDF, a hosted link, or both. Keel's PRD already requires a branded PDF (R-18) and share-sheet sending (R-19). The build has neither yet: no business profile, no PDF and no preview. That gap is the main reason the estimate looks unprofessional, more than the card's design.
- **The market standard has five layers:** who it's from, who it's for, what's being done, what it costs, and how to say yes. Keel's PRD covers the first four apart from a few fields. The fifth, saying yes, is P1 (R-42 online acceptance, R-43 deposits).
- **Fields the PRD doesn't name yet:** contractor licence number, the job-site address, a scope note with exclusions, and a signature line. In several US states the licence number is a legal requirement on home-improvement contracts, and an accepted estimate often becomes that contract.
- **What competitors use to win:** a one-tap "Approve" (with a signature and, often, a deposit) from a link. Then good/better/best options. These are P1 and later in Keel, which is fine for V1 if the PDF itself is excellent.

## 2. What the client receives, app by app

| App | How it's delivered | Client can | Notable |
|---|---|---|---|
| **Jobber** | Email or text link to the **client hub**, plus a downloadable PDF | Approve, request changes, sign (draw or type), pay a deposit ("Approve & Pay Deposit"), tick optional lines | Up to 100 lines. The owner chooses whether the PDF shows quantities, unit prices and line totals. Signature line can print on the PDF. Editing an approved quote removes the signature [1][2][3][4] |
| **Housecall Pro** | Email or SMS | Approve or decline online, e-sign, pick one of several **options** (good/better/best) | Approving one option can decline the others automatically. Side-by-side "proposal" view, possibly an add-on [5][6][7] |
| **Joist** | Email or share | Sign on the spot, pay a deposit online | Deposit as $ or %. A paid deposit creates the invoice automatically. Contract attachment. Pro about $15/month [8][9] |
| **Square Invoices** | Email link | Accept online, choose a **package** (2 to 9) | Deposit as $ or %, milestone schedules, auto-convert to invoice on acceptance [10][11] |
| **Invoice2go** | Email or share | View | Logo, estimate templates, convert to invoice [12] |

**Inference:** the industry has moved from "send a PDF" to "send a link that has a PDF in it". The PDF is still the record the client saves, prints or forwards to a partner. That's why Keel's PRD can start with the PDF and add the link later (R-42).

## 3. The anatomy of a professional estimate

Standard elements, taken from estimate-template guidance [13][14][15][16] and state home-improvement rules [17][18][19][20]. The last column shows where Keel stands.

| Layer | Element | Why it matters | Keel today |
|---|---|---|---|
| **From** | Business name, logo, phone, email, address | Recognition and trust; "look like a real business" (JS-3) | PRD R-2 and R-18. **Not built** |
| | **Contractor licence number** (and insurance, optional) | Required on contracts in CA, MD, NY and others [17][19][20] | **Not in the PRD** → Q-67 |
| **For** | Customer name and contact | Basic | Built (name) |
| | **Job-site address** (can differ from billing) | Trades work at a place; the address is how the client and the crew know which job | **Not in the PRD** → Q-68 |
| **Identity** | Estimate number and version, date issued | Lets both sides refer to it; shows which version is current | PRD R-17, R-18, D-15. Not built |
| | **Valid until** | Protects the price from cost rises [13][16] | PRD R-20, F-15. Not built |
| **What** | Job title and a **scope note**: what's included and **what isn't** | The top source of disputes. Templates list exclusions explicitly [13][14] | Title only. **No scope or exclusions field** → Q-69 |
| | Line items: description, quantity, unit, rate, amount | Transparency. Jobber lets the owner hide unit prices [4] | Built in the model (`estimate.ts`). The PDF layout isn't |
| | Optional photos | Shows the problem | Not planned (Deferred) |
| **Cost** | Subtotal, tax (named rate), **total** | The number the client decides on | Built (math, tested) |
| | Deposit requested | Commits the client, funds materials | P1 (R-43) |
| **Terms** | Payment terms, change-order clause ("extra work is charged separately"), timeline or start date | Sets expectations [14][15][16] | PRD R-2 has "payment terms" and a footer note. No start date or timeline → part of Q-69 |
| | Right-to-cancel notice (some states, home solicitation) | Legal requirement in CT, CA, NY [17][18][20] | **Not covered** → Q-70 |
| **Yes** | Signature line, or online "Approve" | Turns the estimate into an agreement | Recorded by hand (R-20); online is P1 (R-42). **No signature line on the PDF** → Q-67 |

## 4. What this means for Keel

**Fact:** the PRD's R-18 list (name, logo, contact, customer, number, date, lines, totals, tax, terms, expiry) matches the market's core. **Inference:** building R-2 and R-18 as written solves most of "looks unprofessional". The missing PRD fields are small, but two of them (licence number and signature line) have legal weight.

**Inference on the card itself:** the job card in the screenshot is the operator's own view. It shouldn't look like the client document, but it should lead to it. Today "Share estimate" sends something the operator has never seen. The fix in the flow is what the PRD already describes for flow 2: **preview the PDF before sharing**.

## 5. Recommendation

Given this, consider doing it in this order:

1. **Build the branded estimate preview from R-2 and R-18 as specified.**
   - A business profile under My Biz: name, logo, phone, email, address, expiry days, footer note.
   - A document view of the estimate: header, customer, number, dates, lines table, totals, terms, valid-until. It has a "Draft" watermark before Issue.
   - "Share estimate" opens the preview first, then shares the PDF. Practice mode uses a synthetic business profile.
2. **Get PM decisions on Q-67 to Q-70** before the PDF layout is final. The layout is cheap to extend now and expensive to change after snapshot tests exist.
3. **Keep the "say yes" layer on the P1 plan:** online acceptance (R-42), then deposits (R-43). It's the competitors' main advantage, so it's worth reconsidering its priority after the pilot, not before.
4. **Later:** good/better/best options (all four larger competitors have them), photos on estimates.

## 6. Risks and caveats

- Competitor details come from their help pages, which lag the products and vary by plan. Housecall Pro's proposal tool may be a paid add-on. Square's pages disagree on plan access and fees [11].
- State law varies, and these are four states' consumer pages, not a review. Whether a Keel estimate counts as a "home improvement contract" depends on the state and on acceptance. Needs Legal before any wording ships.
- No research with Keel's own users on this yet. The research plan's sessions should show participants a sample PDF and ask what they'd change. [H]
- A richer document has a cost: every field added to the profile is more onboarding. Most new fields can be optional with sensible blanks.

## 7. Sources

Accessed 9 Dec 2026.

1. Jobber, [Quote basics](https://help.getjobber.com/en/articles/quote-basics/)
2. Jobber, [Quote approvals](https://help.getjobber.com/es/articles/quote-approvals/)
3. Jobber, [Deposits on quotes](https://help.getjobber.com/en/articles/deposits-on-quotes/) and [Optional line items](https://help.getjobber.com/es/articles/optional-line-items-on-quotes/)
4. Jobber, [Client document settings](https://help.getjobber.com/es/articles/client-document-settings/) and [What clients see in client hub](https://help.getjobber.com/en/articles/what-do-your-clients-see-in-client-hub/)
5. Housecall Pro, [Create multi-option estimates](https://help.housecallpro.com/en/articles/2883373-create-multi-option-estimates)
6. Housecall Pro, [E-signatures on estimates](https://help.housecallpro.com/en/articles/10040275-e-signatures-on-estimates)
7. Housecall Pro, [Sales proposal tool](https://help.housecallpro.com/en/articles/7216553-sales-proposal-tool)
8. Joist, [App Store listing](https://apps.apple.com/us/app/contractor-estimating-and-invoicing-tool-by-joist/id592163563)
9. Joist, [Start your jobs faster with deposits](https://www.joist.com/blog/start-your-jobs-faster-with-joist-deposits)
10. Square, [Invoices features](https://square.com/us/en/invoices/features)
11. Square, [Request deposits with Square Invoices](https://squareup.com/help/ca/en/article/6581-request-deposits-with-square-invoices)
12. Invoice2go, [App Store listing](https://apps.apple.com/app/id540236748)
13. QuickBooks, [Estimate templates](https://quickbooks.intuit.com/r/accounting/estimate-templates/)
14. Jobber Academy, [Estimate disclaimers](https://getjobber.com/academy/estimate-disclaimer/)
15. FreshBooks, [Estimate terms and conditions](https://www.freshbooks.com/hub/estimates/estimate-terms-and-conditions-sample)
16. Arrivy, [Estimate template](https://www.arrivy.com/free-templates/estimate/) and Buildertrend, [Construction proposals](https://buildertrend.com/blog/blog-construction-proposal/)
17. Connecticut DCP, [What to include in a home improvement contract](https://portal.ct.gov/dcp/knowledge-base/articles/consumer-topics/home-improvement/what-to-include-in-home-improvement-contract)
18. Massachusetts, [Required contract terms](https://mass.gov/info-details/required-contract-terms-in-a-home-improvement-contract)
19. Maryland MHIC, [Contractors](https://labor.maryland.gov/License/mhic/mhiccontractors.shtml)
20. California CSLB, [Contracts and binding agreements](https://www.cslb.ca.gov/Consumers/Hire%5FA%5FContractor/Contracts%5FAnd%5FBinding%5FAgreements.aspx) and New York, [GBS §771](https://www.nysenate.gov/legislation/laws/GBS/771)
