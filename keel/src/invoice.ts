// Invoices from an accepted estimate (PRD R-22 to R-24; D-15, D-40; copy ux-copy M-04, M-06, M-08). Pure: no I/O.
// PM, 2026-12-11: "Yes, build it" (convert, extra work, issue the invoice).
//
// An invoice draft starts as a copy of the accepted estimate version's lines, tax and notes. Nothing is retyped and
// nothing is priced by Keel: a "Price to follow" line comes across unpriced and must be priced or removed before the
// invoice can be issued (D-40). Once issued, the invoice is a snapshot like an issued estimate: it never changes, and
// its total is worked out again from the snapshot by the money engine.
import { blockers, totals, type EstimateLine, type TaxChoice } from './estimate.ts'
import { addDays, readProfile, validateProfile, type BusinessProfile } from './profile.ts'
import { isInt, readLine, readTax } from './records.ts'
import { compareVersions, daysBetween } from './versions.ts'
import { statusWord, type PaidStatus } from './payments.ts'

/** Invoice numbers: INV-0001 (ux-copy M-06, M-08). Per business and gap-safe at issue (R-24); this only formats. */
export function invoiceNumber(sequence: number): string {
  return `INV-${String(sequence).padStart(4, '0')}`
}

export const MAX_DUE_DAYS = 365

/** The due date: the issue date plus the payment days set on the draft (R-24). Calendar days, so a clock change never moves it. */
export function dueDate(issuedAt: number, dueDays: number): Date {
  return addDays(new Date(issuedAt), dueDays)
}

/** Lines still without a price. On an invoice each one blocks Issue and the pay link (D-40). */
export function unpricedLines(lines: EstimateLine[]): EstimateLine[] {
  return lines.filter((line) => line.rate === null)
}

/** "Set 2 prices to issue" (M-04's invoice Issue button). */
export function setPricesLabel(count: number): string {
  return `Set ${count} ${count === 1 ? 'price' : 'prices'} to issue`
}

/** M-04's invoice notice title: "2 lines need a price before this invoice can be issued". */
export function needPriceTitle(count: number): string {
  return `${count} ${count === 1 ? 'line needs' : 'lines need'} a price before this invoice can be issued`
}

export type InvoiceInput = { lines: EstimateLine[]; tax: TaxChoice; dueDays: number }

/**
 * Why the invoice can't be issued yet, in the order the review screen lists them (G-03). Empty means it can be.
 * The estimate's blockers apply, and so does D-40: every line has a price. Checked again in storage at issue.
 */
export function invoiceProblems(input: InvoiceInput, profile: BusinessProfile | null): string[] {
  const problems: string[] = []
  if (!profile || Object.keys(validateProfile(profile)).length) problems.push('Add your business name and contact details.')
  for (const blocker of blockers(input.lines, input.tax)) problems.push(blocker.title)
  const unpriced = unpricedLines(input.lines).filter((line) => line.quantity !== null).length
  if (unpriced) problems.push(`${unpriced} ${unpriced === 1 ? 'line needs' : 'lines need'} a price`)
  if (!isInt(input.dueDays, MAX_DUE_DAYS)) problems.push(`Set when payment is due: 0 to ${MAX_DUE_DAYS} days after issue.`)
  return problems
}

/** The invoice draft's starting lines: every line of the accepted version, as it was (R-22). */
export function convertedLines(lines: EstimateLine[]): EstimateLine[] {
  return lines.map(({ extra: _extra, ...line }) => ({ ...line }))
}

/**
 * How the invoice differs from the estimate it came from (R-23), for the review screen. A line added on the invoice is
 * "additional work"; changed and removed lines are matched by description, as versions are (versions.ts) [H].
 */
export type InvoiceChange =
  | { kind: 'additional'; description: string; now: string }
  | { kind: 'removed'; description: string; was: string }
  | { kind: 'changed'; description: string; was: string; now: string }

export function invoiceChanges(estimate: EstimateLine[], invoice: EstimateLine[]): InvoiceChange[] {
  return compareVersions(estimate, invoice).changes.map((change) =>
    change.kind === 'added' ? { kind: 'additional', description: change.description, now: change.now } : change)
}

export function invoiceChangeText(change: InvoiceChange): string {
  const name = change.description.trim() || 'Untitled line'
  if (change.kind === 'additional') return `${name}: additional work (${change.now})`
  if (change.kind === 'removed') return `${name}: removed (was ${change.was})`
  return `${name}: ${change.was} → ${change.now}`
}

/** What's frozen at issue (R-24): the same as an estimate, plus the due days and the estimate version it came from. */
export type InvoiceSnapshot = {
  title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; notes: string
  profile: BusinessProfile
  issuedAt: number
  dueDays: number
  /** "E-0001 v2": the accepted version it was converted from (R-22). */
  fromEstimate: string
}

