// Invoices on this device (R-22 to R-24): convert an accepted estimate version, edit the draft, issue it, share it.
// PM, 2026-12-11: "Yes, build it". The table and its triggers are created with the rest of the database (drafts.ts).
import { getDatabase, DraftConflict, NotCurrent } from './drafts'
import { MAX_TOTAL, totals, type EstimateLine, type TaxChoice } from './estimate'
import { issuedFrom, readAnswer, type AnswerRow, type IssuedEstimate } from './issue'
import {
  convertedLines, invoiceNumber, invoiceProblems, invoiceSnapshot, MAX_DUE_DAYS, parseInvoice, serializeInvoice,
} from './invoice'
import {
  canDeletePayment, checkPayment, checkRefund, MAX_PAYMENT_NOTE, PAY_METHODS, settle, type MoneyRecord, type PaidStatus,
  type PayMethod,
} from './payments'
import type { BusinessProfile } from './profile'
import { readLine, readTax } from './records'
import { daysBetween } from './versions'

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
  /** What's still owed: the total minus payments recorded by hand (R-31). A refund never adds to it (D-35). 0 on a draft. */
  balance: number
  /** Payments and refunds recorded by hand, oldest first, including deleted ones (kept for the audit trail). */
  records: MoneyRecord[]
  /** Payments that count, refunds, and net received (payments minus refunds, never below 0). */
  paid: number
  refunded: number
  net: number
  status: PaidStatus
}

type PaymentRow = {
  id: number; invoice_id: number; kind: string; amount: number; extra: number; method: string | null; paid_on: number
  note: string | null; recorded_at: number; deleted_at: number | null
}

function readRecord(row: PaymentRow): MoneyRecord | null {
  const kind = row.kind === 'payment' || row.kind === 'refund' ? row.kind : null
  if (!kind || !Number.isSafeInteger(row.amount) || row.amount < 1) return null
  const method = kind === 'payment' && (PAY_METHODS as readonly string[]).includes(row.method ?? '') ? row.method as PayMethod : null
  if (kind === 'payment' && !method) return null
  return { id: row.id, kind, amount: row.amount, extra: kind === 'payment' ? Math.max(0, row.extra) : 0, method, on: row.paid_on,
    note: (row.note ?? '').slice(0, MAX_PAYMENT_NOTE), recordedAt: row.recorded_at, deletedAt: row.deleted_at }
}

async function recordsFor(ids: number[]): Promise<Map<number, MoneyRecord[]>> {
  const byInvoice = new Map<number, MoneyRecord[]>()
  if (!ids.length) return byInvoice
  const db = await getDatabase()
  const rows = await db.getAllAsync<PaymentRow>(
    `SELECT * FROM invoice_payments WHERE invoice_id IN (${ids.map(() => '?').join(',')}) ORDER BY recorded_at, id`, ...ids)
  for (const row of rows) {
    const record = readRecord(row)
    if (!record) throw new InvoiceUnreadableRow(`A payment on invoice ${row.invoice_id} can't be read.`)
    byInvoice.set(row.invoice_id, [...(byInvoice.get(row.invoice_id) ?? []), record])
  }
  return byInvoice
}

