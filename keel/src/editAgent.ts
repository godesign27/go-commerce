// Changing a draft by talking or typing (R-16, P-03). Stand-in, NOT AI: plain pattern matching on this iPhone,
// so nothing about the customer or the job leaves the device (GO Commerce rule; Q-64 blocks a real model).
// It follows the rules the AI must:
//  - a price only when the person says one in this message; it's marked "you said" (R-12);
//  - a quantity only when said; a price for a whole line of several units is never divided into a rate;
//  - when a line reference matches more than one line, or none, it asks instead of guessing.
// Pure: no I/O, tested in node.
import { draftFromDescription, numberValue } from './drafter.ts'
import { MAX_QUANTITY, MAX_RATE, taxRateText, unitText, type EstimateLine, type TaxChoice, type Unit } from './estimate.ts'
import { money } from './money.ts'

export type EditableDraft = { title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice }

export type EditOutcome = {
  draft: EditableDraft
  /** What Keel says back, one entry per part of the message. */
  replies: string[]
  /** Lines added or changed, to highlight in the editor. */
  changedKeys: string[]
  changedFields: ('title' | 'customer' | 'tax')[]
  /** How many parts changed something. Zero means the draft is unchanged. */
  applied: number
  /** The person asked to undo the last change. */
  undo: boolean
}

export const EDIT_EXAMPLES = [
  'Take off the haul away',
  'Labour is $70 an hour',
  'Add 2 more hours',
  'Add haul away for $80',
  'No tax',
  'Customer is Pat Henley',
]

const HELP = `I didn’t catch a change there. Try something like “${EDIT_EXAMPLES[0].toLowerCase()}”, “${EDIT_EXAMPLES[1].toLowerCase()}”, “${EDIT_EXAMPLES[2].toLowerCase()}”, “${EDIT_EXAMPLES[3].toLowerCase()}” or “no tax”.`

// ─── Words ────────────────────────────────────────────────────────────────────

const NUMBER = `(?:\\d+(?:\\.\\d+)?|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[-\\s](?:one|two|three|four|five|six|seven|eight|nine))?|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)(?:\\s+and\\s+a\\s+half)?|an?|half\\s+an?`
const UNIT = `(?:hours?|hrs?|days?|gallons?|gals?|square\\s+(?:feet|foot)|sq\\.?\\s*ft\\.?|linear\\s+(?:feet|foot)|feet|foot|ft\\.?|rooms?|each|items?|pieces?)`
const PRICE = `\\$\\s?(\\d[\\d,]*(?:\\.\\d{1,2})?)|(\\d[\\d,]*(?:\\.\\d{1,2})?)\\s*(?:dollars|bucks)`
const PER = `\\s*(?:per|an?|each|/|a\\s+piece)\\b(?:\\s*(${UNIT}))?|\\s+each\\b`

function unitOf(text: string | undefined): Unit | null {
  const t = (text ?? '').trim().toLowerCase()
  if (!t) return null
  if (/^(?:hours?|hrs?)$/.test(t)) return 'hour'
  if (/^days?$/.test(t)) return 'day'
  if (/^(?:gallons?|gals?)$/.test(t)) return 'gallon'
  if (/^(?:square\s+(?:feet|foot)|sq\.?\s*ft\.?)$/.test(t)) return 'sq ft'
  if (/^(?:linear\s+(?:feet|foot)|feet|foot|ft\.?)$/.test(t)) return 'linear ft'
  if (/^rooms?$/.test(t)) return 'room'
  if (/^(?:each|items?|pieces?)$/.test(t)) return 'each'
  return null
}

type Price = { cents: number; perUnit: boolean; unit: Unit | null; text: string }

function findPrice(text: string): Price | null {
  const match = new RegExp(`(?:${PRICE})(?:${PER})?`, 'i').exec(text)
  if (!match) return null
  const raw = (match[1] ?? match[2]).replace(/,/g, '')
  const [whole, fraction = ''] = raw.split('.')
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  if (!Number.isSafeInteger(cents) || cents > MAX_RATE) return null
  const tail = match[0].slice(match[0].search(/\d/) + raw.length)
  const perUnit = new RegExp(`^(?:\\s*(?:dollars|bucks))?(?:${PER})`, 'i').test(tail)
  return { cents, perUnit, unit: unitOf(match[3]), text: match[0] }
}

