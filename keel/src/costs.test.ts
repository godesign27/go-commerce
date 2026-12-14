// Job costs and the profit card (R-36, R-37; D-35, D-48, D-49, D-68, D-70). Run with: npm run test:money
// Fixtures MF-1, MF-6 to MF-9, MF-12, MF-13 and MF-16 are from the story set's money table; amounts are exact cents.
// The $30.12 fee is MF-12's synthetic provider-reported fee, passed in only to test the formula. Synthetic data only.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { totals, type EstimateLine, type TaxChoice } from './estimate.ts'
import { settle, type MoneyRecord } from './payments.ts'
import {
  costPrompt, costProblem, dismissalCounts, jobProfit, parseCost, preTaxSplit, unusedReceipts, type Cost, type CostPromptState,
} from './costs.ts'

// MF-1: labour 12 hr × $65.00, not taxable; material 6 gal × $38.49, taxable; tax 8.25%.
const mf1: EstimateLine[] = [
  { key: 'a', description: 'Labour', quantity: 12000, unit: 'hour', rate: 6500, taxable: false },
  { key: 'b', description: 'Paint', quantity: 6000, unit: 'gallon', rate: 3849, taxable: true },
]
const mf1Tax: TaxChoice = { kind: 'rate', label: 'Sales tax', rate: 8250 }
const sums = totals(mf1, mf1Tax)
const TOTAL = sums.total
const PRETAX = sums.subtotal

let nextId = 1
const pay = (amount: number): MoneyRecord =>
  ({ id: nextId++, kind: 'payment', amount, extra: 0, method: 'Cash', on: 0, note: '', recordedAt: 0, deletedAt: null })
const refund = (amount: number): MoneyRecord =>
  ({ id: nextId++, kind: 'refund', amount, extra: 0, method: null, on: 0, note: '', recordedAt: 0, deletedAt: null })
const cost = (amount: number, deletedAt: number | null = null): Cost =>
  ({ id: nextId++, draftId: 1, amount, on: 0, supplier: '', note: '', category: null, recordedAt: 0, editedAt: null, deletedAt, receipt: null })

const invoiceOf = (records: MoneyRecord[]) => ({ total: TOTAL, pretax: PRETAX, records, balance: settle(TOTAL, records).balance })
const FEE = 3012

test('MF-1 from the money engine: total $1,029.99, pre-tax $1,010.94', () => {
  assert.equal(TOTAL, 102999)
  assert.equal(PRETAX, 101094)
})

test('MF-6: $500.00 paid → received before tax $490.75', () => {
  assert.deepEqual(preTaxSplit(TOTAL, PRETAX, [pay(50000)]), { received: 49075, refunded: 0, net: 49075 })
})

test('MF-7: the settling payment takes the remainder, $520.19', () => {
  const split = preTaxSplit(TOTAL, PRETAX, [pay(50000), pay(52999)])
  assert.equal(split.received, 101094)
  assert.equal(split.received - 49075, 52019)
})

test('MF-8: $33.33, $33.33, $33.34 on $100.00 (pre-tax $93.00) → $31.00 each, remainder on the last', () => {
  const lines: EstimateLine[] = [
    { key: 'a', description: 'A', quantity: 1000, unit: 'each', rate: 8750, taxable: true },
    { key: 'b', description: 'B', quantity: 1000, unit: 'each', rate: 550, taxable: false },
  ]
  const t = totals(lines, { kind: 'rate', label: 'Tax', rate: 8000 })
  assert.deepEqual([t.total, t.subtotal], [10000, 9300])
  const a = pay(3333), b = pay(3333), c = pay(3334)
  assert.equal(preTaxSplit(t.total, t.subtotal, [a]).received, 3100)
  assert.equal(preTaxSplit(t.total, t.subtotal, [a, b]).received, 6200)
  assert.equal(preTaxSplit(t.total, t.subtotal, [a, b, c]).received, 9300) // 3,100 on the last, not 3,101
})

test('MF-9: a $200.00 refund is $196.30 before tax; net received before tax $814.64', () => {
  const split = preTaxSplit(TOTAL, PRETAX, [pay(50000), pay(52999), refund(20000)])
  assert.deepEqual(split, { received: 101094, refunded: 19630, net: 81464 })
})

test('a deleted payment or refund doesn’t count', () => {
  const gone = { ...pay(50000), deletedAt: 1 }
  assert.deepEqual(preTaxSplit(TOTAL, PRETAX, [gone]), { received: 0, refunded: 0, net: 0 })
})

test('MF-12: profit before your own time and the cash view are exactly $666.82', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(50000), pay(52999)]), quoted: TOTAL, costs: [cost(8400), cost(23000)], fees: FEE })
  assert.equal(card.billed, 101094)
  assert.equal(card.received, 101094)
  assert.equal(card.costs, 31400)
  assert.equal(card.profit, 66682)
  assert.equal(card.cash, 66682)
  assert.equal(card.basis, 'billed')
  assert.deepEqual(card.missing, [])
})

