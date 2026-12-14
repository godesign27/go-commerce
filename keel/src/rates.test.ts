// Saved rates (R-7, R-12). Run with: npm run test:money. Synthetic data only.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { EstimateLine } from './estimate.ts'
import { checkRate, lineFromRate, priceFromRates, rateFor, words, type SavedRate } from './rates.ts'

const r = (id: number, name: string, unit: SavedRate['unit'], rate: number, over: Partial<SavedRate> = {}): SavedRate =>
  ({ id, name, type: 'Labour', unit, rate, materialCost: null, markup: null, taxable: true, updatedAt: 0, archivedAt: null, ...over })
const line = (description: string, unit: EstimateLine['unit'], over: Partial<EstimateLine & { priceNote: string }> = {}) =>
  ({ key: description, description, quantity: 2000, unit, rate: null, taxable: true, ...over })

const RATES = [r(1, 'Interior painting', 'sq ft', 240), r(2, 'Labour', 'hour', 5500), r(3, 'Drywall patch', 'each', 8500, { taxable: false }),
  r(4, 'Painting', 'room', 32000), r(5, 'Old rate', 'hour', 100, { archivedAt: 1 })]

test('R-7: name and rate are required; cost and markup optional; whole-percent markup', () => {
  const base = { name: 'Labour', type: 'Labour' as const, unit: 'hour' as const, rate: '55', materialCost: '', markup: '', taxable: true }
  assert.deepEqual(checkRate(base).values, { name: 'Labour', type: 'Labour', unit: 'hour', rate: 5500, materialCost: null, markup: null, taxable: true })
  assert.ok(checkRate({ ...base, name: ' ' }).problems.name)
  assert.ok(checkRate({ ...base, rate: '0' }).problems.rate)
  assert.ok(checkRate({ ...base, rate: '2.405' }).problems.rate)
  assert.ok(checkRate({ ...base, markup: '12.5' }).problems.markup)
  assert.equal(checkRate({ ...base, materialCost: '18.50', markup: '20%' }).values?.materialCost, 1850)
})

test('words: lower case, plurals and small words dropped', () => {
  assert.deepEqual(words('Patch the Drywall holes'), ['patch', 'drywall', 'hole'])
})

test('R-12: a line is priced only from a saved rate in the same unit; nothing is converted', () => {
  assert.equal(rateFor(line('Interior painting, living room', 'sq ft'), RATES)?.id, 1)
  assert.equal(rateFor(line('Interior painting', 'room'), RATES)?.id, 4) // "painting" per room, not per sq ft
  assert.equal(rateFor(line('Interior painting', 'hour'), RATES), null)
  assert.equal(rateFor(line('Labour', 'hour'), RATES)?.id, 2)
  assert.equal(rateFor(line('Labour', 'hour'), [RATES[4]]), null) // archived
})

test('a tie between equally good matches leaves the line unpriced, never a guess', () => {
  const tie = [r(1, 'Trim painting', 'linear ft', 150), r(2, 'Trim caulking', 'linear ft', 90)]
  assert.equal(rateFor(line('Trim painting and caulking', 'linear ft'), tie), null)
  assert.equal(rateFor(line('Trim painting', 'linear ft'), tie)?.id, 1)
})

test('priceFromRates: said prices and lines waiting on a price note are left alone; taxable comes from the rate', () => {
  const { lines, priced } = priceFromRates([
    line('Drywall patches', 'each'),
    line('Labour', 'hour', { rate: 6000, source: 'said' }),
    line('Labour', 'hour', { priceNote: 'whole-line price heard' }),
    line('Haul away', 'each'),
  ], RATES)
  assert.equal(priced, 1)
  assert.deepEqual([lines[0].rate, lines[0].source, lines[0].taxable], [8500, 'saved', false])
  assert.equal(lines[1].rate, 6000)
  assert.equal(lines[2].rate, null)
  assert.equal(lines[3].rate, null)
})

test('a line from a saved rate is a copy: quantity 1, the rate, unit and tax as saved', () => {
  assert.deepEqual(lineFromRate(RATES[2], 'k'), { key: 'k', description: 'Drywall patch', quantity: 1000, unit: 'each', rate: 8500, taxable: false, source: 'saved' })
})

test('the chat drafts with saved rates and says where the price came from', async () => {
  const { respond, start } = await import('./chatAgent.ts')
  const turn = respond(start().state, 'Fix the back gate, 3 hours labour', RATES)
  assert.match(turn.replies[0], /Labour: 3 hours, \$55\.00 per hour, your saved rate/)
  const none = respond(start().state, 'Fix the back gate, 3 hours labour', [])
  assert.match(none.replies[0], /Labour: 3 hours, not priced/)
})

test('UK and US spellings match: a "Labour" rate prices a "labor" line', () => {
  assert.equal(rateFor(line('Labor', 'hour'), RATES)?.id, 2)
  assert.equal(rateFor(line('Labour', 'hour'), [r(9, 'Labor', 'hour', 5000)])?.id, 9)
})
