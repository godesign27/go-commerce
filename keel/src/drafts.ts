import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite'

export type DraftInput = { title: string; customer: string; total: number }
export type LocalDraft = DraftInput & { id: number; revision: number }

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

export async function listDrafts(): Promise<LocalDraft[]> {
  const db = await getDatabase()
  return db.getAllAsync<LocalDraft>(`
    SELECT id, title, customer, total, revision FROM estimate_drafts
    ORDER BY updated_at DESC, id DESC
  `)
}

export class DraftConflict extends Error {}

export async function saveDraft(input: DraftInput, existing?: LocalDraft): Promise<LocalDraft> {
  const title = input.title.trim()
  const customer = input.customer.trim()
  const { total } = input
  if (!title || title.length > 200 || !customer || customer.length > 200 ||
      !Number.isSafeInteger(total) || total < 0 || total > 999999999) {
    throw new RangeError('Enter a job, customer and valid amount.')
  }

  const db = await getDatabase()
  if (existing) {
    const result = await db.runAsync(`
      UPDATE estimate_drafts
      SET title = ?, customer = ?, total = ?, revision = revision + 1, updated_at = ?
      WHERE id = ? AND revision = ?
    `, title, customer, total, Date.now(), existing.id, existing.revision)
    if (result.changes !== 1) throw new DraftConflict('This draft changed since you opened it.')
    return { id: existing.id, title, customer, total, revision: existing.revision + 1 }
  }
  const result = await db.runAsync(`
    INSERT INTO estimate_drafts (title, customer, total, updated_at) VALUES (?, ?, ?, ?)
  `, title, customer, total, Date.now())
  return { id: result.lastInsertRowId, title, customer, total, revision: 1 }
}
