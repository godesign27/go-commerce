import { test } from 'node:test'
import assert from 'node:assert/strict'
import { channelStatus, isLive, STATUS_LABEL } from './listing-status.ts'
import { checkDraft } from './listing-safeguards.ts'
import { acknowledged, DISCLOSURES } from './disclosures.ts'
import { eligible, gate, redact } from './data-governance.ts'

// ---------- listing status ----------
const base = { market: 'poshmark', drafted: true, touched: false, sellerConfirmed: false, removed: [] as string[] }

test('a listing is never live without the seller or an API saying so', () => {
  assert.equal(channelStatus(base), 'ready')
  assert.equal(channelStatus({ ...base, touched: true }), 'awaiting_confirmation')
  assert.equal(channelStatus({ ...base, drafted: false }), 'draft')
  assert.ok(!isLive(channelStatus({ ...base, touched: true })))
})

test('seller-confirmed and API-verified stay distinct', () => {
  assert.equal(channelStatus({ ...base, sellerConfirmed: true }), 'seller_confirmed')
  assert.equal(channelStatus({ ...base, market: 'ebay', apiListingId: '123' }), 'api_verified')
  assert.match(STATUS_LABEL.seller_confirmed, /you confirmed/)
  assert.doesNotMatch(STATUS_LABEL.seller_confirmed, /marketplace/)
})

test('after a sale: sold here, removal required elsewhere, removed once confirmed', () => {
  const sale = { on: 'ebay' }
  assert.equal(channelStatus({ ...base, market: 'ebay', apiListingId: '1', sale }), 'sold')
  assert.equal(channelStatus({ ...base, sellerConfirmed: true, sale }), 'removal_required')
  assert.equal(channelStatus({ ...base, sellerConfirmed: true, sale, removed: ['poshmark'] }), 'removed')
  assert.equal(channelStatus({ ...base, sale }), 'ready', 'never listed here: nothing to remove')
})

// ---------- AI draft checks ----------
const facts = { brand: "Levi's", size: 'M', flaws: 'Small mark on the left cuff', cond: 'Good', meas: 'Pit to pit 21 in' }
const fields = (title: string, description: string, brand: string | null = "Levi's") => [
  { key: 'title', value: title, limit: 80 },
  { key: 'description', value: description },
  { key: 'brand', value: brand },
]

test('a draft built only from the seller’s facts passes', () => {
  assert.deepEqual(checkDraft(facts, fields("Levi's Denim trucker jacket Size M", 'Denim trucker jacket by Levi’s.\nCondition: good.\nFlaws: Small mark on the left cuff.')), [])
})

test('a dropped flaw blocks', () => {
  const issues = checkDraft(facts, fields("Levi's jacket", 'Denim trucker jacket. Condition: good.'))
  assert.ok(issues.some((i) => i.code === 'flaw_dropped' && i.severity === 'block'))
})

test('invented authenticity, material, origin and retail price block', () => {
  const issues = checkDraft(facts, fields("Levi's jacket", '100% authentic. Made in USA. Genuine leather trim. Retails for $120. Small mark on the left cuff.'))
  const what = issues.filter((i) => i.code === 'unstated_claim').map((i) => i.detail)
  for (const w of ['authenticity', 'country of origin', 'material', 'original retail price']) assert.ok(what.some((d) => d.includes(w)), w)
})

test('flawless or new wording blocks unless the seller said so', () => {
  assert.ok(checkDraft(facts, fields("Levi's jacket", 'Flawless. Small mark on the left cuff.')).some((i) => i.code === 'unstated_claim'))
  const nwt = { ...facts, cond: 'New with tags', flaws: '', noFlaws: true }
  assert.ok(!checkDraft(nwt, fields("Levi's jacket NWT", 'New with tags. No flaws noted.')).some((i) => i.code === 'unstated_claim'))
})

test('a brand the seller didn’t give blocks, and missing condition or flaws block', () => {
  assert.ok(checkDraft({ ...facts, brand: '' }, fields('Jacket', 'Small mark on the left cuff', 'Levi’s')).some((i) => i.code === 'brand_not_given'))
  assert.ok(checkDraft({ ...facts, cond: '' }, fields('Jacket', 'Small mark on the left cuff')).some((i) => i.code === 'missing_condition'))
  assert.ok(checkDraft({ ...facts, flaws: '' }, fields('Jacket', 'x')).some((i) => i.code === 'missing_flaws'))
})

test('a title over the marketplace limit blocks', () => {
  assert.ok(checkDraft(facts, fields('x'.repeat(81), 'Small mark on the left cuff')).some((i) => i.code === 'title_over_limit'))
})

test('a material word from the photos asks the seller to confirm, without blocking', () => {
  const issues = checkDraft(facts, fields("Levi's Leather jacket", 'Small mark on the left cuff'))
  const m = issues.find((i) => i.detail.includes('material'))
  assert.equal(m?.severity, 'warn')
})

test('the seller’s own words are never flagged as claims', () => {
  const own = { ...facts, flaws: 'Leather strap is cracked' }
  assert.ok(!checkDraft(own, fields("Levi's bag", 'Leather strap is cracked.')).some((i) => i.code === 'unstated_claim'))
})

// ---------- disclosures ----------
test('acknowledgments count only for the current version', () => {
  assert.equal(acknowledged('ebay-publish', DISCLOSURES['ebay-publish'].version), true)
  assert.equal(acknowledged('ebay-publish', 0), false)
  assert.equal(acknowledged('ebay-publish', null), false)
})

test('the inventory disclosure says Listly does not remove listings', () => {
  assert.match(DISCLOSURES.inventory.text, /does not automatically remove/)
})

// ---------- data governance ----------
test('marketplace, buyer and credential data never reach AI or shared services', () => {
  for (const origin of ['MARKETPLACE_LISTING', 'MARKETPLACE_ORDER', 'BUYER_PERSONAL', 'CREDENTIAL', 'RESTRICTED_API'] as const)
    for (const p of ['draft_listing', 'shared_memory', 'model_training', 'pricing_intelligence', 'cross_app_sharing'] as const) assert.equal(eligible({ origin }, p), false, `${origin} → ${p}`)
})

test('seller facts and photos may be drafted from, but never trained on or shared', () => {
  assert.equal(eligible({ origin: 'SELLER_PROVIDED' }, 'draft_listing'), true)
  assert.equal(eligible({ origin: 'SELLER_PHOTO' }, 'group_photos'), true)
  assert.equal(eligible({ origin: 'SELLER_PROVIDED' }, 'model_training'), false)
  assert.equal(eligible({ origin: 'SELLER_PHOTO' }, 'shared_memory'), false)
})

test('gate keeps eligible data and reports what it refused', () => {
  const r = gate(
    [
      { origin: 'SELLER_PROVIDED', owner: 'u1', value: 'Good' },
      { origin: 'MARKETPLACE_LISTING', owner: 'u1', source: 'ebay', value: '123' },
      { origin: 'CREDENTIAL', owner: 'u1', value: 'secret' },
    ],
    'draft_listing',
  )
  assert.deepEqual(r.sent.map((s) => s.value), ['Good'])
  assert.deepEqual(r.refused, ['MARKETPLACE_LISTING', 'CREDENTIAL'])
})

test('redact strips tokens from log text', () => {
  const out = redact('Authorization: Bearer abc.def-123 {"access_token":"v^1.1#i^1#xyz","refresh_token": "r123"}')
  assert.doesNotMatch(out, /abc\.def|xyz|r123/)
})
