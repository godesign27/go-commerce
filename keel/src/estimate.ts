// Deterministic estimate math (R-13, D-29). Pure functions, no I/O.
// Money is whole cents. Quantity is stored in thousandths (1.5 → 1500).
// A tax rate is stored in thousandths of a percent (7.25% → 7250).
// Each line is rounded to the cent, half up; tax is computed once on the
// taxable subtotal and rounded once. BigInt keeps the products exact.

// 'room' added by D-82 (PRD v9.2). Whether a room needs a size qualifier is open (OQ-51 (1)) [TBD — PM].
export const UNITS = ['each', 'hour', 'day', 'sq ft', 'linear ft', 'room', 'gallon'] as const
export type Unit = typeof UNITS[number]

export type EstimateLine = {
  key: string
  description: string
  quantity: number | null // thousandths; null = quantity missing
  unit: Unit
  rate: number | null // cents; null = not priced (M-04)
  taxable: boolean
  /** Where the rate came from on an assisted draft (R-12). Absent when the operator set it in the editor. */
  source?: 'said' | 'saved'
  /**
   * A quantity said as approximate ("about 400 square feet"): kept as said and marked Check this until the
   * operator taps Looks right or fixes the line. Blocks issue (D-17, D-82, M-31, design DD-74) [H].
   */
  check?: { heard: string; word: string; area?: string }
  /** Added on an invoice draft, beyond the accepted estimate: "additional work" (R-23). Never set on an estimate. */
  extra?: true
}

export type TaxChoice =
  | { kind: 'unset' } // blocks issue (M-05, G-03)
  | { kind: 'none' } // the operator's explicit "no tax" (R-8)
  | { kind: 'rate'; label: string; rate: number } // thousandths of a percent

export type Totals = {
  subtotal: number
  taxable: number
  tax: number
  total: number
  unpriced: number
  priced: number
}

export const MAX_QUANTITY = 99_999_999 // 99,999.999
export const MAX_RATE = 999_999_999 // $9,999,999.99
export const MAX_TAX_RATE = 100_000 // 100%
export const MAX_TOTAL = 999_999_999

function halfUp(numerator: bigint, denominator: bigint): bigint {
  // Every value here is non-negative, so half up is floor((2n + d) / 2d).
  return (numerator * 2n + denominator) / (denominator * 2n)
}

export function lineAmount(line: Pick<EstimateLine, 'quantity' | 'rate'>): number | null {
  if (line.quantity === null || line.rate === null) return null
  return Number(halfUp(BigInt(line.quantity) * BigInt(line.rate), 1000n))
}

export function taxOn(taxable: number, tax: TaxChoice): number {
  if (tax.kind !== 'rate') return 0
  return Number(halfUp(BigInt(taxable) * BigInt(tax.rate), 100_000n))
}

export function totals(lines: EstimateLine[], tax: TaxChoice): Totals {
  let subtotal = 0
  let taxable = 0
  let unpriced = 0
  for (const line of lines) {
    const amount = lineAmount(line)
    if (amount === null) { unpriced += 1; continue }
    subtotal += amount
    if (line.taxable) taxable += amount
  }
  const taxAmount = taxOn(taxable, tax)
  return { subtotal, taxable, tax: taxAmount, total: subtotal + taxAmount, unpriced, priced: lines.length - unpriced }
}

function fixed(value: string, places: number, max: number): number | null {
  const text = value.trim().replace(/,/g, '')
  if (!new RegExp(`^\\d{1,9}(\\.\\d{0,${places}})?$`).test(text)) return null
  const [whole, fraction = ''] = text.split('.')
  const parsed = Number(whole) * 10 ** places + Number(fraction.padEnd(places, '0') || '0')
  return Number.isSafeInteger(parsed) && parsed <= max ? parsed : null
}

/** "1.5" → 1500 thousandths. Up to three decimal places. */
export const parseQuantity = (value: string) => fixed(value, 3, MAX_QUANTITY)
/** "7.25" → 7250 thousandths of a percent. Up to three decimal places, at most 100. */
export const parseTaxRate = (value: string) => fixed(value, 3, MAX_TAX_RATE)
/** "12.5" → 1250 cents. Up to two decimal places. */
export const parseRate = (value: string) => fixed(value, 2, MAX_RATE)

function trimZeros(value: number, places: number): string {
  return (value / 10 ** places).toFixed(places).replace(/\.?0+$/, '')
}

export const quantityText = (quantity: number) => trimZeros(quantity, 3)
export const taxRateText = (rate: number) => `${trimZeros(rate, 3)}%`
export const rateInput = (rate: number | null) => rate === null ? '' : (rate / 100).toFixed(2)

