// Stand-in drafter for the talk-first New flow (R-10, R-11, R-12).
// NOT AI: plain pattern matching, so the capture → questions → draft flow can be built and tested before the
// server AI gateway exists (R-45, R-46, R-47). It follows the same rules the AI must:
//  - a price only when the person said one in this request ("you said"); otherwise the line is unpriced (R-12);
//  - a quantity only when one was said; vague amounts ("a few") are asked about, never guessed (R-11);
//  - tax only when said ("no tax", "7.25% tax"); otherwise asked (R-8, M-02).
// Saved rates (R-7) aren't built yet, so nothing is priced from a catalog.
import { MAX_QUANTITY, newLineKey, quantityText, type EstimateLine, type TaxChoice, type Unit } from './estimate.ts'

export type ProposedLine = EstimateLine & {
  /** The words this line came from, quoted back in questions ("Heard “a few holes”"). */
  heard: string
  /** Why a said price wasn't used, if one was heard but couldn't be applied safely. */
  priceNote?: string
}

export type DraftProposal = {
  transcript: string
  title: string
  /** A name heard in what was said. Always confirmed with the person, never saved silently (M-02). */
  customer: string | null
  lines: ProposedLine[]
  tax: TaxChoice
}

const SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

const WORD = `(?:(?:${TENS.slice(2).join('|')})(?:[-\\s](?:${SMALL.slice(1, 10).join('|')}))?|${SMALL.join('|')})`
const DIGITS = `\\d+(?:\\.\\d+)?`
const EXACT = `(?:${DIGITS}|${WORD})(?:\\s+and\\s+a\\s+half)?|half\\s+an?|an?`
const VAGUE = `a\\s+few|a\\s+couple(?:\\s+of)?|a\\s+bunch\\s+of|some|several|a\\s+lot\\s+of|lots\\s+of`
const QTY = `(?:${VAGUE}|${EXACT})`
const FILLER = `(?:(?:about|around|roughly|approximately|maybe|like|probably|say)\\s+)?`
const APPROX = /^\s*(about|around|roughly|approximately|maybe|like|probably|say)\s+/i

/** "about 400 square feet" → marked Check this, kept exactly as said (D-82, DD-74: every approximation, for now). */
function approxCheck(matched: string, quantity: number | null): EstimateLine['check'] | undefined {
  const word = APPROX.exec(matched)
  if (!word || quantity === null) return undefined
  return { heard: matched.trim().replace(/\s+of$/i, ''), word: word[1].toLowerCase() }
}

/**
 * Any room named with a count is priced per room (PM, 2026-12-11): "3 bedrooms", "2 bathrooms", "two living rooms".
 * The room's name stays in the description. Only when a count or a price is said; naming a room alone makes no line.
 */
const ROOM_NAME = /^(?:(?:living|dining|family|laundry|guest|spare|utility|rec|mud)\s+rooms?|bedrooms?|bathrooms?|kitchens?|hallways?|offices?|closets?|nurser(?:y|ies)|dens?|studys?|studies)\b/i
const ROOM_ANYWHERE = /\b(?:(?:living|dining|family|laundry|guest|spare|utility|rec|mud)\s+room|bedroom|bathroom|kitchen|hallway|office|closet|nursery|den|study)\b/i

/** "12 by 14" → 168 square feet, if the product is exact to 3 decimal places and in range; otherwise null. */
function areaOf(measure: string): { quantity: number; area: string } | null {
  const sides = measure.replace(/\s*(?:feet|foot|ft\.?)\s*$/i, '').split(/\s*(?:by|x|×)\s*/i)
  if (sides.length !== 2) return null
  const [a, b] = sides.map(numberValue)
  if (a === null || b === null) return null
  const product = a * b // thousandths × thousandths = millionths
  if (product % 1000 !== 0) return null
  const quantity = product / 1000
  if (quantity <= 0 || quantity > MAX_QUANTITY) return null
  return { quantity, area: `${quantityText(a)} × ${quantityText(b)}` }
}

