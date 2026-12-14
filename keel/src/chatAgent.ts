// The typed chat for New estimate: the second way in, after Tap to talk (DD-47).
// The person describes the job in a message; the agent drafts it and asks, one message at a time, for
// what's missing (customer, vague quantities, tax: M-02), then hands over a draft to check and save.
//
// NOT AI in this build: replies come from the stand-in drafter (drafter.ts) and the fixed wording below.
// It follows the rules the AI must: it never guesses a quantity, price or tax rate (R-10, R-11, R-12),
// and a reply it can't understand is asked again rather than filled in.
import { draftFromDescription, numberValue, questionsFor, type DraftProposal, type Question } from './drafter.ts'
import { parseQuantity, parseTaxRate, taxRateText, unitPlural, unitText } from './estimate.ts'
import { money } from './money.ts'
import { priceFromRates, type SavedRate } from './rates.ts'

export type ChatState =
  | { stage: 'describe' }
  | { stage: 'asking'; proposal: DraftProposal; questions: Question[]; step: number }
  | { stage: 'done'; proposal: DraftProposal }

export type AgentTurn = {
  state: ChatState
  /** The agent's message(s), in order. */
  replies: string[]
  /** One-tap answers shown above the composer. Tapping one sends its label as the message. */
  quickReplies: string[]
  /** Which keyboard suits the next answer. */
  keyboard: 'text' | 'number'
}

export const GREETING = 'What’s the job? Tell me the rooms or areas, the work, how long, and the materials. Add a price only if you know it.'