const STOP = new Set(['the', 'a', 'an', 'for', 'of', 'on', 'to', 'and', 'line', 'item', 'that', 'this', 'one', 'please', 'rate', 'price', 'cost'])
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth']

function stem(word: string): string {
  const w = word.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (w === 'labor' || w === 'labour' || w === 'work') return 'labour'
  return w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w
}

const words = (text: string) => text.split(/[\s,/-]+/).map(stem).filter((w) => w && !STOP.has(w))

type Found = { line: EstimateLine; index: number } | { ambiguous: EstimateLine[] } | null

/** Finds the line a phrase means: "line 2", "the last line", or words from its description. */
export function findLine(lines: EstimateLine[], phrase: string): Found {
  const ref = phrase.trim().toLowerCase().replace(/^(?:the|that|this)\s+/, '').replace(/[.,!?]+$/, '')
  const numbered = /^(?:line|item|number)\s+(\S+)$/.exec(ref)
  if (numbered) {
    const n = numberValue(numbered[1])
    const index = n === null ? -1 : n / 1000 - 1
    return lines[index] ? { line: lines[index], index } : null
  }
  const ordinal = /^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|last)(?:\s+(?:line|item|one))?$/.exec(ref)
  if (ordinal) {
    const index = ordinal[1] === 'last' ? lines.length - 1 : ORDINALS.indexOf(ordinal[1])
    return lines[index] ? { line: lines[index], index } : null
  }
  const wanted = words(ref)
  if (!wanted.length) return null
  const hourWords = new Set(['hour', 'hr', 'time', 'labour'])
  const scored = lines.map((line, index) => {
    const have = new Set(words(line.description))
    let score = wanted.filter((w) => have.has(w) || [...have].some((h) => h.length > 3 && (h.startsWith(w) || w.startsWith(h)))).length
    if (line.unit === 'hour' && wanted.some((w) => hourWords.has(w))) score += 1
    return { line, index, score }
  }).filter((s) => s.score > 0)
  if (!scored.length) return null
  const best = Math.max(...scored.map((s) => s.score))
  const top = scored.filter((s) => s.score === best)
  return top.length === 1 ? { line: top[0].line, index: top[0].index } : { ambiguous: top.map((s) => s.line) }
}

const name = (line: EstimateLine) => `“${line.description.trim() || 'Untitled line'}”`
const amountText = (line: EstimateLine) =>
  `${line.quantity === null ? 'quantity needed' : unitText(line.quantity, line.unit)} × ${line.rate === null ? 'not priced' : money(line.rate)}`

function notFound(phrase: string, found: Found, lines: EstimateLine[]): string {
  if (found && 'ambiguous' in found) return `Which line do you mean: ${found.ambiguous.map(name).join(' or ')}? Say a few more words from it, or “line 2”.`
  return lines.length ? `I couldn’t find a line called “${phrase.trim()}”. The lines are ${lines.map(name).join(', ')}.` : 'This draft has no lines yet.'
}

// ─── One change ──────────────────────────────────────────────────────────────

type Step = { draft: EditableDraft; reply: string; changedKeys?: string[]; changedFields?: EditOutcome['changedFields']; applied: boolean; undo?: boolean }

function replaceLine(draft: EditableDraft, key: string, patch: Partial<EstimateLine>): EditableDraft {
  return { ...draft, lines: draft.lines.map((line) => line.key === key ? { ...line, ...patch } : line) }
}

