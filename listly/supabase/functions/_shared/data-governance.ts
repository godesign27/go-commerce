// Data-origin classification and the AI eligibility gate (docs/compliance/MARKETPLACE_DATA_GOVERNANCE.md).
// Self-contained: no imports. Every value passed to an AI provider or a shared GO Commerce agent goes through
// `eligible()` first. Marketplace-derived data, buyer data and credentials are refused by default.

export type DataOrigin =
  | 'SELLER_PROVIDED' // what the seller typed or said: facts, price, cost, bin
  | 'SELLER_PHOTO' // photos the seller took or picked
  | 'AI_GENERATED' // drafts written by Listly's AI from the seller's facts
  | 'MARKETPLACE_LISTING' // listing ids, URLs, categories, policies returned by a marketplace API
  | 'MARKETPLACE_ORDER' // order and sale data from a marketplace API (not collected in MVP 1)
  | 'BUYER_PERSONAL' // buyer names, emails, phones, addresses (never stored in MVP 1)
  | 'CREDENTIAL' // OAuth tokens, keys, sessions
  | 'RESTRICTED_API' // anything an API licence restricts further

export type Purpose =
  | 'draft_listing' // the AI drafts copy from the seller's own facts and photos
  | 'group_photos'
  | 'extract_facts' // turning the seller's spoken answers into fields
  | 'shared_memory' // GO Commerce shared intelligence and agent memory
  | 'model_training'
  | 'pricing_intelligence'
  | 'cross_app_sharing' // another GO Commerce app
  | 'analytics'

export type Tagged<T = unknown> = {
  origin: DataOrigin
  /** Who the data belongs to. */
  owner: string
  /** Marketplace it came from, for marketplace-derived data. */
  source?: string
  collectedAt?: string
  value: T
}

/** Which purposes each origin may serve. Anything not listed is refused. */
const ALLOWED: Record<DataOrigin, Purpose[]> = {
  SELLER_PROVIDED: ['draft_listing', 'extract_facts', 'analytics'], // analytics: counts and events, not free text
  SELLER_PHOTO: ['draft_listing', 'group_photos'],
  AI_GENERATED: ['draft_listing', 'analytics'],
  MARKETPLACE_LISTING: [], // stays in Listly, for the seller's own records
  MARKETPLACE_ORDER: [],
  BUYER_PERSONAL: [],
  CREDENTIAL: [],
  RESTRICTED_API: [],
}

/** Never allowed for any origin in MVP 1, whatever the table says. Needs a founder and counsel decision first. */
const NEVER: Purpose[] = ['model_training', 'shared_memory', 'pricing_intelligence', 'cross_app_sharing']

export function eligible(d: Pick<Tagged, 'origin'>, purpose: Purpose): boolean {
  if (NEVER.includes(purpose)) return false
  return ALLOWED[d.origin].includes(purpose)
}

/** Keeps only what may be sent for the purpose. The refused origins are returned so the caller can log them. */
export function gate<T>(items: Tagged<T>[], purpose: Purpose): { sent: Tagged<T>[]; refused: DataOrigin[] } {
  const sent: Tagged<T>[] = []
  const refused: DataOrigin[] = []
  for (const i of items) {
    if (eligible(i, purpose)) sent.push(i)
    else refused.push(i.origin)
  }
  return { sent, refused }
}

/** Removes things that look like secrets before text is logged (tokens, bearer headers, keys). */
export function redact(text: string): string {
  return text
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [redacted]')
    .replace(/\b(v\^1\.1#[^\s"']+)/g, '[redacted-ebay-token]')
    .replace(/("?(access_token|refresh_token|client_secret|token|apikey|api_key)"?\s*[:=]\s*"?)[^"',\s}]+/gi, '$1[redacted]')
}
