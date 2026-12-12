import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite'
import { MAX_TOTAL, newLineKey, totals, type EstimateLine, type TaxChoice } from './estimate'
import { readLine, readTax } from './records'
import { issueProblems, issuedFrom, serializeSnapshot, snapshotOf, type IssuedEstimate } from './issue'
import { readProfile, validateProfile, type BusinessProfile } from './profile'

/** `transcript` is what the person said or typed when the draft was assisted (shown as "Heard:"); empty when built by hand. */
/** Notes to the customer, printed on the estimate. Written by the operator only, never by AI. */
export const MAX_NOTES = 1000
export type DraftInput = { title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; transcript?: string; notes?: string }
/** `issued`: the estimate issued from this draft. Once issued, the draft can't be edited (R-17, R-25). */
export type LocalDraft = DraftInput & { id: number; revision: number; total: number; unpriced: number; issued?: IssuedEstimate }

type DraftRow = {
  id: number; title: string; customer: string; total: number; revision: number
  lines_json: string | null; tax_json: string | null; transcript: string | null; notes?: string | null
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
    `)
    return db
  } catch (error) {
    await db.closeAsync().catch(() => undefined)
    throw error
  }
}

function getDatabase() {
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
  }
}

export async function listDrafts(): Promise<LocalDraft[]> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<DraftRow>(`
    SELECT id, title, customer, total, revision, lines_json, tax_json, transcript, notes FROM estimate_drafts
    ORDER BY updated_at DESC, id DESC
  `)
  const issued = await listIssued(db)
  return rows.map((row) => {
    const draft = fromRow(row)
    const estimate = issued.get(row.id)
    return estimate ? { ...draft, issued: estimate } : draft
  })
}

/** The latest issued version for each draft. */
async function listIssued(db: SQLiteDatabase): Promise<Map<number, IssuedEstimate>> {
  const rows = await db.getAllAsync<IssuedRow>(`
    SELECT id, draft_id, sequence, version, snapshot_json, shared_at, shared_via FROM issued_estimates ORDER BY version
  `)
  const map = new Map<number, IssuedEstimate>()
  for (const row of rows) map.set(row.draft_id, issuedFrom(row))
  return map
}

type IssuedRow = {
  id: number; draft_id: number; sequence: number; version: number; snapshot_json: string
  shared_at: number | null; shared_via: string | null
}

export class AlreadyIssued extends Error {}

/**
 * Issues the saved draft as estimate version 1 (R-17, G-04). The draft must be saved and unchanged since it was read
 * (its revision), and pass G-03 again here. Numbering and the insert are one exclusive transaction: if anything
 * fails, nothing is issued and no number is used.
 */
export async function issueEstimate(draft: LocalDraft, profile: BusinessProfile | null, now = Date.now()): Promise<IssuedEstimate> {
  const problems = issueProblems(draft, profile)
  if (problems.length) throw new RangeError(problems[0])
  const snapshot = serializeSnapshot(snapshotOf(draft, profile!, now))
  const db = await getDatabase()
  let issuedId = 0
  await db.withExclusiveTransactionAsync(async (txn) => {
    const current = await txn.getFirstAsync<{ revision: number }>('SELECT revision FROM estimate_drafts WHERE id = ?', draft.id)
    if (!current || current.revision !== draft.revision) throw new DraftConflict('This draft changed since you opened it.')
    const already = await txn.getFirstAsync<{ id: number }>('SELECT id FROM issued_estimates WHERE draft_id = ?', draft.id)
    if (already) throw new AlreadyIssued('This estimate is already issued.')
    const last = (await txn.getFirstAsync<{ last: number }>("SELECT last FROM keel_sequences WHERE name = 'estimate'"))?.last ?? 0
    const sequence = last + 1
    await txn.runAsync("INSERT INTO keel_sequences (name, last) VALUES ('estimate', ?) ON CONFLICT(name) DO UPDATE SET last = excluded.last", sequence)
    const result = await txn.runAsync(
      'INSERT INTO issued_estimates (draft_id, sequence, version, issued_at, snapshot_json) VALUES (?, ?, 1, ?, ?)',
      draft.id, sequence, now, snapshot)
    issuedId = result.lastInsertRowId
  })
  const row = await db.getFirstAsync<IssuedRow>(
    'SELECT id, draft_id, sequence, version, snapshot_json, shared_at, shared_via FROM issued_estimates WHERE id = ?', issuedId)
  return issuedFrom(row!)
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
      WHERE id = ? AND revision = ? AND NOT EXISTS (SELECT 1 FROM issued_estimates WHERE draft_id = estimate_drafts.id)
    `, title, customer, sums.total, linesJson, taxJson, transcript || null, notes || null, Date.now(), existing.id, existing.revision)
    if (result.changes !== 1) throw new DraftConflict('This draft changed since you opened it.')
    return { id: existing.id, title, customer, lines, tax: input.tax, transcript, notes, total: sums.total, unpriced: sums.unpriced, revision: existing.revision + 1 }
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
