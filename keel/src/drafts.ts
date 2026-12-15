import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite'
import { MAX_TOTAL, newLineKey, totals, type EstimateLine, type TaxChoice } from './estimate'
import { readLine, readTax } from './records'
import { issueProblems, issuedFrom, readAnswer, serializeSnapshot, snapshotOf, type AnswerRow, type IssuedEstimate } from './issue'
import type { AcceptHow, DeclineReason } from './versions'
import { readProfile, validateProfile, type BusinessProfile } from './profile'

/** `transcript` is what the person said or typed when the draft was assisted (shown as "Heard:"); empty when built by hand. */
/** Notes to the customer, printed on the estimate. Written by the operator only, never by AI. */
export const MAX_NOTES = 1000
export type DraftInput = { title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; transcript?: string; notes?: string }
/**
 * `issued`: the current (latest) issued version; `versions`: every issued version, oldest first. Once issued, the
 * draft can't be edited (R-17), except as the next version's draft while `revising` (R-21): one at a time.
 */
export type LocalDraft = DraftInput & {
  id: number; revision: number; total: number; unpriced: number
  issued?: IssuedEstimate; versions?: IssuedEstimate[]; revising?: boolean
}

type DraftRow = {
  id: number; title: string; customer: string; total: number; revision: number
  lines_json: string | null; tax_json: string | null; transcript: string | null; notes?: string | null; revising?: number | null
}

let database: Promise<SQLiteDatabase> | undefined