const SKIP = /^(?:skip|skip (?:it|this|for now)|later|not now|i don'?t know|dunno|no idea|pass)\.?$/i
const NO_TAX = /^(?:no(?:\s+tax)?|none|no sales tax|tax[- ]?free|exempt|0%?)\.?$/i
const YES = /^(?:yes|yep|yeah|correct|right|that'?s right|that'?s it|ok(?:ay)?|sure)\b/i

export function start(): AgentTurn {
  return { state: { stage: 'describe' }, replies: [GREETING], quickReplies: [], keyboard: 'text' }
}

export function respond(state: ChatState, message: string, rates: readonly SavedRate[] = []): AgentTurn {
  const text = message.trim().replace(/[‘’]/g, "'")
  if (state.stage === 'describe') return describe(text, rates)
  if (state.stage === 'done') {
    return { state, replies: ['Your draft is ready. Open it to check each line and save. Nothing is issued or sent without your OK.'], quickReplies: [], keyboard: 'text' }
  }
  return answer(state, text)
}

function describe(text: string, rates: readonly SavedRate[]): AgentTurn {
  if (text.split(/\s+/).filter(Boolean).length < 2) {
    return { state: { stage: 'describe' }, replies: ['Tell me a bit more about the job, for example “Paint the Hendersons’ hall, about 12 hours, 6 gallons of eggshell.”'], quickReplies: [], keyboard: 'text' }
  }
  // A line with no price said is priced from a saved rate in the same unit, or left unpriced (R-12).
  const drafted = draftFromDescription(text)
  const proposal = { ...drafted, lines: priceFromRates(drafted.lines, rates).lines }
  const questions = questionsFor(proposal)
  const summary = summarise(proposal)
  if (!questions.length) return finish(proposal, [summary])
  return ask({ stage: 'asking', proposal, questions, step: 0 }, [summary])
}

/** "I drafted 3 lines: …" — every line says whether it's priced and where the price came from. */
export function summarise(proposal: DraftProposal): string {
  const lines = proposal.lines.map((line) => {
    const amount = line.quantity === null ? 'how many?' : unitText(line.quantity, line.unit)
    const per = `${money(line.rate ?? 0)} ${line.unit === 'each' ? 'each' : `per ${line.unit}`}`
    const price = line.rate === null ? 'not priced' : line.source === 'saved' ? `${per}, your saved rate` : `${per}, as you said`
    return `• ${line.description}: ${amount}, ${price}`
  })
  const notes = proposal.lines.flatMap((line) => line.priceNote ? [line.priceNote] : [])
  const count = proposal.lines.length
  return [`I drafted ${count} line${count === 1 ? '' : 's'}:`, ...lines, ...notes].join('\n')
}

function ask(state: Extract<ChatState, { stage: 'asking' }>, before: string[] = []): AgentTurn {
  const question = state.questions[state.step]
  if (question.kind === 'customer') {
    return question.heard ?
      { state, replies: [...before, `Is this for ${question.heard}? Send the right name if not.`], quickReplies: [`Yes, ${question.heard}`, 'Skip for now'], keyboard: 'text' } :
      { state, replies: [...before, 'Who’s the customer?'], quickReplies: ['Skip for now'], keyboard: 'text' }
  }
  if (question.kind === 'quantity') {
    const unit = question.unit === 'each' ? '' : ` (in ${unitPlural(question.unit)})`
    return { state, replies: [...before, `You said “${question.heard}”. How many for ${question.description}${unit}? I won’t guess.`], quickReplies: ['Skip for now'], keyboard: 'number' }
  }
  return { state, replies: [...before, 'Any tax on this job? Send the rate, like 7.25. I don’t check tax rules.'], quickReplies: ['No tax', 'Skip for now'], keyboard: 'number' }
}

function answer(state: Extract<ChatState, { stage: 'asking' }>, text: string): AgentTurn {
  const question = state.questions[state.step]
  let proposal = state.proposal
  let ack: string

  if (SKIP.test(text)) {
    ack = question.kind === 'customer' ? 'Okay, add the customer later.' :
      question.kind === 'quantity' ? `Okay, ${question.description} stays unpriced for now.` : 'Okay, decide on tax before issuing.'
  } else if (question.kind === 'customer') {
    const name = question.heard && YES.test(text) && !/\b(?:no|not)\b/i.test(text) ? question.heard :
      text.replace(/^(?:yes,?\s+)?(?:it'?s|it is|for|the customer is|customer is|name is)\s+/i, '').replace(/[.!]+$/, '').trim()
    if (!name || name.length > 200) return again(state, 'Send the customer’s name, or tap Skip for now.')
    proposal = { ...proposal, customer: name }
    ack = `Got it: ${name}.`
  } else if (question.kind === 'quantity') {
    const quantity = readQuantity(text)
    if (quantity === null || quantity === 0) return again(state, `I need one number for ${question.description}, like 3. Or tap Skip for now.`)
    proposal = { ...proposal, lines: proposal.lines.map((line) => line.key === question.lineKey ? { ...line, quantity } : line) }
    ack = `${question.description}: ${unitText(quantity, question.unit)}.`
  } else if (NO_TAX.test(text)) {
    proposal = { ...proposal, tax: { kind: 'none' } }
    ack = 'No tax on this job.'
  } else {
    const rate = parseTaxRate(text.replace(/\s*(?:%|percent)\s*(?:tax)?\.?$/i, ''))
    if (rate === null) return again(state, 'Send the rate as a number, like 7.25, or tap No tax.')
    proposal = { ...proposal, tax: { kind: 'rate', label: 'Sales tax', rate } }
    ack = `Tax at ${taxRateText(rate)}.`
  }

  const next = { ...state, proposal, step: state.step + 1 }
  if (next.step < state.questions.length) return ask(next, [ack])
  return finish(proposal, [ack])
}

function again(state: Extract<ChatState, { stage: 'asking' }>, reply: string): AgentTurn {
  const turn = ask(state)
  return { ...turn, replies: [reply] }
}

function finish(proposal: DraftProposal, before: string[]): AgentTurn {
  const unpriced = proposal.lines.filter((line) => line.quantity === null || line.rate === null).length
  const priced = unpriced === 0 ? 'Every line is priced.' :
    `${unpriced} line${unpriced === 1 ? ' isn’t' : 's aren’t'} priced yet; nothing was guessed.`
  return {
    state: { stage: 'done', proposal },
    replies: [...before, `Your draft is ready. ${priced} Open it to check each line and save.`],
    quickReplies: [],
    keyboard: 'text',
  }
}

/** "3", "3 holes", "three", "about 4" → thousandths. Null if no single exact number was sent. */
function readQuantity(text: string): number | null {
  const t = text.toLowerCase().replace(/^(?:about|around|maybe|roughly)\s+/, '').replace(/[.!]+$/, '').trim()
  const digits = /^(\d[\d,]*(?:\.\d+)?)\b/.exec(t)
  if (digits) return parseQuantity(digits[1])
  const words = /^([a-z]+(?:[- ][a-z]+)?(?:\s+and\s+a\s+half)?)\b/.exec(t)
  if (!words) return null
  const whole = numberValue(words[1])
  if (whole !== null) return whole
  const first = words[1].split(/[\s-]/)[0]
  return /^(?:a|an|half)$/.test(first) ? null : numberValue(first) // "a few" is vague: ask again, never 1

}
