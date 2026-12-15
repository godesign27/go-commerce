// Welcome-to-Pro slideshow rules (R-79; D-94 to D-105; DD-92). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { autoAdvance, proSlides, slideInterval } from './proSlides.ts'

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

test('Pro slides: interval is 2 s plus words at 120 a minute, at least 8 s, 1.5x at large text (DD-92)', () => {
  const [welcome, , , link] = proSlides(false)
  assert.equal(slideInterval(welcome), 8000) // 9 words → 8 s, the floor
  assert.equal(slideInterval(link), 15000) // 26 words → 2 + 13
  assert.equal(slideInterval(link, true), 22500)
})

test('Pro slides: auto-advance stops on pause, at the end, with VoiceOver; waits for Play with Reduce Motion (DD-92)', () => {
  const base = { index: 0, count: 6, paused: false, screenReader: false, reduceMotion: false, playChosen: false }
  assert.equal(autoAdvance(base), true)
  assert.equal(autoAdvance({ ...base, paused: true }), false)
  assert.equal(autoAdvance({ ...base, index: 5 }), false) // no loop
  assert.equal(autoAdvance({ ...base, screenReader: true, playChosen: true }), false)
  assert.equal(autoAdvance({ ...base, reduceMotion: true }), false)
  assert.equal(autoAdvance({ ...base, reduceMotion: true, playChosen: true }), true)
})