async function openDraftDatabase() {
  const db = await openDatabaseAsync('keel-local.db')
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS estimate_drafts (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 200),
        customer TEXT NOT NULL CHECK (length(trim(customer)) BETWEEN 1 AND 200),
        total INTEGER NOT NULL CHECK (total BETWEEN 0 AND 999999999),
        revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
        updated_at INTEGER NOT NULL
      );
    `)
    // Drafts saved by the one-line editor have no lines_json or tax_json.
    // They open as one line: quantity 1 × the saved rate, tax not set.
    const columns = await db.getAllAsync<{ name: string }>('PRAGMA table_info(estimate_drafts)')
    const names = new Set(columns.map((column) => column.name))
    if (!names.has('lines_json')) await db.execAsync('ALTER TABLE estimate_drafts ADD COLUMN lines_json TEXT')
    if (!names.has('tax_json')) await db.execAsync('ALTER TABLE estimate_drafts ADD COLUMN tax_json TEXT')
    if (!names.has('transcript')) await db.execAsync('ALTER TABLE estimate_drafts ADD COLUMN transcript TEXT')
    if (!names.has('notes')) await db.execAsync('ALTER TABLE estimate_drafts ADD COLUMN notes TEXT')
    // 1 while the next version's draft is open (R-21). The issued versions stay as they are.
    if (!names.has('revising')) await db.execAsync('ALTER TABLE estimate_drafts ADD COLUMN revising INTEGER NOT NULL DEFAULT 0')
    await db.execAsync('CREATE TABLE IF NOT EXISTS keel_flags (name TEXT PRIMARY KEY NOT NULL, value INTEGER NOT NULL)')
    // One row: the business profile (R-2), stored as JSON and checked again on every read.
    await db.execAsync('CREATE TABLE IF NOT EXISTS business_profile (id INTEGER PRIMARY KEY CHECK (id = 1), profile_json TEXT NOT NULL)')
    // Issued estimates (R-17): one immutable snapshot per version. Numbers come from keel_sequences, taken in the same
    // transaction as the insert, so a failed issue uses no number and two can never share one (gap-safe, D-15).
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS keel_sequences (name TEXT PRIMARY KEY NOT NULL, last INTEGER NOT NULL CHECK (last >= 0));
      CREATE TABLE IF NOT EXISTS issued_estimates (
        id INTEGER PRIMARY KEY,
        draft_id INTEGER NOT NULL,
        sequence INTEGER NOT NULL CHECK (sequence >= 1),
        version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
        issued_at INTEGER NOT NULL,
        snapshot_json TEXT NOT NULL,
        shared_at INTEGER,
        shared_via TEXT,
        UNIQUE (sequence, version),
        UNIQUE (draft_id, version)
      );
      CREATE TRIGGER IF NOT EXISTS issued_estimates_fixed BEFORE UPDATE OF draft_id, sequence, version, issued_at, snapshot_json
        ON issued_estimates BEGIN SELECT RAISE(ABORT, 'An issued estimate cannot be changed.'); END;
      CREATE TRIGGER IF NOT EXISTS issued_estimates_kept BEFORE DELETE ON issued_estimates
        BEGIN SELECT RAISE(ABORT, 'An issued estimate cannot be deleted.'); END;
      -- The customer's answer on one exact version (R-20). Only Keel's records; undo deletes it (D-19).
      -- [H — eng lead] R-48's audit trail isn't built in this device-only build, so an undo leaves no record.
      CREATE TABLE IF NOT EXISTS estimate_answers (
        issued_id INTEGER PRIMARY KEY NOT NULL REFERENCES issued_estimates (id),
        kind TEXT NOT NULL CHECK (kind IN ('accepted', 'declined')),
        how TEXT,
        reason TEXT,
        answered_on INTEGER NOT NULL,
        recorded_at INTEGER NOT NULL
      );
      -- Invoices (R-22 to R-24): one per accepted estimate version (UNIQUE estimate_id, so converting twice opens the
      -- same one). A draft until issued; issuing takes a number from keel_sequences in the same transaction and freezes a
      -- snapshot. After that nothing about it can change or be deleted (the triggers), like an issued estimate.
      CREATE TABLE IF NOT EXISTS invoices (
        id INTEGER PRIMARY KEY,
        estimate_id INTEGER NOT NULL UNIQUE REFERENCES issued_estimates (id),
        draft_id INTEGER NOT NULL,
        lines_json TEXT NOT NULL,
        tax_json TEXT NOT NULL,
        notes TEXT,
        due_days INTEGER NOT NULL CHECK (due_days BETWEEN 0 AND 365),
        revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        sequence INTEGER UNIQUE CHECK (sequence >= 1),
        issued_at INTEGER,
        snapshot_json TEXT,
        shared_at INTEGER,
        shared_via TEXT,
        CHECK ((issued_at IS NULL AND sequence IS NULL AND snapshot_json IS NULL)
          OR (issued_at IS NOT NULL AND sequence IS NOT NULL AND snapshot_json IS NOT NULL))
      );
      CREATE TRIGGER IF NOT EXISTS invoices_fixed BEFORE UPDATE OF estimate_id, draft_id, lines_json, tax_json, notes, due_days,
        sequence, issued_at, snapshot_json ON invoices WHEN OLD.issued_at IS NOT NULL
        BEGIN SELECT RAISE(ABORT, 'An issued invoice cannot be changed.'); END;
      CREATE TRIGGER IF NOT EXISTS invoices_kept BEFORE DELETE ON invoices WHEN OLD.issued_at IS NOT NULL
        BEGIN SELECT RAISE(ABORT, 'An issued invoice cannot be deleted.'); END;
      -- Payments and refunds recorded by hand on an issued invoice (R-31; PM, 2026-12-13: "Yes, start Get paid").
      -- amount is what counts; extra is a payment's change given or tip above the balance (D-54), never counted.
      -- Caps (D-48, D-54) are checked in the same transaction as the insert (invoices.ts). A record is never changed;
      -- deleting it later sets deleted_at and keeps it for the audit trail. Undo straight after recording removes it.
      CREATE TABLE IF NOT EXISTS invoice_payments (
        id INTEGER PRIMARY KEY,
        invoice_id INTEGER NOT NULL REFERENCES invoices (id),
        kind TEXT NOT NULL CHECK (kind IN ('payment', 'refund')),
        amount INTEGER NOT NULL CHECK (amount BETWEEN 1 AND 999999999),
        extra INTEGER NOT NULL DEFAULT 0 CHECK (extra BETWEEN 0 AND 999999999 AND (kind = 'payment' OR extra = 0)),
        method TEXT CHECK ((kind = 'payment') = (method IS NOT NULL)),
        paid_on INTEGER NOT NULL,
        note TEXT,
        recorded_at INTEGER NOT NULL,
        deleted_at INTEGER
      );
      CREATE INDEX IF NOT EXISTS invoice_payments_invoice ON invoice_payments (invoice_id);
      CREATE TRIGGER IF NOT EXISTS invoice_payments_issued BEFORE INSERT ON invoice_payments
        WHEN (SELECT issued_at FROM invoices WHERE id = NEW.invoice_id) IS NULL
        BEGIN SELECT RAISE(ABORT, 'Payments can be recorded only on an issued invoice.'); END;
      CREATE TRIGGER IF NOT EXISTS invoice_payments_fixed BEFORE UPDATE OF invoice_id, kind, amount, extra, method, paid_on, note,
        recorded_at ON invoice_payments
        BEGIN SELECT RAISE(ABORT, 'A recorded payment cannot be changed.'); END;
      CREATE TRIGGER IF NOT EXISTS invoice_payments_deleted_once BEFORE UPDATE OF deleted_at ON invoice_payments
        WHEN OLD.deleted_at IS NOT NULL
        BEGIN SELECT RAISE(ABORT, 'This record is already deleted.'); END;
      -- Costs on a job (R-36; PM, 2026-12-14: "Yes, start it"). draft_id is the job. Editing keeps the earlier values in
      -- job_cost_history; deleting sets deleted_at and keeps the cost for the audit trail. Device only: no Supabase.
      CREATE TABLE IF NOT EXISTS job_costs (
        id INTEGER PRIMARY KEY,
        draft_id INTEGER, -- null: not linked to a job yet (S-53)
        amount INTEGER NOT NULL CHECK (amount BETWEEN 1 AND 999999999),
        paid_on INTEGER NOT NULL,
        supplier TEXT,
        note TEXT,
        category TEXT,
        recorded_at INTEGER NOT NULL,
        edited_at INTEGER,
        deleted_at INTEGER
      );
      CREATE INDEX IF NOT EXISTS job_costs_draft ON job_costs (draft_id);
      CREATE TRIGGER IF NOT EXISTS job_costs_kept BEFORE DELETE ON job_costs
        BEGIN SELECT RAISE(ABORT, 'A cost is kept for the audit trail. Mark it deleted instead.'); END;
      CREATE TRIGGER IF NOT EXISTS job_costs_deleted_fixed BEFORE UPDATE ON job_costs WHEN OLD.deleted_at IS NOT NULL
        BEGIN SELECT RAISE(ABORT, 'This cost is already deleted.'); END;
      CREATE TABLE IF NOT EXISTS job_cost_history (
        id INTEGER PRIMARY KEY,
        cost_id INTEGER NOT NULL REFERENCES job_costs (id),
        action TEXT NOT NULL CHECK (action IN ('edited', 'deleted')),
        before_json TEXT NOT NULL,
        at INTEGER NOT NULL
      );
      -- The quiet costs card (M-30; D-49, D-68, D-70): one row per job whose card was dismissed. counted is 0 for the
      -- free job's first-job prompt, which doesn't count toward the 3.
      CREATE TABLE IF NOT EXISTS job_cost_prompts (
        draft_id INTEGER PRIMARY KEY NOT NULL,
        dismissed_at INTEGER NOT NULL,
        counted INTEGER NOT NULL CHECK (counted IN (0, 1))
      );
      -- Customers (R-6; PM, 2026-12-14). On this device only [TBD — eng lead: Supabase]. A customer is never hard-deleted
      -- while a job of theirs has an issued estimate or invoice (checked in customerStore.ts). Edits are audited (C-7).
      CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL CHECK (length(trim(name)) > 0),
        phone TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL DEFAULT '',
        address TEXT NOT NULL DEFAULT '',
        notes TEXT NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        archived_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS customer_history (
        id INTEGER PRIMARY KEY,
        customer_id INTEGER NOT NULL,
        action TEXT NOT NULL CHECK (action IN ('edited', 'archived', 'restored', 'deleted')),
        before_json TEXT NOT NULL,
        at INTEGER NOT NULL
      );
      -- Saved rates, the service catalog (R-7; PM, 2026-12-14). On this device only [TBD — eng lead: Supabase]. Lines on
      -- estimates and invoices hold a copy, so editing a rate never changes them. Archived, never deleted [H].
      CREATE TABLE IF NOT EXISTS saved_rates (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL CHECK (length(trim(name)) > 0),
        type TEXT NOT NULL CHECK (type IN ('Labour', 'Material')),
        unit TEXT NOT NULL,
        rate INTEGER NOT NULL CHECK (rate BETWEEN 1 AND 9999999),
        material_cost INTEGER CHECK (material_cost BETWEEN 0 AND 9999999),
        markup INTEGER CHECK (markup BETWEEN 0 AND 1000),
        taxable INTEGER NOT NULL CHECK (taxable IN (0, 1)),
        updated_at INTEGER NOT NULL,
        archived_at INTEGER
      );
      CREATE TABLE IF NOT EXISTS saved_rate_history (
        id INTEGER PRIMARY KEY,
        rate_id INTEGER NOT NULL,
        action TEXT NOT NULL CHECK (action IN ('edited', 'archived', 'restored')),
        before_json TEXT NOT NULL,
        at INTEGER NOT NULL
      );
      -- Which saved customer a job is for. A job's own customer text stays as typed (and as issued).
      CREATE TABLE IF NOT EXISTS draft_customers (
        draft_id INTEGER PRIMARY KEY NOT NULL,
        customer_id INTEGER NOT NULL
      );
    `)
    // Costs not linked to a job (S-53; PM, 2026-12-14): draft_id becomes optional. The first build made it NOT NULL, so
    // that table is copied into the new shape once, keeping every id (job_cost_history points at them).
    const costColumns = await db.getAllAsync<{ name: string; notnull: number }>('PRAGMA table_info(job_costs)')
    if (costColumns.find((c) => c.name === 'draft_id')?.notnull === 1) {
      await db.execAsync(`
        PRAGMA legacy_alter_table = ON;
        BEGIN;
        DROP TRIGGER IF EXISTS job_costs_kept;
        DROP TRIGGER IF EXISTS job_costs_deleted_fixed;
        DROP INDEX IF EXISTS job_costs_draft;
        ALTER TABLE job_costs RENAME TO job_costs_v1;
        CREATE TABLE job_costs (
          id INTEGER PRIMARY KEY,
          draft_id INTEGER,
          amount INTEGER NOT NULL CHECK (amount BETWEEN 1 AND 999999999),
          paid_on INTEGER NOT NULL,
          supplier TEXT,
          note TEXT,
          category TEXT,
          recorded_at INTEGER NOT NULL,
          edited_at INTEGER,
          deleted_at INTEGER
        );
        INSERT INTO job_costs SELECT * FROM job_costs_v1;
        DROP TABLE job_costs_v1;
        CREATE INDEX job_costs_draft ON job_costs (draft_id);
        CREATE TRIGGER job_costs_kept BEFORE DELETE ON job_costs
          BEGIN SELECT RAISE(ABORT, 'A cost is kept for the audit trail. Mark it deleted instead.'); END;
        CREATE TRIGGER job_costs_deleted_fixed BEFORE UPDATE ON job_costs WHEN OLD.deleted_at IS NOT NULL
          BEGIN SELECT RAISE(ABORT, 'This cost is already deleted.'); END;
        COMMIT;
        PRAGMA legacy_alter_table = OFF;
      `)
    }
    // Receipt photos on costs (R-36; PM, 2026-12-14). The photo is a file on this device; the row keeps its path and
    // a SHA-256 of the saved file, kept from V1 for later duplicate checks (R-55).
    const receiptColumns = await db.getAllAsync<{ name: string }>('PRAGMA table_info(job_costs)')
    if (!receiptColumns.some((c) => c.name === 'receipt_path')) {
      await db.execAsync('ALTER TABLE job_costs ADD COLUMN receipt_path TEXT; ALTER TABLE job_costs ADD COLUMN receipt_sha256 TEXT;')
    }
    return db
  } catch (error) {
    await db.closeAsync().catch(() => undefined)
    throw error
  }
}

