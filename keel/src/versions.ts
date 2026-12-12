// The customer's answer, expiry, and versions of an issued estimate (PRD R-20, R-21; D-15, D-16, D-18, D-19; flows
// F-14 to F-16; copy ux-copy M-06, M-18, M-21, §3.7). Pure: no I/O.
// PM, 2026-12-11: "Yes, build it" (accept, decline, expiry and revise).
import { unitText, type EstimateLine } from './estimate.ts'
import { money } from './money.ts'
import { addDays, formatDate } from './profile.ts'

export const ACCEPT_HOW = ['Verbal', 'Text', 'Email', 'Signed'] as const
export type AcceptHow = typeof ACCEPT_HOW[number]
/** The optional reasons for a no (D-19) [H — the list]. */
export const DECLINE_REASONS = ['Price', 'Timing', 'Went with someone else', 'No answer', 'Other'] as const
export type DeclineReason = typeof DECLINE_REASONS[number]

/** What the operator recorded on one exact version. Only Keel's records change; the customer isn't told (R-20). */
export type Answer =
  | { kind: 'accepted'; how: AcceptHow; on: number; recordedAt: number }
  | { kind: 'declined'; reason: DeclineReason | null; on: number; recordedAt: number }

/** How close to the valid-until date warnings start (R-20) [H]. */
export const EXPIRES_SOON_DAYS = 3

function day(at: number | Date): number {
  const d = new Date(at)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}

/** Whole calendar days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: number | Date, to: number | Date): number {
  return Math.round((day(to) - day(from)) / 86_400_000)
}

/** The last day the price holds: the issue date plus the expiry days frozen at issue. */
export function validUntilDate(issuedAt: number, expiryDays: number): Date {
  return addDays(new Date(issuedAt), expiryDays)
}

/**
 * Days left before it expires: 0 on the valid-until day, negative once expired (derived; nothing is sent, R-20).
 * An estimate is valid through its valid-until date and expired from the day after.
 */
export function daysLeft(issuedAt: number, expiryDays: number, now: number | Date): number {
  return daysBetween(now, validUntilDate(issuedAt, expiryDays))
}

export type EstimateState = 'accepted' | 'declined' | 'expired' | 'shared' | 'issued'

/** The current version's state. A recorded answer wins over expiry: an accepted estimate doesn't expire. */
export function estimateState(e: { issuedAt: number; expiryDays: number; sharedAt: number | null; answer: Answer | null }, now: number | Date): EstimateState {
  if (e.answer) return e.answer.kind
  if (daysLeft(e.issuedAt, e.expiryDays, now) < 0) return 'expired'
  return e.sharedAt !== null ? 'shared' : 'issued'
}

/** The status words (ux-copy glossary): Issued, not shared · Shared · Accepted · Declined · Expired, or "Expires in n days". */
export function stateLabel(e: { issuedAt: number; expiryDays: number; sharedAt: number | null; answer: Answer | null }, now: number | Date): string {
  const state = estimateState(e, now)
  if (state === 'accepted') return 'Accepted'
  if (state === 'declined') return 'Declined'
  if (state === 'expired') return 'Expired'
  const left = daysLeft(e.issuedAt, e.expiryDays, now)
  if (left <= EXPIRES_SOON_DAYS) return left === 0 ? 'Expires today' : `Expires in ${left} ${left === 1 ? 'day' : 'days'}`
  return state === 'shared' ? 'Shared' : 'Issued, not shared'
}

/** Decline isn't offered on an accepted estimate; undo the acceptance first (R-20). No invoices exist in this build. */
export function canDecline(answer: Answer | null): boolean {
  return answer === null
}

export function canAccept(answer: Answer | null): boolean {
  return answer === null
}

/** "12 hours" or "1 × $620.00", for a "was" note. */
function lineText(line: EstimateLine): string {
  const quantity = line.quantity === null ? 'no quantity' : unitText(line.quantity, line.unit)
  const price = line.rate === null ? `${quantity}, price to follow` : `${quantity} × ${money(line.rate)}`
  return line.taxable ? `${price} · taxed` : price
}

function sameLine(a: EstimateLine, b: EstimateLine): boolean {
  return a.quantity === b.quantity && a.rate === b.rate && a.unit === b.unit && a.taxable === b.taxable
}

const norm = (text: string) => text.trim().toLowerCase()

/**
 * How a line in the new version differs from the previous one. Lines are matched by description, the first unused
 * match each time; a renamed line shows as new, and the old one as removed [H].
 */
export type LineChange = { kind: 'new' } | { kind: 'changed'; was: string }

export type Change =
  | { kind: 'added'; description: string; now: string }
  | { kind: 'removed'; description: string; was: string }
  | { kind: 'changed'; description: string; was: string; now: string }

export function compareVersions(previous: EstimateLine[], next: EstimateLine[]): { lines: (LineChange | null)[]; changes: Change[] } {
  const used = new Set<number>()
  const lines: (LineChange | null)[] = []
  const changes: Change[] = []
  for (const line of next) {
    const index = previous.findIndex((old, i) => !used.has(i) && norm(old.description) === norm(line.description))
    if (index < 0) {
      lines.push({ kind: 'new' })
      changes.push({ kind: 'added', description: line.description, now: lineText(line) })
      continue
    }
    used.add(index)
    const old = previous[index]
    if (sameLine(old, line)) { lines.push(null); continue }
    const was = lineText(old)
    const now = lineText(line)
    lines.push({ kind: 'changed', was })
    changes.push({ kind: 'changed', description: line.description, was, now })
  }
  previous.forEach((old, i) => {
    if (!used.has(i)) changes.push({ kind: 'removed', description: old.description, was: lineText(old) })
  })
  return { lines, changes }
}

/** "Paint living room: 12 hours → 14 hours" (ux-copy §3.7). */
export function changeText(change: Change): string {
  if (change.kind === 'added') return `${change.description}: added (${change.now})`
  if (change.kind === 'removed') return `${change.description}: removed (was ${change.was})`
  return `${change.description}: ${change.was} → ${change.now}`
}

/** "Estimate E-0001 · Version 2 · replaces version 1 of Nov 28, 2026" — the PDF header line (R-21) [H]. */
export function replacesLine(version: number, previousIssuedAt: number): string {
  return `Version ${version} · replaces version ${version - 1} of ${formatDate(new Date(previousIssuedAt))}`
}
