// Customers (R-6, M-33). Run with: npm run test:money. Synthetic data only.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cleanCustomer, customerProblems, duplicateText, findDuplicate, formatPhone, jobsFor, phoneDigits, searchCustomers, unclaimedFor,
  sortCustomers, suggestCustomers, type Customer } from './customers.ts'

const blank = { name: '', phone: '', email: '', address: '', notes: '' }
const c = (id: number, name: string, over: Partial<Customer> = {}): Customer =>
  ({ id, name, phone: '', email: '', address: '', notes: '', createdAt: 0, updatedAt: 0, archivedAt: null, ...over })

test('R-6: name is the only required field; phone needs 10 digits; email needs @ and a domain', () => {
  assert.deepEqual(Object.keys(customerProblems(blank)), ['name'])
  assert.deepEqual(customerProblems({ ...blank, name: 'Pat Henley' }), {})
  assert.ok(customerProblems({ ...blank, name: 'Pat', phone: '555-0101' }).phone)
  assert.ok(customerProblems({ ...blank, name: 'Pat', email: 'pat@example' }).email)
  assert.deepEqual(customerProblems({ ...blank, name: 'Pat', phone: '+1 (555) 010-0187', email: 'Pat@Example.com' }), {})
})

test('phones are stored as 10 digits and shown as (555) 010-0187', () => {
  assert.equal(phoneDigits('1-555-010-0187'), '5550100187')
  assert.equal(phoneDigits(''), '')
  assert.equal(phoneDigits('12345'), null)
  assert.equal(formatPhone('5550100187'), '(555) 010-0187')
  assert.deepEqual(cleanCustomer({ name: ' Pat ', phone: '(555) 010-0187', email: ' PAT@EXAMPLE.COM ', address: '', notes: '' }),
    { name: 'Pat', phone: '5550100187', email: 'pat@example.com', address: '', notes: '' })
})

test('M-33: a duplicate on name, phone or email among active customers, naming what matched', () => {
  const saved = [c(1, 'Pat Henley', { phone: '5550100187' }), c(2, 'Dana Ruiz', { archivedAt: 5 }), c(3, 'Riley Chen', { email: 'riley@example.com' })]
  const dup = findDuplicate(cleanCustomer({ ...blank, name: 'pat henley', phone: '555 010 0187' }), saved)
  assert.equal(dup?.customer.id, 1)
  assert.equal(duplicateText(dup!), 'A saved customer has the same name and phone number: Pat Henley, (555) 010-0187.')
  assert.equal(findDuplicate(cleanCustomer({ ...blank, name: 'Dana Ruiz' }), saved), null) // archived
  assert.equal(findDuplicate(cleanCustomer({ ...blank, name: 'Pat Henley' }), saved, 1), null) // editing itself
  assert.deepEqual(findDuplicate(cleanCustomer({ ...blank, name: 'R', email: 'Riley@example.com' }), saved)?.matched, ['email'])
})

test('A to Z ignoring case; search on name, email and phone digits', () => {
  const list = [c(1, 'riley Chen', { phone: '5550100205' }), c(2, 'Casey Lund', { email: 'casey@example.com' }), c(3, 'Pat Henley')]
  assert.deepEqual(sortCustomers(list).map((x) => x.id), [2, 3, 1])
  assert.deepEqual(searchCustomers(list, 'HENL').map((x) => x.id), [3])
  assert.deepEqual(searchCustomers(list, '010-02').map((x) => x.id), [1])
  assert.deepEqual(searchCustomers(list, 'example').map((x) => x.id), [2])
})

test('jobs: linked ones, plus unlinked ones with the same name; never one linked to someone else', () => {
  const pat = c(1, 'Pat Henley')
  const jobs = [{ id: 10, customer: 'Pat Henley' }, { id: 11, customer: 'pat henley' }, { id: 12, customer: 'Someone' }, { id: 13, customer: 'Pat Henley' }]
  const links = new Map([[12, 1], [13, 2]])
  assert.deepEqual(jobsFor(pat, jobs, links).map((j) => j.id), [10, 11, 12])
})

test('suggestions: active only, names starting with the text first', () => {
  const list = [c(1, 'Ana Patel'), c(2, 'Pat Henley'), c(3, 'Patty Old', { archivedAt: 1 })]
  assert.deepEqual(suggestCustomers(list, 'pat').map((x) => x.id), [2, 1])
  assert.deepEqual(suggestCustomers(list, ' '), [])
})

test('Q-194: a never-linked job two saved customers share a name with is nobody\'s until linked; never counted twice', () => {
  const pat1 = c(1, 'Pat Henley')
  const pat2 = c(2, 'pat henley', { archivedAt: 5 }) // archived customers still count as namesakes
  const ana = c(3, 'Ana Patel')
  const everyone = [pat1, pat2, ana]
  const jobs = [{ id: 10, customer: 'Pat Henley' }, { id: 11, customer: 'Pat Henley' }, { id: 12, customer: 'Ana Patel' }]
  const links = new Map([[11, 2]])
  assert.deepEqual(jobsFor(pat1, jobs, links, everyone).map((j) => j.id), []) // 10 is ambiguous; 11 is pat2's
  assert.deepEqual(jobsFor(pat2, jobs, links, everyone).map((j) => j.id), [11])
  assert.deepEqual(jobsFor(ana, jobs, links, everyone).map((j) => j.id), [12]) // a name of one's own still matches
  assert.deepEqual(unclaimedFor(pat1, jobs, links, everyone).map((j) => j.id), [10])
  assert.deepEqual(unclaimedFor(pat2, jobs, links, everyone).map((j) => j.id), [10])
  assert.deepEqual(unclaimedFor(ana, jobs, links, everyone), [])
})
