import assert from 'node:assert/strict'
import test from 'node:test'
import { addHeard, heardText, NOTHING_HEARD } from './heardWords.ts'

const hear = (...results: [string | undefined, boolean][]) =>
  heardText(results.reduce((heard, [words, final]) => addHeard(heard, words, final), NOTHING_HEARD))

test('a last result with no words keeps what was heard', () => {
  assert.equal(hear(['Paint the hall', false], ['Paint the hall', true], [undefined, true]), 'Paint the hall')
  assert.equal(hear(['Paint the hall', false], [undefined, true]), 'Paint the hall')
})
test('words before a pause are kept', () => {
  assert.equal(hear(['Paint the hall', true], [' two', false], [' two coats', true], [' no tax', false]), 'Paint the hall two coats no tax')
})
test('interim results replace each other', () => {
  assert.equal(hear(['Paint', false], ['Paint the', false], ['Paint the hall', false]), 'Paint the hall')
})
test('a closing result that repeats is not added twice', () => {
  assert.equal(hear(['Paint the hall', true], ['Paint the hall', true]), 'Paint the hall')
  assert.equal(hear(['Paint the hall', true], ['two coats', true], ['Paint the hall two coats', true]), 'Paint the hall two coats')
})
test('something really said twice is kept', () => {
  assert.equal(hear(['two doors', true], ['two', false], ['two doors', true]), 'two doors two doors')
})
test('nothing heard is empty', () => assert.equal(hear([undefined, true]), ''))
