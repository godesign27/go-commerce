// Payments and refunds recorded by hand (R-30, R-31; D-35, D-43, D-48, D-54). Run with: npm run test:money
// Amounts are exact cents; the invoice totals come from the money engine. Synthetic data only.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { totals, type EstimateLine, type TaxChoice } from './estimate.ts'
import {
  afterRecording, canDeletePayment, checkPayment, checkRefund, parseAmount, settle, statusWord, type MoneyRecord,
} from './payments.ts'

const tax: TaxChoice = { kind: 'rate', label: 'Sales tax', rate: 7250 }
const line = (quantity: number, rate: number, taxable: boolean): EstimateLine =>
  ({ key: String(rate), description: 'Work', quantity, unit: 'each', rate, taxable })
// $1,000.00 of taxable work + 7.25% tax + $96.38 untaxed = $1,168.88, the ux-copy example.
const total = totals([line(1000, 100000, true), line(1000, 9638, false)], tax).total
let nextId = 1
const pay = (amount: number, extra = 0): MoneyRecord =>
  ({ id: nextId++, kind: 'payment', amount, extra, method: 'Cash', on: 0, note: '', recordedAt: 0, deletedAt: null })
const refund = (amount: number): MoneyRecord =>
  ({ id: nextId++, kind: 'refund', amount, extra: 0, method: null, on: 0, note: '', recordedAt: 0, deletedAt: null })

test('the example invoice total comes from the money engine', () => {
  assert.equal(total, 116888)
})

test('R-30: no payments → unpaid and owed in full', () => {
  assert.deepEqual(settle(total, []), { paid: 0, refunded: 0, net: 0, balance: 116888, status: 'unpaid' })
  assert.equal(statusWord('unpaid'), null)
})

test('R-30: part payments add up; paid exactly at the total', () => {
  const part = settle(total, [pay(50000)])
  assert.equal(part.balance, 66888)
  assert.equal(part.status, 'part_paid')
  assert.equal(statusWord(part.status), 'Part-paid')
  const full = settle(total, [pay(50000), pay(66888)])
  assert.equal(full.balance, 0)
  assert.equal(full.paid, 116888)
  assert.equal(full.status, 'paid')
})

test('D-54: a payment over the balance is capped; the extra is kept apart and never counted', () => {
  assert.deepEqual(checkPayment(130000, 116888), { ok: true, recorded: 116888, extra: 13112 })
  assert.deepEqual(checkPayment(116888, 116888), { ok: true, recorded: 116888, extra: 0 })
  assert.deepEqual(checkPayment(1, 116888), { ok: true, recorded: 1, extra: 0 })
  const s = settle(total, [pay(116888, 13112)])
  assert.equal(s.paid, 116888) // the $131.12 extra isn't cash collected
  assert.equal(s.status, 'paid')
  assert.equal(checkPayment(100, 0).ok, false) // nothing owed
  assert.equal(checkPayment(null, 116888).ok, false)
})

test('amounts: exact cents, at least one cent, never more than the money engine allows', () => {
  assert.equal(parseAmount('1,168.88'), 116888)
  assert.equal(parseAmount('$500'), 50000)
  assert.equal(parseAmount(' 0.01 '), 1)
  assert.equal(parseAmount('0'), null)
  assert.equal(parseAmount('0.00'), null)
  assert.equal(parseAmount('1.234'), null) // no fractions of a cent
  assert.equal(parseAmount('-5'), null)
  assert.equal(parseAmount('abc'), null)
  assert.equal(parseAmount('10000000'), null) // above $9,999,999.99
})

test('D-35: a full refund of a paid invoice is Refunded; nothing becomes owed again', () => {
  const s = settle(total, [pay(116888), refund(116888)])
  assert.deepEqual(s, { paid: 116888, refunded: 116888, net: 0, balance: 0, status: 'refunded' })
  assert.equal(statusWord(s.status), 'Refunded')
})

test('D-35: a partial refund is Partly refunded, with net received; the balance stays $0.00', () => {
  const s = settle(total, [pay(116888), refund(20000)])
  assert.equal(s.status, 'partly_refunded')
  assert.equal(s.net, 96888) // "Refunded $200.00 · Net received $968.88"
  assert.equal(s.balance, 0)
})

test('C-20, D-43: a refund on a part-paid invoice is Partly refunded; only the part never paid is owed', () => {
  const s = settle(total, [pay(50000), refund(20000)])
  assert.equal(s.status, 'partly_refunded')
  assert.equal(s.balance, 66888) // unchanged by the refund
  assert.equal(s.net, 30000)
})

test('Q-170: a part-paid invoice refunded down to $0.00 net is Refunded; the part never paid is still owed', () => {
  const s = settle(total, [pay(50000), refund(50000)])
  assert.deepEqual(s, { paid: 50000, refunded: 50000, net: 0, balance: 66888, status: 'refunded' })
  assert.equal(statusWord(s.status), 'Refunded')
})

test('D-48: a refund is capped at net received, so net never goes below $0.00', () => {
  assert.deepEqual(checkRefund(20000, 116888), { ok: true, amount: 20000 })
  assert.deepEqual(checkRefund(116888, 116888), { ok: true, amount: 116888 })
  const over = checkRefund(116889, 116888)
  assert.equal(over.ok, false)
  assert.equal(!over.ok && over.over, true)
  assert.equal(checkRefund(100, 0).ok, false) // nothing received yet
  const records = [pay(50000), refund(20000)]
  assert.equal(checkRefund(30001, settle(total, records).net).ok, false)
  assert.equal(checkRefund(30000, settle(total, records).net).ok, true)
})

test('R-31: a deleted record is kept but no longer counts', () => {
  const p = pay(50000)
  const s = settle(total, [{ ...p, deletedAt: 1 }, pay(10000)])
  assert.equal(s.paid, 10000)
  assert.equal(s.balance, 106888)
})

test('D-48: a payment can be deleted only while the refunds still fit', () => {
  const a = pay(50000)
  const b = pay(66888)
  const r = refund(60000)
  assert.equal(canDeletePayment([a, b, r], a.id), true) // 66,888 left ≥ 60,000 refunded
  assert.equal(canDeletePayment([a, b, r], b.id), false) // 50,000 left < 60,000 refunded
  assert.equal(canDeletePayment([a, b, { ...r, deletedAt: 1 }], b.id), true) // the refund is deleted
  assert.equal(canDeletePayment([a, b, r], r.id), false) // not a payment
  assert.equal(canDeletePayment([{ ...a, deletedAt: 1 }], a.id), false) // already deleted
})

test('M-15: the confirmation shows the balance after this payment', () => {
  assert.equal(afterRecording(total, [], { kind: 'payment', amount: 50000 }).balance, 66888)
  assert.equal(afterRecording(total, [pay(50000)], { kind: 'payment', amount: 66888 }).status, 'paid')
  assert.equal(afterRecording(total, [pay(116888)], { kind: 'refund', amount: 20000 }).status, 'partly_refunded')
})
