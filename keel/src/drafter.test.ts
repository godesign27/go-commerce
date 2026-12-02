// Stand-in drafter fixtures (R-10, R-11, R-12). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { draftFromDescription, questionsFor } from './drafter.ts'

const shape = (text: string) => draftFromDescription(text).lines.map(({ description, quantity, unit, rate, source }) =>
  ({ description, quantity, unit, rate, source }))

test('the PRD example: hours and gallons become lines, nothing priced, tax asked', () => {
  const draft = draftFromDescription("Paint the Hendersons' living room and hall, two coats, about twelve hours, six gallons of the eggshell")
  assert.equal(draft.title, "Paint the Hendersons' living room and hall, two coats")
  assert.deepEqual(shape(draft.transcript), [
    { description: 'Labour', quantity: 12000, unit: 'hour', rate: null, source: undefined },
    { description: 'Eggshell', quantity: 6000, unit: 'gallon', rate: null, source: undefined },
  ])
  assert.equal(draft.customer, 'Henderson')
  assert.deepEqual(draft.tax, { kind: 'unset' })
  assert.deepEqual(questionsFor(draft).map((q) => q.kind), ['customer', 'tax'])
})

test('a price is used only when it was said, and is labelled "said"', () => {
  assert.deepEqual(shape('Replace 3 outlets at $45 each and haul away the old panel for $150, no tax'), [
    { description: 'Replace outlets', quantity: 3000, unit: 'each', rate: 4500, source: 'said' },
    { description: 'Haul away the old panel', quantity: 1000, unit: 'each', rate: 15000, source: 'said' },
  ])
  assert.deepEqual(draftFromDescription('fix the gate, no tax').tax, { kind: 'none' })
})

test('labour at an hourly rate that was said', () => {
  assert.deepEqual(shape('six and a half hours at $65 an hour'), [
    { description: 'Labour', quantity: 6500, unit: 'hour', rate: 6500, source: 'said' },
  ])
})

test('vague amounts are asked about, never guessed', () => {
  const draft = draftFromDescription('Patch a few holes in the hall')
  assert.equal(draft.lines.length, 1)
  assert.equal(draft.lines[0].quantity, null)
  assert.equal(draft.lines[0].rate, null)
  const kinds = questionsFor(draft).map((q) => q.kind)
  assert.deepEqual(kinds, ['customer', 'quantity', 'tax'])
})

test('a total said for several units is not divided into a guessed rate', () => {
  const [line] = draftFromDescription('two days for $800').lines
  assert.equal(line.quantity, 2000)
  assert.equal(line.rate, null)
  assert.match(line.priceNote ?? '', /left for you to set/)
})

test('nothing countable said: one unpriced line with the quantity to ask', () => {
  const draft = draftFromDescription('Redo the bathroom tile')
  assert.deepEqual(shape(draft.transcript), [{ description: 'Redo the bathroom tile', quantity: null, unit: 'each', rate: null, source: undefined }])
})

test('no line is ever priced without a said amount', () => {
  const samples = [
    'Paint the kitchen, ten hours, four gallons of semi-gloss',
    'Install a vanity and two faucets',
    'Build a deck, 200 square feet, 40 feet of railing, three days',
    'Clean gutters at the Millers',
  ]
  for (const sample of samples) {
    for (const line of draftFromDescription(sample).lines) assert.equal(line.rate, null, `${sample}: ${line.description}`)
  }
})

test('tax rates said out loud are kept exactly', () => {
  assert.deepEqual(draftFromDescription('fence repair 4 hours, 7.25% tax').tax, { kind: 'rate', label: 'Sales tax', rate: 7250 })
})

test('a curly apostrophe from the iPhone keyboard still finds the customer', () => {
  assert.equal(draftFromDescription('Paint the Hendersons\u2019 living room, about twelve hours').customer, 'Henderson')
})
