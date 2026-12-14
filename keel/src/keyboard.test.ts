import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hardwareKeyboard } from './keyboard.ts'

test('iPad Return: submits with a hardware keyboard (no keyboard or only the shortcuts bar), not with the on-screen one', () => {
  assert.equal(hardwareKeyboard(null), true) // no on-screen keyboard showed
  assert.equal(hardwareKeyboard(55), true) // the shortcuts bar
  assert.equal(hardwareKeyboard(313), false) // the full on-screen keyboard
  assert.equal(hardwareKeyboard(0), true) // hidden
})
