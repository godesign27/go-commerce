// Invoices on this device (R-22 to R-24): convert an accepted estimate version, edit the draft, issue it, share it.
// PM, 2026-12-11: "Yes, build it". The table and its triggers are created with the rest of the database (drafts.ts).
import { getDatabase, DraftConflict, NotCurrent } from './drafts'
import { MAX_TOTAL, totals, type EstimateLine, type TaxChoice } from './estimate'
import { issuedFrom, readAnswer, type AnswerRow, type IssuedEstimate } from './issue'
import {
  convertedLines, invoiceNumber, invoiceProblems, invoiceSnapshot, MAX_DUE_DAYS, parseInvoice, serializeInvoice,
} from './invoice'
import type { BusinessProfile } from './profile'
import { readLine, readTax } from './records'

export const MAX_INVOICE_NOTES = 1000

/**
 * An invoice, draft or issued. A draft's lines, tax, notes and due days are what's saved now; an issued invoice's come
 * from its snapshot and never change. Totals always come from the money engine.
 */
export type Invoice = {
  id: number
  /** The accepted estimate version it came from (R-22). */
  estimateId: number
  draftId: number
  revision: number
  title: string
  customer: string
  lines: EstimateLine[]
  tax: TaxChoice
  notes: string
  dueDays: number
  /** "E-0001 v2" */
  fromEstimate: string
  /** The business details frozen at issue; null on a draft. */
  profile: BusinessProfile | null
  issuedAt: number | null
  sequence: number | null
  /** "INV-0001" once issued. */
  number: string | null
  sharedAt: number | null
  sharedVia: string | null
  total: number
  unpriced: number
  /** What's owed. No payments can be recorded in this build (R-28 to R-31), so an issued invoice is owed in full. */
  balance: number
}

type InvoiceRow = {
  id: number; estimate_id: number; draft_id: number; lines_json: string; tax_json: string; notes: string | null
  due_days: number; revision: number; sequence: number | null; issued_at: number | null; snapshot_json: string | null
  shared_at: number | null; shared_via: string | null
  // the estimate version it came from
  e_draft_id: number; e_sequence: number; e_version: number; e_snapshot: string; e_shared_at: number | null; e_shared_via: string | null
}

const SELECT = `
  SELECT i.id, i.estimate_id, i.draft_id, i.lines_json, i.tax_json, i.notes, i.due_days, i.revision, i.sequence, i.issued_at,
    i.snapshot_json, i.shared_at, i.shared_via,
    e.draft_id AS e_draft_id, e.sequence AS e_sequence, e.version AS e_version, e.snapshot_json AS e_snapshot,
    e.shared_at AS e_shared_at, e.shared_via AS e_shared_via
  FROM invoices i JOIN issued_estimates e ON e.id = i.estimate_id`

export class InvoiceUnreadableRow extends Error {}

function fromRow(row: InvoiceRow): Invoice {
  const estimate = issuedFrom({ id: row.estimate_id, draft_id: row.e_draft_id, sequence: row.e_sequence, version: row.e_version,
    snapshot_json: row.e_snapshot, shared_at: row.e_shared_at, shared_via: row.e_shared_via })
  const common = {
    id: row.id, estimateId: row.estimate_id, draftId: row.draft_id, revision: row.revision, fromEstimate: estimate.number,
    sharedAt: row.shared_at, sharedVia: row.shared_via,
  }
  if (row.issued_at !== null && row.snapshot_json !== null && row.sequence !== null) {
    const snap = parseInvoice(row.snapshot_json)
    const sums = totals(snap.lines, snap.tax)
    return { ...common, title: snap.title, customer: snap.customer, lines: snap.lines, tax: snap.tax, notes: snap.notes,
      dueDays: snap.dueDays, fromEstimate: snap.fromEstimate, profile: snap.profile, issuedAt: snap.issuedAt,
      sequence: row.sequence, number: invoiceNumber(row.sequence), total: sums.total, unpriced: sums.unpriced, balance: sums.total }
  }
  let parsed: unknown
  try { parsed = JSON.parse(row.lines_json) } catch { throw new InvoiceUnreadableRow(`Invoice ${row.id} has unreadable lines.`) }
  if (!Array.isArray(parsed)) throw new InvoiceUnreadableRow(`Invoice ${row.id} has unreadable lines.`)
  const lines = parsed.map(readLine)
  if (lines.some((line) => line === null)) throw new InvoiceUnreadableRow(`Invoice ${row.id} has unreadable lines.`)
  const tax = readTax(row.tax_json)
  const sums = totals(lines as EstimateLine[], tax)
  return { ...common, title: estimate.title, customer: estimate.customer, lines: lines as EstimateLine[], tax,
    notes: (row.notes ?? '').slice(0, MAX_INVOICE_NOTES), dueDays: row.due_days, profile: null, issuedAt: null, sequence: null,
    number: null, total: sums.total, unpriced: sums.unpriced, balance: 0 }
}