export function getDatabase() {
  database ??= openDraftDatabase().catch((error: unknown) => {
    database = undefined
    throw error
  })
  return database
}

export class DraftUnreadable extends Error {}

export function fromRow(row: DraftRow): LocalDraft {
  let lines: EstimateLine[]
  if (row.lines_json === null) {
    lines = [{ key: newLineKey(), description: row.title, quantity: 1000, unit: 'each', rate: row.total, taxable: false }]
  } else {
    let parsed: unknown
    try { parsed = JSON.parse(row.lines_json) } catch { throw new DraftUnreadable(`Draft ${row.id} has unreadable lines.`) }
    if (!Array.isArray(parsed)) throw new DraftUnreadable(`Draft ${row.id} has unreadable lines.`)
    lines = parsed.map(readLine).filter((line): line is EstimateLine => line !== null)
    if (lines.length !== parsed.length) throw new DraftUnreadable(`Draft ${row.id} has unreadable lines.`)
  }
  const tax = readTax(row.tax_json)
  const sums = totals(lines, tax)
  return {
    id: row.id, title: row.title, customer: row.customer, revision: row.revision, lines, tax,
    transcript: row.transcript ?? '', notes: (row.notes ?? '').slice(0, MAX_NOTES), total: sums.total, unpriced: sums.unpriced,
    revising: row.revising === 1,
  }
}

