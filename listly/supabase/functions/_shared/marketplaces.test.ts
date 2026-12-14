// node --experimental-strip-types --test listly/supabase/functions/_shared/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { activeIntegration, allowed, can, EBAY_SCOPES, MARKETPLACES, marketplace } from './marketplaces.ts'

const PROD = { production: true }
const DEV = { production: false }
const DEV_EXT = { production: false, devExtension: true }

test('production never uses the Safari extension, even if a build asks for it', () => {
  for (const id of ['poshmark', 'mercari', 'facebook'] as const) {
    assert.equal(activeIntegration(id, PROD).method, 'MANUAL_ASSIST')
    assert.equal(activeIntegration(id, { production: true, devExtension: true }).method, 'MANUAL_ASSIST')
  }
})

test('development builds use the extension only when it is compiled in', () => {
  assert.equal(activeIntegration('poshmark', DEV).method, 'MANUAL_ASSIST')
  assert.equal(activeIntegration('poshmark', DEV_EXT).method, 'AUTHORIZED_EXTENSION')
})

test('the extension fills forms but never publishes, syncs or delists', () => {
  const ext = activeIntegration('mercari', DEV_EXT)
  assert.equal(ext.capabilities.createListing, true)
  assert.equal(ext.capabilities.publishListing, false)
  assert.equal(ext.capabilities.delist, false)
})

test('Depop stays manual until its Partner API is approved, in every build', () => {
  assert.equal(activeIntegration('depop', PROD).method, 'MANUAL_ASSIST')
  assert.equal(activeIntegration('depop', DEV_EXT).method, 'MANUAL_ASSIST')
  assert.equal(can('depop', 'publishListing', PROD), false)
})

test('eBay publishes through its API; nothing delists or syncs orders in MVP 1', () => {
  assert.equal(activeIntegration('ebay', PROD).method, 'OFFICIAL_API')
  assert.equal(can('ebay', 'publishListing', PROD), true)
  for (const m of MARKETPLACES) for (const ctx of [PROD, DEV_EXT]) {
    assert.equal(can(m.id, 'delist', ctx), false, `${m.id} delist`)
    assert.equal(can(m.id, 'syncOrders', ctx), false, `${m.id} syncOrders`)
  }
})

test('manual assist does nothing on the marketplace and is always available', () => {
  for (const m of MARKETPLACES) {
    const last = m.integrations[m.integrations.length - 1]
    assert.equal(last.method, 'MANUAL_ASSIST', `${m.id} keeps manual assist last`)
    assert.ok(allowed(last, PROD))
    assert.ok(Object.values(last.capabilities).every((v) => v === false))
  }
})

test('eBay asks for no fulfillment scope until order sync ships', () => {
  assert.ok(!EBAY_SCOPES.some((s) => s.includes('sell.fulfillment')))
  assert.ok(EBAY_SCOPES.some((s) => s.endsWith('sell.inventory')))
  assert.deepEqual(marketplace('ebay').integrations[0].scopes, EBAY_SCOPES)
})

test('unknown marketplaces are refused', () => {
  assert.throws(() => marketplace('etsy' as never))
})