const UNIT_WORDS: [RegExp, Unit][] = [
  [/^(?:hours?|hrs?)$/, 'hour'],
  [/^days?$/, 'day'],
  [/^(?:gallons?|gals?)$/, 'gallon'],
  [/^(?:square\s+(?:feet|foot)|sq\.?\s*ft\.?)$/, 'sq ft'],
  [/^(?:linear\s+(?:feet|foot)|lin(?:ear)?\.?\s*ft\.?|feet|foot|ft\.?)$/, 'linear ft'],
  [/^rooms?$/, 'room'],
]
const UNIT = `(?:hours?|hrs?|days?|gallons?|gals?|square\\s+(?:feet|foot)|sq\\.?\\s*ft\\.?|linear\\s+(?:feet|foot)|lin(?:ear)?\\.?\\s*ft\\.?|feet|foot|ft\\.?|rooms?)`

/** Nouns that describe the work rather than something to price per piece ("two coats"). */
const NOT_ITEMS = new Set(['coats', 'coat', 'sides', 'side', 'layers', 'layer', 'times', 'weeks', 'week',
  'months', 'month', 'minutes', 'minute', 'people', 'guys', 'men', 'of', 'dollars', 'bucks', 'percent', 'and', 'or'])

/** "three", "6", "two and a half" → thousandths; null if it isn't one exact number. */
export function numberValue(text: string): number | null {
  const t = text.trim().toLowerCase()
  if (/^half\s+an?$/.test(t)) return 500
  if (/^an?$/.test(t)) return 1000
  const half = /\s+and\s+a\s+half$/.test(t)
  const base = t.replace(/\s+and\s+a\s+half$/, '')
  let value: number | null = null
  if (new RegExp(`^${DIGITS}$`).test(base)) {
    const [whole, fraction = ''] = base.split('.')
    if (fraction.length > 3) return null
    value = Number(whole) * 1000 + Number(fraction.padEnd(3, '0'))
  } else {
    const parts = base.split(/[-\s]+/)
    const tens = TENS.indexOf(parts[0])
    if (tens >= 2) value = (tens * 10 + (parts[1] ? SMALL.indexOf(parts[1]) : 0)) * 1000
    else if (SMALL.includes(parts[0]) && parts.length === 1) value = SMALL.indexOf(parts[0]) * 1000
  }
  if (value === null || !Number.isSafeInteger(value)) return null
  return half ? value + 500 : value
}

const isVague = (text: string) => new RegExp(`^(?:${VAGUE})$`, 'i').test(text.trim())

function unitOf(text: string): Unit {
  const t = text.trim().toLowerCase()
  return UNIT_WORDS.find(([pattern]) => pattern.test(t))?.[1] ?? 'each'
}

type Price = { cents: number; perUnit: boolean; text: string }

function findPrice(fragment: string): Price | null {
  const patterns = [
    new RegExp(`(\\bat\\s+|\\bfor\\s+)?\\$\\s?(\\d[\\d,]*(?:\\.\\d{1,2})?)`, 'i'),
    new RegExp(`(\\bat\\s+|\\bfor\\s+)?(\\d[\\d,]*(?:\\.\\d{1,2})?|${WORD})\\s+(?:dollars|bucks)`, 'i'),
  ]
  for (const pattern of patterns) {
    const match = pattern.exec(fragment)
    if (!match) continue
    const raw = match[2].replace(/,/g, '')
    let cents: number | null
    if (/^\d/.test(raw)) {
      const [whole, fraction = ''] = raw.split('.')
      cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
    } else {
      const thousandths = numberValue(raw)
      cents = thousandths === null ? null : thousandths / 10
    }
    if (cents === null || !Number.isSafeInteger(cents)) continue
    const after = fragment.slice(match.index + match[0].length)
    const per = /^\s*(?:an?|per|each|\/|a\s+piece)\b(?:\s+\w+)?/i.exec(after)
    const perUnit = !!per || /^at\s+/i.test(match[1] ?? '')
    return { cents, perUnit, text: match[0] + (per ? per[0] : '') }
  }
  return null
}

function tidy(text: string): string {
  const cleaned = text
    .replace(/\s+/g, ' ')
    .replace(/^[\s,;:.-]+|[\s,;:.-]+$/g, '')
    .replace(/^(?:and|plus|then|also|of|the|for|at|with)\s+/i, '')
    .replace(/\s+(?:of|for|at|and)$/i, '')
    .trim()
  return cleaned ? cleaned[0].toUpperCase() + cleaned.slice(1) : ''
}