export async function listDrafts(): Promise<LocalDraft[]> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<DraftRow>(`
    SELECT id, title, customer, total, revision, lines_json, tax_json, transcript, notes, revising FROM estimate_drafts
    ORDER BY updated_at DESC, id DESC
  `)
  const issued = await listIssued(db)
  return rows.map((row) => withVersions(fromRow(row), issued.get(row.id)))
}

function withVersions(draft: LocalDraft, versions: IssuedEstimate[] | undefined): LocalDraft {
  if (!versions?.length) return { ...draft, revising: false }
  return { ...draft, versions, issued: versions[versions.length - 1] }
}

const ISSUED_SELECT = `
  SELECT e.id, e.draft_id, e.sequence, e.version, e.snapshot_json, e.shared_at, e.shared_via,
    a.kind, a.how, a.reason, a.answered_on, a.recorded_at
  FROM issued_estimates e LEFT JOIN estimate_answers a ON a.issued_id = e.id`

type IssuedJoinRow = IssuedRow & { kind: string | null; how: string | null; reason: string | null; answered_on: number | null; recorded_at: number | null }

function fromJoin(row: IssuedJoinRow): IssuedEstimate {
  return issuedFrom(row, row.kind === null ? null : readAnswer(row as AnswerRow))
}

/** Every issued version for each draft, oldest first. */
async function listIssued(db: SQLiteDatabase): Promise<Map<number, IssuedEstimate[]>> {
  const rows = await db.getAllAsync<IssuedJoinRow>(`${ISSUED_SELECT} ORDER BY e.draft_id, e.version`)
  const map = new Map<number, IssuedEstimate[]>()
  for (const row of rows) map.set(row.draft_id, [...(map.get(row.draft_id) ?? []), fromJoin(row)])
  return map
}

