// Saved rates, the service catalog (PRD R-7, R-12; D-82, D-87; copy ux-copy M-04 `noRates`). Pure: no I/O.
// PM, 2026-12-14: "do all 3 items". The catalog is the only source of prices for drafts (R-12): a drafted line with no
// price said is priced from a saved rate only when its unit is the same (nothing is converted) and exactly one saved
// rate matches its words. Editing a rate never changes lines already on an estimate or invoice (they hold a copy).
import { UNITS, type EstimateLine, type Unit } from './estimate.ts'
import { cents as parseMoney } from './money.ts'

export const RATE_TYPES = ['Labour', 'Material'] as const
/** What the type is called on screen: US spelling (Q-186; PM, 2026-12-14). The stored value stays 'Labour'. */
export const rateTypeLabel = (type: (typeof RATE_TYPES)[number]): string => (type === 'Labour' ? 'Labor' : type)
export type RateType = typeof RATE_TYPES[number]
export const MAX_RATE_NAME = 80
/** The largest rate, in cents ($99,999.99), the same cap as a line's rate. */
export const MAX_SAVED_RATE = 9_999_999
/** Markup as a whole percent, 0 to 1000 [H]. Markup = profit ÷ cost, never margin (R-13). */
export const MAX_MARKUP = 1000

export type SavedRate = {
  id: number
  name: string
  type: RateType
  /** Per one of this unit (D-82): one hour, one sq ft, one room. */
  unit: Unit
  /** What's charged, in cents. */
  rate: number
  /** Optional: what it costs you, in cents, and the markup you add, in whole percent (R-7). Shown, not applied [H]. */
  materialCost: number | null
  markup: number | null
  taxable: boolean
  updatedAt: number
  archivedAt: number | null
}

export type RateInput = { name: string; type: RateType; unit: Unit; rate: string; materialCost: string; markup: string; taxable: boolean }
export type RateValues = Pick<SavedRate, 'name' | 'type' | 'unit' | 'rate' | 'materialCost' | 'markup' | 'taxable'>

export type RateProblems = Partial<Record<'name' | 'rate' | 'materialCost' | 'markup', string>>

/** The checks on save, and the values to store when there are none [H — copy]. */
export function checkRate(input: RateInput): { problems: RateProblems; values: RateValues | null } {
  const problems: RateProblems = {}
  const name = input.name.trim().slice(0, MAX_RATE_NAME)
  if (!name) problems.name = 'Name it the way you’d say it, like “Interior painting”.'
  const rate = parseMoney(input.rate)
  if (rate === null || rate <= 0 || rate > MAX_SAVED_RATE) problems.rate = 'Enter the rate, like 55 or 2.40.'
  let materialCost: number | null = null
  if (input.materialCost.trim()) {
    materialCost = parseMoney(input.materialCost)
    if (materialCost === null || materialCost < 0 || materialCost > MAX_SAVED_RATE) problems.materialCost = 'Enter what it costs you, like 18.50, or leave it empty.'
  }
  let markup: number | null = null
  if (input.markup.trim()) {
    const n = Number(input.markup.trim().replace(/%$/, ''))
    if (!Number.isInteger(n) || n < 0 || n > MAX_MARKUP) problems.markup = 'Enter a whole percent, like 20, or leave it empty.'
    else markup = n
  }
  if (!UNITS.includes(input.unit)) problems.rate = 'Choose a unit.'
  if (Object.keys(problems).length) return { problems, values: null }
  return { problems, values: { name, type: input.type, unit: input.unit, rate: rate!, materialCost, markup, taxable: input.taxable } }
}

/** The words of a name, for matching: lower case, letters and digits, a plural "s" dropped. */
export function words(text: string): string[] {
  return text.toLocaleLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (/(?:ch|sh|x|z|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
    .map((w) => SAME[w] ?? w)
}
const STOP = new Set(['and', 'the', 'of', 'for', 'to', 'in', 'on', 'with', 'a', 'an'])
/** UK and US spellings match each other ("Labour" finds "labor"; iOS autocorrect picks one) [H — list]. */
const SAME: Record<string, string> = { labour: 'labor', colour: 'color', metre: 'meter', centre: 'center', mould: 'mold', grey: 'gray', storey: 'story' }

/** A saved rate matches a line when every word of its name is in the line's description [H]. */
export function matches(rate: Pick<SavedRate, 'name'>, description: string): boolean {
  const need = words(rate.name)
  if (need.length === 0) return false
  const have = new Set(words(description))
  return need.every((w) => have.has(w))
}

/**
 * The saved rate for a line: same unit, not archived, its name's words all in the description. When more than one
 * matches, the one with the most words wins; a tie leaves the line unpriced (never a guess) [H].
 */
export function rateFor(line: Pick<EstimateLine, 'description' | 'unit'>, rates: readonly SavedRate[]): SavedRate | null {
  const found = rates.filter((r) => r.archivedAt === null && r.unit === line.unit && matches(r, line.description))
  if (found.length === 0) return null
  const best = Math.max(...found.map((r) => words(r.name).length))
  const top = found.filter((r) => words(r.name).length === best)
  return top.length === 1 ? top[0] : null
}

/**
 * Price a draft's unpriced lines from saved rates (R-12). A line with a price said, or a price note waiting on the
 * operator, is left alone. Returns the lines and how many were priced.
 */
export function priceFromRates<L extends EstimateLine & { priceNote?: string }>(lines: readonly L[], rates: readonly SavedRate[]):
  { lines: L[]; priced: number } {
  let priced = 0
  const out = lines.map((line) => {
    if (line.rate !== null || line.priceNote) return line
    const saved = rateFor(line, rates)
    if (!saved) return line
    priced++
    return { ...line, rate: saved.rate, taxable: saved.taxable, source: 'saved' as const }
  })
  return { lines: out, priced }
}

/** A line made from a saved rate (the editor's Add from saved rates): quantity 1, to be set by the operator. */
export function lineFromRate(rate: SavedRate, key: string): EstimateLine {
  return { key, description: rate.name, quantity: 1000, unit: rate.unit, rate: rate.rate, taxable: rate.taxable, source: 'saved' }
}

/** Active rates, A to Z. */
export function sortRates(rates: readonly SavedRate[]): SavedRate[] {
  return [...rates].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }) || a.id - b.id)
}
