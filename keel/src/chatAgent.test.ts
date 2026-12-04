// Typed-chat fixtures (R-10, R-11, R-12, M-02). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { respond, start, type AgentTurn } from './chatAgent.ts'

function chat(...messages: string[]): AgentTurn {
  let turn = start()
  for (const message of messages) turn = respond(turn.state, message)
  return turn
}

test('describe, then answer customer, quantity and tax, one message at a time', () => {
  const first = chat('Paint the Hendersons’ hall, twelve hours, six gallons of eggshell at $45 a gallon, patch a few holes')
  assert.equal(first.state.stage, 'asking')
  assert.match(first.replies[0], /I drafted 3 lines/)
  assert.match(first.replies[0], /Eggshell: 6 gallons, \$45\.00 per gallon, as you said/)
  assert.match(first.replies[0], /Labour: 12 hours, not priced/)
  assert.match(first.replies[1], /Is this for Henderson\?/)
  assert.deepEqual(first.quickReplies, ['Yes, Henderson', 'Skip for now'])

  const done = chat('Paint the Hendersons’ hall, twelve hours, six gallons of eggshell at $45 a gallon, patch a few holes',
    'Yes, Henderson', 'three', 'No tax')
  assert.equal(done.state.stage, 'done')
  if (done.state.stage !== 'done') return
  const { proposal } = done.state
  assert.equal(proposal.customer, 'Henderson')
  assert.equal(proposal.lines.find((l) => l.description === 'Patch holes')?.quantity, 3000)
  assert.deepEqual(proposal.tax, { kind: 'none' })
  assert.match(done.replies.at(-1) ?? '', /2 lines aren’t priced yet; nothing was guessed/)
})

test('a different customer name replaces the one heard', () => {
  const turn = chat('Paint the Hendersons’ hall, twelve hours', "It's Maria Lopez", 'skip')
  assert.equal(turn.state.stage === 'asking' || turn.state.stage === 'done' ? turn.state.proposal.customer : null, 'Maria Lopez')
})

test('vague or unreadable answers are asked again, never guessed', () => {
  const vague = chat('Patch a few holes in the hall for the Millers', 'Millers', 'a few')
  assert.equal(vague.state.stage, 'asking')
  if (vague.state.stage !== 'asking') return
  assert.equal(vague.state.questions[vague.state.step].kind, 'quantity')
  assert.match(vague.replies[0], /I need one number/)
  assert.equal(vague.state.proposal.lines[0].quantity, null)

  const tax = chat('Fix the gate, 2 hours, for the Millers', 'Millers', 'whatever the usual is')
  assert.match(tax.replies[0], /Send the rate as a number/)
})

test('tax said as a percentage is kept exactly; skipping leaves it to decide', () => {
  const rate = chat('Fix the gate, 2 hours, for the Millers', 'Millers', '7.25%')
  assert.equal(rate.state.stage, 'done')
  if (rate.state.stage === 'done') assert.deepEqual(rate.state.proposal.tax, { kind: 'rate', label: 'Sales tax', rate: 7250 })
  const skipped = chat('Fix the gate, 2 hours, for the Millers', 'Millers', 'Skip for now')
  if (skipped.state.stage === 'done') assert.deepEqual(skipped.state.proposal.tax, { kind: 'unset' })
})

test('too short to draft: asks for more instead of inventing a job', () => {
  const turn = chat('painting')
  assert.equal(turn.state.stage, 'describe')
  assert.match(turn.replies[0], /Tell me a bit more/)
})