function withRecords(invoice: Omit<Invoice, 'records' | 'paid' | 'refunded' | 'net' | 'status'> & { balance: number }, records: MoneyRecord[]): Invoice {
  if (invoice.issuedAt === null) return { ...invoice, balance: 0, records: [], paid: 0, refunded: 0, net: 0, status: 'unpaid' }
  const s = settle(invoice.total, records)
  return { ...invoice, records, paid: s.paid, refunded: s.refunded, net: s.net, balance: s.balance, status: s.status }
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

function fromRow(row: InvoiceRow): Omit<Invoice, 'records' | 'paid' | 'refunded' | 'net' | 'status'> {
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
  const invoices = (await db.getAllAsync<InvoiceRow>(`${SELECT} ORDER BY i.updated_at DESC, i.id DESC`)).map(fromRow)
  const records = await recordsFor(invoices.filter((i) => i.issuedAt !== null).map((i) => i.id))
  return invoices.map((i) => withRecords(i, records.get(i.id) ?? []))
}

export async function loadInvoice(id: number): Promise<Invoice | null> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<InvoiceRow>(`${SELECT} WHERE i.id = ?`, id)
  if (!row) return null
  const invoice = fromRow(row)
  return withRecords(invoice, (await recordsFor(invoice.issuedAt !== null ? [invoice.id] : [])).get(invoice.id) ?? [])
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

// ─── Payments and refunds recorded by hand (R-30, R-31; D-35, D-48, D-50, D-54) ─────────────────────────────────

export class PaymentRefused extends Error {}

export type PaymentInput = { entered: number | null; method: PayMethod; on: number; note: string }
export type RefundInput = { entered: number | null; on: number; note: string }

function checkDay(invoice: Invoice, on: number, now: number) {
  if (!Number.isSafeInteger(on) || daysBetween(invoice.issuedAt!, on) < 0 || daysBetween(on, now) < 0) {
    throw new PaymentRefused('Choose a date between the invoice’s issue date and today.')
  }
}

async function liveRecords(txn: { getAllAsync: <T>(sql: string, ...args: (string | number | null)[]) => Promise<T[]> }, invoiceId: number) {
  const rows = await txn.getAllAsync<PaymentRow>('SELECT * FROM invoice_payments WHERE invoice_id = ? ORDER BY recorded_at, id', invoiceId)
  return rows.map((row) => {
    const record = readRecord(row)
    if (!record) throw new InvoiceUnreadableRow(`A payment on invoice ${invoiceId} can't be read.`)
    return record
  })
}

/**
 * Record a payment by hand (R-31). The balance is worked out again inside the transaction, so a stale screen can never
 * record more than is owed: anything above the balance is kept as the extra (D-54). Returns the new record's id for Undo.
 */
export async function recordPayment(invoice: Invoice, input: PaymentInput, now = Date.now()): Promise<{ invoice: Invoice; id: number; extra: number }> {
  if (invoice.issuedAt === null) throw new PaymentRefused('Issue the invoice before recording a payment.')
  if (!(PAY_METHODS as readonly string[]).includes(input.method)) throw new PaymentRefused('Choose how you were paid.')
  if (input.note.trim().length > MAX_PAYMENT_NOTE) throw new PaymentRefused(`Keep the note under ${MAX_PAYMENT_NOTE} characters.`)
  checkDay(invoice, input.on, now)
  const db = await getDatabase()
  let id = 0
  let extra = 0
  await db.withExclusiveTransactionAsync(async (txn) => {
    const balance = settle(invoice.total, await liveRecords(txn, invoice.id)).balance
    const check = checkPayment(input.entered, balance)
    if (!check.ok) throw new PaymentRefused(check.message)
    extra = check.extra
    const result = await txn.runAsync(`
      INSERT INTO invoice_payments (invoice_id, kind, amount, extra, method, paid_on, note, recorded_at) VALUES (?, 'payment', ?, ?, ?, ?, ?, ?)
    `, invoice.id, check.recorded, check.extra, input.method, input.on, input.note.trim() || null, now)
    id = result.lastInsertRowId
  })
  return { invoice: (await loadInvoice(invoice.id))!, id, extra }
}

/** Record a refund by hand (R-31): capped at net received (D-48), checked again inside the transaction. */
export async function recordRefund(invoice: Invoice, input: RefundInput, now = Date.now()): Promise<{ invoice: Invoice; id: number }> {
  if (invoice.issuedAt === null) throw new PaymentRefused('Issue the invoice before recording a refund.')
  if (input.note.trim().length > MAX_PAYMENT_NOTE) throw new PaymentRefused(`Keep the note under ${MAX_PAYMENT_NOTE} characters.`)
  checkDay(invoice, input.on, now)
  const db = await getDatabase()
  let id = 0
  await db.withExclusiveTransactionAsync(async (txn) => {
    const net = settle(invoice.total, await liveRecords(txn, invoice.id)).net
    const check = checkRefund(input.entered, net)
    if (!check.ok) throw new PaymentRefused(check.over ? `${check.message}.` : check.message)
    const result = await txn.runAsync(`
      INSERT INTO invoice_payments (invoice_id, kind, amount, extra, method, paid_on, note, recorded_at) VALUES (?, 'refund', ?, 0, NULL, ?, ?, ?)
    `, invoice.id, check.amount, input.on, input.note.trim() || null, now)
    id = result.lastInsertRowId
  })
  return { invoice: (await loadInvoice(invoice.id))!, id }
}

/** Undo, straight after recording (M-15): the record is removed as if it was never made. */
export async function undoRecord(invoice: Invoice, id: number): Promise<Invoice> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const records = await liveRecords(txn, invoice.id)
    const target = records.find((r) => r.id === id && r.deletedAt === null)
    if (!target) throw new PaymentRefused('That record has already gone.')
    if (target.kind === 'payment' && !canDeletePayment(records, id)) {
      throw new PaymentRefused('A refund depends on this payment. Delete the refund first.')
    }
    await txn.runAsync('DELETE FROM invoice_payments WHERE id = ? AND invoice_id = ? AND deleted_at IS NULL', id, invoice.id)
  })
  return (await loadInvoice(invoice.id))!
}

/** Delete later (R-31): the record stops counting but is kept, marked deleted, for the audit trail. */
export async function deleteRecord(invoice: Invoice, id: number, now = Date.now()): Promise<Invoice> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const records = await liveRecords(txn, invoice.id)
    const target = records.find((r) => r.id === id && r.deletedAt === null)
    if (!target) throw new PaymentRefused('That record is already deleted.')
    if (target.kind === 'payment' && !canDeletePayment(records, id)) {
      throw new PaymentRefused('A refund depends on this payment. Delete the refund first.')
    }
    await txn.runAsync('UPDATE invoice_payments SET deleted_at = ? WHERE id = ? AND invoice_id = ? AND deleted_at IS NULL', now, id, invoice.id)
  })
  return (await loadInvoice(invoice.id))!
}
