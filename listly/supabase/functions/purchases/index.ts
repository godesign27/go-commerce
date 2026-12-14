// Listly purchases (PRD R-3, R-18, D-15; docs/compliance/APP_STORE_SUBMISSION_CHECKLIST.md §3.1).
// Grants plans only from transactions fetched from Apple's App Store Server API. The app sends a transaction id;
// it never says what was bought.
//
// Secrets (Supabase dashboard > Edge Functions > Secrets):
//   APPSTORE_ISSUER_ID, APPSTORE_KEY_ID, APPSTORE_PRIVATE_KEY (the .p8 contents) — an App Store Connect API key
//     with In-App Purchase access;
//   APPSTORE_BUNDLE_ID (com.gocommerce.listly);
//   APPSTORE_ENV: "production", "sandbox", or "auto" (default: production first, then sandbox, which is how
//     App Review's sandbox purchases are found) [UNCONFIRMED: Apple's documented fallback].
// Routes:
//   POST /verify         {transactionId}  — signed-in seller; records the transaction and returns the plan
//   POST /notifications  App Store Server Notifications V2 (set this URL in App Store Connect). No Listly session,
//                        so deploy with `supabase functions deploy purchases --no-verify-jwt`; /verify checks the
//                        seller's session itself.

import { createClient } from 'npm:@supabase/supabase-js@2'
import { appStoreToken, claim, decodeJwsPayload, entitlementFrom, toStoreTransaction, type StoreTransaction } from '../_shared/entitlements.ts'
import { redact } from '../_shared/data-governance.ts'

const env = (k: string) => Deno.env.get(k) ?? ''
const admin = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } })
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' }
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...CORS } })
const HOSTS = { production: 'https://api.storekit.itunes.apple.com', sandbox: 'https://api.storekit-sandbox.itunes.apple.com' }

class PurchaseError extends Error {
  constructor(message: string, public needs?: string, public status = 400) {
    super(message)
  }
}

/** Apple's own record of a transaction. Tries production, then sandbox, unless APPSTORE_ENV pins one. */
async function fromApple(transactionId: string): Promise<StoreTransaction> {
  if (!/^\d{1,32}$/.test(transactionId)) throw new PurchaseError('That isn’t an App Store transaction.')
  if (!env('APPSTORE_ISSUER_ID') || !env('APPSTORE_KEY_ID') || !env('APPSTORE_PRIVATE_KEY'))
    throw new PurchaseError('Purchases aren’t set up on the server yet.', 'setup', 503)
  const token = await appStoreToken({ issuerId: env('APPSTORE_ISSUER_ID'), keyId: env('APPSTORE_KEY_ID'), privateKeyPem: env('APPSTORE_PRIVATE_KEY'), bundleId: env('APPSTORE_BUNDLE_ID') })
  const order: (keyof typeof HOSTS)[] = env('APPSTORE_ENV') === 'production' ? ['production'] : env('APPSTORE_ENV') === 'sandbox' ? ['sandbox'] : ['production', 'sandbox']
  for (const where of order) {
    const r = await fetch(`${HOSTS[where]}/inApps/v1/transactions/${transactionId}`, { headers: { Authorization: `Bearer ${token}` } })
    if (r.status === 404) continue // not in this environment
    if (!r.ok) throw new PurchaseError(`The App Store didn’t confirm the purchase (${r.status}). Try again.`, 'retry', 502)
    const { signedTransactionInfo } = await r.json()
    const t = toStoreTransaction(decodeJwsPayload(signedTransactionInfo))
    const payload = decodeJwsPayload<{ bundleId?: string }>(signedTransactionInfo)
    if (env('APPSTORE_BUNDLE_ID') && payload.bundleId !== env('APPSTORE_BUNDLE_ID')) throw new PurchaseError('That purchase is for another app.')
    return { ...t, environment: t.environment ?? where }
  }
  throw new PurchaseError('The App Store has no record of that purchase.', undefined, 404)
}

async function ownerOf(originalTransactionId: string): Promise<string | null> {
  const { data } = await admin.from('store_transactions').select('user_id').eq('original_transaction_id', originalTransactionId).limit(1).maybeSingle()
  return data?.user_id ?? null
}

