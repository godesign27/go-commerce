// Home: Needs action and This month (R-38, S-55; D-49, D-54, D-68, D-70). Run with: npm run test:money
// Synthetic data only. Dates are local noon so day counts don't depend on the time of day.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cashThisMonth, needsAction, type HomeJob } from './home.ts'
import type { MoneyRecord } from './payments.ts'

const day = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12).getTime()
const NOW = new Date(day(2026, 12, 14))
const none = { dismissed: new Set<number>(), counted: 0, remindersOff: false }

let nextId = 1
const job = (over: Partial<HomeJob>): HomeJob => ({ id: nextId++, title: 'Job', customer: 'Sam Example', estimate: null, invoice: null,
  costCount: 0, freeJob: false, ...over })
const est = (issuedAt: number, over: Partial<NonNullable<HomeJob['estimate']>> = {}) =>
  ({ number: 'E-0001', issuedAt, expiryDays: 30, sharedAt: null, answer: null, ...over })
const inv = (over: Partial<NonNullable<HomeJob['invoice']>>) =>
  ({ number: 'INV-0001', issuedAt: day(2026, 12, 1), dueDays: 14, balance: 0, status: 'paid' as const, ...over })

test('R-38: a draft never issued needs nothing; a declined estimate never shows', () => {
  const declined = job({ estimate: est(day(2026, 11, 1), { answer: { kind: 'declined', reason: null, on: day(2026, 11, 2), recordedAt: 0 } }) })
  assert.deepEqual(needsAction([job({}), declined], 0, none, NOW), [])
})

test('R-38: the items come in the PRD order, one estimate item per job', () => {
  const costs = job({ invoice: inv({ status: 'paid' }) })
  const overdue = job({ invoice: inv({ issuedAt: day(2026, 11, 1), balance: 50000, status: 'part_paid' }) })
  const expired = job({ estimate: est(day(2026, 10, 1)) })
  const expiring = job({ estimate: est(day(2026, 11, 16), { sharedAt: day(2026, 12, 12) }) }) // shared 2 days ago, 2 days left
  const awaiting = job({ estimate: est(day(2026, 12, 1)) }) // 13 days, 17 left
  const accepted = job({ estimate: est(day(2026, 12, 10), { answer: { kind: 'accepted', how: 'Verbal', on: day(2026, 12, 11), recordedAt: 0 } }) })
  const kinds = needsAction([costs, expired, expiring, awaiting, accepted, overdue], 2, none, NOW).map((a) => a.kind)
  assert.deepEqual(kinds, ['overdue', 'accepted', 'awaiting', 'expiring', 'expired', 'noCosts', 'unlinked'])
})

test('R-38: a fresh estimate (under 7 days, not expiring) needs nothing', () => {
  assert.deepEqual(needsAction([job({ estimate: est(day(2026, 12, 10)) })], 0, none, NOW), [])
})

test('an issued invoice not yet overdue and still owed needs nothing on Home', () => {
  assert.deepEqual(needsAction([job({ invoice: inv({ balance: 1000, status: 'unpaid' }) })], 0, none, NOW), [])
})

test('D-68: a dismissed costs card leaves Needs action; costs or a refund also clear it', () => {
  const paid = job({ invoice: inv({}) })
  assert.equal(needsAction([paid], 0, { ...none, dismissed: new Set([paid.id]) }, NOW).length, 0)
  assert.equal(needsAction([{ ...paid, costCount: 1 }], 0, none, NOW).length, 0)
  assert.equal(needsAction([job({ invoice: inv({ status: 'refunded' }) })], 0, none, NOW).length, 0)
})

test('D-49/D-70: Turn off reminders after 3 counted; reminders off hides all but the free job', () => {
  const paid = job({ invoice: inv({}) })
  assert.deepEqual(needsAction([paid], 0, { ...none, counted: 3 }, NOW)[0], { kind: 'noCosts', jobId: paid.id, canStop: true, free: false })
  assert.equal(needsAction([paid], 0, { ...none, remindersOff: true }, NOW).length, 0)
  const free = job({ invoice: inv({}), freeJob: true })
  assert.deepEqual(needsAction([free], 0, { ...none, remindersOff: true }, NOW)[0], { kind: 'noCosts', jobId: free.id, canStop: false, free: true })
})

const rec = (kind: 'payment' | 'refund', amount: number, on: number, extra = 0, deletedAt: number | null = null): MoneyRecord =>
  ({ id: nextId++, kind, amount, extra, method: kind === 'payment' ? 'Cash' : null, on, note: '', recordedAt: on, deletedAt })

test('This month: payments in the month minus refunds in the month; no extra, nothing deleted, nothing from last month', () => {
  const records = [
    rec('payment', 52999, day(2026, 12, 2), 7001), // MF-15: the $70.01 extra isn't counted
    rec('payment', 50000, day(2026, 11, 30)),
    rec('refund', 20000, day(2026, 12, 5)),
    rec('payment', 10000, day(2026, 12, 6), 0, day(2026, 12, 7)),
  ]
  assert.equal(cashThisMonth(records, NOW), 32999)
  assert.equal(cashThisMonth([rec('refund', 100, day(2026, 12, 3))], NOW), 0)
})
