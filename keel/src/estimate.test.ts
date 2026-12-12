// Money-engine fixtures for R-13 / D-29. Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  blockers, checkText, lineAmount, parseQuantity, parseRate, parseTaxRate, taxOn, totals, unitPlural, unitSpoken, unitText,
  type EstimateLine, type TaxChoice,
} from './estimate.ts'

const line = (quantity: number | null, rate: number | null, taxable = true): EstimateLine =>
  ({ key: String(Math.random()), description: 'Line', quantity, unit: 'hour', rate, taxable })
const rate = (r: number): TaxChoice => ({ kind: 'rate', label: 'Sales tax', rate: r })

test('each line rounds to the cent, half up', () => {
  assert.equal(lineAmount(line(1500, 33)), 50) // 1.5 × $0.33 = $0.495 → $0.50
  assert.equal(lineAmount(line(1500, 31)), 47) // 1.5 × $0.31 = $0.465 → $0.47
  assert.equal(lineAmount(line(333, 100)), 33) // 0.333 × $1.00 = $0.333 → $0.33
  assert.equal(lineAmount(line(2500, 6500)), 16250) // 2.5 h × $65 = $162.50
})

test('tax is computed once on the taxable subtotal and rounded once', () => {
  // Two taxable lines of $0.07 at 7.25%: per-line tax would be 1¢ + 1¢ = 2¢; once on $0.14 is 1.015¢ → 1¢.
  const sums = totals([line(1000, 7), line(1000, 7)], rate(7250))
  assert.equal(sums.taxable, 14)
  assert.equal(sums.tax, 1)
  assert.equal(taxOn(10000, rate(8875)), 888) // 8.875% of $100 = $8.875 → $8.88
})

test('only taxable lines are taxed', () => {
  const sums = totals([line(1000, 10000), line(1000, 5000, false)], rate(10000))
  assert.deepEqual(sums, { subtotal: 15000, taxable: 10000, tax: 1000, total: 16000, unpriced: 0, priced: 2 })
})

test('unpriced lines stay out of the totals and are counted', () => {
  const sums = totals([line(1000, 10000), line(2000, null), line(null, 500)], { kind: 'none' })
  assert.equal(sums.subtotal, 10000)
  assert.equal(sums.total, 10000)
  assert.equal(sums.unpriced, 2)
})

test('no tax and unset tax add nothing', () => {
  assert.equal(totals([line(1000, 999)], { kind: 'none' }).tax, 0)
  assert.equal(totals([line(1000, 999)], { kind: 'unset' }).tax, 0)
})

test('input parsing is exact and bounded', () => {
  assert.equal(parseQuantity('1.5'), 1500)
  assert.equal(parseQuantity('0.125'), 125)
  assert.equal(parseQuantity('1.2345'), null)
  assert.equal(parseQuantity('abc'), null)
  assert.equal(parseRate('65'), 6500)
  assert.equal(parseRate('1,250.5'), 125050)
  assert.equal(parseRate('0.001'), null)
  assert.equal(parseTaxRate('7.25'), 7250)
  assert.equal(parseTaxRate('100'), 100000)
  assert.equal(parseTaxRate('100.5'), null)
})

test('blockers list missing quantity and unset tax; an unpriced line doesn’t block (G-03, DD-54)', () => {
  const keys = blockers([line(null, 100), line(1000, null)], { kind: 'unset' }).map((b) => b.key)
  assert.deepEqual(keys, ['quantity', 'tax'])
  assert.deepEqual(blockers([line(1000, 100), line(1000, null)], { kind: 'none' }), [])
  assert.deepEqual(blockers([], { kind: 'none' }).map((b) => b.key), ['empty'])
  assert.deepEqual(blockers([line(1000, 100)], rate(0)), [])
})

test('quantities read naturally', () => {
  assert.equal(unitText(1000, 'hour'), '1 hour')
  assert.equal(unitText(2500, 'hour'), '2.5 hours')
  assert.equal(unitText(3000, 'each'), '3')
  assert.equal(unitText(120000, 'sq ft'), '120 sq ft')
})

test('MF-17 (D-82, S-90): per-unit lines — sq ft, linear ft and rooms — priced by code', () => {
  // Rates reused from MF-1 ($65.00, $38.49) and MF-3 ($10.05); no new rates.
  const unitLine = (quantity: number, unit: EstimateLine['unit'], r: number, taxable: boolean): EstimateLine =>
    ({ key: String(Math.random()), description: 'Line', quantity, unit, rate: r, taxable })
  const lines = [unitLine(412500, 'sq ft', 1005, false), unitLine(36750, 'linear ft', 3849, true), unitLine(3000, 'room', 6500, false)]
  assert.deepEqual(lines.map(lineAmount), [414563, 141451, 19500]) // $4,145.63 · $1,414.51 · $195.00
  const sums = totals(lines, rate(8250))
  assert.equal(sums.subtotal, 575514) // $5,755.14
  assert.equal(sums.tax, 11670) // 8.25% of $1,414.51 = $116.697 → $116.70
  assert.equal(sums.total, 587184) // $5,871.84
})

test('room is a unit, and units read in full for VoiceOver', () => {
  assert.equal(unitText(3000, 'room'), '3 rooms')
  assert.equal(unitText(1000, 'room'), '1 room')
  assert.equal(unitSpoken(412500, 'sq ft'), '412.5 square feet')
  assert.equal(unitSpoken(1000, 'linear ft'), '1 linear foot')
  assert.equal(unitPlural('room'), 'rooms')
  assert.equal(unitPlural('sq ft'), 'sq ft')
})

test('a line to check blocks issue until Looks right (M-31, DD-74)', () => {
  const checked: EstimateLine = { key: 'k', description: 'Siding', quantity: 400000, unit: 'sq ft', rate: 1005, taxable: false,
    check: { heard: 'about 400 square feet', word: 'about' } }
  const list = blockers([checked], { kind: 'none' })
  assert.deepEqual(list.map((b) => b.key), ['check'])
  assert.equal(list[0].title, '1 line to check')
  assert.equal(list[0].detail, 'Heard “about 400 square feet”, set as 400 square feet. Tap Looks right, or fix the line.')
  assert.equal(checkText(checked, 'line'), 'Heard “about 400 square feet”, set as 400 square feet. Check the number: it was said as “about”.')
  const area = { ...checked, quantity: 168000, check: { heard: '12 by 14', word: 'measurement', area: '12 × 14' } }
  assert.equal(checkText(area, 'line'), 'Heard “12 by 14”, worked out as 168 square feet (12 × 14). Check it’s the area you want to price.')
  const { check: _check, ...settled } = checked
  assert.deepEqual(blockers([settled], { kind: 'none' }), [])
  assert.equal(lineAmount(checked), 402000) // the money is unchanged by the mark: 400 × $10.05
})
