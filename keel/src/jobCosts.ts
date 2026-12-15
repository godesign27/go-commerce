// Costs on a job, kept on this device (R-36; PM, 2026-12-14: "Yes, start it"). The tables are created with the rest of
// the database (drafts.ts). No Supabase table yet [TBD — eng lead]. A cost can be saved with no job ("Not sure yet",
// S-53) and linked later.
import { getDatabase, readFlag, writeFlag } from './drafts'
import { releaseReceipts } from './receipts'
import { COST_CATEGORIES, costProblem, MAX_COST_NOTE, MAX_SUPPLIER, type Cost, type CostCategory, type CostInput } from './costs'

type CostRow = {
  id: number; draft_id: number | null; amount: number; paid_on: number; supplier: string | null; note: string | null
  category: string | null; recorded_at: number; edited_at: number | null; deleted_at: number | null
  receipt_path?: string | null; receipt_sha256?: string | null
}

export class CostRefused extends Error {}

function readCost(row: CostRow): Cost {
  const category = (COST_CATEGORIES as readonly string[]).includes(row.category ?? '') ? row.category as CostCategory : null
  return { id: row.id, draftId: row.draft_id, amount: row.amount, on: row.paid_on, supplier: (row.supplier ?? '').slice(0, MAX_SUPPLIER),
    note: (row.note ?? '').slice(0, MAX_COST_NOTE), category, recordedAt: row.recorded_at, editedAt: row.edited_at, deletedAt: row.deleted_at,
    receipt: row.receipt_path && row.receipt_sha256 ? { file: row.receipt_path, sha256: row.receipt_sha256 } : null }
}

/** Every cost on the job, oldest first, including deleted ones (kept for the audit trail). */
export async function listCosts(draftId: number): Promise<Cost[]> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<CostRow>('SELECT * FROM job_costs WHERE draft_id = ? ORDER BY paid_on, id', draftId)
  return rows.map(readCost)
}

const endOfToday = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59).getTime() }

function checked(input: CostInput) {
  const problem = costProblem(input, endOfToday())
  if (problem) throw new CostRefused(problem)
  return [input.amount!, input.on, input.supplier.trim() || null, input.note.trim() || null, input.category] as const
}

/** Every cost on this device that counts (not deleted), for Home: what's not linked, and which jobs have costs. */
export async function listLiveCosts(): Promise<Cost[]> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<CostRow>('SELECT * FROM job_costs WHERE deleted_at IS NULL ORDER BY paid_on, id')
  return rows.map(readCost)
}

/** Add a cost to the job (R-36), or to no job yet (null, S-53). Returns its id. */
export async function addCost(draftId: number | null, input: CostInput, now = Date.now()): Promise<number> {
  const values = checked(input)
  const db = await getDatabase()
  const result = await db.runAsync(
    'INSERT INTO job_costs (draft_id, amount, paid_on, supplier, note, category, recorded_at, receipt_path, receipt_sha256) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    draftId, ...values, now, input.receipt?.file ?? null, input.receipt?.sha256 ?? null)
  return result.lastInsertRowId
}

/** Edit a cost (R-36): the earlier values are kept in the history first, in the same transaction. */
export async function editCost(cost: Cost, input: CostInput, now = Date.now()): Promise<void> {
  const values = checked(input)
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const row = await txn.getFirstAsync<CostRow>('SELECT * FROM job_costs WHERE id = ?', cost.id)
    if (!row || row.deleted_at !== null) throw new CostRefused('This cost was deleted.')
    await txn.runAsync("INSERT INTO job_cost_history (cost_id, action, before_json, at) VALUES (?, 'edited', ?, ?)",
      cost.id, JSON.stringify(row), now)
    await txn.runAsync('UPDATE job_costs SET amount = ?, paid_on = ?, supplier = ?, note = ?, category = ?, edited_at = ? WHERE id = ?',
      ...values, now, cost.id)
    // The history row keeps the earlier photo's name and SHA-256; its file is removed below if no live cost uses it.
    if (input.receipt !== undefined) {
      await txn.runAsync('UPDATE job_costs SET receipt_path = ?, receipt_sha256 = ? WHERE id = ?',
        input.receipt?.file ?? null, input.receipt?.sha256 ?? null, cost.id)
    }
  })
  if (input.receipt !== undefined && cost.receipt && cost.receipt.file !== input.receipt?.file) await releaseUnused([cost.receipt.file])
}

