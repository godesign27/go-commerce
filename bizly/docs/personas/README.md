# Bizly personas

Proto-personas for **Bizly** (GO Commerce), the quote-to-paid app for solo service operators. They sit here,
apart from Listly's personas in `go-commerce/docs/personas/`, because the jobs, plans and design system
decisions are different.

> **These are proto-personas.** They're built from the Bizly JTBD analysis (`bizly/docs/jtbd/bizly-jtbd.md`)
> and the PRD (`bizly/docs/prd/bizly-mvp-1.md`, v3), **not from interviews**.
> - The JTBD is itself built from the source package and web research. There is no user research yet.
> - **Every claim is [H]** unless it cites a decision (D-n) or a package rule `[PKG]`.
> - They are **upgraded by Phase 0 research**:
>   - the JTBD switch interviews (§11.1);
>   - the side-by-side quoting test (§11.3);
>   - the job-profit diary (§11.4);
>   - the **prototype test sessions** (`bizly/docs/design/bizly-mvp-1/research-plan.md`), which recruit against the primary persona and validate it.
>
> `research-synthesis` then replaces the [H] tags with evidence (session ID, verbatim anonymised to trade and comfort level) or strikes the claim.

| Persona | File | Plan | Role |
|---|---|---|---|
| Jess, the solo painter | [tradesperson.md](tradesperson.md) | First job free, then Pro (D-2) | **Primary — the beachhead (D-1).** V1 is designed for them |
| Sam, the freelance consultant | [consultant.md](consultant.md) | Pro, if they sign up | Secondary, **later** (V1.2). Can use V1; nothing adapts for them |
| Noor, the event photographer | [photographer.md](photographer.md) | — | **Later.** Waits for deposits and online acceptance |
| Pat, the homeowner who receives the quote | [client-recipient.md](client-recipient.md) | Never pays Bizly | **Anti-persona: never a user, always a reader.** Every document and pay link is designed for them too |

## Build order (D-1)

1. **The tradesperson first.** Solo residential trades are the beachhead (D-1). Wording, templates and suggested actions are written for trades, and there's no configuration by business type in V1.
2. **The consultant next** (V1.2). It needs proposals and statements of work, milestone invoices and projects (R-53, R-54).
3. **The photographer later.** It needs deposits (R-43, P1) and online accept-and-pay (R-42, P1).

## How the personas map to plans (D-2)

- **One app, one paid plan.**
  - Every new account gets **its first job free**: one estimate, every invoice converted from it, the pay link, payments, costs and the profit card (R-3).
  - **Pro** follows ($14.99/month is the package hypothesis, tested in the pre-sale; R-5).
  - There's no free monthly tier and no Business tier in V1 (D-2).
- **The moment of value is the paid first job.**
  1. Jess gets paid on the free job.
  2. The app asks what it cost (M-30).
  3. The first job summary shows what it made.
  4. Then the Pro offer (R-4).

  Jess sees a whole job, including profit, before paying (JTBD forces: "let the first job be done end to end free").
- **Consultants** can sign up and use Pro, but the product doesn't adapt to them (D-1). Photographers would hit the missing deposit step.

## How to use these
- **Design:** decisions trace to a persona's job (JS-n), outcome (DO-n) or need. The design doc's §3 (`bizly/docs/design/bizly-mvp-1/ux-bizly-design.md`) points here.
- **Research:** the Phase 0 screener and test goals recruit against Jess (`research-plan.md` §3, §5).
- **No stereotypes:** each persona describes **how comfortable they are with technology**, not their age.
- **Names:** every name, business and customer here is invented.

## Not yet covered
- **2–10-employee businesses** (crew, office manager): buyer and user separate (R-58, P2).
- **Consultants' and photographers' downstream people:** for example a photographer's couple. Only the tradesperson's client is drawn here.
- **The accountant or bookkeeper** who receives the export (R-40, P1). Three accountant conversations in Phase 0 define what they need (JTBD §11).
