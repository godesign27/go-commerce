// eBay Marketplace Account Deletion notifications (docs/compliance/MARKETPLACE_DATA_GOVERNANCE.md).
// eBay requires apps with a production keyset to accept these, or to opt out where eligible.
// Self-contained: Web Crypto only, so it runs in Deno (Edge Function) and Node (tests).
//
// [UNCONFIRMED] Details below follow eBay's developer documentation as we understand it. Check them against
// eBay's current "Marketplace account deletion" page and eBay's test notification before production:
//   GET  ?challenge_code=X  →  {"challengeResponse": hex(SHA-256(X + verificationToken + endpoint))}
//   POST body {"metadata":{"topic":"MARKETPLACE_ACCOUNT_DELETION",...},"notification":{"data":{"username","userId","eiasToken"}}}
//   Header X-EBAY-SIGNATURE: base64(JSON {"alg":"ECDSA","kid":"...","signature":"<base64 DER>","digest":"SHA1"})
//   Public key: GET /commerce/notification/v1/public_key/{kid} with an application token → {"key": PEM}

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')

/** The response to eBay's endpoint-validation challenge. */
export async function challengeResponse(challengeCode: string, verificationToken: string, endpoint: string): Promise<string> {
  const data = new TextEncoder().encode(challengeCode + verificationToken + endpoint)
  return hex(await crypto.subtle.digest('SHA-256', data))
}

export type SignatureHeader = { alg: string; kid: string; signature: string; digest: string }

export function parseSignatureHeader(header: string | null): SignatureHeader | null {
  if (!header) return null
  try {
    const j = JSON.parse(atob(header))
    if (typeof j.kid !== 'string' || typeof j.signature !== 'string') return null
    return { alg: String(j.alg ?? ''), kid: j.kid, signature: j.signature, digest: String(j.digest ?? '') }
  } catch {
    return null
  }
}

/** DER-encoded ECDSA signature → the raw r‖s form Web Crypto verifies. size = 32 for P-256. */
export function derToRaw(der: Uint8Array, size = 32): Uint8Array<ArrayBuffer> {
  let i = 0
  if (der[i++] !== 0x30) throw new Error('Not a DER sequence')
  if (der[i] & 0x80) i += 1 + (der[i] & 0x7f)
  else i++
  const part = () => {
    if (der[i++] !== 0x02) throw new Error('Not a DER integer')
    const len = der[i++]
    let v = der.slice(i, i + len)
    i += len
    while (v.length > size && v[0] === 0) v = v.slice(1)
    if (v.length > size) throw new Error('Integer too long')
    const out = new Uint8Array(size)
    out.set(v, size - v.length)
    return out
  }
  const r = part()
  const s = part()
  const raw = new Uint8Array(size * 2)
  raw.set(r, 0)
  raw.set(s, size)
  return raw
}

const pemToSpki = (pem: string) => Uint8Array.from(atob(pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), (c) => c.charCodeAt(0))

const HASH: Record<string, string> = { SHA1: 'SHA-1', 'SHA-1': 'SHA-1', SHA256: 'SHA-256', 'SHA-256': 'SHA-256' }

/** Verifies a notification body against eBay's signature header and the public key eBay returned for its kid. */
export async function verifyNotification(body: string, header: SignatureHeader, publicKeyPem: string): Promise<boolean> {
  if (header.alg.toUpperCase() !== 'ECDSA') return false
  const hash = HASH[header.digest.toUpperCase()]
  if (!hash) return false
  const key = await crypto.subtle.importKey('spki', pemToSpki(publicKeyPem), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
  const der = Uint8Array.from(atob(header.signature), (c) => c.charCodeAt(0))
  return crypto.subtle.verify({ name: 'ECDSA', hash }, key, derToRaw(der), new TextEncoder().encode(body))
}

export type DeletionNotice = { userId: string; username: string | null }

/** The eBay user whose data must be deleted, or null if this isn't an account-deletion notice. */
export function parseDeletionNotice(body: string): DeletionNotice | null {
  try {
    const j = JSON.parse(body)
    if (j?.metadata?.topic !== 'MARKETPLACE_ACCOUNT_DELETION') return null
    const userId = j?.notification?.data?.userId
    if (typeof userId !== 'string' || !userId) return null
    return { userId, username: typeof j.notification.data.username === 'string' ? j.notification.data.username : null }
  } catch {
    return null
  }
}

// ---------- publication state (duplicate prevention and reconciliation) ----------

export type Publication = { state: 'publishing' | 'published' | 'failed'; startedAt: string; offerId?: string | null; listingId?: string | null } | null

/** What to do when the seller taps Publish to eBay, given what Listly already recorded for this item. */
export function publishDecision(p: Publication, now: number, staleMs = 2 * 60_000): 'start' | 'already_published' | 'in_progress' {
  if (!p) return 'start'
  if (p.state === 'published' && p.listingId) return 'already_published'
  if (p.state === 'publishing' && now - new Date(p.startedAt).getTime() < staleMs) return 'in_progress'
  return 'start' // failed, or a publish that never finished: retry, reusing the saved offer
}