function lineFrom(fragment: string): ProposedLine | null {
  const heard = fragment.trim()
  let rest = ` ${heard} `
  let quantity: number | null = null
  let quantityFound = false
  let unit: Unit = 'each'
  let quantityNote: string | undefined
  let check: EstimateLine['check'] | undefined

  // Measurements ("12 by 14", "12 x 14 feet") are multiplied to square feet and always marked Check this, because the
  // floor area isn't always the area to price (PM, 2026-12-11, answering D-82's question). If the sum isn't exact to
  // 3 decimal places, the square feet are asked for instead (M-02 measurements wording, DD-73) [H].
  const dims = new RegExp(`\\s${FILLER}((?:${DIGITS}|${WORD})\\s*(?:by|x|×)\\s*(?:${DIGITS}|${WORD})(?:\\s*(?:feet|foot|ft\\.?))?)(?=[\\s,.;]|$)`, 'i').exec(rest)
  if (dims) {
    quantityFound = true
    unit = 'sq ft'
    const worked = areaOf(dims[1].trim())
    if (worked) {
      quantity = worked.quantity
      check = { heard: dims[1].trim().slice(0, 200), word: 'measurement', area: worked.area }
    } else {
      quantity = null
      quantityNote = `Heard “${dims[1].trim()}”. Keel couldn’t work out the area exactly. Say or type the square feet.`
    }
    rest = rest.replace(dims[0], ' ')
  }

  const withUnit = dims ? null : new RegExp(`\\s${FILLER}(${QTY})\\s+(${UNIT})(?:\\s+of)?(?=[\\s,.;]|$)`, 'i').exec(rest)
  if (withUnit) {
    quantityFound = true
    quantity = isVague(withUnit[1]) ? null : numberValue(withUnit[1])
    unit = unitOf(withUnit[2])
    check = approxCheck(withUnit[0], quantity)
    rest = rest.replace(withUnit[0], ' ')
  } else if (!dims) {
    // A counted thing ("3 outlets", "a few holes"); never "a"/"an" alone, which is just grammar.
    const counted = new RegExp(`\\s${FILLER}(${VAGUE}|(?:${DIGITS}|${WORD})(?:\\s+and\\s+a\\s+half)?)\\s+([a-z][a-z'-]*)`, 'i').exec(rest)
    if (counted && !NOT_ITEMS.has(counted[2].toLowerCase())) {
      quantityFound = true
      quantity = isVague(counted[1]) ? null : numberValue(counted[1])
      check = approxCheck(counted[0], quantity)
      if (ROOM_NAME.test(rest.slice(counted.index + counted[0].length - counted[2].length))) unit = 'room'
      rest = rest.replace(new RegExp(`\\s${FILLER}${counted[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+`, 'i'), ' ')
    }
  }

  const price = findPrice(rest)
  if (!quantityFound && !price) return null
  if (price) rest = rest.replace(price.text, ' ')

  let rate: number | null = null
  let priceNote: string | undefined
  if (price) {
    if (price.perUnit) rate = price.cents
    else if (!quantityFound) { quantity = 1000; rate = price.cents; if (ROOM_ANYWHERE.test(rest)) unit = 'room' }
    else if (quantity === 1000) rate = price.cents
    else priceNote = `Heard “${price.text.trim()}” for the whole line, so the rate per ${unit === 'each' ? 'item' : unit} is left for you to set.`
  }

  const description = tidy(rest) || (unit === 'hour' || unit === 'day' ? 'Labor' : 'Item')
  return {
    key: newLineKey(), description: description.slice(0, 200), quantity, unit, rate, taxable: true,
    ...(rate !== null ? { source: 'said' as const } : {}), ...(check ? { check } : {}), heard,
    ...(priceNote || quantityNote ? { priceNote: [quantityNote, priceNote].filter(Boolean).join(' ') } : {}),
  }
}