/** One draft, as stored now, with its versions. */
export async function loadDraft(id: number): Promise<LocalDraft | null> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<DraftRow>(
    'SELECT id, title, customer, total, revision, lines_json, tax_json, transcript, notes, revising FROM estimate_drafts WHERE id = ?', id)
  if (!row) return null
  const versions = (await db.getAllAsync<IssuedJoinRow>(`${ISSUED_SELECT} WHERE e.draft_id = ? ORDER BY e.version`, id)).map(fromJoin)
  return withVersions(fromRow(row), versions)
}

type IssuedRow = {
  id: number; draft_id: number; sequence: number; version: number; snapshot_json: string
  shared_at: number | null; shared_via: string | null
}

export class AlreadyIssued extends Error {}

/**
 * Issues the saved draft (R-17, G-04): version 1 with a new number, or, while revising, the next version under the
 * same number (D-15), which makes the previous version superseded (R-21). The draft must be saved and unchanged since
 * it was read (its revision), and pass G-03 again here. Numbering and the insert are one exclusive transaction: if
 * anything fails, nothing is issued and no number is used.
 */
export async function issueEstimate(draft: LocalDraft, profile: BusinessProfile | null, now = Date.now()): Promise<IssuedEstimate> {
  const problems = issueProblems(draft, profile)
  if (problems.length) throw new RangeError(problems[0])
  const snapshot = serializeSnapshot(snapshotOf(draft, profile!, now))
  const db = await getDatabase()
  let issuedId = 0
  await db.withExclusiveTransactionAsync(async (txn) => {
    const current = await txn.getFirstAsync<{ revision: number; revising: number }>('SELECT revision, revising FROM estimate_drafts WHERE id = ?', draft.id)
    if (!current || current.revision !== draft.revision) throw new DraftConflict('This draft changed since you opened it.')
    const latest = await txn.getFirstAsync<{ sequence: number; version: number }>(
      'SELECT sequence, version FROM issued_estimates WHERE draft_id = ? ORDER BY version DESC LIMIT 1', draft.id)
    if (latest) {
      if (current.revising !== 1) throw new AlreadyIssued('This estimate is already issued.')
      const result = await txn.runAsync(
        'INSERT INTO issued_estimates (draft_id, sequence, version, issued_at, snapshot_json) VALUES (?, ?, ?, ?, ?)',
        draft.id, latest.sequence, latest.version + 1, now, snapshot)
      issuedId = result.lastInsertRowId
      await txn.runAsync('UPDATE estimate_drafts SET revising = 0, revision = revision + 1, updated_at = ? WHERE id = ?', now, draft.id)
      return
    }
    const last = (await txn.getFirstAsync<{ last: number }>("SELECT last FROM keel_sequences WHERE name = 'estimate'"))?.last ?? 0
    const sequence = last + 1
    await txn.runAsync("INSERT INTO keel_sequences (name, last) VALUES ('estimate', ?) ON CONFLICT(name) DO UPDATE SET last = excluded.last", sequence)
    const result = await txn.runAsync(
      'INSERT INTO issued_estimates (draft_id, sequence, version, issued_at, snapshot_json) VALUES (?, ?, 1, ?, ?)',
      draft.id, sequence, now, snapshot)
    issuedId = result.lastInsertRowId
  })
  const row = await db.getFirstAsync<IssuedJoinRow>(`${ISSUED_SELECT} WHERE e.id = ?`, issuedId)
  return fromJoin(row!)
}

