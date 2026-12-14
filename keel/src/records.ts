// Reading saved lines and tax back, checked on every read (shared by drafts and issued estimates). Pure: no I/O.
import { MAX_QUANTITY, MAX_RATE, MAX_TAX_RATE, UNITS, newLineKey, type EstimateLine, type TaxChoice } from './estimate.ts'

export const isInt = (value: unknown, max: number): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= max

function readCheck(value: unknown): EstimateLine['check'] | null {
  if (!value || typeof value !== 'object') return null
  const { heard, word, area } = value as Record<string, unknown>
  if (typeof heard !== 'string' || heard.length > 200 || typeof word !== 'string' || word.length > 20) return null
  if (area !== undefined && (typeof area !== 'string' || area.length > 40)) return null
  return typeof area === 'string' ? { heard, word, area } : { heard, word }
}

export function readLine(value: unknown): EstimateLine | null {
  if (!value || typeof value !== 'object') return null
  const line = value as Record<string, unknown>
  if (typeof line.description !== 'string' || line.description.length > 200) return null
  if (line.quantity !== null && !isInt(line.quantity, MAX_QUANTITY)) return null
  if (line.rate !== null && !isInt(line.rate, MAX_RATE)) return null
  if (!UNITS.includes(line.unit as never) || typeof line.taxable !== 'boolean') return null
  return {
    key: newLineKey(), description: line.description, quantity: line.quantity as number | null,
    unit: line.unit as EstimateLine['unit'], rate: line.rate as number | null, taxable: line.taxable,
    // A source label only stays while the rate it describes is still there.
    ...((line.source === 'said' || line.source === 'saved') && line.rate !== null ? { source: line.source } : {}),
    ...(readCheck(line.check) && line.quantity !== null ? { check: readCheck(line.check)! } : {}),
    ...(line.extra === true ? { extra: true as const } : {}),
  }
}

export function readTax(json: string | null): TaxChoice {
  if (!json) return { kind: 'unset' }
  try {
    const tax = JSON.parse(json) as Record<string, unknown>
    if (tax.kind === 'none') return { kind: 'none' }
    if (tax.kind === 'rate' && typeof tax.label === 'string' && isInt(tax.rate, MAX_TAX_RATE)) {
      return { kind: 'rate', label: tax.label.slice(0, 60), rate: tax.rate }
    }
  } catch { /* an unreadable tax choice opens as not set, which blocks issue */ }
  return { kind: 'unset' }
}