/** Every invoice on this device, newest first. */
export async function listInvoices(): Promise<Invoice[]> {
  const db = await getDatabase()
  return (await db.getAllAsync<InvoiceRow>(`${SELECT} ORDER BY i.updated_at DESC, i.id DESC`)).map(fromRow)
}

export async function loadInvoice(id: number): Promise<Invoice | null> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<InvoiceRow>(`${SELECT} WHERE i.id = ?`, id)
  return row ? fromRow(row) : null
}

const linesJson = (lines: EstimateLine[]) => JSON.stringify(lines.map(({ key: _key, ...line }) => ({ ...line, description: line.description.trim() })))

/**
 * Convert to invoice (R-22): an invoice draft with every line, the tax and the notes of the accepted version, and a link
 * back to it. Once per version: converting again returns the invoice already made. Only the current version, and only
 * once it's accepted. The estimate isn't changed. Payment days come from the profile's default terms (R-24).
 */
export async function convertEstimate(estimate: IssuedEstimate, paymentDays: number, now = Date.now()): Promise<Invoice> {
  const db = await getDatabase()
  let id = 0
  await db.withExclusiveTransactionAsync(async (txn) => {
    const existing = await txn.getFirstAsync<{ id: number }>('SELECT id FROM invoices WHERE estimate_id = ?', estimate.id)
    if (existing) { id = existing.id; return }
    const newer = await txn.getFirstAsync<{ id: number }>(
      'SELECT id FROM issued_estimates WHERE draft_id = ? AND version > ?', estimate.draftId, estimate.version)
    if (newer) throw new NotCurrent('A newer version has been issued since. Open the current version.')
    const answer = await txn.getFirstAsync<AnswerRow>(
      'SELECT kind, how, reason, answered_on, recorded_at FROM estimate_answers WHERE issued_id = ?', estimate.id)
    if (readAnswer(answer)?.kind !== 'accepted') throw new NotCurrent('Only an accepted estimate can be turned into an invoice.')
    const days = Math.min(MAX_DUE_DAYS, Math.max(0, Math.round(paymentDays)))
    const result = await txn.runAsync(`
      INSERT INTO invoices (estimate_id, draft_id, lines_json, tax_json, notes, due_days, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, estimate.id, estimate.draftId, linesJson(convertedLines(estimate.lines)), JSON.stringify(estimate.tax),
      estimate.notes || null, days, now, now)
    id = result.lastInsertRowId
  })
  return (await loadInvoice(id))!
}

export type InvoiceDraftInput = { lines: EstimateLine[]; tax: TaxChoice; notes: string; dueDays: number }

export function validateInvoiceDraft(input: InvoiceDraftInput): string | null {
  if (input.lines.length > 200) return 'An invoice can have up to 200 lines.'
  if (input.lines.some((line) => line.description.trim().length > 200)) return 'Keep each line under 200 characters.'
  if (input.notes.trim().length > MAX_INVOICE_NOTES) return `Keep the notes under ${MAX_INVOICE_NOTES} characters.`
  if (!Number.isInteger(input.dueDays) || input.dueDays < 0 || input.dueDays > MAX_DUE_DAYS) {
    return `Enter when payment is due: 0 to ${MAX_DUE_DAYS} days after issue.`
  }
  if (totals(input.lines, input.tax).total > MAX_TOTAL) return 'This total is too large to save.'
  return null
}

/** Saves the draft, if it's unchanged since it was read and not issued. */
export async function saveInvoiceDraft(invoice: Invoice, input: InvoiceDraftInput): Promise<Invoice> {
  const problem = validateInvoiceDraft(input)
  if (problem) throw new RangeError(problem)
  const db = await getDatabase()
  const result = await db.runAsync(`
    UPDATE invoices SET lines_json = ?, tax_json = ?, notes = ?, due_days = ?, revision = revision + 1, updated_at = ?
    WHERE id = ? AND revision = ? AND issued_at IS NULL
  `, linesJson(input.lines), JSON.stringify(input.tax), input.notes.trim() || null, input.dueDays, Date.now(), invoice.id, invoice.revision)
  if (result.changes !== 1) throw new DraftConflict('This invoice changed since you opened it.')
  return (await loadInvoice(invoice.id))!
}

/** Delete draft: it was never numbered, so nothing is kept. The accepted estimate is unchanged. */
export async function deleteInvoiceDraft(invoice: Invoice): Promise<void> {
  const db = await getDatabase()
  const result = await db.runAsync('DELETE FROM invoices WHERE id = ? AND issued_at IS NULL', invoice.id)
  if (result.changes !== 1) throw new DraftConflict('This invoice was issued or changed since you opened it.')
}

/**
 * Issue (R-24, G-04): the next invoice number and a frozen snapshot, in one exclusive transaction, so a failed issue
 * uses no number and two invoices never share one. G-03 is checked again here, with D-40: every line priced.
 */
export async function issueInvoice(invoice: Invoice, profile: BusinessProfile | null, now = Date.now()): Promise<Invoice> {
  const problems = invoiceProblems(invoice, profile)
  if (problems.length) throw new RangeError(problems[0])
  const snapshot = serializeInvoice(invoiceSnapshot({ ...invoice, fromEstimate: invoice.fromEstimate }, profile!, now))
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const current = await txn.getFirstAsync<{ revision: number; issued_at: number | null }>(
      'SELECT revision, issued_at FROM invoices WHERE id = ?', invoice.id)
    if (!current || current.revision !== invoice.revision) throw new DraftConflict('This invoice changed since you opened it.')
    if (current.issued_at !== null) throw new NotCurrent('This invoice is already issued.')
    const last = (await txn.getFirstAsync<{ last: number }>("SELECT last FROM keel_sequences WHERE name = 'invoice'"))?.last ?? 0
    const sequence = last + 1
    await txn.runAsync("INSERT INTO keel_sequences (name, last) VALUES ('invoice', ?) ON CONFLICT(name) DO UPDATE SET last = excluded.last", sequence)
    await txn.runAsync('UPDATE invoices SET sequence = ?, issued_at = ?, snapshot_json = ?, revision = revision + 1, updated_at = ? WHERE id = ?',
      sequence, now, snapshot, now, invoice.id)
  })
  return (await loadInvoice(invoice.id))!
}

/** The number the next issued invoice will get, for the G-04 confirmation. Taken for real only at issue. */
export async function nextInvoiceSequence(): Promise<number> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<{ last: number }>("SELECT last FROM keel_sequences WHERE name = 'invoice'")
  return (row?.last ?? 0) + 1
}

/** "Shared via … at …", only when the share screen reported it sent (R-19). Sharing again updates it. */
export async function recordInvoiceShared(invoice: Invoice, via: string, at = Date.now()): Promise<Invoice> {
  const db = await getDatabase()
  await db.runAsync('UPDATE invoices SET shared_at = ?, shared_via = ?, updated_at = ? WHERE id = ? AND issued_at IS NOT NULL',
    at, via.slice(0, 40), at, invoice.id)
  return { ...invoice, sharedAt: at, sharedVia: via.slice(0, 40) }
}
