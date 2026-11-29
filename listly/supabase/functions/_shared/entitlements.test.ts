import { test } from 'node:test'
import assert from 'node:assert/strict'
import { webcrypto } from 'node:crypto'
import { appStoreToken, claim, decodeJwsPayload, entitlementFrom, toStoreTransaction, type StoreTransaction } from './entitlements.ts'

const DAY = 86_400_000
const now = Date.parse('2026-12-01T12:00:00Z')
const tx = (o: Partial<StoreTransaction>): StoreTransaction => ({ transactionId: 't' + Math.random(), originalTransactionId: 'o1', productId: 'listly.reseller.monthly', purchaseDate: now - DAY, ...o })

test('an active Reseller subscription gives the Reseller plan until it expires', () => {
  assert.deepEqual(entitlementFrom([tx({ expiresDate: now + 5 * DAY })], now), { plan: 'reseller', endsAt: now + 5 * DAY })
  assert.deepEqual(entitlementFrom([tx({ expiresDate: now - 1 })], now), { plan: null, endsAt: null })
})

test('a refunded or revoked transaction gives nothing', () => {
  assert.equal(entitlementFrom([tx({ expiresDate: now + DAY, revocationDate: now - 1 })], now).plan, null)
  assert.equal(entitlementFrom([tx({ productId: 'listly.clearout.30d', revocationDate: now - 1 })], now).plan, null)
})

test('a Clear-out Pass lasts 30 days from purchase', () => {
  const p = tx({ productId: 'listly.clearout.30d', purchaseDate: now - 10 * DAY })
  assert.deepEqual(entitlementFrom([p], now), { plan: 'pass', endsAt: now + 20 * DAY })
  assert.equal(entitlementFrom([tx({ productId: 'listly.clearout.30d', purchaseDate: now - 31 * DAY })], now).plan, null)
})

test('a second pass bought during the first starts when the first ends', () => {
  const a = tx({ productId: 'listly.clearout.30d', purchaseDate: now - 10 * DAY })
  const b = tx({ productId: 'listly.clearout.30d', purchaseDate: now - 5 * DAY })
  assert.deepEqual(entitlementFrom([b, a], now), { plan: 'pass', endsAt: now + 50 * DAY })
})

test('the Reseller plan wins over an active pass', () => {
  const p = tx({ productId: 'listly.clearout.30d', purchaseDate: now - DAY })
  assert.equal(entitlementFrom([p, tx({ expiresDate: now + DAY })], now).plan, 'reseller')
})

test('unknown products give nothing', () => {
  assert.equal(entitlementFrom([tx({ productId: 'com.other.thing', expiresDate: now + DAY })], now).plan, null)
})

test('a purchase bound to another Listly account is never claimed (DD-39)', () => {
  assert.equal(claim(tx({ appAccountToken: 'AAAA-1' }), 'aaaa-1', null), 'ok', 'case-insensitive match')
  assert.equal(claim(tx({ appAccountToken: 'bbbb' }), 'aaaa', null), 'other_account')
  assert.equal(claim(tx({ appAccountToken: null }), 'aaaa', 'bbbb'), 'other_account', 'unbound, but the original is already claimed')
  assert.equal(claim(tx({ appAccountToken: null }), 'aaaa', null), 'ok')
  assert.equal(claim(tx({ productId: 'nope' }), 'aaaa', null), 'unknown_product')
})

test('Apple’s decoded transaction maps to the kept fields', () => {
  const payload = { transactionId: '2000001', originalTransactionId: '2000000', productId: 'listly.reseller.yearly', purchaseDate: 1, expiresDate: 2, appAccountToken: 'u1', environment: 'Sandbox', bundleId: 'x' }
  const jws = `h.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.s`
  assert.deepEqual(toStoreTransaction(decodeJwsPayload(jws)), { transactionId: '2000001', originalTransactionId: '2000000', productId: 'listly.reseller.yearly', purchaseDate: 1, expiresDate: 2, revocationDate: null, appAccountToken: 'u1', environment: 'Sandbox' })
})

test('the App Store Server API token is a valid ES256 JWT with Apple’s claims', async () => {
  const kp = await webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
  const pkcs8 = Buffer.from(await webcrypto.subtle.exportKey('pkcs8', kp.privateKey)).toString('base64')
  const jwt = await appStoreToken({ issuerId: 'iss', keyId: 'KID', privateKeyPem: `-----BEGIN PRIVATE KEY-----\n${pkcs8}\n-----END PRIVATE KEY-----`, bundleId: 'com.gocommerce.listly', now })
  const [h, b, s] = jwt.split('.')
  assert.deepEqual(JSON.parse(Buffer.from(h, 'base64url').toString()), { alg: 'ES256', kid: 'KID', typ: 'JWT' })
  const claims = JSON.parse(Buffer.from(b, 'base64url').toString())
  assert.equal(claims.aud, 'appstoreconnect-v1')
  assert.equal(claims.bid, 'com.gocommerce.listly')
  assert.equal(claims.exp - claims.iat, 1200)
  assert.ok(await webcrypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, kp.publicKey, Buffer.from(s, 'base64url'), new TextEncoder().encode(`${h}.${b}`)))
})
