// The test-only Pro switch (PM, 2026-12-13: "Yes, add it"). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { aiLeftFor, freeJobFor } from './planRules.ts'

const drafts = [{ id: 7 }, { id: 3 }, { id: 9 }]

test('Free: the first saved draft is the free job; none before any draft', () => {
  assert.equal(freeJobFor(drafts, false), 3)
  assert.equal(freeJobFor([], false), null)
})

test('Pro: no free job, so no draft, estimate or invoice is locked', () => {
  assert.equal(freeJobFor(drafts, true), null)
})

test('AI drafts left: counts down on Free, never below 0; no countdown on Pro or while loading', () => {
  assert.equal(aiLeftFor(0, 3, false), 3)
  assert.equal(aiLeftFor(2, 3, false), 1)
  assert.equal(aiLeftFor(5, 3, false), 0)
  assert.equal(aiLeftFor(undefined, 3, false), undefined)
  assert.equal(aiLeftFor(2, 3, true), undefined)
})
