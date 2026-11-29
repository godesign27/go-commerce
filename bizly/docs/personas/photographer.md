# Persona: Noor, the event photographer

> **Status:** Proto-persona (hypothesis), built from the Bizly JTBD (§1.3, §1.4, §8.3) and PRD v3 (§6, §13). Every claim is **[H]** unless it cites a decision or `[PKG]`.
>
> **Role:** **Later.** Not designed for in V1 or V1.2 (PRD §6, §13 "Later").

## Snapshot

**Noor** is a solo photographer (an invented person) shooting weddings and family sessions. Noor sells
**packages**, takes a **deposit to hold the date**, and cares a lot about branded documents (JTBD §1.3) `[PKG]`.

| | |
|---|---|
| **Tech comfort** | **Moderate to high (3–4 of 5)** [H]. Comfortable with booking and gallery tools |
| **Devices** | Phone and laptop, either when quoting (JTBD §1.4) [H] |
| **Volume** | Seasonal peaks, date-bound bookings [H] |
| **Cost side** | Gear and travel; matters somewhat [H] |

## Where Noor's job diverges
- **The deposit *is* the booking** (JS-10). The client picks a package and a date, accepts and pays a deposit in one go, and the date isn't held until the payment is confirmed (DO-10, DO-16, DO-17).
- Pricing breaks by **discounting packages under pressure**, not by forgotten lines (JTBD §1.4) [H].
- The core document is a **package quote plus a contract** [H].

## Why Noor waits
- **Deposits:** a deposit invoice is **R-43, P1** (V1.1). Without it, the booking job can't be done.
- **Accept and pay in one link:** the client accepting online is **R-42, P1**. JS-10 needs acceptance and the deposit together from the client's side.
- **Contracts and booking calendars** aren't in any planned Bizly release (PRD §13 lists photographers under "Later").
- V1's hosted payments (D-3) remove the old blocker named in the JTBD, but deposits and online acceptance still keep JS-10 out of reach.

## Research gaps
- Whether photographers would choose Bizly over HoneyBook or Dubsado (JTBD §1.4 incumbents) once deposits exist.
- The JTBD's optional 4 photographer interviews (§11.1) would answer it.

**Sources:** Bizly JTBD §1.3, §1.4, §8.3; PRD v3 §6, §13, R-42, R-43; `[PKG]`. No interviews yet.
