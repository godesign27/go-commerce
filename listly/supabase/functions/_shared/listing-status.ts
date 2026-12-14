// Where an item stands on one marketplace (docs/compliance/MARKETPLACE_INTEGRATION_ARCHITECTURE.md, "Statuses").
// Self-contained: no imports. Listly never says a listing is live unless the seller said so or an authorized
// API confirmed it, and it keeps the two apart.

export type ChannelStatus =
  | 'draft' // not drafted yet (trial lock, or still answering facts)
  | 'ready' // drafted, nothing done on this marketplace yet
  | 'awaiting_confirmation' // the seller copied it or opened the marketplace, but hasn't said it's up
  | 'seller_confirmed' // the seller said it's published; Listly hasn't checked
  | 'api_verified' // an authorized API published it and returned a listing id
  | 'sold' // sold on this marketplace
  | 'removal_required' // sold elsewhere, still live here as far as Listly knows
  | 'removed' // the seller confirmed it's down

export type ChannelInput = {
  market: string
  drafted: boolean
  /** The seller copied a field or opened the marketplace for this item. */
  touched: boolean
  /** The seller marked it listed here. */
  sellerConfirmed: boolean
  /** A listing id came back from an authorized API for this marketplace (server-written). */
  apiListingId?: string | null
  sale?: { on: string } | null
  /** Marketplaces the seller confirmed they removed it from after a sale. */
  removed: string[]
}

export function channelStatus(c: ChannelInput): ChannelStatus {
  const live = !!c.apiListingId || c.sellerConfirmed
  if (c.sale) {
    if (c.sale.on === c.market) return 'sold'
    if (c.removed.includes(c.market)) return 'removed'
    return live ? 'removal_required' : c.drafted ? 'ready' : 'draft'
  }
  if (c.apiListingId) return 'api_verified'
  if (c.sellerConfirmed) return 'seller_confirmed'
  if (!c.drafted) return 'draft'
  return c.touched ? 'awaiting_confirmation' : 'ready'
}

/** Plain words for each status. A seller-confirmed listing never reads as checked by Listly. */
export const STATUS_LABEL: Record<ChannelStatus, string> = {
  draft: 'Not drafted yet',
  ready: 'Ready to post',
  awaiting_confirmation: 'Posted it? Mark it listed',
  seller_confirmed: 'Listed (you confirmed)',
  api_verified: 'Live (confirmed by the marketplace)',
  sold: 'Sold here',
  removal_required: 'Still listed here: remove it',
  removed: 'Removed (you confirmed)',
}

/** Live as far as Listly knows. Used by the sold-everywhere checklist. */
export const isLive = (s: ChannelStatus) => s === 'seller_confirmed' || s === 'api_verified' || s === 'removal_required'
