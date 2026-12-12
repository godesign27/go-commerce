// Issuing an estimate (PRD R-17, R-18, D-15, D-38; gates G-03 and G-04; copy M-06, M-08). Pure: no I/O.
// PM, 2026-12-11: "Issue + share the PDF". Revise (R-21), accept or decline (R-20) and expiry come later.
//
// An issued estimate is a snapshot: customer, business details, lines, tax and notes exactly as they were at issue.
// It never changes. Its total is worked out again from the snapshot by the money engine, never stored on its own.
import { blockers, totals, type EstimateLine, type TaxChoice } from './estimate.ts'
import { addDays, estimateNumber, readProfile, validateProfile, type BusinessProfile } from './profile.ts'
import { isInt, readLine, readTax } from './records.ts'
import { ACCEPT_HOW, DECLINE_REASONS, type AcceptHow, type Answer, type DeclineReason } from './versions.ts'

export type IssueInput = { title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; notes?: string }

/** What's frozen at issue (R-17). */
export type IssuedSnapshot = {
  title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; notes: string
  profile: BusinessProfile
  /** Milliseconds since 1970, when it was issued. */
  issuedAt: number
}

export type IssuedEstimate = IssuedSnapshot & {
  id: number
  draftId: number
  /** Counts estimates, not versions (D-15). */
  sequence: number
  version: number
  /** "E-0001", or "E-0001 v2" from version 2. */
  number: string
  total: number
  unpriced: number
  /** When the share screen reported it sent (R-19: "shared", never "delivered"). */
  sharedAt: number | null
  sharedVia: string | null
  /** The customer's answer recorded on this exact version (R-20); it never carries over to a new version (R-21). */
  answer: Answer | null
}

/**
 * Why it can't be issued yet, in the order the review screen lists them (G-03). Empty means it can be.
 * Checked again in storage at the moment of issue, not only on screen.
 */
export function issueProblems(input: IssueInput, profile: BusinessProfile | null): string[] {
  const problems: string[] = []
  if (!input.customer.trim()) problems.push('Add who this estimate is for.')
  if (!input.title.trim()) problems.push('Add a job name.')
  if (!profile || Object.keys(validateProfile(profile)).length) problems.push('Add your business name and contact details.')
  for (const blocker of blockers(input.lines, input.tax)) problems.push(blocker.title)
  return problems
}

export function snapshotOf(input: IssueInput, profile: BusinessProfile, issuedAt: number): IssuedSnapshot {
  return {
    title: input.title.trim(), customer: input.customer.trim(), tax: input.tax, notes: (input.notes ?? '').trim(),
    lines: input.lines.map((line) => ({ ...line, description: line.description.trim() })),
    profile: { ...profile }, issuedAt,
  }
}

export function serializeSnapshot(snapshot: IssuedSnapshot): string {
  return JSON.stringify({ ...snapshot, lines: snapshot.lines.map(({ key: _key, ...line }) => line) })
}

export class SnapshotUnreadable extends Error {}

/** Reads a stored snapshot back, checking every field. Throws rather than show a changed or partial estimate. */
export function parseSnapshot(json: string): IssuedSnapshot {
  let raw: Record<string, unknown>
  try { raw = JSON.parse(json) as Record<string, unknown> } catch { throw new SnapshotUnreadable('Unreadable estimate.') }
  const fail = () => { throw new SnapshotUnreadable('Unreadable estimate.') }
  if (!raw || typeof raw !== 'object') fail()
  const { title, customer, notes, issuedAt } = raw
  if (typeof title !== 'string' || typeof customer !== 'string' || typeof notes !== 'string') fail()
  if (!isInt(issuedAt, Number.MAX_SAFE_INTEGER)) fail()
  if (!Array.isArray(raw.lines)) fail()
  const lines = (raw.lines as unknown[]).map(readLine)
  if (lines.some((line) => line === null)) fail()
  const tax = readTax(JSON.stringify(raw.tax ?? null))
  const profile = readProfile(JSON.stringify(raw.profile ?? null))
  if (!profile) fail()
  return { title: title as string, customer: customer as string, notes: notes as string, issuedAt: issuedAt as number,
    lines: lines as EstimateLine[], tax, profile: profile! }
}

/** The stored row, turned back into an estimate. Totals come from the money engine, from the snapshot. */
export type AnswerRow = { kind: string; how: string | null; reason: string | null; answered_on: number; recorded_at: number }

/** A stored answer, checked; anything unexpected reads as no answer rather than a wrong one. */
export function readAnswer(row: AnswerRow | null | undefined): Answer | null {
  if (!row || !isInt(row.answered_on, Number.MAX_SAFE_INTEGER) || !isInt(row.recorded_at, Number.MAX_SAFE_INTEGER)) return null
  if (row.kind === 'accepted' && (ACCEPT_HOW as readonly string[]).includes(row.how ?? '')) {
    return { kind: 'accepted', how: row.how as AcceptHow, on: row.answered_on, recordedAt: row.recorded_at }
  }
  if (row.kind === 'declined' && (row.reason === null || (DECLINE_REASONS as readonly string[]).includes(row.reason))) {
    return { kind: 'declined', reason: row.reason as DeclineReason | null, on: row.answered_on, recordedAt: row.recorded_at }
  }
  return null
}

export function issuedFrom(row: {
  id: number; draft_id: number; sequence: number; version: number; snapshot_json: string
  shared_at: number | null; shared_via: string | null
}, answer: Answer | null = null): IssuedEstimate {
  const snapshot = parseSnapshot(row.snapshot_json)
  const sums = totals(snapshot.lines, snapshot.tax)
  return {
    ...snapshot, id: row.id, draftId: row.draft_id, sequence: row.sequence, version: row.version,
    number: estimateNumber(row.sequence, row.version), total: sums.total, unpriced: sums.unpriced,
    sharedAt: row.shared_at, sharedVia: row.shared_via, answer,
  }
}

/** The date it stops being valid: issue date plus the expiry days frozen in its snapshot (R-2, R-20). */
export function validUntil(estimate: Pick<IssuedSnapshot, 'issuedAt' | 'profile'>): Date {
  return addDays(new Date(estimate.issuedAt), estimate.profile.expiryDays)
}

/** How the share screen's method is named in "Shared via …" (M-09) [H]. */
export const SHARED_VIA = { text: 'Messages', email: 'Mail', pdf: 'another app' } as const
