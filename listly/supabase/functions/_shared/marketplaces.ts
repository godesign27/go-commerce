// Marketplace integration registry (docs/compliance/MARKETPLACE_INTEGRATION_ARCHITECTURE.md).
// One source of truth for how Listly works with each marketplace, read by the app and by the Edge Functions.
// Self-contained on purpose: no imports, so it runs in the app (Metro), in Deno (Edge Functions) and in Node (tests).
//
// The app uses it to decide what to show. The server uses it to decide what to allow: an Edge Function must
// call `allowed()` before acting on a marketplace, so a changed app can't switch on an integration.
// Production availability is fixed in code at build and deploy time. There's no remote switch, on purpose:
// an unapproved integration can't be turned on after App Store review.

export type MarketId = 'ebay' | 'poshmark' | 'mercari' | 'depop' | 'facebook'

/** How Listly gets a listing onto the marketplace. */
export type IntegrationMethod = 'OFFICIAL_API' | 'MANUAL_ASSIST' | 'AUTHORIZED_EXTENSION'

/**
 * Whether Listly may use the method in production.
 * VERIFIED: checked against the marketplace's own terms or approval. UNCONFIRMED: believed fine, not yet checked.
 * REQUIRES_MARKETPLACE_APPROVAL: waiting on the marketplace. NOT_AUTHORIZED: don't use in production.
 */
export type AuthorizationStatus = 'VERIFIED' | 'UNCONFIRMED' | 'REQUIRES_MARKETPLACE_APPROVAL' | 'NOT_AUTHORIZED'

export type Capability = 'createListing' | 'publishListing' | 'syncOrders' | 'syncInventory' | 'delist'

export type Integration = {
  method: IntegrationMethod
  authorization: AuthorizationStatus
  /** What this integration does. Manual assist does none of these on the marketplace: the seller does. */
  capabilities: Record<Capability, boolean>
  /** OAuth scopes this integration asks for (official APIs only). */
  scopes: string[]
  /** Usable in a production build or deployment. Development builds can use more (see `allowed`). */
  production: boolean
  /** Why it is, or isn't, available. */
  note: string
}

export type Marketplace = {
  id: MarketId
  name: string
  short: string
  sellUrl: string
  policyUrl: string
  /** When the policy notes in docs/compliance were last checked. null = not yet. */
  policyReviewed: string | null
  /** The disclosure version a seller must have acknowledged before Listly acts on this marketplace for them. */
  disclosureVersion: number
  /** The integrations, best first. The first one that's `allowed` is the one used. */
  integrations: Integration[]
}

const NONE: Record<Capability, boolean> = { createListing: false, publishListing: false, syncOrders: false, syncInventory: false, delist: false }

const manual = (note: string): Integration => ({
  method: 'MANUAL_ASSIST',
  authorization: 'VERIFIED', // the seller types or pastes into the marketplace's own app or site themselves
  capabilities: NONE,
  scopes: [],
  production: true,
  note,
})

const extension: Integration = {
  method: 'AUTHORIZED_EXTENSION',
  authorization: 'NOT_AUTHORIZED', // FOR_COUNSEL, REQUIRES_MARKETPLACE_APPROVAL: docs/compliance/LEGAL_COUNSEL_REVIEW.md
  capabilities: { ...NONE, createListing: true }, // fills the form; never publishes (the seller taps Post)
  scopes: [],
  production: false,
  note: 'Development builds only, until the marketplace authorizes form-filling tools.',
}

/** eBay scopes in use. sell.fulfillment is left out until order sync ships (then sell.fulfillment.readonly). */
export const EBAY_SCOPES = [
  'https://api.ebay.com/oauth/api_scope', // [UNCONFIRMED] whether a user consent needs the base scope
  'https://api.ebay.com/oauth/api_scope/sell.inventory', // create and publish listings
  'https://api.ebay.com/oauth/api_scope/sell.account', // read business policies; opt in to policy management [UNCONFIRMED: .readonly can't opt in]
  'https://api.ebay.com/oauth/api_scope/commerce.identity.readonly', // the eBay user id, to honour account-deletion notices (founder-approved, PRD D-15)
]

