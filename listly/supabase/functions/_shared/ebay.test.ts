import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, webcrypto } from 'node:crypto'
import { challengeResponse, derToRaw, parseDeletionNotice, parseSignatureHeader, publishDecision, verifyNotification } from './ebay-notifications.ts'

test('challenge response is SHA-256 of code + token + endpoint, in hex', async () => {
  const want = createHash('sha256').update('abc' + 'tok' + 'https://x.test/ebay/account-deletion').digest('hex')
  assert.equal(await challengeResponse('abc', 'tok', 'https://x.test/ebay/account-deletion'), want)
})

const rawToDer = (raw: Uint8Array) => {
  const int = (b: Uint8Array) => {
    let v = [...b]
    while (v.length > 1 && v[0] === 0 && v[1] < 0x80) v = v.slice(1)
    if (v[0] >= 0x80) v = [0, ...v]
    return [0x02, v.length, ...v]
  }
  const body = [...int(raw.slice(0, 32)), ...int(raw.slice(32))]
  return new Uint8Array([0x30, body.length, ...body])
}

test('a signature eBay-style (DER, ECDSA, SHA-1) verifies, and a tampered body fails', async () => {
  const kp = await webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
  const body = JSON.stringify({ metadata: { topic: 'MARKETPLACE_ACCOUNT_DELETION' }, notification: { data: { userId: 'u1', username: 'seller1' } } })
  const raw = new Uint8Array(await webcrypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-1' }, kp.privateKey, new TextEncoder().encode(body)))
  assert.deepEqual(derToRaw(rawToDer(raw)), raw)
  const spki = Buffer.from(await webcrypto.subtle.exportKey('spki', kp.publicKey)).toString('base64')
  const pem = `-----BEGIN PUBLIC KEY-----\n${spki}\n-----END PUBLIC KEY-----`
  const header = parseSignatureHeader(Buffer.from(JSON.stringify({ alg: 'ECDSA', kid: 'k1', signature: Buffer.from(rawToDer(raw)).toString('base64'), digest: 'SHA1' })).toString('base64'))!
  assert.equal(await verifyNotification(body, header, pem), true)
  assert.equal(await verifyNotification(body.replace('u1', 'u2'), header, pem), false)
})

test('bad signature headers are refused', () => {
  assert.equal(parseSignatureHeader(null), null)
  assert.equal(parseSignatureHeader('not base64 json'), null)
})

test('only account-deletion notices with a user id are acted on', () => {
  assert.deepEqual(parseDeletionNotice(JSON.stringify({ metadata: { topic: 'MARKETPLACE_ACCOUNT_DELETION' }, notification: { data: { userId: 'u9', username: 'x' } } })), { userId: 'u9', username: 'x' })
  assert.equal(parseDeletionNotice(JSON.stringify({ metadata: { topic: 'OTHER' }, notification: { data: { userId: 'u9' } } })), null)
  assert.equal(parseDeletionNotice('{'), null)
})

test('publishing twice is refused; a stuck or failed publish can be retried', () => {
  const now = Date.parse('2026-11-28T12:00:00Z')
  assert.equal(publishDecision(null, now), 'start')
  assert.equal(publishDecision({ state: 'published', startedAt: '2026-11-28T11:00:00Z', listingId: '1' }, now), 'already_published')
  assert.equal(publishDecision({ state: 'publishing', startedAt: '2026-11-28T11:59:30Z' }, now), 'in_progress')
  assert.equal(publishDecision({ state: 'publishing', startedAt: '2026-11-28T11:50:00Z' }, now), 'start')
  assert.equal(publishDecision({ state: 'failed', startedAt: '2026-11-28T11:59:59Z', offerId: 'o1' }, now), 'start')
})