/** Saves the transaction and recomputes the seller's plan from everything recorded for them. */
async function record(userId: string, t: StoreTransaction) {
  const iso = (ms?: number | null) => (ms ? new Date(ms).toISOString() : null)
  const { error } = await admin.from('store_transactions').upsert({
    transaction_id: t.transactionId,
    original_transaction_id: t.originalTransactionId,
    user_id: userId,
    product_id: t.productId,
    purchase_date: iso(t.purchaseDate),
    expires_date: iso(t.expiresDate),
    revocation_date: iso(t.revocationDate),
    environment: t.environment,
  })
  if (error) throw new PurchaseError('Couldn’t save the purchase. Try again.', 'retry', 500)
  return refreshPlan(userId)
}

async function refreshPlan(userId: string) {
  const { data } = await admin.from('store_transactions').select('*').eq('user_id', userId)
  const txs: StoreTransaction[] = (data ?? []).map((r) => ({
    transactionId: r.transaction_id,
    originalTransactionId: r.original_transaction_id,
    productId: r.product_id,
    purchaseDate: Date.parse(r.purchase_date),
    expiresDate: r.expires_date ? Date.parse(r.expires_date) : null,
    revocationDate: r.revocation_date ? Date.parse(r.revocation_date) : null,
  }))
  const e = entitlementFrom(txs, Date.now())
  await admin.from('profiles').update({ plan: e.plan, plan_ends_at: e.endsAt ? new Date(e.endsAt).toISOString() : null }).eq('id', userId)
  return e
}

async function verify(userId: string, transactionId: string) {
  const t = await fromApple(String(transactionId ?? ''))
  const c = claim(t, userId, await ownerOf(t.originalTransactionId))
  if (c === 'unknown_product') throw new PurchaseError('That isn’t a Listly plan.')
  if (c === 'other_account') return { ok: false as const, needs: 'other_account', error: 'This purchase belongs to another Listly account. Sign in with that account to use it.' }
  const e = await record(userId, t)
  return { ok: true as const, plan: e.plan, endsAt: e.endsAt ? new Date(e.endsAt).toISOString() : null, environment: t.environment }
}

/**
 * App Store Server Notifications V2: renewals, expiry, refunds, revocations. The notification's own signature
 * isn't relied on: Listly takes the transaction id out of it and fetches that transaction from Apple.
 */
async function notification(req: Request) {
  const body = await req.json().catch(() => null)
  const signed = body?.signedPayload
  if (typeof signed !== 'string') return new Response('Bad request', { status: 400 })
  const n = decodeJwsPayload<{ notificationType?: string; data?: { signedTransactionInfo?: string } }>(signed)
  const info = n.data?.signedTransactionInfo
  if (!info) return new Response(null, { status: 200 }) // e.g. TEST notifications: nothing to apply
  const claimed = toStoreTransaction(decodeJwsPayload(info))
  const t = await fromApple(claimed.transactionId) // Apple's word, not the notification's
  const owner = (await ownerOf(t.originalTransactionId)) ?? (t.appAccountToken ? t.appAccountToken.toLowerCase() : null)
  if (owner) {
    const { data: exists } = await admin.from('profiles').select('id').eq('id', owner).maybeSingle()
    if (exists) await record(owner, t)
  }
  return new Response(null, { status: 200 })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  const path = new URL(req.url).pathname.replace(/^.*\/purchases/, '') || '/'
  try {
    if (path === '/notifications' && req.method === 'POST') return await notification(req)

    const jwt = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '')
    const { data } = jwt ? await admin.auth.getUser(jwt) : { data: { user: null } }
    if (!data.user) return json({ ok: false, error: 'Sign in to Listly first.' }, 401)
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {}

    if (path === '/verify' && req.method === 'POST') return json(await verify(data.user.id, body.transactionId))
    if (path === '/refresh' && req.method === 'POST') {
      const e = await refreshPlan(data.user.id)
      return json({ ok: true, plan: e.plan, endsAt: e.endsAt ? new Date(e.endsAt).toISOString() : null })
    }
    return json({ ok: false, error: 'Not found.' }, 404)
  } catch (e) {
    if (e instanceof PurchaseError) return json({ ok: false, error: e.message, needs: e.needs }, e.status >= 500 ? e.status : 200)
    console.error(redact(String((e as Error)?.stack ?? e)))
    return json({ ok: false, error: 'Something went wrong confirming the purchase. Try again.' }, 500)
  }
})