/** Thrown when an answer or a revision is asked of a version that's no longer the current one. */
export class NotCurrent extends Error {}

/**
 * Revise (R-21): opens the next version's draft, every line copied from the current version. Only one draft version
 * exists at a time, so if one is open already it's returned as it is (Revise reopens it).
 */
export async function startRevision(draft: LocalDraft): Promise<LocalDraft> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const row = await txn.getFirstAsync<{ revising: number }>('SELECT revising FROM estimate_drafts WHERE id = ?', draft.id)
    if (!row) throw new DraftConflict('This estimate is no longer on this device.')
    if (row.revising === 1) return
    const latest = await txn.getFirstAsync<IssuedJoinRow>(`${ISSUED_SELECT} WHERE e.draft_id = ? ORDER BY e.version DESC LIMIT 1`, draft.id)
    if (!latest) throw new NotCurrent('Only an issued estimate can be revised.')
    // An invoice was made from this version [H — PM]: delete the invoice draft first; an issued one stays (void isn't built).
    const invoice = await txn.getFirstAsync<{ id: number }>('SELECT id FROM invoices WHERE estimate_id = ?', latest.id)
    if (invoice) throw new NotCurrent('An invoice was made from this version.')
    const current = fromJoin(latest)
    const sums = totals(current.lines, current.tax)
    await txn.runAsync(`
      UPDATE estimate_drafts SET title = ?, customer = ?, total = ?, lines_json = ?, tax_json = ?, notes = ?, revising = 1,
        revision = revision + 1, updated_at = ? WHERE id = ?
    `, current.title, current.customer, sums.total, JSON.stringify(current.lines.map(({ key: _key, ...line }) => line)),
      JSON.stringify(current.tax), current.notes || null, Date.now(), draft.id)
  })
  return (await loadDraft(draft.id))!
}

/** Discard draft (R-21, M-18): the version draft is dropped, never numbered; the current version stays current. */
export async function discardRevision(draft: LocalDraft): Promise<LocalDraft> {
  const db = await getDatabase()
  await db.runAsync('UPDATE estimate_drafts SET revising = 0, revision = revision + 1, updated_at = ? WHERE id = ?', Date.now(), draft.id)
  return (await loadDraft(draft.id))!
}

export type AnswerInput =
  | { kind: 'accepted'; how: AcceptHow; on: number }
  | { kind: 'declined'; reason: DeclineReason | null; on: number }