function taxFrom(text: string): { tax: TaxChoice; phrase: RegExp | null } {
  const none = /\b(?:no\s+tax|tax[-\s]free|without\s+tax|don'?t\s+charge\s+tax|not\s+taxable)\b/i
  if (none.test(text)) return { tax: { kind: 'none' }, phrase: none }
  const rate = /(\d+(?:\.\d{1,3})?)\s*(?:%|percent)\s*(?:sales\s+)?tax|tax\s+(?:at|of|is)?\s*(\d+(?:\.\d{1,3})?)\s*(?:%|percent)/i
  const match = rate.exec(text)
  if (match) {
    const value = numberValue(match[1] ?? match[2])
    if (value !== null && value <= 100_000) return { tax: { kind: 'rate', label: 'Sales tax', rate: value }, phrase: rate }
  }
  return { tax: { kind: 'unset' }, phrase: null }
}

const NOT_NAMES = new Set(['I', 'It', 'That', 'This', 'There', 'Keel', 'Monday', 'Tuesday', 'Wednesday', 'Thursday',
  'Friday', 'Saturday', 'Sunday', 'Today', 'Tomorrow', 'Paint', 'Replace', 'Install', 'Fix', 'Patch', 'Build', 'Quote'])

function customerFrom(text: string): string | null {
  const patterns = [
    /\bcustomer(?:'s| is)?\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/,
    /\b(?:for|at)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)(?![a-z'])/,
    /\b(?:the\s+)?([A-Z][a-z]+?)s?'s?\s/,
  ]
  for (const pattern of patterns) {
    const match = pattern.exec(text)
    const name = match?.[1]?.trim()
    if (name && !NOT_NAMES.has(name.split(' ')[0])) return name
  }
  return null
}

/** A list title fits in two lines on a phone (PM, 2026-12-18: talk titles were "very long"). */
export const TITLE_MAX = 48

// What people say before the job itself: "OK so I need to create an estimate for…", "this one's for…" [H].
const PREAMBLE = new RegExp(String.raw`^(?:(?:ok(?:ay)?|so|um+|uh+|hi|hey|alright|right|well)\b[\s,]*)*` +
  String.raw`(?:(?:this\s+(?:is|one'?s|one\s+is)|it'?s|here'?s)\s+)?(?:(?:(?:i\s+|we\s+)?(?:need|want|have|got|'d\s+like)\s+to|i'?m\s+(?:going|gonna)\s+to|i'?m\s+gonna|let'?s|please|can\s+you|we\s+need\s+to)\s+)?` +
  String.raw`(?:(?:create|make|do|write|start|put\s+together|draft|send|get)\s+)?(?:(?:an?|the|new|quick)\s+)*` +
  String.raw`(?:estimate|quote|bid|job|invoice)?(?:\s+(?:for|to))?\b[\s,:-]*`, 'i')
// Dictation often leaves out full stops but capitalises the next sentence: "…in the hallway Put the…" [H].
const NEW_SENTENCE = /\s+(?=(?:Put|Paint|Patch|Replace|Install|Fix|Add|Remove|Repair|Clean|Haul|Then|Also|And|Plus|Do|Build|Hang|Sand|Prime|Change|Swap|Move|Take)\b)/

/** Cuts at a whole word, never ending on a small word like "the" or "and". */
export function shortTitle(text: string, max = TITLE_MAX): string {
  let out = text.trim().split(NEW_SENTENCE)[0]!.trim()
  if (out.length > max) {
    // Prefer ending at a clause: "Replace the kitchen faucet and fix the leaking…" → "Replace the kitchen faucet".
    const clause = out.slice(0, max + 1).match(/^(.{12,}?)(?:,|\s+(?:and|then|plus|but|so))\s/i)
    if (clause) return clause[1]!.replace(/[\s,;:-]+$/, '')
    out = out.slice(0, max + 1).replace(/\s+\S*$/, '')
    while (/\s(?:a|an|the|and|or|of|for|to|in|on|at|with|put|some)$/i.test(out)) out = out.replace(/\s+\S+$/, '')
  }
  return out.replace(/[\s,;:-]+$/, '')
}

/** Takes the preamble and "for {customer}" out of a description and joins its sentences: "Patch a few holes, put the new trim up". */
export function cleanDescription(text: string, customer: string | null): string {
  const name = customer ? new RegExp(String.raw`\b(?:for|at)\s+(?:the\s+)?${customer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:'s|s'|s)?\b`, 'i') : null
  const parts = text.split(NEW_SENTENCE)
    .map((w) => tidy(w.replace(PREAMBLE, '')))
    .map((w) => (name ? tidy(w.replace(name, ' ')) : w))
    .filter((w) => /[a-z]{3}/i.test(w) && (!customer || w.toLowerCase() !== customer.toLowerCase()))
  return parts.map((w, i) => (i ? w.charAt(0).toLowerCase() + w.slice(1) : w)).join(', ')
}

/**
 * The job title from the words that weren't lines (R-10): preamble and the customer's name taken out (the customer has
 * its own field), the first sentence only, whole clauses while they fit, then cut at a word. Empty if nothing is left.
 */
export function jobTitle(words: string[], customer: string | null): string {
  const name = customer ? new RegExp(String.raw`\b(?:for|at)\s+(?:the\s+)?${customer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:'s|s'|s)?\b`, 'i') : null
  const parts = words
    .flatMap((w) => w.split(NEW_SENTENCE))
    .map((w) => tidy(w.replace(PREAMBLE, '')))
    .map((w) => (name ? tidy(w.replace(name, ' ')) : w))
    .filter((w) => /[a-z]{3}/i.test(w) && (!customer || w.toLowerCase() !== customer.toLowerCase()))
  if (!parts.length) return ''
  let title = parts[0]!
  for (const next of parts.slice(1)) {
    if (`${title}, ${next}`.length > TITLE_MAX) break
    title = `${title}, ${next.charAt(0).toLowerCase()}${next.slice(1)}`
  }
  return shortTitle(title)
}

/** Splits on commas, full stops and "plus", and on "and" only when a quantity follows it. */
function fragments(text: string): string[] {
  return text
    .split(/(?<!\d)[,;.]+|[,;.]+(?!\d)|\s+plus\s+|\s+and\s+then\s+/i)
    .flatMap((part) => part.split(new RegExp(`\\s+and\\s+(?!a\\s+half)(?=${FILLER}(?:${QTY}|\\$)\\s)`, 'i')))
    .flatMap(splitBetweenLines)
    .map((part) => part.trim())
    .filter(Boolean)
}

/** "3 outlets at $45 each and haul away the panel for $150": split on "and" when both sides are lines on their own. */
function splitBetweenLines(part: string): string[] {
  const pieces = part.split(/\s+and\s+/i)
  for (let i = 1; i < pieces.length; i++) {
    const left = pieces.slice(0, i).join(' and ')
    const right = pieces.slice(i).join(' and ')
    if (lineFrom(left) && lineFrom(right)) return [left, ...splitBetweenLines(right)]
  }
  return [part]
}

export function draftFromDescription(transcript: string): DraftProposal {
  // iOS types curly quotes (smart punctuation); match on straight ones.
  const text = transcript.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim()
  const { tax, phrase } = taxFrom(text)
  const lines: ProposedLine[] = []
  const words: string[] = []
  for (const part of fragments(text)) {
    if (phrase && phrase.test(part)) {
      const leftover = part.replace(phrase, ' ').trim()
      if (leftover) words.push(leftover)
      continue
    }
    const line = lineFrom(part)
    if (line) lines.push(line)
    else words.push(part)
  }
  const customer = customerFrom(text)
  // A line said in one breath with the preamble ("I need to create an estimate for Amy Rose Patch a few holes… 6 hours")
  // keeps only the work in its description (PM, 2026-12-18).
  for (const line of lines) line.description = cleanDescription(line.description, customer) || line.description
  const title = jobTitle(words, customer) || shortTitle(lines[0]?.description ?? '') || (customer ? `Job for ${customer}` : '')
  if (lines.length === 0 && text) {
    // Nothing countable was said: one line for the whole job, quantity to be asked, unpriced.
    lines.push({ key: newLineKey(), description: tidy(text).slice(0, 200), quantity: null, unit: 'each', rate: null, taxable: true, heard: text })
  }
  return { transcript: text, title, customer, lines, tax }
}

/** What Keel still needs to ask, in the order M-02 asks it: customer, then quantities, then tax. */
export type Question =
  | { kind: 'customer'; heard: string | null }
  | { kind: 'quantity'; lineKey: string; heard: string; description: string; unit: Unit }
  | { kind: 'tax' }

export function questionsFor(proposal: DraftProposal): Question[] {
  const list: Question[] = [{ kind: 'customer', heard: proposal.customer }]
  for (const line of proposal.lines) {
    if (line.quantity === null) list.push({ kind: 'quantity', lineKey: line.key, heard: line.heard, description: line.description, unit: line.unit })
  }
  if (proposal.tax.kind === 'unset') list.push({ kind: 'tax' })
  return list
}
