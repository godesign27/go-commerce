// Answers, expiry and versions (R-20, R-21). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { canAccept, canDecline, changeText, compareVersions, daysLeft, estimateState, replacesLine, stateLabel, type Answer } from './versions.ts'
import type { EstimateLine } from './estimate.ts'

// Synthetic data only.
const issuedAt = new Date(2026, 11, 1, 15, 0).getTime()
const base = { issuedAt, expiryDays: 30, sharedAt: null as number | null, answer: null as Answer | null }
const on = (y: number, m: number, d: number) => new Date(y, m, d, 9, 0)

test('R-20: valid through the valid-until date, expired from the next day', () => {
  // Dec 1 + 30 days = Dec 31
  assert.equal(daysLeft(issuedAt, 30, on(2026, 11, 31)), 0)
  assert.equal(estimateState(base, on(2026, 11, 31)), 'issued')
  assert.equal(estimateState(base, on(2027, 0, 1)), 'expired')
  assert.equal(stateLabel(base, on(2027, 0, 1)), 'Expired')
})

test('R-20: "expires in n days" from 3 days before [H]', () => {
  assert.equal(stateLabel(base, on(2026, 11, 27)), 'Issued, not shared')
  assert.equal(stateLabel(base, on(2026, 11, 28)), 'Expires in 3 days')
  assert.equal(stateLabel({ ...base, sharedAt: issuedAt }, on(2026, 11, 30)), 'Expires in 1 day')
  assert.equal(stateLabel(base, on(2026, 11, 31)), 'Expires today')
  assert.equal(stateLabel({ ...base, sharedAt: issuedAt }, on(2026, 11, 10)), 'Shared')
})

test('R-20: a recorded answer wins over expiry; decline is not offered once accepted', () => {
  const accepted: Answer = { kind: 'accepted', how: 'Verbal', on: issuedAt, recordedAt: issuedAt }
  const declined: Answer = { kind: 'declined', reason: null, on: issuedAt, recordedAt: issuedAt }
  assert.equal(estimateState({ ...base, answer: accepted }, on(2027, 2, 1)), 'accepted')
  assert.equal(stateLabel({ ...base, answer: declined }, on(2026, 11, 5)), 'Declined')
  assert.equal(canDecline(accepted), false)
  assert.equal(canAccept(declined), false)
  assert.equal(canDecline(null), true)
})

const line = (description: string, over: Partial<EstimateLine> = {}): EstimateLine =>
  ({ key: description, description, quantity: 12000, unit: 'hour', rate: 6500, taxable: false, ...over })

test('R-21: changed, new and removed lines are found, matched by description', () => {
  const v1 = [line('Paint living room'), line('Haul away', { quantity: 1000, unit: 'each', rate: 5000 }), line('Primer')]
  const v2 = [line('Paint living room', { quantity: 14000 }), line('Haul away', { quantity: 1000, unit: 'each', rate: 5000 }), line('Caulk', { rate: null })]
  const { lines, changes } = compareVersions(v1, v2)
  assert.deepEqual(lines, [{ kind: 'changed', was: '12 hours × $65.00' }, null, { kind: 'new' }])
  assert.deepEqual(changes.map(changeText), [
    'Paint living room: 12 hours × $65.00 → 14 hours × $65.00',
    'Caulk: added (12 hours, price to follow)',
    'Primer: removed (was 12 hours × $65.00)',
  ])
})

test('R-21: an unchanged copy has no changes (Extend changes only the date)', () => {
  const v1 = [line('Paint'), line('Paint', { rate: 7000 })]
  assert.deepEqual(compareVersions(v1, v1.map((l) => ({ ...l }))).changes, [])
})

test('R-21: a tax change on a line is listed', () => {
  assert.deepEqual(compareVersions([line('Tile')], [line('Tile', { taxable: true })]).changes.map(changeText),
    ['Tile: 12 hours × $65.00 → 12 hours × $65.00 · taxed'])
})

test('R-21 / D-15: the PDF header names the version it replaces [H]', () => {
  assert.equal(replacesLine(2, new Date(2026, 10, 28).getTime()), 'Version 2 · replaces version 1 of Nov 28, 2026')
})
