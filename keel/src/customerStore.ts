// Customers kept on this device (R-6; PM, 2026-12-14). Rules are in customers.ts; the tables are created in drafts.ts.
// No Supabase table yet [TBD — eng lead]. Edits, archives and deletes keep the earlier values in customer_history.
import { getDatabase } from './drafts'
import { cleanCustomer, customerProblems, type Customer, type CustomerInput } from './customers'

type CustomerRow = {
  id: number; name: string; phone: string; email: string; address: string; notes: string
  created_at: number; updated_at: number; archived_at: number | null
}

export class CustomerRefused extends Error {}

const read = (r: CustomerRow): Customer => ({ id: r.id, name: r.name, phone: r.phone, email: r.email, address: r.address,
  notes: r.notes, createdAt: r.created_at, updatedAt: r.updated_at, archivedAt: r.archived_at })

function check(input: CustomerInput): CustomerInput {
  const problems = customerProblems(input)
  const first = problems.name ?? problems.phone ?? problems.email
  if (first) throw new CustomerRefused(first)
  return cleanCustomer(input)
}

/** Every customer, archived ones included (the list filters). */
export async function listCustomers(): Promise<Customer[]> {
  const db = await getDatabase()
  return (await db.getAllAsync<CustomerRow>('SELECT * FROM customers ORDER BY name COLLATE NOCASE, id')).map(read)
}

/** job id → customer id, for every job linked to a saved customer. */
export async function listCustomerLinks(): Promise<Map<number, number>> {
  const db = await getDatabase()
  const rows = await db.getAllAsync<{ draft_id: number; customer_id: number }>('SELECT draft_id, customer_id FROM draft_customers')
  return new Map(rows.map((r) => [r.draft_id, r.customer_id]))
}

export async function addCustomer(input: CustomerInput, now = Date.now()): Promise<Customer> {
  const c = check(input)
  const db = await getDatabase()
  const result = await db.runAsync(
    'INSERT INTO customers (name, phone, email, address, notes, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    c.name, c.phone, c.email, c.address, c.notes, now, now)
  return { id: result.lastInsertRowId, ...c, createdAt: now, updatedAt: now, archivedAt: null }
}

/**
 * Edit a customer (R-6). The change reaches drafts linked to them (their customer text becomes the new name) but never
 * an issued estimate or invoice, which keep the details they were issued with. The earlier values are kept.
 */
export async function editCustomer(customer: Customer, input: CustomerInput, now = Date.now()): Promise<Customer> {
  const c = check(input)
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    const before = await txn.getFirstAsync<CustomerRow>('SELECT * FROM customers WHERE id = ?', customer.id)
    if (!before) throw new CustomerRefused('This customer was deleted.')
    await txn.runAsync("INSERT INTO customer_history (customer_id, action, before_json, at) VALUES (?, 'edited', ?, ?)",
      customer.id, JSON.stringify(before), now)
    await txn.runAsync('UPDATE customers SET name = ?, phone = ?, email = ?, address = ?, notes = ?, updated_at = ? WHERE id = ?',
      c.name, c.phone, c.email, c.address, c.notes, now, customer.id)
    // Drafts only: a job with an issued version keeps its text unless it's being revised (its next version is a draft).
    await txn.runAsync(`
      UPDATE estimate_drafts SET customer = ?, revision = revision + 1, updated_at = ?
      WHERE id IN (SELECT draft_id FROM draft_customers WHERE customer_id = ?)
        AND (revising = 1 OR NOT EXISTS (SELECT 1 FROM issued_estimates WHERE draft_id = estimate_drafts.id))`,
    c.name, now, customer.id)
  })
  return { ...customer, ...c, updatedAt: now }
}

export async function setArchived(customer: Customer, archived: boolean, now = Date.now()): Promise<void> {
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync('INSERT INTO customer_history (customer_id, action, before_json, at) VALUES (?, ?, ?, ?)',
      customer.id, archived ? 'archived' : 'restored', JSON.stringify(customer), now)
    await txn.runAsync('UPDATE customers SET archived_at = ? WHERE id = ?', archived ? now : null, customer.id)
  })
}

/** Whether any job of this customer has an issued estimate or invoice: then Delete isn't offered (R-6). */
export async function hasIssued(jobIds: readonly number[]): Promise<boolean> {
  if (jobIds.length === 0) return false
  const db = await getDatabase()
  const marks = jobIds.map(() => '?').join(', ')
  const row = await db.getFirstAsync<{ n: number }>(`
    SELECT (SELECT count(*) FROM issued_estimates WHERE draft_id IN (${marks}))
         + (SELECT count(*) FROM invoices WHERE draft_id IN (${marks}) AND issued_at IS NOT NULL) AS n`, ...jobIds, ...jobIds)
  return (row?.n ?? 0) > 0
}

/**
 * Delete a customer with no issued documents (R-6, G-08). Their draft estimates keep no customer: the text is cleared
 * on drafts linked to them, and the link is removed. The deletion is recorded.
 */
export async function deleteCustomer(customer: Customer, jobIds: readonly number[], now = Date.now()): Promise<void> {
  if (await hasIssued(jobIds)) throw new CustomerRefused('A job of theirs has an issued estimate or invoice, so they can be archived but not deleted.')
  const db = await getDatabase()
  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync("INSERT INTO customer_history (customer_id, action, before_json, at) VALUES (?, 'deleted', ?, ?)",
      customer.id, JSON.stringify(customer), now)
    if (jobIds.length) {
      const marks = jobIds.map(() => '?').join(', ')
      await txn.runAsync(`UPDATE estimate_drafts SET customer = '', revision = revision + 1, updated_at = ? WHERE id IN (${marks})`, now, ...jobIds)
    }
    await txn.runAsync('DELETE FROM draft_customers WHERE customer_id = ?', customer.id)
    await txn.runAsync('DELETE FROM customers WHERE id = ?', customer.id)
  })
}

/** Link a job to a saved customer (picked in the draft editor), or unlink it (null). */
export async function linkJob(draftId: number, customerId: number | null): Promise<void> {
  const db = await getDatabase()
  if (customerId === null) await db.runAsync('DELETE FROM draft_customers WHERE draft_id = ?', draftId)
  else await db.runAsync('INSERT OR REPLACE INTO draft_customers (draft_id, customer_id) VALUES (?, ?)', draftId, customerId)
}