test('MF-13: after the $200.00 refund, net received replaces billed: $470.52 (D-35)', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(50000), pay(52999), refund(20000)]), quoted: TOTAL,
    costs: [cost(8400), cost(23000)], fees: FEE })
  assert.equal(card.refunded, 20000)
  assert.equal(card.net, 81464)
  assert.equal(card.basis, 'net')
  assert.equal(card.profit, 47052)
  assert.equal(card.cash, 47052)
})

test('MF-16: refunded down to $0.00 with the extra $70.01 as a cost → a loss of $414.13', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(50000), pay(52999), refund(20000), refund(82999)]), quoted: TOTAL,
    costs: [cost(8400), cost(23000), cost(7001)], fees: FEE })
  assert.equal(card.refundedBeforeTax, 19630 + 81464)
  assert.equal(card.net, 0)
  assert.equal(card.costs, 38401)
  assert.equal(card.profit, -41413)
})

test('D-49: no costs → no profit figure, and "Costs not added" is named', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(102999)]), quoted: TOTAL, costs: [], fees: 0 })
  assert.equal(card.profit, null)
  assert.equal(card.cash, null)
  assert.deepEqual(card.missing, ['Costs not added'])
})

test('a deleted cost doesn’t count; profit uses only the costs that do', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(102999)]), quoted: TOTAL, costs: [cost(8400), cost(23000, 5)], fees: 0 })
  assert.equal(card.costs, 8400)
  assert.equal(card.costCount, 1)
  assert.equal(card.profit, 101094 - 8400)
})

test('R-37: an estimate isn’t revenue — quoted, not billed, and no profit', () => {
  const card = jobProfit({ invoice: null, quoted: TOTAL, costs: [cost(8400)], fees: 0 })
  assert.equal(card.billed, null)
  assert.equal(card.profit, null)
  assert.deepEqual(card.missing, ['quoted, not billed'])
})

test('R-37: an unpaid invoice still bills; the cash view counts only what came in', () => {
  const card = jobProfit({ invoice: invoiceOf([pay(50000)]), quoted: TOTAL, costs: [cost(8400)], fees: 0 })
  assert.deepEqual(card.missing, ['invoice unpaid'])
  assert.equal(card.owed, 52999)
  assert.equal(card.profit, 101094 - 8400)
  assert.equal(card.cash, 49075 - 8400)
})

test('R-36: a cost needs an amount and a day that isn’t in the future', () => {
  const today = 1_000_000
  const ok = { amount: 8400, on: today, supplier: 'Supply Co', note: '', category: 'Materials' as const }
  assert.equal(costProblem(ok, today), null)
  assert.match(costProblem({ ...ok, amount: null }, today)!, /Enter what it cost/)
  assert.match(costProblem({ ...ok, on: today + 1 }, today)!, /today or an earlier day/)
  assert.match(costProblem({ ...ok, supplier: 'x'.repeat(101) }, today)!, /supplier/)
  assert.equal(parseCost('$230.50'), 23050)
  assert.equal(parseCost('84'), 8400)
  assert.equal(parseCost('0'), null)
  assert.equal(parseCost('2.345'), null)
})

const prompt = (s: Partial<CostPromptState>) => costPrompt({ paidInFull: true, costCount: 0, dismissed: false, remindersOff: false,
  freeJob: false, counted: 0, ...s })

test('M-30: a job paid in full with no costs gets the quiet card; not once costs are added, dismissed, or refunded', () => {
  assert.deepEqual(prompt({}), { kind: 'quiet', canStop: false })
  assert.equal(prompt({ costCount: 1 }), null)
  assert.equal(prompt({ dismissed: true }), null)
  assert.equal(prompt({ paidInFull: false }), null)
})

test('D-49: Turn off reminders is offered once 3 dismissals are counted; after it, no quiet cards', () => {
  assert.deepEqual(prompt({ counted: 2 }), { kind: 'quiet', canStop: false })
  assert.deepEqual(prompt({ counted: 3 }), { kind: 'quiet', canStop: true })
  assert.equal(prompt({ remindersOff: true }), null)
})

test('D-70: the free job gets the first-job prompt, and skipping it doesn’t count', () => {
  assert.deepEqual(prompt({ freeJob: true }), { kind: 'free' })
  assert.deepEqual(prompt({ freeJob: true, remindersOff: true }), { kind: 'free' })
  assert.equal(dismissalCounts(true), false)
  assert.equal(dismissalCounts(false), true)
})

test('Receipts: a file is removed only when no live cost still uses it (PM, 2026-12-14)', () => {
  assert.deepEqual(unusedReceipts(['a.jpg'], []), ['a.jpg']) // its only cost was deleted
  assert.deepEqual(unusedReceipts(['a.jpg'], ['a.jpg']), []) // the same photo is on another live cost
  assert.deepEqual(unusedReceipts(['a.jpg', 'b.jpg', 'a.jpg', null, undefined], ['b.jpg', null]), ['a.jpg'])
  assert.deepEqual(unusedReceipts([], ['a.jpg']), [])
})
