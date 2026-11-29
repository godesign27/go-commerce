# Anti-persona: Pat, the homeowner who receives the quote

> **Status:** Proto-persona (hypothesis), built from the Bizly JTBD (§1.5, SJ-1, SJ-3, DO-9, DO-10, DO-17) and PRD v3 (R-18, R-19, R-28, R-32, §10). Every claim is **[H]** unless it cites a requirement.
>
> **Role:** **Anti-persona: never a user of Bizly, always a reader.** Pat never downloads the app, has no account, and is never contacted by Bizly. But Pat reads every estimate and invoice, and pays through the pay link.
> - **Design for Pat's trust:** every document and link.
> - **Never design for Pat's use:** no client portal in V1. Online acceptance is R-42, P1.

## Snapshot

**Pat** (invented; the same name as the prototype's synthetic customer) is a homeowner getting the living room
and hallway repainted. Pat gets quotes from two or three painters by text or email, compares them on a phone,
says yes by text, and pays when the invoice arrives.

## What Pat needs to trust and pay (JTBD §1.5)

| Need | Why [H] | How V1 meets it |
|---|---|---|
| **Clarity** | Pat compares quotes. An itemised price looks transparent, not expensive (SJ-3) | Itemised lines, quantities, tax shown separately, a total, the valid-until date; the same snapshot every time (R-17, R-18) |
| **A professional look** | Pat judges the painter partly by the document (JTBD §1.5; SJ-1; DO-9) | A branded PDF: business name, logo, contact details, terms (R-18). No "Draft" watermark on what Pat receives |
| **Knowing which version is current** | Pat may get a revised quote (DO-10) | Version labels on the PDF: "Version 2 · replaces version 1" (proposed, `ux-flows.md` F-16 [H]) |
| **Payment security** | Card details are sensitive; Pat has never heard of the app | A hosted payment page from the provider. **Bizly never sees card data** (R-27, R-28). The share message comes from the painter's own phone, a sender Pat already knows (R-19) |
| **No surprise fees** | A fee added at checkout breaks trust | In Bizly's model, the processing fee is the painter's cost: R-32 counts it against job profit. That it's never added to Pat's total is [H]; it depends on the provider and the PM. Whether Bizly adds any fee on top is [TBD — PM] (PRD §11; proposed none in V1) |
| **Easy to pay** | Less effort means faster payment (DO-17) | One link, for the **full balance** (R-28). Other ways to pay are printed on the invoice when there's no link |
| **Not being chased by a machine** | Pat has a relationship with the painter, not with an app | Bizly never contacts Pat. Reminders are one-off, written and sent by the painter (R-34, P1; EJ-3) |

## Design consequences
- **Everything Pat sees is a snapshot**: what was issued is exactly what's on the PDF (R-17, R-18). Internal states never appear on it: "check this", source labels, profit.
- **Pat's personal data belongs to the painter's records** (PRD §10).
  - Lock-screen notifications show the amount, not Pat's name (`ux-flows.md` F-18 [H]).
  - Exports and logs never carry more about Pat than needed (R-46, R-50).
- **Pat never has to learn Bizly.** The product name appears only discreetly on documents, if at all, which also matters while the name is uncleared (PRD Q-9). Whether "Powered by …" shows on Pat's documents is open [TBD — PM].

## Research gaps
- What makes a homeowner trust a pay link from a small tradesperson they've just met.
- How homeowners compare quotes, and what makes one look "professional" (JS-3).
- Pat isn't recruited in Phase 0. The tradesperson interviews describe Pat second-hand; a few homeowner conversations would test it [H].

**Sources:** Bizly JTBD §1.5, §3 (SJ-1, SJ-3, EJ-3), §5 (DO-9, DO-10, DO-17); PRD v3 R-17 to R-19, R-27, R-28, R-32, R-34, R-42, §10, §11.
