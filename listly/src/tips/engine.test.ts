import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MemoryTipsStore, TipsEngine, type TipDef, type TipsEvent, type TipsEventProps } from './engine.ts'

const tips = (...ids: string[]): TipDef[] => ids.map((id) => ({ id, text: `Tip about ${id}` }))

function setup(opts: { store?: MemoryTipsStore; missing?: Set<string> } = {}) {
  const store = opts.store ?? new MemoryTipsStore()
  const events: [TipsEvent, TipsEventProps][] = []
  const warnings: string[] = []
  const missing = opts.missing ?? new Set<string>()
  const engine = new TipsEngine({
    store,
    analytics: { track: (e, p) => events.push([e, p]) },
    hasTarget: (screen, tip) => !missing.has(`${screen}/${tip}`),
    warn: (m) => warnings.push(m),
  })
  const shown = () => engine.getActive()?.tip.id ?? null
  return { engine, store, events, warnings, missing, shown }
}

const flush = () => new Promise((r) => setImmediate(r))

test('shows one tip at a time with "n of N", Next then Got it', async () => {
  const { engine, shown, events } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b', 'c'))
  assert.equal(engine.enter('home'), true)
  assert.deepEqual([shown(), engine.getActive()?.index, engine.getActive()?.total], ['a', 0, 3])
  engine.next()
  assert.equal(shown(), 'b')
  engine.next()
  assert.equal(shown(), 'c')
  engine.next() // Got it
  assert.equal(shown(), null)
  assert.deepEqual(
    events.map(([e, p]) => `${e}:${p.tipId}${p.last ? ':last' : ''}`),
    ['tip_shown:a', 'tip_advanced:a', 'tip_shown:b', 'tip_advanced:b', 'tip_shown:c', 'tip_advanced:c:last'],
  )
})

test('a set shows once per user, and survives a restart', async () => {
  const store = new MemoryTipsStore()
  const first = setup({ store })
  await first.engine.setUser('u1')
  first.engine.register('home', tips('a', 'b'))
  first.engine.enter('home')
  first.engine.next()
  first.engine.next()
  first.engine.leave('home')
  assert.equal(first.engine.enter('home'), false, 'same session: no repeat')
  await flush()

  const restarted = setup({ store })
  await restarted.engine.setUser('u1')
  restarted.engine.register('home', tips('a', 'b'))
  assert.equal(restarted.engine.enter('home'), false, 'after restart: no repeat')

  const other = setup({ store })
  await other.engine.setUser('u2')
  other.engine.register('home', tips('a', 'b'))
  assert.equal(other.engine.enter('home'), true, 'another user still sees them')
})

test('switching user loads that user’s state', async () => {
  const { engine, shown } = setup()
  engine.register('home', tips('a'))
  await engine.setUser('u1')
  engine.enter('home')
  engine.next()
  engine.leave('home')
  await engine.setUser('u2')
  engine.enter('home')
  assert.equal(shown(), 'a')
})

test('caps each screen at 3 tips and warns', async () => {
  const { engine, shown, warnings } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b', 'c', 'd', 'e'))
  engine.enter('home')
  assert.equal(engine.getActive()?.total, 3)
  engine.next()
  engine.next()
  engine.next()
  assert.equal(shown(), null)
  engine.leave('home')
  assert.equal(engine.enter('home'), false, 'd and e never show')
  assert.equal(warnings.length, 1)
  assert.match(warnings[0], /declares 5 tips/)
})

test('only one tip in the whole app at a time', async () => {
  const { engine, shown } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a'))
  engine.register('listings', tips('x'))
  engine.enter('home')
  assert.equal(engine.enter('listings'), false)
  assert.equal(shown(), 'a')
})

test('Skip tips turns off every remaining tip, everywhere', async () => {
  const store = new MemoryTipsStore()
  const { engine, shown, events } = setup({ store })
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b'))
  engine.register('listings', tips('x'))
  engine.enter('home')
  engine.skipAll()
  assert.equal(shown(), null)
  engine.leave('home')
  assert.equal(engine.enter('home'), false)
  assert.equal(engine.enter('listings'), false)
  assert.equal(events.at(-1)?.[0], 'tip_skipped')
  await flush()
  assert.equal((await store.load('u1'))?.off, true, 'saved')
})

test('Show tips again resets every set and turns tips back on', async () => {
  const { engine, shown, events } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b'))
  engine.register('listings', tips('x'))
  engine.enter('home')
  engine.next()
  engine.next()
  engine.leave('home')
  engine.enter('listings')
  engine.skipAll()
  engine.leave('listings')

  engine.enter('profile') // Show tips again is on Profile, which has no tips here
  engine.reset()
  assert.equal(events.at(-1)?.[0], 'tips_reset')
  engine.leave('profile')
  engine.enter('home')
  assert.equal(shown(), 'a')
  engine.dismiss()
  engine.leave('home')
  engine.enter('listings')
  assert.equal(shown(), 'x')
})