/**
 * Records the customer's answer on the current version (R-20, G-07). Only Keel's records change. Accept and decline
 * each need no answer yet (decline isn't offered on an accepted estimate: undo the acceptance first).
 */
export async function recordAnswer(estimate: IssuedEstimate, answer: AnswerInput, now = Date.now()): Promise<IssuedEstimate> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const newer = await txn.getFirstAsync<{ id: number }>(
      'SELECT id FROM issued_estimates WHERE draft_id = ? AND version > ?', estimate.draftId, estimate.version)
    if (newer) throw new NotCurrent('A newer version has been issued since.')
    const existing = await txn.getFirstAsync<{ kind: string }>('SELECT kind FROM estimate_answers WHERE issued_id = ?', estimate.id)
    if (existing) throw new NotCurrent(existing.kind === 'accepted' ? 'An acceptance is already recorded.' : 'A decline is already recorded.')
    await txn.runAsync('INSERT INTO estimate_answers (issued_id, kind, how, reason, answered_on, recorded_at) VALUES (?, ?, ?, ?, ?, ?)',
      estimate.id, answer.kind, answer.kind === 'accepted' ? answer.how : null, answer.kind === 'declined' ? answer.reason : null,
      answer.on, now)
  })
  const row = await db.getFirstAsync<IssuedJoinRow>(`${ISSUED_SELECT} WHERE e.id = ?`, estimate.id)
  return fromJoin(row!)
}

/**
 * Undo: an acceptance can be undone until an invoice is issued (M-21); an invoice draft made from it is deleted with
 * it, since it was never numbered [H]. A decline can be undone until a newer version is issued (D-19).
 */
export async function clearAnswer(estimate: IssuedEstimate): Promise<IssuedEstimate> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const newer = await txn.getFirstAsync<{ id: number }>(
      'SELECT id FROM issued_estimates WHERE draft_id = ? AND version > ?', estimate.draftId, estimate.version)
    if (newer) throw new NotCurrent('A newer version has been issued since, so this can’t be undone.')
    const invoice = await txn.getFirstAsync<{ issued_at: number | null }>('SELECT issued_at FROM invoices WHERE estimate_id = ?', estimate.id)
    if (invoice && invoice.issued_at !== null) throw new NotCurrent('An invoice has been issued from it, so this can’t be undone.')
    if (invoice) await txn.runAsync('DELETE FROM invoices WHERE estimate_id = ? AND issued_at IS NULL', estimate.id)
    await txn.runAsync('DELETE FROM estimate_answers WHERE issued_id = ?', estimate.id)
  })
  return { ...estimate, answer: null }
}

/** Records "shared via … at …" when the share screen reported it sent (R-19, M-09). Sharing again updates it. */
export async function recordShared(estimate: IssuedEstimate, via: string, at = Date.now()): Promise<IssuedEstimate> {
  const db = await getDatabase()
  await db.runAsync('UPDATE issued_estimates SET shared_at = ?, shared_via = ? WHERE id = ?', at, via.slice(0, 40), estimate.id)
  return { ...estimate, sharedAt: at, sharedVia: via.slice(0, 40) }
}

export class DraftConflict extends Error {}

export function validateDraft(input: DraftInput): string | null {
  const title = input.title.trim()
  const customer = input.customer.trim()
  if (!title || title.length > 200) return 'Add a job name.'
  if (!customer || customer.length > 200) return 'Add who this estimate is for.'
  if (input.lines.length > 200) return 'An estimate can have up to 200 lines.'
  if (input.lines.some((line) => line.description.trim().length > 200)) return 'Keep each line under 200 characters.'
  if ((input.notes ?? '').trim().length > MAX_NOTES) return `Keep the notes under ${MAX_NOTES} characters.`
  if (totals(input.lines, input.tax).total > MAX_TOTAL) return 'This total is too large to save.'
  return null
}