/** Deletes receipt files no live cost uses (PM, 2026-12-14: "Delete when no cost uses it"; D-58). */
export async function releaseUnused(candidates: readonly (string | null | undefined)[]): Promise<void> {
  if (!candidates.some(Boolean)) return
  const db = await getDatabase()
  const rows = await db.getAllAsync<{ receipt_path: string | null }>(
    'SELECT receipt_path FROM job_costs WHERE deleted_at IS NULL AND receipt_path IS NOT NULL')
  releaseReceipts(candidates, rows.map((r) => r.receipt_path))
}

/** Delete a cost (R-36, the G-08 pattern): it stops counting but is kept, marked deleted, with an audit entry. */
export async function deleteCost(cost: Cost, now = Date.now()): Promise<void> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const row = await txn.getFirstAsync<CostRow>('SELECT * FROM job_costs WHERE id = ?', cost.id)
    if (!row || row.deleted_at !== null) throw new CostRefused('This cost is already deleted.')
    await txn.runAsync("INSERT INTO job_cost_history (cost_id, action, before_json, at) VALUES (?, 'deleted', ?, ?)",
      cost.id, JSON.stringify(row), now)
    await txn.runAsync('UPDATE job_costs SET deleted_at = ? WHERE id = ?', now, cost.id)
  })
  // The deleted cost and its audit entry keep the photo's name and SHA-256; the image goes once no live cost uses it.
  if (cost.receipt) await releaseUnused([cost.receipt.file])
}

/** Link a cost to a job (S-53 AC 3), or move it to another job. Audited like an edit: the earlier values are kept. */
export async function linkCost(cost: Cost, draftId: number, now = Date.now()): Promise<void> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const row = await txn.getFirstAsync<CostRow>('SELECT * FROM job_costs WHERE id = ?', cost.id)
    if (!row || row.deleted_at !== null) throw new CostRefused('This cost was deleted.')
    await txn.runAsync("INSERT INTO job_cost_history (cost_id, action, before_json, at) VALUES (?, 'edited', ?, ?)",
      cost.id, JSON.stringify(row), now)
    await txn.runAsync('UPDATE job_costs SET draft_id = ?, edited_at = ? WHERE id = ?', draftId, now, cost.id)
  })
}

// ─── The quiet costs card (M-30; D-49, D-68, D-70) ──────────────────────────────

const REMINDERS_OFF = 'costs.remindersOff'

export type PromptRecord = { dismissed: boolean; counted: number; remindersOff: boolean }

export async function loadPrompt(draftId: number): Promise<PromptRecord> {
  const db = await getDatabase()
  const mine = await db.getFirstAsync<{ draft_id: number }>('SELECT draft_id FROM job_cost_prompts WHERE draft_id = ?', draftId)
  const counted = (await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM job_cost_prompts WHERE counted = 1'))?.n ?? 0
  return { dismissed: mine !== null, counted, remindersOff: await readFlag(REMINDERS_OFF) }
}

/** Not for this job, or Skip for now on the free job. One tap counts once (D-68); the free job's doesn't (D-70). */
export async function dismissPrompt(draftId: number, counts: boolean, now = Date.now()): Promise<void> {
  const db = await getDatabase()
  await db.runAsync('INSERT OR IGNORE INTO job_cost_prompts (draft_id, dismissed_at, counted) VALUES (?, ?, ?)', draftId, now, counts ? 1 : 0)
}

/** Turn off reminders (D-49). It dismisses this job's card too. Turned back on in My Biz [H]. */
export async function stopReminders(draftId: number): Promise<void> {
  await dismissPrompt(draftId, true)
  await writeFlag(REMINDERS_OFF, true)
}

/** Every job whose costs card was dismissed, and how many dismissals count toward the 3 (for Home). */
export async function loadPrompts(): Promise<{ dismissed: Set<number>; counted: number; remindersOff: boolean }> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<{ draft_id: number; counted: number }>('SELECT draft_id, counted FROM job_cost_prompts')
  return { dismissed: new Set(rows.map((r) => r.draft_id)), counted: rows.filter((r) => r.counted === 1).length,
    remindersOff: await readFlag(REMINDERS_OFF) }
}

export const remindersOff = () => readFlag(REMINDERS_OFF)
export const setRemindersOff = (off: boolean) => writeFlag(REMINDERS_OFF, off)
