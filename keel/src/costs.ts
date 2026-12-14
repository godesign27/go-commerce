// Job costs and the job profit card (PRD R-36, R-37; D-35, D-48, D-49, D-68, D-70; M-30; stories S-52, S-54, S-85;
// copy ux-copy §3.9, profit card rows). PM, 2026-12-14: "Yes, start it" (See what you made). Pure: no I/O.
//
// Every amount is whole cents. Nothing here works out an invoice total: the total and the pre-tax total come from the
// money engine (totals) and are passed in. Profit is never estimated: missing data is named, not filled in.
//
// The rules:
// - Received before tax (R-37, fix 4, [H] — eng lead + accountant advisor): each payment's pre-tax part is
//   amount × pre-tax total ÷ total, rounded half up (R-13), except the payment that settles the invoice, which takes
//   the remainder (pre-tax total − the earlier parts), so the parts always add up to the pre-tax total (MF-7, MF-8).
// - A refund's pre-tax part is worked out the same proportional way. R-37 gives no remainder rule for refunds
//   (SG-06, [TBD — eng lead + accountant advisor]); net received before tax never goes below $0.00 (D-48).
// - Profit before your own time = billed − costs − fees. After a refund, net received (before tax) takes the place
//   of billed (D-35). Cash view = net received (before tax) − costs − fees.
// - Until a cost is added, profit reads "Costs not added" (D-49): no profit figure is shown, so it never reads as 100%.
// - An estimate isn't revenue: a job with no issued invoice shows "quoted, not billed" and no profit.
// - Processing fees (R-32) come only from a payment provider. Payments recorded by hand have none, so fees are $0.00
//   in this device-only build; the fixtures pass a provider fee in to test the formula.
import { MAX_TOTAL, parseRate } from './estimate.ts'
import type { MoneyRecord } from './payments.ts'

/** The short fixed list (R-36). Not defined yet: SG-11 / design Q-19 [H — PM]. "Fuel and travel" is from ux-copy §3.9. */
export const COST_CATEGORIES = ['Materials', 'Supplies', 'Tools and equipment', 'Subcontractor', 'Fuel and travel', 'Other'] as const
export type CostCategory = typeof COST_CATEGORIES[number]

export const MAX_SUPPLIER = 100
export const MAX_COST_NOTE = 500

export type Cost = {
  id: number
  /** The job it belongs to (the estimate draft's id). Null: not linked to a job yet (S-53); it counts toward no job. */
  draftId: number | null
  amount: number
  /** The day it was paid (noon, local). */
  on: number
  supplier: string
  note: string
  category: CostCategory | null
  recordedAt: number
  /** Set each time it's edited; the earlier values are kept for the audit trail. */
  editedAt: number | null
  /** Set when it's deleted; it's kept, marked deleted, for the audit trail and no longer counts. */
  deletedAt: number | null
  /** The receipt photo, if one was added (R-36): a file on this device, location data removed. */
  receipt: Receipt | null
}

/** A receipt photo kept on this device: the file name under the app's receipts folder, and its SHA-256 (R-55). */
export type Receipt = { file: string; sha256: string }

export type CostInput = {
  amount: number | null; on: number; supplier: string; note: string; category: CostCategory | null
  /** Omitted: unchanged. Null: no receipt (or removed). */
  receipt?: Receipt | null
}

/** The first problem with a cost, in the order the fields appear. Null when it can be saved. */
export function costProblem(input: CostInput, today: number): string | null {
  if (input.amount === null || !Number.isSafeInteger(input.amount) || input.amount < 1 || input.amount > MAX_TOTAL) {
    return 'Enter what it cost, like 84 or 230.50.'
  }
  if (!Number.isSafeInteger(input.on) || input.on > today) return 'Choose today or an earlier day.'
  if (input.supplier.trim().length > MAX_SUPPLIER) return `Keep the supplier under ${MAX_SUPPLIER} characters.`
  if (input.note.trim().length > MAX_COST_NOTE) return `Keep the note under ${MAX_COST_NOTE} characters.`
  if (input.category !== null && !(COST_CATEGORIES as readonly string[]).includes(input.category)) return 'Choose a category from the list.'
  return null
}

/** "84" or "$230.50" → cents. Null when it isn't an amount of at least one cent. */
export function parseCost(text: string): number | null {
  const cents = parseRate(text.trim().replace(/^\$/, ''))
  return cents !== null && cents >= 1 && cents <= MAX_TOTAL ? cents : null
}

function halfUp(numerator: bigint, denominator: bigint): bigint {
  // Every value here is non-negative, so half up is floor((2n + d) / 2d).
  return (numerator * 2n + denominator) / (denominator * 2n)
}

function share(amount: number, pretax: number, total: number): number {
  if (total <= 0) return 0
  return Number(halfUp(BigInt(amount) * BigInt(pretax), BigInt(total)))
}

export type PreTaxSplit = {
  /** Payments that count, before tax. */
  received: number
  /** Refunds, before tax. */
  refunded: number
  /** Received minus refunded, before tax; never below 0 (D-48). */
  net: number
}

/** R-37's split of payments and refunds into their pre-tax parts. Deleted records don't count. */
export function preTaxSplit(total: number, pretax: number, records: readonly MoneyRecord[]): PreTaxSplit {
  let paid = 0
  let received = 0
  let refunded = 0
  for (const record of records) {
    if (record.deletedAt !== null) continue
    if (record.kind === 'payment') {
      paid += record.amount
      // The payment that settles the invoice takes the remainder, so the parts add up exactly (MF-7, MF-8).
      received = paid >= total ? pretax : received + share(record.amount, pretax, total)
    } else {
      refunded += share(record.amount, pretax, total)
    }
  }
  return { received, refunded, net: Math.max(0, received - refunded) }
}

