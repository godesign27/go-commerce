// Plans from App Store transactions (PRD R-1, R-3, R-18; D-15; docs/compliance/APP_STORE_SUBMISSION_CHECKLIST.md §3.1).
// Self-contained: Web Crypto only, so it runs in Deno (the purchases Edge Function) and Node (tests).
//
// Trust model: the app sends only a transaction id. The server fetches that transaction from Apple's App Store
// Server API over TLS and decodes Apple's response. Nothing the phone says about a purchase is trusted.
// [UNCONFIRMED] Field names and endpoints follow Apple's App Store Server API docs as we understand them
// (JWSTransactionDecodedPayload, "Get Transaction Info"); check them against the sandbox before launch.

export type PlanId = 'reseller' | 'pass'

/** App Store Connect product ids. [REQUIRES_FOUNDER_APPROVAL] Create these exact ids, or change them here. */
export const PRODUCTS: Record<string, { plan: PlanId; kind: 'auto_renewable' | 'non_renewing'; days?: number; label: string }> = {
  'listly.reseller.monthly': { plan: 'reseller', kind: 'auto_renewable', label: 'Reseller plan, monthly' },
  'listly.reseller.yearly': { plan: 'reseller', kind: 'auto_renewable', label: 'Reseller plan, yearly' },
  'listly.clearout.30d': { plan: 'pass', kind: 'non_renewing', days: 30, label: 'Clear-out Pass, 30 days' },
}

export const SUBSCRIPTION_IDS = Object.keys(PRODUCTS).filter((k) => PRODUCTS[k].kind === 'auto_renewable')
export const PASS_IDS = Object.keys(PRODUCTS).filter((k) => PRODUCTS[k].kind === 'non_renewing')

/** The fields Listly keeps from Apple's decoded transaction. Times are milliseconds since the epoch. */
export type StoreTransaction = {
  transactionId: string
  originalTransactionId: string
  productId: string
  purchaseDate: number
  expiresDate?: number | null
  revocationDate?: number | null
  appAccountToken?: string | null
  environment?: string | null
}

export type Entitlement = { plan: PlanId | null; endsAt: number | null }

const DAY = 86_400_000

/**
 * The seller's plan right now, from all their recorded transactions.
 * Reseller plan: active while an unrevoked subscription transaction hasn't expired; ends at the latest expiry.
 * Clear-out Pass: 30 days from purchase. A second pass bought while one is active starts when the first ends
 * [H: rule TBD — PM, G-10], so a seller never loses days they paid for. The Reseller plan wins over a pass.
 */
export function entitlementFrom(txs: StoreTransaction[], now: number): Entitlement {
  const live = txs.filter((t) => PRODUCTS[t.productId] && !t.revocationDate)
  const subEnd = Math.max(0, ...live.filter((t) => PRODUCTS[t.productId].kind === 'auto_renewable').map((t) => t.expiresDate ?? 0))
  if (subEnd > now) return { plan: 'reseller', endsAt: subEnd }

  let passEnd = 0
  for (const t of live.filter((x) => PRODUCTS[x.productId].kind === 'non_renewing').sort((a, b) => a.purchaseDate - b.purchaseDate)) {
    const start = Math.max(t.purchaseDate, passEnd)
    passEnd = start + (PRODUCTS[t.productId].days ?? 30) * DAY
  }
  if (passEnd > now) return { plan: 'pass', endsAt: passEnd }
  return { plan: null, endsAt: null }
}

export type Claim = 'ok' | 'other_account' | 'unknown_product'

/**
 * Whether this seller may claim the transaction (DD-39: never move a plan between Listly accounts).
 * appAccountToken is set to the Listly user id at purchase. A purchase without one (made before binding, or
 * restored from another device) is claimable only if no other account has its original transaction.
 */
export function claim(t: StoreTransaction, userId: string, ownerOfOriginal: string | null): Claim {
  if (!PRODUCTS[t.productId]) return 'unknown_product'
  if (t.appAccountToken && t.appAccountToken.toLowerCase() !== userId.toLowerCase()) return 'other_account'
  if (ownerOfOriginal && ownerOfOriginal !== userId) return 'other_account'
  return 'ok'
}

// ---------- Apple's JWS and the App Store Server API token ----------

const b64urlToBytes = (s: string) => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
}
const bytesToB64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const textToB64url = (s: string) => bytesToB64url(new TextEncoder().encode(s))

/**
 * The payload of a JWS that came from Apple's own API over TLS. Not for JWS the phone sends: those would need
 * the x5c chain checked against Apple's root certificate, which Listly avoids by always asking Apple.
 */
export function decodeJwsPayload<T = Record<string, unknown>>(jws: string): T {
  const part = jws.split('.')[1]
  if (!part) throw new Error('Not a JWS')
  return JSON.parse(new TextDecoder().decode(b64urlToBytes(part))) as T
}

/** Apple's decoded transaction → the fields Listly keeps. */
export function toStoreTransaction(p: Record<string, unknown>): StoreTransaction {
  const num = (v: unknown) => (typeof v === 'number' ? v : v == null ? null : Number(v))
  return {
    transactionId: String(p.transactionId),
    originalTransactionId: String(p.originalTransactionId ?? p.transactionId),
    productId: String(p.productId),
    purchaseDate: Number(p.purchaseDate),
    expiresDate: num(p.expiresDate),
    revocationDate: num(p.revocationDate),
    appAccountToken: p.appAccountToken ? String(p.appAccountToken) : null,
    environment: p.environment ? String(p.environment) : null,
  }
}

/** ES256 token for the App Store Server API, from an App Store Connect API key (.p8). Valid for 20 minutes. */
export async function appStoreToken(o: { issuerId: string; keyId: string; privateKeyPem: string; bundleId: string; now?: number }): Promise<string> {
  const der = Uint8Array.from(atob(o.privateKeyPem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), (c) => c.charCodeAt(0))
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
  const iat = Math.floor((o.now ?? Date.now()) / 1000)
  const head = textToB64url(JSON.stringify({ alg: 'ES256', kid: o.keyId, typ: 'JWT' }))
  const body = textToB64url(JSON.stringify({ iss: o.issuerId, iat, exp: iat + 20 * 60, aud: 'appstoreconnect-v1', bid: o.bundleId }))
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(`${head}.${body}`)))
  return `${head}.${body}.${bytesToB64url(sig)}`
}
