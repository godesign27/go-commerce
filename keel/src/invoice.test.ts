// Invoices from an accepted estimate (R-22 to R-24). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  convertedLines, daysOverdue, dueDate, inFilter, invoiceChangeText, invoiceChanges, invoiceLabel, invoiceNumber,
  invoiceProblems, invoiceSnapshot, invoiceState, needPriceTitle, outstanding, parseInvoice, serializeInvoice,
  rowAmount, setPricesLabel, InvoiceUnreadable,
} from './invoice.ts'
import { totals, type EstimateLine, type TaxChoice } from './estimate.ts'
import { formatDate, type BusinessProfile } from './profile.ts'

// Synthetic data only.
const profile: BusinessProfile = { name: 'Demo Handyman', phone: '(555) 010-0000', email: 'demo@example.com', address: '',
  expiryDays: 30, paymentDays: 14, footer: '' }
const tax: TaxChoice = { kind: 'rate', label: 'Sales tax', rate: 7250 }
const line = (description: string, quantity: number | null, rate: number | null, taxable = false): EstimateLine =>
  ({ key: description, description, quantity, unit: 'each', rate, taxable })
const issuedAt = new Date(2026, 11, 1, 15, 0).getTime()
const on = (y: number, m: number, d: number) => new Date(y, m, d, 9, 0)

test('R-24: invoice numbers are INV-0001', () => {
  assert.equal(invoiceNumber(1), 'INV-0001')
  assert.equal(invoiceNumber(42), 'INV-0042')
  assert.equal(invoiceNumber(12345), 'INV-12345')
})

test('R-22: converting copies every line as it was, with the same total', () => {
  const lines = [line('Rebuild steps', 1000, 62000), line('Lumber', 12000, 425, true), line('Haul away', 1000, null)]
  const copied = convertedLines(lines)
  assert.deepEqual(copied, lines)
  assert.notEqual(copied[0], lines[0]) // a copy: editing the invoice never touches the estimate
  assert.deepEqual(totals(copied, tax), totals(lines, tax))
  assert.equal(copied[2].rate, null) // a price to follow stays unpriced: Keel never fills one in (D-40)
})

test('D-40: every line needs a price before an invoice can be issued', () => {
  const input = { lines: [line('Rebuild steps', 1000, 62000), line('Haul away', 1000, null), line('Paint', 1000, null)], tax, dueDays: 14 }
  assert.deepEqual(invoiceProblems(input, profile), ['2 lines need a price'])
  assert.equal(setPricesLabel(2), 'Set 2 prices to issue')
  assert.equal(setPricesLabel(1), 'Set 1 price to issue')
  assert.equal(needPriceTitle(1), '1 line needs a price before this invoice can be issued')
  const priced = { ...input, lines: [line('Rebuild steps', 1000, 62000)] }
  assert.deepEqual(invoiceProblems(priced, profile), [])
  assert.deepEqual(invoiceProblems({ ...priced, tax: { kind: 'unset' } }, profile), ['Tax isn\'t set'])
  assert.deepEqual(invoiceProblems(priced, null), ['Add your business name and contact details.'])
  assert.equal(invoiceProblems({ ...priced, dueDays: 366 }, profile).length, 1)
})

test('R-23: additional work, changed and removed lines are listed against the estimate', () => {
  const estimate = [line('Rebuild steps', 1000, 62000), line('Lumber', 12000, 425, true), line('Haul away', 1000, 5000)]
  const invoice = [line('Rebuild steps', 1000, 62000), line('Lumber', 14000, 425, true), { ...line('Extra post', 1000, 3000), extra: true as const }]
  const changes = invoiceChanges(estimate, invoice)
  assert.deepEqual(changes.map(invoiceChangeText), [
    'Lumber: 12 × $4.25 · taxed → 14 × $4.25 · taxed',
    'Extra post: additional work (1 × $30.00)',
    'Haul away: removed (was 1 × $50.00)',
  ])
  assert.deepEqual(invoiceChanges(estimate, convertedLines(estimate)), [])
})

