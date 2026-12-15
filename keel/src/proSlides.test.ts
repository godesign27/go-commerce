// Welcome-to-Pro slideshow rules (R-79; D-94 to D-105; DD-92). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SLIDE_MS, autoAdvance, proSlides, stepSlide } from './proSlides.ts'

test('Pro slides: six, in R-79 order; Show me only on 2, 3 and 4 while the briefing is "coming later" (D-96, D-103; PM 2026-12-15)', () => {
  const later = proSlides(false)
  assert.deepEqual(later.map((s) => s.id), ['M-51', 'M-52', 'M-53', 'M-54', 'M-55', 'M-56'])
  assert.equal(later[5].showMe, false)
  assert.match(later[5].title, /^Coming later/)
  assert.deepEqual(later.filter((s) => s.showMe).map((s) => s.id), ['M-52', 'M-53', 'M-54'])
  assert.equal(proSlides(true)[5].showMe, true)
})

test('Pro slides: never "unlimited", no price, no deposit amount (D-34, D-84, R-79 AC 5)', () => {
  for (const s of [...proSlides(false), ...proSlides(true)]) {
    const text = `${s.title} ${s.line}`
    assert.doesNotMatch(text, /unlimited|no limit|\$|%|\d/i)
  }
})

test('Pro slides: loop every 10 seconds, both ways (PM, 2026-12-15)', () => {
  assert.equal(SLIDE_MS, 10_000)
  assert.equal(stepSlide(0, 6, 1), 1)
  assert.equal(stepSlide(5, 6, 1), 0) // after the last, the first
  assert.equal(stepSlide(0, 6, -1), 5) // swiping back from the first
})

test('Pro slides: always moving, except under a finger or with VoiceOver (D-103; R-79 AC 8)', () => {
  assert.equal(autoAdvance({ holding: false, screenReader: false }), true)
  assert.equal(autoAdvance({ holding: true, screenReader: false }), false)
  assert.equal(autoAdvance({ holding: false, screenReader: true }), false)
})
