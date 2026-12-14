// Payments and refunds recorded by hand on an issued invoice (PRD R-30, R-31, R-33; D-35, D-43, D-48, D-50, D-54;
// copy ux-copy M-15 manual variant, M-22, §3.4). PM, 2026-12-13: "Yes, start Get paid". Pure: no I/O.
//
// Every amount is whole cents. Nothing here works out an invoice total: the total comes from the money engine
// (totals) and is passed in. Only manual records exist in this build: verified provider events and pay links
// (R-27 to R-29) need the backend.
//
// The rules:
// - A payment above the balance is capped at the balance (D-54). The extra is kept on the payment as change given or a
//   tip and is never counted as cash collected.
// - A refund is capped at net received (D-48), so net received never goes below $0.00.
// - A refund never reopens an invoice or adds to the balance due (D-35). The part never paid stays owed (C-20, D-43).
// - A deleted record is kept, marked deleted, for the audit trail; it no longer counts. Undo straight after
//   recording removes the record entirely (M-15's Undo).
import { MAX_TOTAL } from './estimate.ts'
import { parseRate } from './estimate.ts'

export const PAY_METHODS = ['Cash', 'Cheque', 'Bank transfer', 'Other app', 'Other'] as const
export type PayMethod = typeof PAY_METHODS[number]

export const MAX_PAYMENT_NOTE = 500

export type MoneyRecord = {
  id: number
  kind: 'payment' | 'refund'
  /** What counts: cents, at least 1. For a payment, never more than the balance when it was recorded. */
  amount: number
  /** A payment's change given or tip above the balance (D-54). Not cash collected. Always 0 on a refund. */
  extra: number
  /** Payments only. */
  method: PayMethod | null
  /** The day the money changed hands (noon, local). */
  on: number
  note: string
  recordedAt: number
  /** Set when the operator deletes it later; the record stays for the audit trail (R-31). */
  deletedAt: number | null
}

/**
 * The invoice's payment status (R-30, ux-copy glossary). Unpaid covers Issued, Shared and Overdue, which invoiceLabel
 * works out from the dates.
 */
export type PaidStatus = 'unpaid' | 'part_paid' | 'paid' | 'partly_refunded' | 'refunded'

export type Settlement = {
  /** Payments that count (the amounts, without any extra). */
  paid: number
  refunded: number
  /** Payments minus refunds, never below 0 (D-48). */
  net: number
  /** What's still owed: the total minus payments. A refund never adds to it (D-35). */
  balance: number
  status: PaidStatus
}

export function settle(total: number, records: readonly MoneyRecord[]): Settlement {
  let paid = 0
  let refunded = 0
  for (const record of records) {
    if (record.deletedAt !== null) continue
    if (record.kind === 'payment') paid += record.amount
    else refunded += record.amount
  }
  const net = Math.max(0, paid - refunded)
  const balance = Math.max(0, total - paid)
  let status: PaidStatus
  if (refunded > 0) {
    // Everything received given back is Refunded, even on a part-paid invoice (Q-170; PM, 2026-12-14). Any other refund
    // is Partly refunded, which takes precedence over part-paid (R-30, C-20, D-43). A refund never adds to what's owed
    // (D-35): the part never paid is still owed, so the invoice stays under Unpaid and can still be Overdue.
    status = net === 0 ? 'refunded' : 'partly_refunded'
  } else if (paid === 0) status = 'unpaid'
  else status = balance === 0 ? 'paid' : 'part_paid'
  return { paid, refunded, net, balance, status }
}

/** The status word (ux-copy glossary). Null for unpaid, where the dates decide: Issued, not shared · Shared · Overdue. */
export function statusWord(status: PaidStatus): string | null {
  switch (status) {
    case 'unpaid': return null
    case 'part_paid': return 'Part-paid'
    case 'paid': return 'Paid'
    case 'partly_refunded': return 'Partly refunded'
    case 'refunded': return 'Refunded'
  }
}

/** "1,168.88" or "$1,168.88" → 116888 cents. Null when it isn't an amount of at least one cent. */
export function parseAmount(text: string): number | null {
  const cents = parseRate(text.trim().replace(/^\$/, ''))
  return cents !== null && cents >= 1 && cents <= MAX_TOTAL ? cents : null
}

export type PaymentCheck =
  | { ok: true; recorded: number; extra: number }
  | { ok: false; message: string }

/** D-54: a payment above the balance is recorded up to the balance; the rest is the extra. */
export function checkPayment(entered: number | null, balance: number): PaymentCheck {
  if (balance <= 0) return { ok: false, message: 'Nothing is owed on this invoice.' }
  if (entered === null) return { ok: false, message: 'Enter the amount you received, like 500 or 1,168.88.' }
  return entered > balance ? { ok: true, recorded: balance, extra: entered - balance } : { ok: true, recorded: entered, extra: 0 }
}

export type RefundCheck = { ok: true; amount: number } | { ok: false; message: string; over: boolean }

/** D-48: a refund is at most net received. */
export function checkRefund(entered: number | null, net: number): RefundCheck {
  if (net <= 0) return { ok: false, message: 'Nothing has been received on this invoice, so there’s nothing to refund.', over: false }
  if (entered === null) return { ok: false, message: 'Enter the amount you gave back, like 200 or 200.50.', over: false }
  if (entered > net) return { ok: false, message: 'That’s more than you received', over: true }
  return { ok: true, amount: entered }
}

/**
 * A payment can be deleted only while the refunds still fit in what's left; otherwise net received would go below
 * $0.00 (D-48). Delete the refund first [H — PM].
 */
export function canDeletePayment(records: readonly MoneyRecord[], id: number): boolean {
  const target = records.find((r) => r.id === id && r.kind === 'payment' && r.deletedAt === null)
  if (!target) return false
  const after = settle(Number.MAX_SAFE_INTEGER, records.filter((r) => r.id !== id))
  return after.paid >= after.refunded
}

/** Where the invoice stands after one more record, for the confirmation and the refund sheet's preview. */
export function afterRecording(total: number, records: readonly MoneyRecord[], next: Pick<MoneyRecord, 'kind' | 'amount'>): Settlement {
  return settle(total, [...records, { id: -1, kind: next.kind, amount: next.amount, extra: 0, method: null, on: 0, note: '',
    recordedAt: 0, deletedAt: null }])
}