test('R-24: due on the due date, overdue from the day after; never stored', () => {
  const i = { issuedAt, dueDays: 14, sharedAt: null as number | null, balance: 100 }
  assert.equal(formatDate(dueDate(issuedAt, 14)), 'Dec 15, 2026')
  assert.equal(invoiceState(i, on(2026, 11, 15)), 'issued')
  assert.equal(invoiceLabel({ ...i, sharedAt: issuedAt }, on(2026, 11, 15)), 'Shared')
  assert.equal(invoiceState(i, on(2026, 11, 16)), 'overdue')
  assert.equal(invoiceLabel(i, on(2026, 11, 16)), 'Overdue · 1 day')
  assert.equal(invoiceLabel(i, on(2026, 11, 25)), 'Overdue · 10 days')
  assert.equal(daysOverdue(issuedAt, 0, on(2026, 11, 1)), 0) // due on receipt: due today, not overdue
  assert.equal(invoiceLabel({ ...i, issuedAt: null }, on(2027, 5, 1)), 'Draft') // a draft is never overdue
})

test('R-30: the paid words; overdue still wins while money is owed', () => {
  const i = { issuedAt, dueDays: 14, sharedAt: issuedAt as number | null }
  assert.equal(invoiceLabel({ ...i, balance: 50, status: 'part_paid' }, on(2026, 11, 10)), 'Part-paid')
  assert.equal(invoiceLabel({ ...i, balance: 50, status: 'part_paid' }, on(2026, 11, 20)), 'Overdue · 5 days')
  assert.equal(invoiceLabel({ ...i, balance: 0, status: 'paid' }, on(2026, 11, 20)), 'Paid') // paid is never overdue
  assert.equal(invoiceLabel({ ...i, balance: 0, status: 'refunded' }, on(2026, 11, 20)), 'Refunded')
  assert.equal(invoiceLabel({ ...i, balance: 0, status: 'partly_refunded' }, on(2026, 11, 20)), 'Partly refunded')
  assert.equal(invoiceLabel({ ...i, balance: 100, status: 'unpaid' }, on(2026, 11, 10)), 'Shared')
  assert.equal(inFilter({ issuedAt, balance: 0 }, 'Paid'), true) // refunded with nothing owed is under Paid (R-33)
  assert.equal(inFilter({ issuedAt, balance: 0 }, 'Unpaid'), false)
})

test('R-33: drafts are under All only; Unpaid holds what is owed; outstanding adds issued totals', () => {
  const draft = { issuedAt: null, balance: 1000, lines: [line('A', 1000, 1000)], tax }
  const issued = { issuedAt, balance: 1073, lines: [line('A', 1000, 1000, true)], tax }
  assert.equal(inFilter(draft, 'Unpaid'), false)
  assert.equal(inFilter(draft, 'Paid'), false)
  assert.equal(inFilter(draft, 'All'), true)
  assert.equal(inFilter(issued, 'Unpaid'), true)
  assert.equal(inFilter(issued, 'Paid'), false)
  assert.equal(outstanding([draft, issued]), 1073) // $10.00 + 7.25% tax, from the money engine
})

test('R-24: a snapshot reads back exactly, and a changed one is refused', () => {
  const snapshot = invoiceSnapshot({ title: ' Porch ', customer: 'Demo customer', notes: '', lines: [line('Steps', 1000, 62000)],
    tax, dueDays: 14, fromEstimate: 'E-0001 v2' }, profile, issuedAt)
  const back = parseInvoice(serializeInvoice(snapshot))
  assert.equal(back.title, 'Porch')
  assert.equal(back.fromEstimate, 'E-0001 v2')
  assert.equal(back.dueDays, 14)
  assert.deepEqual(totals(back.lines, back.tax), totals(snapshot.lines, snapshot.tax))
  const bad = JSON.parse(serializeInvoice(snapshot)) as Record<string, unknown>
  bad.dueDays = -1
  assert.throws(() => parseInvoice(JSON.stringify(bad)), InvoiceUnreadable)
  assert.throws(() => parseInvoice('{'), InvoiceUnreadable)
})

test('Q-173: an Invoices row shows what is owed while anything is, and the total once paid or refunded', () => {
  assert.equal(rowAmount({ issuedAt: 1, balance: 66888, total: 116888 }), 66888) // part-paid: owed
  assert.equal(rowAmount({ issuedAt: 1, balance: 0, total: 116888 }), 116888) // paid: the total, tagged Paid
  assert.equal(rowAmount({ issuedAt: null, balance: 0, total: 116888 }), 116888) // draft: the total
})