test('reset restarts the tips of the screen in view', async () => {
  const { engine, shown } = setup()
  await engine.setUser('u1')
  engine.register('demo', tips('a'))
  engine.enter('demo')
  engine.next()
  engine.reset()
  assert.equal(shown(), 'a')
})

test('noTips screens never show tips', async () => {
  const { engine, shown } = setup()
  await engine.setUser('u1')
  engine.register('paywall', tips('a'), { noTips: true })
  assert.equal(engine.enter('paywall'), false)
  assert.equal(shown(), null)
})

test('a suppression (onboarding, paywall, confirmation) hides the tip and holds new ones until it ends', async () => {
  const { engine, shown } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b'))
  engine.enter('home')
  assert.equal(shown(), 'a')
  const release = engine.suppress()
  assert.equal(shown(), null, 'hidden while the confirmation is up')
  assert.equal(engine.enter('home'), false)
  release()
  assert.equal(shown(), 'b', 'resumes with the unseen tip')
})

test('nothing shows before the user is known or loaded', async () => {
  const { engine, shown } = setup()
  engine.register('home', tips('a'))
  assert.equal(engine.enter('home'), false)
  await engine.setUser(null)
  assert.equal(engine.enter('home'), false)
  await engine.setUser('u1') // the screen was already in view: starts once loaded
  assert.equal(shown(), 'a')
})

test('a tip whose control is missing is skipped and stays unseen [H]', async () => {
  const missing = new Set(['listings/filter'])
  const { engine, shown } = setup({ missing })
  await engine.setUser('u1')
  engine.register('listings', tips('search', 'filter', 'sort'))
  engine.enter('listings')
  assert.equal(engine.getActive()?.total, 2, 'Tip n of N counts only tips that can show')
  assert.equal(shown(), 'search')
  engine.next()
  assert.equal(shown(), 'sort')
  engine.next()
  engine.leave('listings')

  missing.clear() // the list now has items, so the filter exists
  engine.enter('listings')
  assert.deepEqual([shown(), engine.getActive()?.total], ['filter', 1])
})

test('a set with no controls on screen shows nothing', async () => {
  const missing = new Set(['listings/a', 'listings/b'])
  const { engine, shown } = setup({ missing })
  await engine.setUser('u1')
  engine.register('listings', tips('a', 'b'))
  assert.equal(engine.enter('listings'), false)
  assert.equal(shown(), null)
})

test('a control that disappears while its tip shows skips to the next and stays unseen', async () => {
  const { engine, shown, store } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b'))
  engine.enter('home')
  engine.targetMissing()
  assert.equal(shown(), 'b')
  await flush()
  assert.deepEqual((await store.load('u1'))?.seen.home, ['b'])
})

test('closing a tip (tap outside, Escape) ends the set', async () => {
  const { engine, shown, events } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b', 'c'))
  engine.enter('home')
  engine.dismiss()
  assert.equal(shown(), null)
  assert.equal(events.at(-1)?.[0], 'tip_dismissed')
  engine.leave('home')
  assert.equal(engine.enter('home'), false)
})

test('leaving mid-set keeps the unshown tips for the next visit [H]', async () => {
  const { engine, shown } = setup()
  await engine.setUser('u1')
  engine.register('home', tips('a', 'b'))
  engine.enter('home')
  engine.leave('home')
  assert.equal(shown(), null)
  engine.enter('home')
  assert.deepEqual([shown(), engine.getActive()?.total], ['b', 1])
})

test('events carry no tip text or personal data', async () => {
  const { engine, events } = setup()
  await engine.setUser('user-with-email@example.com')
  engine.register('home', tips('a'))
  engine.enter('home')
  engine.next()
  for (const [, props] of events) {
    assert.deepEqual(Object.keys(props).filter((k) => !['screenId', 'tipId', 'index', 'total', 'last'].includes(k)), [])
    assert.ok(!JSON.stringify(props).includes('example.com'))
    assert.ok(!JSON.stringify(props).includes('Tip about'))
  }
})

test('a storage failure still shows tips, as new', async () => {
  const store = new MemoryTipsStore()
  store.load = async () => {
    throw new Error('disk')
  }
  const { engine, shown, warnings } = setup({ store })
  await engine.setUser('u1')
  engine.register('home', tips('a'))
  engine.enter('home')
  assert.equal(shown(), 'a')
  assert.match(warnings[0], /couldn't load/)
})
