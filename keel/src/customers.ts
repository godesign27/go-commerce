// Customers (PRD R-6, R-66; D-21, D-37, D-63; flows F-17 / ux-flows §5; copy ux-copy §3.8, M-33). Pure: no I/O.
// PM, 2026-12-14: "do all 3 items" (the Customers list, C-8). A customer is a name plus optional contact details.
// Issued estimates and invoices keep the customer text they were issued with (R-6 snapshot); edits reach drafts only.

export const MAX_NAME = 120
export const MAX_ADDRESS = 300
export const MAX_NOTES = 1000
/** The list's search field shows from this many active customers (R-6) [H]. */
export const SEARCH_FROM = 10

export type Customer = {
  id: number
  name: string
  /** Digits only, 10 of them, or '' (formatted for display by formatPhone). */
  phone: string
  email: string
  address: string
  notes: string
  createdAt: number
  updatedAt: number
  archivedAt: number | null
}

export type CustomerInput = Pick<Customer, 'name' | 'phone' | 'email' | 'address' | 'notes'>

export type CustomerProblems = Partial<Record<'name' | 'phone' | 'email', string>>

/** Phone digits: 10, or 11 starting with 1 (the country code is dropped) [H — US numbers only]. Null if not a phone. */
export function phoneDigits(text: string): string | null {
  const digits = text.replace(/\D/g, '')
  if (digits.length === 0) return ''
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1)
  return digits.length === 10 ? digits : null
}

/** "(555) 010-0187" */
export function formatPhone(digits: string): string {
  return digits.length === 10 ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` : digits
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Field errors in ux-copy §3.8's words; empty when it can be saved. Phone and email are optional. */
export function customerProblems(input: CustomerInput): CustomerProblems {
  const problems: CustomerProblems = {}
  if (!input.name.trim()) problems.name = 'Add a name. It’s the only thing Keel needs.'
  if (phoneDigits(input.phone) === null) problems.phone = 'Check the phone number: it needs 10 digits, like (555) 010-0187.'
  const email = input.email.trim()
  if (email && !EMAIL.test(email)) problems.email = 'Check the email: it needs an @ and a domain, like name@example.com.'
  return problems
}

/** The input as it's stored: trimmed, phone as digits, email lower-cased, each within its limit. */
export function cleanCustomer(input: CustomerInput): CustomerInput {
  return {
    name: input.name.trim().slice(0, MAX_NAME),
    phone: phoneDigits(input.phone) ?? '',
    email: input.email.trim().toLowerCase(),
    address: input.address.trim().slice(0, MAX_ADDRESS),
    notes: input.notes.trim().slice(0, MAX_NOTES),
  }
}

const sameName = (a: string, b: string) => a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase()

/**
 * M-33: an active customer with the same name, phone number or email (cleaned input). The first match, A to Z, and
 * every field that matched it, in that order. Never matches the customer being edited, or an archived one [H].
 */
export function findDuplicate(input: CustomerInput, customers: readonly Customer[], selfId?: number):
  { customer: Customer; matched: ('name' | 'phone number' | 'email')[] } | null {
  for (const c of sortCustomers(customers)) {
    if (c.id === selfId || c.archivedAt !== null) continue
    const matched: ('name' | 'phone number' | 'email')[] = []
    if (input.name && sameName(c.name, input.name)) matched.push('name')
    if (input.phone && c.phone === input.phone) matched.push('phone number')
    if (input.email && c.email === input.email) matched.push('email')
    if (matched.length) return { customer: c, matched }
  }
  return null
}

/** "A saved customer has the same name and phone number: Pat Henley, (555) 010-0187." (M-33) */
export function duplicateText(dup: NonNullable<ReturnType<typeof findDuplicate>>): string {
  const what = dup.matched.length === 1 ? dup.matched[0] : `${dup.matched.slice(0, -1).join(', ')} and ${dup.matched[dup.matched.length - 1]}`
  const detail = [dup.customer.name, dup.customer.phone ? formatPhone(dup.customer.phone) : dup.customer.email || dup.customer.address]
    .filter(Boolean).join(', ')
  return `A saved customer has the same ${what}: ${detail}.`
}

/** A to Z by name, ignoring case; ties by id. */
export function sortCustomers(customers: readonly Customer[]): Customer[] {
  return [...customers].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }) || a.id - b.id)
}

/** Search on name, phone and email (R-6). Phone matches on digits, so "555 010" finds (555) 010-0187. */
export function searchCustomers(customers: readonly Customer[], query: string): Customer[] {
  const q = query.trim().toLocaleLowerCase()
  if (!q) return sortCustomers(customers)
  const digits = q.replace(/\D/g, '')
  return sortCustomers(customers.filter((c) => c.name.toLocaleLowerCase().includes(q) || c.email.includes(q)
    || (digits.length >= 3 && c.phone.includes(digits))))
}

/** How many saved customers (active or archived) have this name. */
const namesakes = (name: string, customers: readonly Customer[]) => customers.filter((c) => sameName(c.name, name)).length

/**
 * Which jobs are this customer's: those linked to them, and those never linked whose customer text is their name
 * (jobs typed before the customer was saved) [H]. A job linked to someone else is never theirs. A never-linked job
 * whose name more than one saved customer shares is nobody's until it's linked (Q-194; PM, 2026-12-14): it's never
 * counted twice. `customers` is every saved customer; without it, the name alone decides (as before).
 */
export function jobsFor<J extends { id: number; customer: string }>(customer: Customer, jobs: readonly J[],
  links: ReadonlyMap<number, number>, customers: readonly Customer[] = []): J[] {
  return jobs.filter((j) => {
    const linked = links.get(j.id)
    if (linked !== undefined) return linked === customer.id
    return sameName(j.customer, customer.name) && namesakes(customer.name, customers) <= 1
  })
}

/**
 * Never-linked jobs that might be this customer's because another saved customer has the same name (Q-194): shown on
 * their detail as "Which {name}?" so the operator links each one. Empty when the name is theirs alone.
 */
export function unclaimedFor<J extends { id: number; customer: string }>(customer: Customer, jobs: readonly J[],
  links: ReadonlyMap<number, number>, customers: readonly Customer[]): J[] {
  if (namesakes(customer.name, customers) <= 1) return []
  return jobs.filter((j) => !links.has(j.id) && sameName(j.customer, customer.name))
}

/** Saved customers whose name starts with, or contains, what's typed: the draft editor's suggestions, active only. */
export function suggestCustomers(customers: readonly Customer[], typed: string, limit = 4): Customer[] {
  const q = typed.trim().toLocaleLowerCase()
  if (!q) return []
  const active = customers.filter((c) => c.archivedAt === null && c.name.toLocaleLowerCase().includes(q))
  const starts = active.filter((c) => c.name.toLocaleLowerCase().startsWith(q))
  return [...sortCustomers(starts), ...sortCustomers(active.filter((c) => !starts.includes(c)))].slice(0, limit)
}