export type JobMoneyInput = {
  /** The issued invoice for the job, if there is one. An estimate is never counted as revenue. */
  invoice: { total: number; pretax: number; records: readonly MoneyRecord[]; balance: number } | null
  /** The current estimate's total, for "quoted, not billed". */
  quoted: number
  costs: readonly Cost[]
  /** Processing fees reported by a payment provider (R-32). None on payments recorded by hand. */
  fees: number
}

export type ProfitCard = {
  /** Invoiced, before tax. Null when nothing is invoiced yet. */
  billed: number | null
  quoted: number
  /** Payments, before tax. */
  received: number
  /** Refunds, as recorded (with tax), and before tax. */
  refunded: number
  refundedBeforeTax: number
  /** Payments minus refunds, before tax (D-35, D-48). */
  net: number
  /** Costs that count (not deleted). */
  costs: number
  costCount: number
  fees: number
  /** Profit before your own time. Null when it can't be worked out yet (no invoice, or no costs added: D-49). */
  profit: number | null
  /** The cash view: net received before tax − costs − fees. Null when profit is null. */
  cash: number | null
  /** What profit is based on: the billed amount, or net received after a refund (D-35). */
  basis: 'billed' | 'net' | null
  /** What's missing, named (R-37): never hidden. */
  missing: Array<'quoted, not billed' | 'invoice unpaid' | 'Costs not added'>
  /** What's still owed on the invoice, with tax. */
  owed: number
}

/** The job profit card (R-37). Every figure is worked out here from whole cents; none is estimated. */
export function jobProfit(input: JobMoneyInput): ProfitCard {
  const live = input.costs.filter((c) => c.deletedAt === null)
  const costs = live.reduce((sum, c) => sum + c.amount, 0)
  const missing: ProfitCard['missing'] = []
  const inv = input.invoice
  if (!inv) {
    missing.push('quoted, not billed')
    if (live.length === 0) missing.push('Costs not added')
    return { billed: null, quoted: input.quoted, received: 0, refunded: 0, refundedBeforeTax: 0, net: 0, costs, costCount: live.length,
      fees: input.fees, profit: null, cash: null, basis: null, missing, owed: 0 }
  }
  const split = preTaxSplit(inv.total, inv.pretax, inv.records)
  const refunded = inv.records.filter((r) => r.deletedAt === null && r.kind === 'refund').reduce((sum, r) => sum + r.amount, 0)
  if (inv.balance > 0) missing.push('invoice unpaid')
  if (live.length === 0) missing.push('Costs not added')
  const basis = refunded > 0 ? 'net' : 'billed'
  const base = basis === 'net' ? split.net : inv.pretax
  const known = live.length > 0
  return {
    billed: inv.pretax, quoted: input.quoted, received: split.received, refunded, refundedBeforeTax: split.refunded, net: split.net,
    costs, costCount: live.length, fees: input.fees,
    profit: known ? base - costs - input.fees : null,
    cash: known ? split.net - costs - input.fees : null,
    basis, missing, owed: inv.balance,
  }
}

// ─── The quiet costs card (M-30; D-49, D-68, D-70) ──────────────────────────────

/** Dismissals counted toward "Turn off reminders" (D-49; was "Stop reminding me"): three taps of Not for this job, on jobs other than the free job. */
export const DISMISSALS_BEFORE_STOP = 3

export type CostPromptState = {
  /** The invoice is paid in full and nothing has been refunded (M-30: not shown on a refunded invoice). */
  paidInFull: boolean
  costCount: number
  /** This job's card was dismissed (Not for this job, Skip for now, or Turn off reminders). */
  dismissed: boolean
  /** The operator chose Turn off reminders. The free job's first-job prompt (R-4) still shows. */
  remindersOff: boolean
  freeJob: boolean
  /** Dismissals counted so far (D-68: once each, wherever made; D-70: not the free job's). */
  counted: number
}

export type CostPrompt = null | { kind: 'free' } | { kind: 'quiet'; canStop: boolean }

/** Which costs prompt the job shows, if any. */
export function costPrompt(s: CostPromptState): CostPrompt {
  if (!s.paidInFull || s.costCount > 0 || s.dismissed) return null
  if (s.freeJob) return { kind: 'free' }
  if (s.remindersOff) return null
  return { kind: 'quiet', canStop: s.counted >= DISMISSALS_BEFORE_STOP }
}

/** Whether dismissing this job's prompt counts toward the 3 (D-70: the free job's doesn't). */
export const dismissalCounts = (freeJob: boolean) => !freeJob

/**
 * Receipt files no remaining cost uses (PM, 2026-12-14: "Delete when no cost uses it"; receipts can show card digits,
 * D-58). `candidates` are files that may have just lost their cost (a deleted cost, a removed or replaced photo, a photo
 * added to a form that was cancelled); `inUse` are the files live costs still point at. A deleted cost's audit entry
 * keeps the file name and SHA-256, so it's still recorded that a receipt existed; the image itself is removed.
 */
export function unusedReceipts(candidates: readonly (string | null | undefined)[], inUse: readonly (string | null)[]): string[] {
  const used = new Set(inUse.filter((f): f is string => !!f))
  return [...new Set(candidates.filter((f): f is string => !!f && !used.has(f)))]
}