export const MARKETPLACES: Marketplace[] = [
  {
    id: 'ebay',
    name: 'eBay',
    short: 'eBay',
    sellUrl: 'https://www.ebay.com/sl/sell',
    policyUrl: 'https://developer.ebay.com/join/api-license-agreement',
    policyReviewed: null,
    disclosureVersion: 1,
    integrations: [
      {
        method: 'OFFICIAL_API',
        authorization: 'UNCONFIRMED', // production keyset, entitlements and Growth Check: APP_STORE_SUBMISSION_CHECKLIST.md
        capabilities: { ...NONE, createListing: true, publishListing: true },
        scopes: EBAY_SCOPES,
        production: true, // the server also needs EBAY_ENV=production and EBAY_PRODUCTION_VERIFIED=true
        note: 'Listly publishes it to eBay when you tap Publish.', // Sell Inventory API, on the seller's tap
      },
      manual('Copy the listing, open eBay, paste and post.'),
    ],
  },
  {
    id: 'poshmark',
    name: 'Poshmark',
    short: 'Poshmark',
    sellUrl: 'https://poshmark.com/create-listing',
    policyUrl: 'https://poshmark.com/terms',
    policyReviewed: null,
    disclosureVersion: 1,
    integrations: [extension, manual('Copy the listing, open Poshmark, paste, add photos and list.')],
  },
  {
    id: 'mercari',
    name: 'Mercari',
    short: 'Mercari',
    sellUrl: 'https://www.mercari.com/sell/',
    policyUrl: 'https://www.mercari.com/tos/',
    policyReviewed: null,
    disclosureVersion: 1,
    integrations: [extension, manual('Copy the listing, open Mercari, paste, add photos and list.')],
  },
  {
    id: 'depop',
    name: 'Depop',
    short: 'Depop',
    sellUrl: 'https://www.depop.com/products/create/',
    policyUrl: 'https://depop.com/legal/terms/',
    policyReviewed: null,
    disclosureVersion: 1,
    integrations: [
      {
        method: 'OFFICIAL_API',
        authorization: 'REQUIRES_MARKETPLACE_APPROVAL', // Partner API application pending
        capabilities: { ...NONE, createListing: true, publishListing: true, syncOrders: true, syncInventory: true },
        scopes: [],
        production: false,
        note: 'Waiting for Depop to approve Listly as a partner.',
      },
      manual('Copy the listing, open Depop, paste, add photos and list.'),
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook Marketplace',
    short: 'Facebook',
    sellUrl: 'https://www.facebook.com/marketplace/create/item',
    policyUrl: 'https://www.facebook.com/policies/commerce',
    policyReviewed: null,
    disclosureVersion: 1,
    integrations: [extension, manual('Copy the listing, open Facebook Marketplace, paste, add photos and publish.')],
  },
]

export type BuildContext = {
  /** A production build or deployment. Anything else counts as development. */
  production: boolean
  /** Development builds only: the Safari extension is compiled in (LISTLY_DEV_EXTENSION=1). Ignored in production. */
  devExtension?: boolean
}

export const marketplace = (id: MarketId): Marketplace => {
  const m = MARKETPLACES.find((x) => x.id === id)
  if (!m) throw new Error(`Unknown marketplace: ${id}`)
  return m
}

/** Whether an integration may be used in this build. Production allows only what's marked for production. */
export function allowed(i: Integration, ctx: BuildContext): boolean {
  if (ctx.production) return i.production && i.authorization !== 'NOT_AUTHORIZED' && i.authorization !== 'REQUIRES_MARKETPLACE_APPROVAL'
  if (i.method === 'AUTHORIZED_EXTENSION') return !!ctx.devExtension
  if (i.authorization === 'REQUIRES_MARKETPLACE_APPROVAL') return false // nothing to call until approved
  return true
}

/** The integration Listly uses for a marketplace in this build: the first allowed one. Manual assist always is. */
export function activeIntegration(id: MarketId, ctx: BuildContext): Integration {
  const m = marketplace(id)
  const i = m.integrations.find((x) => allowed(x, ctx))
  if (!i) throw new Error(`No usable integration for ${id}`) // every marketplace keeps manual assist last
  return i
}

/** Can Listly do this on the marketplace, in this build? Edge Functions call this before acting. */
export const can = (id: MarketId, capability: Capability, ctx: BuildContext): boolean => activeIntegration(id, ctx).capabilities[capability]
