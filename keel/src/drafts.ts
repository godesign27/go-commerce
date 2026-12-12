import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite'
import {
  MAX_QUANTITY, MAX_RATE, MAX_TAX_RATE, MAX_TOTAL, UNITS, newLineKey, totals,
  type EstimateLine, type TaxChoice,
} from './estimate'
import { readProfile, validateProfile, type BusinessProfile } from './profile'

/** `transcript` is what the person said or typed when the draft was assisted (shown as "Heard:"); empty when built by hand. */
/** Notes to the customer, printed on the estimate. Written by the operator only, never by AI. */
export const MAX_NOTES = 1000
export type DraftInput = { title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; transcript?: string; notes?: string }
export type LocalDraft = DraftInput & { id: number; revision: number; total: number; unpriced: number }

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

const isInt = (value: unknown, max: number): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= max

function readCheck(value: unknown): EstimateLine['check'] | null {
  if (!value || typeof value !== 'object') return null
  const { heard, word, area } = value as Record<string, unknown>
  if (typeof heard !== 'string' || heard.length > 200 || typeof word !== 'string' || word.length > 20) return null
  if (area !== undefined && (typeof area !== 'string' || area.length > 40)) return null
  return typeof area === 'string' ? { heard, word, area } : { heard, word }
}

function readLine(value: unknown): EstimateLine | null {
  if (!value || typeof value !== 'object') return null
  const line = value as Record<string, unknown>
  if (typeof line.description !== 'string' || line.description.length > 200) return null
  if (line.quantity !== null && !isInt(line.quantity, MAX_QUANTITY)) return null
  if (line.rate !== null && !isInt(line.rate, MAX_RATE)) return null
  if (!UNITS.includes(line.unit as never) || typeof line.taxable !== 'boolean') return null
  return {
    key: newLineKey(), description: line.description, quantity: line.quantity as number | null,
    unit: line.unit as EstimateLine['unit'], rate: line.rate as number | null, taxable: line.taxable,
    // A source label only stays while the rate it describes is still there.
    ...(line.source === 'said' && line.rate !== null ? { source: 'said' as const } : {}),
    ...(readCheck(line.check) && line.quantity !== null ? { check: readCheck(line.check)! } : {}),
  }
}

function readTax(json: string | null): TaxChoice {
  if (!json) return { kind: 'unset' }
  try {
    const tax = JSON.parse(json) as Record<string, unknown>
    if (tax.kind === 'none') return { kind: 'none' }
    if (tax.kind === 'rate' && typeof tax.label === 'string' && isInt(tax.rate, MAX_TAX_RATE)) {
      return { kind: 'rate', label: tax.label.slice(0, 60), rate: tax.rate }
    }
  } catch { /* an unreadable tax choice opens as not set, which blocks issue */ }
  return { kind: 'unset' }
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
  return rows.map(fromRow)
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