const PLURAL_S = new Set<Unit>(['hour', 'day', 'room', 'gallon'])

export function unitText(quantity: number, unit: Unit): string {
  if (unit === 'each') return quantityText(quantity)
  const plural = quantity !== 1000 && PLURAL_S.has(unit)
  return `${quantityText(quantity)} ${unit}${plural ? 's' : ''}`
}

/** The unit as written for "how many?" questions: "hours", "sq ft", "rooms". */
export const unitPlural = (unit: Unit) => PLURAL_S.has(unit) ? `${unit}s` : unit

const SPOKEN: Partial<Record<Unit, [string, string]>> = { 'sq ft': ['square foot', 'square feet'], 'linear ft': ['linear foot', 'linear feet'] }

/** The unit spoken in full for VoiceOver (D-82): "square feet", not "sq ft". */
export function unitSpokenName(unit: Unit, plural = true): string {
  const words = SPOKEN[unit]
  if (words) return words[plural ? 1 : 0]
  return plural ? unitPlural(unit) : unit
}

/** A quantity and unit as VoiceOver should read it: "412.5 square feet". */
export function unitSpoken(quantity: number, unit: Unit): string {
  if (unit === 'each') return quantityText(quantity)
  return `${quantityText(quantity)} ${unitSpokenName(unit, quantity !== 1000)}`
}

/**
 * Issue blockers, in the order the review screen lists them (G-03).
 * An unpriced line doesn't block (DD-54, a change to G-03 and R-12 pending in the PRD, Q-77): it goes out as
 * "Price to follow", left out of the total, and is never given a guessed price.
 */
export type Blocker = { key: 'empty' | 'quantity' | 'check' | 'tax'; title: string; detail: string; message: string }

export function blockers(lines: EstimateLine[], tax: TaxChoice): Blocker[] {
  const list: Blocker[] = []
  if (lines.length === 0) list.push({ key: 'empty', title: 'No lines yet', detail: 'Add at least one line.', message: 'M-04' })
  const noQuantity = lines.filter((line) => line.quantity === null)
  if (noQuantity.length) {
    list.push({
      key: 'quantity',
      title: `${noQuantity.length} ${noQuantity.length === 1 ? 'line needs' : 'lines need'} a quantity`,
      detail: `${names(noQuantity)}. A quantity is needed before a line can be priced.`,
      message: 'M-04',
    })
  }
  const toCheck = lines.filter((line) => line.check && line.quantity !== null)
  if (toCheck.length) {
    list.push({
      key: 'check',
      title: `${toCheck.length} ${toCheck.length === 1 ? 'line' : 'lines'} to check`,
      detail: toCheck.length === 1 ? checkText(toCheck[0], 'block') : `${names(toCheck)}. Tap Looks right on each, or fix the line.`,
      message: 'M-31',
    })
  }
  if (tax.kind === 'unset') {
    list.push({ key: 'tax', title: "Tax isn't set", detail: 'Keel doesn’t check tax rules. Choose a rate or “no tax”.', message: 'M-05' })
  }
  return list
}

/** M-31's approximation wording (ux-copy §2b) [H]: on the line, or at G-03 before issuing. */
export function checkText(line: EstimateLine, where: 'line' | 'block'): string {
  if (!line.check || line.quantity === null) return ''
  // Worked out from a measurement (PM, 2026-12-11): say the sum, and ask whether that's the area to price [H — copy].
  if (line.check.area) {
    const worked = `Heard “${line.check.heard}”, worked out as ${unitSpoken(line.quantity, line.unit)} (${line.check.area}).`
    return where === 'line' ? `${worked} Check it’s the area you want to price.` : `${worked} Tap Looks right, or fix the line.`
  }
  const heard = `Heard “${line.check.heard}”, set as ${unitSpoken(line.quantity, line.unit)}.`
  return where === 'line' ? `${heard} Check the number: it was said as “${line.check.word}”.` : `${heard} Tap Looks right, or fix the line.`
}

function names(lines: EstimateLine[]): string {
  return lines.map((line) => line.description.trim() || 'Untitled line').join(', ')
}

let counter = 0
export function newLineKey(): string {
  counter += 1
  return `l${Date.now().toString(36)}${counter}`
}

export function blankLine(): EstimateLine {
  return { key: newLineKey(), description: '', quantity: 1000, unit: 'each', rate: null, taxable: true }
}

/** The customer-facing note under the total when some lines have no price yet. Wording [H] until ux-copy covers it. */
export function toFollowNote(unpriced: number): string {
  return `Doesn’t include ${unpriced === 1 ? '1 item' : `${unpriced} items`} with a price to follow.`
}
