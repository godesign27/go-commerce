// Home: Needs action and This month (PRD R-38; D-44, D-49, D-54, D-68, D-70; story S-55; copy ux-copy §3.9, M-30).
// PM, 2026-12-14: "start the rest of costs". Pure: no I/O. Figures match Invoices exactly: the same balances, and cash
// collected counts only what payments recorded, never an overpayment's extra (D-54).
import { daysOverdue } from './invoice.ts'
import { costPrompt } from './costs.ts'
import type { MoneyRecord, PaidStatus } from './payments.ts'
import { daysBetween, daysLeft, estimateState, type Answer } from './versions.ts'

/** Awaiting an answer for more than this many days (R-38) [H]. */
export const AWAITING_DAYS = 7
/** Expiring within this many days (R-38) [H]. */
export const EXPIRING_DAYS = 3

export type HomeJob = {
  id: number
  title: string
  customer: string
  /** The current issued version, if any. A draft that was never issued needs nothing here. */
  estimate: { number: string; issuedAt: number; expiryDays: number; sharedAt: number | null; answer: Answer | null } | null
  /** The invoice made from it: issued (with a number) or still a draft (null number). */
  invoice: { number: string | null; issuedAt: number | null; dueDays: number; balance: number; status: PaidStatus } | null
  /** Costs that count, on this job. */
  costCount: number
  freeJob: boolean
}

export type NeedsAction =
  | { kind: 'overdue'; jobId: number; number: string; days: number; balance: number }
  | { kind: 'accepted'; jobId: number; number: string }
  | { kind: 'awaiting'; jobId: number; number: string; days: number }
  | { kind: 'expiring'; jobId: number; number: string; days: number }
  | { kind: 'expired'; jobId: number; number: string }
  | { kind: 'noCosts'; jobId: number; canStop: boolean; free: boolean }
  | { kind: 'unlinked'; count: number }

/**
 * R-38's Needs action, in its order. Declined jobs never appear, nor does a refund (S-55 AC 6). A job shows at most one
 * estimate item: the first that applies, in R-38's order [H].
 */
export function needsAction(jobs: readonly HomeJob[], unlinked: number,
  prompts: { dismissed: ReadonlySet<number>; counted: number; remindersOff: boolean }, now: number | Date): NeedsAction[] {
  const overdue: NeedsAction[] = []
  const accepted: NeedsAction[] = []
  const awaiting: NeedsAction[] = []
  const expiring: NeedsAction[] = []
  const expired: NeedsAction[] = []
  const noCosts: NeedsAction[] = []
  for (const job of jobs) {
    const inv = job.invoice
    if (inv?.number && inv.issuedAt !== null) {
      const days = daysOverdue(inv.issuedAt, inv.dueDays, now)
      if (inv.balance > 0 && days > 0) overdue.push({ kind: 'overdue', jobId: job.id, number: inv.number, days, balance: inv.balance })
      const prompt = costPrompt({ paidInFull: inv.status === 'paid', costCount: job.costCount, dismissed: prompts.dismissed.has(job.id),
        remindersOff: prompts.remindersOff, freeJob: job.freeJob, counted: prompts.counted })
      if (prompt) noCosts.push({ kind: 'noCosts', jobId: job.id, canStop: prompt.kind === 'quiet' && prompt.canStop, free: prompt.kind === 'free' })
      continue
    }
    const e = job.estimate
    if (!e) continue
    const state = estimateState(e, now)
    if (state === 'accepted') { accepted.push({ kind: 'accepted', jobId: job.id, number: e.number }); continue }
    if (state === 'expired') { expired.push({ kind: 'expired', jobId: job.id, number: e.number }); continue }
    if (state !== 'issued' && state !== 'shared') continue // declined: never shown
    const waited = daysBetween(e.sharedAt ?? e.issuedAt, now)
    const left = daysLeft(e.issuedAt, e.expiryDays, now)
    if (waited > AWAITING_DAYS) awaiting.push({ kind: 'awaiting', jobId: job.id, number: e.number, days: waited })
    else if (left <= EXPIRING_DAYS) expiring.push({ kind: 'expiring', jobId: job.id, number: e.number, days: left })
  }
  return [...overdue, ...accepted, ...awaiting, ...expiring, ...expired, ...noCosts,
    ...(unlinked > 0 ? [{ kind: 'unlinked', count: unlinked } as NeedsAction] : [])]
}

/**
 * This month (R-38): cash collected from payments recorded in the month, minus refunds recorded in the month (net
 * received, S-55 AC 6 [H]); never below 0. An overpayment's extra isn't counted (D-54). Deleted records don't count.
 */
export function cashThisMonth(records: readonly MoneyRecord[], now: Date): number {
  const start = new Date(now.getFullYear(), now.getMonth(), 1).getTime()
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime()
  let net = 0
  for (const r of records) {
    if (r.deletedAt !== null || r.on < start || r.on >= end) continue
    net += r.kind === 'payment' ? r.amount : -r.amount
  }
  return Math.max(0, net)
}