export function invoiceSnapshot(input: InvoiceInput & { title: string; customer: string; notes: string; fromEstimate: string },
  profile: BusinessProfile, issuedAt: number): InvoiceSnapshot {
  return {
    title: input.title.trim(), customer: input.customer.trim(), notes: input.notes.trim(), tax: input.tax,
    lines: input.lines.map((line) => ({ ...line, description: line.description.trim() })),
    profile: { ...profile }, issuedAt, dueDays: input.dueDays, fromEstimate: input.fromEstimate,
  }
}

export function serializeInvoice(snapshot: InvoiceSnapshot): string {
  return JSON.stringify({ ...snapshot, lines: snapshot.lines.map(({ key: _key, ...line }) => line) })
}

export class InvoiceUnreadable extends Error {}

/** Reads a stored invoice snapshot back, checking every field. Throws rather than show a changed or partial invoice. */
export function parseInvoice(json: string): InvoiceSnapshot {
  const fail = (): never => { throw new InvoiceUnreadable('Unreadable invoice.') }
  let raw: Record<string, unknown> = {}
  try { raw = JSON.parse(json) as Record<string, unknown> } catch { fail() }
  if (!raw || typeof raw !== 'object') fail()
  const { title, customer, notes, issuedAt, dueDays, fromEstimate } = raw
  if (typeof title !== 'string' || typeof customer !== 'string' || typeof notes !== 'string' || typeof fromEstimate !== 'string') fail()
  if (!isInt(issuedAt, Number.MAX_SAFE_INTEGER) || !isInt(dueDays, MAX_DUE_DAYS) || !Array.isArray(raw.lines)) fail()
  const lines = (raw.lines as unknown[]).map(readLine)
  if (lines.some((line) => line === null)) fail()
  const profile = readProfile(JSON.stringify(raw.profile ?? null)) ?? fail()
  return {
    title: title as string, customer: customer as string, notes: notes as string, issuedAt: issuedAt as number,
    dueDays: dueDays as number, fromEstimate: fromEstimate as string, lines: lines as EstimateLine[],
    tax: readTax(JSON.stringify(raw.tax ?? null)), profile,
  }
}

/**
 * The invoice's state from its dates. Payments recorded by hand set the balance (R-31); the paid words come from
 * payments.ts. Overdue is worked out from the due date and the balance, never stored (R-24): due on the due date, overdue
 * from the day after.
 */
export type InvoiceState = 'draft' | 'issued' | 'shared' | 'overdue'

export function invoiceState(i: { issuedAt: number | null; dueDays: number; sharedAt: number | null; balance: number }, now: number | Date): InvoiceState {
  if (i.issuedAt === null) return 'draft'
  if (i.balance > 0 && daysOverdue(i.issuedAt, i.dueDays, now) > 0) return 'overdue'
  return i.sharedAt !== null ? 'shared' : 'issued'
}

/** Whole days past the due date; 0 or less while it isn't overdue. */
export function daysOverdue(issuedAt: number, dueDays: number, now: number | Date): number {
  return daysBetween(dueDate(issuedAt, dueDays), now)
}

/**
 * The status words (ux-copy glossary): Draft · Issued, not shared · Shared · Overdue (derived) · Part-paid · Paid ·
 * Partly refunded · Refunded. Overdue wins while money is still owed and the due date has passed.
 */
export function invoiceLabel(i: { issuedAt: number | null; dueDays: number; sharedAt: number | null; balance: number; status?: PaidStatus },
  now: number | Date): string {
  const word = i.status ? statusWord(i.status) : null
  if (word && invoiceState(i, now) !== 'overdue') return word
  switch (invoiceState(i, now)) {
    case 'draft': return 'Draft'
    case 'issued': return 'Issued, not shared'
    case 'shared': return 'Shared'
    case 'overdue': {
      const days = daysOverdue(i.issuedAt!, i.dueDays, now)
      return `Overdue · ${days} ${days === 1 ? 'day' : 'days'}`
    }
  }
}

/**
 * The amount on an Invoices list row: what's owed while anything is (Unpaid), otherwise the invoice total, shown with
 * its Paid or Refunded tag (Q-173; PM, 2026-12-14). A draft shows its total.
 */
export function rowAmount(i: { issuedAt: number | null; balance: number; total: number }): number {
  return i.issuedAt !== null && i.balance > 0 ? i.balance : i.total
}

/** Invoices filters (R-33, D-44, D-67): drafts are under All only; Paid is $0.00 owed, refunded ones included. */
export type InvoiceFilter = 'Unpaid' | 'Paid' | 'All'

export function inFilter(i: { issuedAt: number | null; balance: number }, filter: InvoiceFilter): boolean {
  if (filter === 'All') return true
  if (i.issuedAt === null) return false
  return filter === 'Unpaid' ? i.balance > 0 : i.balance === 0
}

/** Outstanding across issued invoices, from the money engine's totals. */
export function outstanding(invoices: { issuedAt: number | null; lines: EstimateLine[]; tax: TaxChoice }[]): number {
  return invoices.filter((i) => i.issuedAt !== null).reduce((sum, i) => sum + totals(i.lines, i.tax).total, 0)
}