function cleanName(text: string): string {
  return text.replace(/^["“'‘]+|["”'’.,!?]+$/g, '').replace(/\s+/g, ' ').trim().slice(0, 200)
}

function step(draft: EditableDraft, part: string): Step {
  const text = part.trim()
  const lower = text.toLowerCase()
  const same = (reply: string): Step => ({ draft, reply, applied: false })

  if (/^(?:undo|undo\s+(?:that|it|the\s+last\s+(?:one|change))|go\s+back|put\s+it\s+back)$/i.test(text)) return { draft, reply: '', applied: false, undo: true }

  // Tax
  if (/\b(?:no\s+tax|tax[-\s]?free|don'?t\s+(?:charge|add)\s+tax|without\s+tax|remove\s+(?:the\s+)?tax|take\s+off\s+(?:the\s+)?tax)\b/i.test(text)) {
    return { draft: { ...draft, tax: { kind: 'none' } }, reply: 'Set tax to no tax.', changedFields: ['tax'], applied: true }
  }
  const taxRate = /(\d+(?:\.\d{1,3})?)\s*(?:%|percent)\s*(?:sales\s+)?tax|\btax\b[^\d]*(\d+(?:\.\d{1,3})?)\s*(?:%|percent)/i.exec(text)
  if (taxRate) {
    const rate = numberValue(taxRate[1] ?? taxRate[2])
    if (rate === null || rate > 100_000) return same('Tax has to be a percentage from 0 to 100.')
    const label = draft.tax.kind === 'rate' ? draft.tax.label : 'Sales tax'
    return { draft: { ...draft, tax: { kind: 'rate', label, rate } }, reply: `Set ${label.toLowerCase()} to ${taxRateText(rate)}. Keel doesn’t check tax rules.`, changedFields: ['tax'], applied: true }
  }

  // Customer and job title
  const customer = /^(?:(?:change|set|make|update)\s+(?:the\s+)?customer(?:'s\s+name)?\s+(?:to|as)\s+|(?:the\s+)?customer(?:'s\s+name)?\s+(?:is|should\s+be)\s+|it'?s\s+for\s+)(.+)$/i.exec(text)
  if (customer) {
    const value = cleanName(customer[1])
    if (!value) return same('Who is it for?')
    return { draft: { ...draft, customer: value }, reply: `Set the customer to ${value}.`, changedFields: ['customer'], applied: true }
  }
  const title = /^(?:(?:change|set|rename)\s+(?:the\s+)?(?:job(?:\s+(?:title|name))?|title)\s+(?:to|as)\s+|call\s+(?:it|the\s+job)\s+|rename\s+(?:it|the\s+job)\s+(?:to\s+)?)(.+)$/i.exec(text)
  if (title) {
    const value = cleanName(title[1])
    if (!value) return same('What should the job be called?')
    return { draft: { ...draft, title: value }, reply: `Renamed the job to “${value}”.`, changedFields: ['title'], applied: true }
  }

  // Remove a line
  const remove = /^(?:please\s+)?(?:remove|delete|take\s+(?:off|out)|drop|get\s+rid\s+of|scrap|cut|lose)\s+(.+)$/i.exec(text)
  if (remove) {
    const found = findLine(draft.lines, remove[1])
    if (!found || 'ambiguous' in found) return same(notFound(remove[1], found, draft.lines))
    return { draft: { ...draft, lines: draft.lines.filter((line) => line.key !== found.line.key) }, reply: `Removed ${name(found.line)}.`, applied: true }
  }

  // Rename a line: "rename line 2 to Prime and paint"
  const rename = /^(?:rename|relabel|call)\s+(.+?)\s+(?:to\s+|as\s+)["“]?(.+?)["”]?$/i.exec(text)
  if (rename) {
    const found = findLine(draft.lines, rename[1])
    if (!found || 'ambiguous' in found) return same(notFound(rename[1], found, draft.lines))
    const value = cleanName(rename[2])
    return { draft: replaceLine(draft, found.line.key, { description: value }), reply: `Renamed ${name(found.line)} to “${value}”.`, changedKeys: [found.line.key], applied: true }
  }

  // Add more of something: "add two more hours", "add another hour to labour"
  const more = new RegExp(`^(?:add|put\\s+in|throw\\s+in)\\s+(?:(another)|(${NUMBER})\\s+more)\\s+(${UNIT})(?:\\s+(?:to|on|for)\\s+(.+))?$`, 'i').exec(text)
  if (more) {
    const by = more[1] ? 1000 : numberValue(more[2])
    const unit = unitOf(more[3])
    if (by === null || unit === null) return same(HELP)
    let target: Found
    if (more[4]) target = findLine(draft.lines, more[4])
    else {
      const matches = draft.lines.filter((line) => line.unit === unit)
      target = matches.length === 1 ? { line: matches[0], index: draft.lines.indexOf(matches[0]) } : matches.length ? { ambiguous: matches } : null
    }
    if (!target || 'ambiguous' in target) {
      return same(target ? notFound('', target, draft.lines) : `There’s no line measured in ${unit}s yet. Say which line, like “add 2 more hours to labour”.`)
    }
    if (target.line.quantity === null) return same(`${name(target.line)} has no quantity yet, so there’s nothing to add to. Say the full quantity instead.`)
    const quantity = Math.min(target.line.quantity + by, MAX_QUANTITY)
    const next = { ...target.line, quantity }
    return { draft: replaceLine(draft, target.line.key, { quantity }), reply: `Changed ${name(target.line)} to ${amountText(next)}.`, changedKeys: [target.line.key], applied: true }
  }

  // Add a line: parsed by the same drafter as New estimate, so it prices only what was said.
  const add = /^(?:add|include|plus|put\s+in|throw\s+in|also)\s+(.+)$/i.exec(text)
  if (add) {
    const proposal = draftFromDescription(add[1])
    const lines = proposal.lines.map(({ heard: _heard, priceNote: _note, ...line }) => line)
    if (!lines.length) return same(HELP)
    const notes = proposal.lines.flatMap((line) => line.priceNote ? [line.priceNote] : [])
    const said = lines.map((line) => `${name(line)}: ${amountText(line)}${line.source === 'said' ? ' (you said)' : ''}`)
    return {
      draft: { ...draft, lines: [...draft.lines, ...lines] },
      reply: [`Added ${said.join('; ')}.`, ...notes].join(' '),
      changedKeys: lines.map((line) => line.key), applied: true,
    }
  }

  // Set a price: "labour is $70 an hour", "set the rate for paint to $45 a gallon", "charge $80 for haul away"
  const price = findPrice(text)
  if (price) {
    const ref = text.replace(price.text, ' ')
      .replace(/^(?:please\s+)?(?:set|change|make|update|price|charge|put)\s+/i, '')
      .replace(/^(?:the\s+)?(?:rate|price|cost)\s+(?:for|of|on)\s+/i, '')
      .replace(/\s+(?:to|at|for|is|are|costs?|should\s+be|will\s+be|=)\s*$/i, '')
      .replace(/^\s*(?:for|on)\s+/i, '')
      .replace(/\s+/g, ' ').trim()
    const found = findLine(draft.lines, ref)
    if (!found || 'ambiguous' in found) return same(notFound(ref, found, draft.lines))
    const line = found.line
    const patch: Partial<EstimateLine> = { rate: price.cents, source: 'said' }
    if (price.perUnit && price.unit && price.unit !== line.unit) patch.unit = price.unit
    if (!price.perUnit && line.quantity !== 1000) {
      // Never divide a said total into a rate (R-12).
      return same(line.quantity === null
        ? `${name(line)} has no quantity yet. Say the quantity first, or “${money(price.cents)} each”.`
        : `Is ${money(price.cents)} per ${line.unit === 'each' ? 'item' : line.unit} or for the whole line? Say “${money(price.cents)} per ${line.unit === 'each' ? 'item' : line.unit}”, or change the quantity to 1 first. Nothing was changed.`)
    }
    const next = { ...line, ...patch }
    return { draft: replaceLine(draft, line.key, patch), reply: `Set ${name(line)} to ${amountText(next)} (you said).`, changedKeys: [line.key], applied: true }
  }

  // Set a quantity: "make labour 8 hours", "change the lumber to 14 feet", "the quantity of lumber is 14"
  const quantity = new RegExp(`^(?:(?:make|change|set|update)\\s+(?:the\\s+)?(?:quantity\\s+(?:of|for|on)\\s+)?(.+?)\\s+(?:to\\s+)?|(?:the\\s+)?(?:quantity\\s+(?:of|for|on)\\s+)?(.+?)\\s+(?:is|should\\s+be|will\\s+be|takes?)\\s+)(?:(about|around|roughly|approximately)\\s+)?(${NUMBER})(?:\\s+(${UNIT}))?$`, 'i').exec(text)
  if (quantity) {
    const ref = quantity[1] ?? quantity[2]
    const approx = quantity[3]?.toLowerCase()
    quantity.splice(3, 1)
    const value = numberValue(quantity[3])
    if (value === null || value <= 0 || value > MAX_QUANTITY) return same('That quantity isn’t one Keel can use. Say a number above zero.')
    const found = findLine(draft.lines, ref)
    if (!found || 'ambiguous' in found) return same(notFound(ref, found, draft.lines))
    const unit = unitOf(quantity[4])
    // Said as "about": kept as said and marked Check this (D-82, DD-74); an exact number clears an earlier mark.
    const check = approx ? { heard: `${approx} ${quantity[3]}${quantity[4] ? ` ${quantity[4]}` : ''}`, word: approx } : undefined
    const patch: Partial<EstimateLine> = { quantity: value, ...(unit ? { unit } : {}), check }
    const next = { ...found.line, ...patch }
    return { draft: replaceLine(draft, found.line.key, patch), reply: `Changed ${name(found.line)} to ${amountText(next)}.`, changedKeys: [found.line.key], applied: true }
  }

  return same(HELP)
}

/** Splits a message into separate changes: sentences, "then", and "and" before a new instruction. */
function parts(message: string): string[] {
  const verbs = '(?:remove|delete|take|drop|get|add|include|put|throw|set|change|make|update|charge|price|rename|call|no\\s+tax|tax|customer|undo|the\\s+customer|it\'?s\\s+for)'
  return message
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    .split(/[;!?]+|\.(?=\s|$)|\s+(?:and\s+)?then\s+/i)
    .flatMap((part) => part.split(new RegExp(`,?\\s+and\\s+(?=${verbs}\\b)|,\\s+(?=${verbs}\\b)`, 'i')))
    .map((part) => part.trim().replace(/^(?:ok(?:ay)?|so|and|also|please|can\s+you|could\s+you)[,\s]+/i, '').replace(/[,\s]+$/, '').trim())
    .filter(Boolean)
    .slice(0, 10)
}

/**
 * "take off the haul away and labour is $70 an hour": if the whole part changes nothing, try splitting it at
 * "and" or a comma, and use the split only when both sides are changes on their own.
 */
function stepOrSplit(draft: EditableDraft, part: string): Step[] {
  const whole = step(draft, part)
  if (whole.applied || whole.undo) return [whole]
  const joins = [...part.matchAll(/,?\s+and\s+|,\s+/gi)]
  for (const join of joins) {
    const left = part.slice(0, join.index).trim()
    const right = part.slice(join.index! + join[0].length).trim()
    const first = step(draft, left)
    if (!first.applied) continue
    const rest = stepOrSplit(first.draft, right)
    if (rest.some((r) => r.applied || r.undo)) return [first, ...rest]
  }
  return [whole]
}

export function applyEdit(draft: EditableDraft, message: string): EditOutcome {
  let current = draft
  const replies: string[] = []
  const changedKeys = new Set<string>()
  const changedFields = new Set<EditOutcome['changedFields'][number]>()
  let applied = 0
  let undo = false
  for (const part of parts(message)) {
    for (const result of stepOrSplit(current, part)) {
      if (result.undo) { undo = true; continue }
      current = result.draft
      replies.push(result.reply)
      result.changedKeys?.forEach((key) => changedKeys.add(key))
      result.changedFields?.forEach((field) => changedFields.add(field))
      if (result.applied) applied += 1
    }
  }
  if (!replies.length && !undo) replies.push(HELP)
  const live = new Set(current.lines.map((line) => line.key))
  return { draft: current, replies, changedKeys: [...changedKeys].filter((key) => live.has(key)), changedFields: [...changedFields], applied, undo }
}
