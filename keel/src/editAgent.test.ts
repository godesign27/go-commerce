import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyEdit, findLine, type EditableDraft } from './editAgent.ts'
import { totals, type EstimateLine } from './estimate.ts'

function line(key: string, description: string, quantity: number | null, unit: EstimateLine['unit'], rate: number | null): EstimateLine {
  return { key, description, quantity, unit, rate, taxable: true }
}

const base = (): EditableDraft => ({
  title: 'Replace porch steps',
  customer: 'Pat Henley',
  lines: [
    line('a', 'Pressure-treated lumber', 12000, 'linear ft', 425),
    line('b', 'Labour', 6500, 'hour', 6500),
    line('c', 'Haul away old steps', 1000, 'each', null),
  ],
  tax: { kind: 'rate', label: 'Sales tax', rate: 7250 },
})

test('removes a line by its words', () => {
  const out = applyEdit(base(), 'Take off the haul away')
  assert.deepEqual(out.draft.lines.map((l) => l.key), ['a', 'b'])
  assert.equal(out.applied, 1)
  assert.match(out.replies[0], /Removed “Haul away old steps”/)
})

test('sets a said rate on a one-unit line and marks it said', () => {
  const out = applyEdit(base(), 'Haul away is $80')
  const haul = out.draft.lines.find((l) => l.key === 'c')!
  assert.equal(haul.rate, 8000)
  assert.equal(haul.source, 'said')
  assert.deepEqual(out.changedKeys, ['c'])
})

test('sets a per-hour rate, exact to the cent', () => {
  const out = applyEdit(base(), 'Labour is $70 an hour')
  assert.equal(out.draft.lines[1].rate, 7000)
  assert.equal(totals(out.draft.lines, out.draft.tax).subtotal, 5100 + 45500)
})

test('never divides a whole-line price into a rate', () => {
  const out = applyEdit(base(), 'Labour is $500')
  assert.equal(out.applied, 0)
  assert.equal(out.draft.lines[1].rate, 6500)
  assert.match(out.replies[0], /per hour or for the whole line/)
})

test('adds more hours to the only hourly line', () => {
  const out = applyEdit(base(), 'Add two more hours')
  assert.equal(out.draft.lines[1].quantity, 8500)
})

test('adds a line, priced only when a price was said', () => {
  const priced = applyEdit(base(), 'Add railing for $120')
  const added = priced.draft.lines[3]
  assert.equal(added.rate, 12000)
  assert.equal(added.quantity, 1000)
  assert.equal(added.source, 'said')
  const unpriced = applyEdit(base(), 'Add 2 brackets')
  assert.equal(unpriced.draft.lines[3].rate, null)
  assert.equal(unpriced.draft.lines[3].quantity, 2000)
})

test('sets tax and the customer', () => {
  assert.deepEqual(applyEdit(base(), 'No tax').draft.tax, { kind: 'none' })
  assert.deepEqual(applyEdit(base(), 'tax is 8.5%').draft.tax, { kind: 'rate', label: 'Sales tax', rate: 8500 })
  assert.equal(applyEdit(base(), 'Customer is Sam Ortiz').draft.customer, 'Sam Ortiz')
})

test('changes a quantity', () => {
  const out = applyEdit(base(), 'make labour 8 hours')
  assert.equal(out.draft.lines[1].quantity, 8000)
})

test('handles several changes in one message', () => {
  const out = applyEdit(base(), 'Take off the haul away and labour is $70 an hour, then no tax')
  assert.equal(out.applied, 3)
  assert.equal(out.draft.lines.length, 2)
  assert.equal(out.draft.lines[1].rate, 7000)
  assert.equal(out.draft.tax.kind, 'none')
})

test('asks when a reference matches several lines or none', () => {
  const draft = base()
  draft.lines.push(line('d', 'Lumber screws', 1000, 'each', 900))
  const out = applyEdit(draft, 'remove lumber')
  assert.equal(out.applied, 0)
  assert.match(out.replies[0], /Which line do you mean/)
  const missing = applyEdit(base(), 'remove the gutters')
  assert.equal(missing.applied, 0)
  assert.match(missing.replies[0], /couldn’t find/)
})

test('line numbers and ordinals', () => {
  assert.equal((findLine(base().lines, 'line 2') as { index: number }).index, 1)
  assert.equal((findLine(base().lines, 'the last line') as { index: number }).index, 2)
})

test('undo and unknown text', () => {
  assert.equal(applyEdit(base(), 'undo').undo, true)
  const out = applyEdit(base(), 'what a nice day')
  assert.equal(out.applied, 0)
  assert.match(out.replies[0], /didn’t catch a change/)
})

test('an "about" quantity from Ask AI is marked Check this; an exact one clears it (DD-74)', () => {
  const out = applyEdit(base(), 'make labour about 8 hours')
  const labour = out.draft.lines.find((l) => l.key === 'b')!
  assert.equal(labour.quantity, 8000)
  assert.deepEqual(labour.check, { heard: 'about 8 hours', word: 'about' })
  const exact = applyEdit(out.draft, 'make labour 9 hours').draft.lines.find((l) => l.key === 'b')!
  assert.equal(exact.quantity, 9000)
  assert.equal(exact.check, undefined)
})