export async function saveDraft(input: DraftInput, existing?: LocalDraft): Promise<LocalDraft> {
  const problem = validateDraft(input)
  if (problem) throw new RangeError(problem)
  const title = input.title.trim()
  const customer = input.customer.trim()
  const lines = input.lines.map((line) => ({ ...line, description: line.description.trim() }))
  const linesJson = JSON.stringify(lines.map(({ key: _key, ...line }) => line))
  const taxJson = JSON.stringify(input.tax)
  const transcript = (input.transcript ?? existing?.transcript ?? '').slice(0, 4000)
  const notes = (input.notes ?? '').trim()
  const sums = totals(lines, input.tax)

  const db = await getDatabase()
  if (existing) {
    const result = await db.runAsync(`
      UPDATE estimate_drafts
      SET title = ?, customer = ?, total = ?, lines_json = ?, tax_json = ?, transcript = ?, notes = ?, revision = revision + 1, updated_at = ?
      WHERE id = ? AND revision = ?
        AND (revising = 1 OR NOT EXISTS (SELECT 1 FROM issued_estimates WHERE draft_id = estimate_drafts.id))
    `, title, customer, sums.total, linesJson, taxJson, transcript || null, notes || null, Date.now(), existing.id, existing.revision)
    if (result.changes !== 1) throw new DraftConflict('This draft changed since you opened it.')
    return { ...existing, id: existing.id, title, customer, lines, tax: input.tax, transcript, notes, total: sums.total, unpriced: sums.unpriced, revision: existing.revision + 1 }
  }
  const result = await db.runAsync(`
    INSERT INTO estimate_drafts (title, customer, total, lines_json, tax_json, transcript, notes, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `, title, customer, sums.total, linesJson, taxJson, transcript || null, notes || null, Date.now())
  return { id: result.lastInsertRowId, title, customer, lines, tax: input.tax, transcript, notes, total: sums.total, unpriced: sums.unpriced, revision: 1 }
}

/** One-time flags kept on this device, such as "the microphone notice was shown" (R-51). */
export async function readFlag(name: string): Promise<boolean> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<{ value: number }>('SELECT value FROM keel_flags WHERE name = ?', name)
  return row?.value === 1
}

export async function setFlag(name: string): Promise<void> {
  const db = await getDatabase()
  await db.runAsync('INSERT OR REPLACE INTO keel_flags (name, value) VALUES (?, 1)', name)
}

/** Sets a flag on or off, for a choice the operator can change back, such as hiding the action names. */
export async function writeFlag(name: string, on: boolean): Promise<void> {
  const db = await getDatabase()
  await db.runAsync('INSERT OR REPLACE INTO keel_flags (name, value) VALUES (?, ?)', name, on ? 1 : 0)
}

/** A small number kept on this device, such as which welcome-to-Pro slide was last shown. */
export async function readNumber(name: string): Promise<number | null> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<{ value: number }>('SELECT value FROM keel_flags WHERE name = ?', name)
  return row?.value ?? null
}

export async function writeNumber(name: string, value: number): Promise<void> {
  const db = await getDatabase()
  await db.runAsync('INSERT OR REPLACE INTO keel_flags (name, value) VALUES (?, ?)', name, Math.trunc(value))
}

/** The business profile on this device, or null before it's set up. */
export async function loadProfile(): Promise<BusinessProfile | null> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<{ profile_json: string }>('SELECT profile_json FROM business_profile WHERE id = 1')
  return readProfile(row?.profile_json ?? null)
}

/** Saves the profile. Changes apply to new documents only; issued ones keep their snapshot (R-2, R-17). */
export async function storeProfile(profile: BusinessProfile): Promise<BusinessProfile> {
  const clean = { ...profile, name: profile.name.trim(), phone: profile.phone.trim(), email: profile.email.trim(),
    address: profile.address.trim(), footer: profile.footer.trim() }
  const problems = Object.values(validateProfile(clean))
  if (problems.length) throw new RangeError(problems[0])
  const db = await getDatabase()
  await db.runAsync('INSERT OR REPLACE INTO business_profile (id, profile_json) VALUES (1, ?)', JSON.stringify(clean))
  return clean
}

/** The number the next issued estimate will get, for the G-04 confirmation (M-06). Taken for real only at issue. */
export async function nextEstimateSequence(): Promise<number> {
  const db = await getDatabase()
  const row = await db.getFirstAsync<{ last: number }>("SELECT last FROM keel_sequences WHERE name = 'estimate'")
  return (row?.last ?? 0) + 1
}
