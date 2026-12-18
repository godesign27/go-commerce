// Stand-in drafter fixtures (R-10, R-11, R-12). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { TITLE_MAX, draftFromDescription, questionsFor } from './drafter.ts'

const shape = (text: string) => draftFromDescription(text).lines.map(({ description, quantity, unit, rate, source }) =>
  ({ description, quantity, unit, rate, source }))

test('the PRD example: hours and gallons become lines, nothing priced, tax asked', () => {
  const draft = draftFromDescription("Paint the Hendersons' living room and hall, two coats, about twelve hours, six gallons of the eggshell")
  assert.equal(draft.title, "Paint the Hendersons' living room and hall")
  assert.deepEqual(shape(draft.transcript), [
    { description: 'Labor', quantity: 12000, unit: 'hour', rate: null, source: undefined },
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
    { description: 'Labor', quantity: 6500, unit: 'hour', rate: 6500, source: 'said' },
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

test('D-82: rooms and square feet said become per-unit lines; nothing is priced without a said rate', () => {
  assert.deepEqual(shape('Paint three rooms, and 412.5 square feet of siding'), [
    { description: 'Paint', quantity: 3000, unit: 'room', rate: null, source: undefined },
    { description: 'Siding', quantity: 412500, unit: 'sq ft', rate: null, source: undefined },
  ])
  assert.deepEqual(shape('two rooms at $65 a room'), [
    { description: 'Item', quantity: 2000, unit: 'room', rate: 6500, source: 'said' },
  ])
})

test('PM 2026-12-11: measurements are multiplied to square feet and always marked Check this', () => {
  const draft = draftFromDescription('Refinish the deck, 12 by 14 feet')
  assert.equal(draft.lines.length, 1)
  assert.equal(draft.lines[0].quantity, 168000)
  assert.equal(draft.lines[0].unit, 'sq ft')
  assert.equal(draft.lines[0].rate, null)
  assert.deepEqual(draft.lines[0].check, { heard: '12 by 14 feet', word: 'measurement', area: '12 × 14' })
  assert.equal(draftFromDescription('a 12.5 x 10 room').lines[0].quantity, 125000)
})

test('PM 2026-12-11: a measurement that does not multiply out exactly asks for the square feet', () => {
  const draft = draftFromDescription('Refinish the deck, 12.25 by 13.33 feet')
  assert.equal(draft.lines[0].quantity, null)
  assert.equal(draft.lines[0].check, undefined)
  assert.match(draft.lines[0].priceNote ?? '', /couldn’t work out the area exactly/)
  assert.ok(questionsFor(draft).some((q) => q.kind === 'quantity'))
})

test('PM 2026-12-11: any room named with a count or a price is priced per room', () => {
  assert.deepEqual(shape('Paint 3 bedrooms'), [{ description: 'Paint bedrooms', quantity: 3000, unit: 'room', rate: null, source: undefined }])
  assert.equal(shape('two living rooms')[0].unit, 'room')
  assert.equal(shape('Paint the kitchen $400')[0].unit, 'room')
  assert.equal(shape('Paint the kitchen $400')[0].quantity, 1000)
  assert.equal(shape('3 outlets')[0].unit, 'each')
  assert.deepEqual(shape('Redo the bathroom tile'), [{ description: 'Redo the bathroom tile', quantity: null, unit: 'each', rate: null, source: undefined }])
})

test('D-82 / DD-74: every approximate quantity is kept as said and marked Check this', () => {
  const draft = draftFromDescription('about 400 square feet of siding, around 5 outlets, 12 hours of labour')
  assert.deepEqual(draft.lines.map(({ quantity, unit, check }) => ({ quantity, unit, check })), [
    { quantity: 400000, unit: 'sq ft', check: { heard: 'about 400 square feet', word: 'about' } },
    { quantity: 5000, unit: 'each', check: { heard: 'around 5 outlets', word: 'around' } },
    { quantity: 12000, unit: 'hour', check: undefined },
  ])
})

test('talk titles are short: no preamble, no customer, first sentence, whole words (PM, 2026-12-18)', () => {
  const title = (said: string) => draftFromDescription(said).title
  assert.equal(title('I need to create an estimate for Amy Rose. Paint the bedroom, 2 rooms at $300 each'), 'Paint the bedroom')
  assert.equal(title('Patch a few holes in the hallway Put the new trim up in the living room 6 hours at $65 an hour'), 'Patch a few holes in the hallway')
  assert.equal(title('OK so this is a quote for Bob Smith, replace the kitchen faucet and fix the leaking pipe under the sink, 2 hours'), 'Replace the kitchen faucet')
  assert.equal(title('I need to create an estimate for Amy Rose, 3 hours at $50'), 'Labor')
  assert.equal(title('Need to create an estimate for Amy Rose, patch holes in the hallway'), 'Patch holes in the hallway')
  for (const said of ['Patch a few holes in the hallway Put the new trim up in the living room 6 hours at $65 an hour',
    'Sand and refinish the whole upstairs hardwood floor including the hallway landing and both of the closets'])
    assert.ok(title(said).length <= TITLE_MAX, title(said))
})

test('a line said with the preamble keeps only the work (PM, 2026-12-18)', () => {
  const draft = draftFromDescription('I need to create an estimate for Amy Rose Patch a few holes in the hallway Put the new trim up in the living room 6 hours at $65 an hour and 2 gallons of paint')
  assert.equal(draft.customer, 'Amy Rose')
  assert.equal(draft.title, 'Patch a few holes in the hallway')
  assert.ok(!draft.lines.some((line) => /need to|estimate|Amy Rose/i.test(line.description)), JSON.stringify(draft.lines.map((l) => l.description)))
})
