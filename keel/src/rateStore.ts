// Saved rates kept on this device (R-7; PM, 2026-12-14). Rules in rates.ts; tables in drafts.ts. No Supabase table yet
// [TBD — eng lead]. Edits and archives keep the earlier values in saved_rate_history.
import { getDatabase } from './drafts'
import type { Unit } from './estimate'
import type { RateType, RateValues, SavedRate } from './rates'

type RateRow = {
  id: number; name: string; type: string; unit: string; rate: number; material_cost: number | null; markup: number | null
  taxable: number; updated_at: number; archived_at: number | null
}

const read = (r: RateRow): SavedRate => ({ id: r.id, name: r.name, type: r.type as RateType, unit: r.unit as Unit, rate: r.rate,
  materialCost: r.material_cost, markup: r.markup, taxable: r.taxable === 1, updatedAt: r.updated_at, archivedAt: r.archived_at })

export async function listRates(): Promise<SavedRate[]> {
  const db = await getDatabase()
  return (await db.getAllAsync<RateRow>('SELECT * FROM saved_rates ORDER BY name COLLATE NOCASE, id')).map(read)
}

export async function addRate(v: RateValues, now = Date.now()): Promise<SavedRate> {
  const db = await getDatabase()
  const result = await db.runAsync(
    'INSERT INTO saved_rates (name, type, unit, rate, material_cost, markup, taxable, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    v.name, v.type, v.unit, v.rate, v.materialCost, v.markup, v.taxable ? 1 : 0, now)
  return { id: result.lastInsertRowId, ...v, updatedAt: now, archivedAt: null }
}

/** Edit a rate. Lines already on estimates and invoices keep the rate they were given (they're copies). */
export async function editRate(rate: SavedRate, v: RateValues, now = Date.now()): Promise<SavedRate> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync("INSERT INTO saved_rate_history (rate_id, action, before_json, at) VALUES (?, 'edited', ?, ?)", rate.id, JSON.stringify(rate), now)
    await txn.runAsync('UPDATE saved_rates SET name = ?, type = ?, unit = ?, rate = ?, material_cost = ?, markup = ?, taxable = ?, updated_at = ? WHERE id = ?',
      v.name, v.type, v.unit, v.rate, v.materialCost, v.markup, v.taxable ? 1 : 0, now, rate.id)
  })
  return { ...rate, ...v, updatedAt: now }
}

export async function setRateArchived(rate: SavedRate, archived: boolean, now = Date.now()): Promise<void> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync('INSERT INTO saved_rate_history (rate_id, action, before_json, at) VALUES (?, ?, ?, ?)',
      rate.id, archived ? 'archived' : 'restored', JSON.stringify(rate), now)
    await txn.runAsync('UPDATE saved_rates SET archived_at = ? WHERE id = ?', archived ? now : null, rate.id)
  })
}
