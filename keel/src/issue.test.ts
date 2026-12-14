import { test } from 'node:test'
import assert from 'node:assert/strict'
import { issueProblems, issuedFrom, parseSnapshot, serializeSnapshot, snapshotOf, validUntil, SnapshotUnreadable } from './issue.ts'
import { sampleProfile } from './profile.ts'
import type { EstimateLine } from './estimate.ts'

// Synthetic data only.
const line = (over: Partial<EstimateLine> = {}): EstimateLine =>
  ({ key: 'k', description: 'Rebuild porch steps', quantity: 1000, unit: 'each', rate: 62000, taxable: true, ...over })
const tax = { kind: 'rate' as const, label: 'Sales tax', rate: 7250 } // 7.25%, in thousandths of a percent
const draft = { title: 'Repair porch steps', customer: 'Pat Henley', lines: [line(), line({ description: 'Haul away', rate: 5000, taxable: false })], tax, notes: '' }

test('R-17 / G-03: a complete draft with a business profile can be issued', () => {
  assert.deepEqual(issueProblems(draft, sampleProfile), [])
})

test('G-03: no customer, no profile, a missing quantity or unset tax block issue', () => {
  assert.deepEqual(issueProblems({ ...draft, customer: ' ' }, sampleProfile), ['Add who this estimate is for.'])
  assert.deepEqual(issueProblems(draft, null), ['Add your business name and contact details.'])
  assert.deepEqual(issueProblems({ ...draft, lines: [line({ quantity: null })] }, sampleProfile), ['1 line needs a quantity'])
  assert.equal(issueProblems({ ...draft, tax: { kind: 'unset' } }, sampleProfile).length, 1)
})

test('D-38: an unpriced line does not block issue', () => {
  assert.deepEqual(issueProblems({ ...draft, lines: [line(), line({ rate: null })] }, sampleProfile), [])
})

test('R-17: the snapshot round-trips exactly, and the total comes from the money engine', () => {
  const issuedAt = Date.UTC(2026, 11, 11, 15, 0)
  const json = serializeSnapshot(snapshotOf({ ...draft, customer: '  Pat Henley ' }, sampleProfile, issuedAt))
  const back = parseSnapshot(json)
  assert.equal(back.customer, 'Pat Henley')
  assert.equal(back.issuedAt, issuedAt)
  assert.deepEqual(back.profile, sampleProfile)
  assert.deepEqual(back.lines.map(({ key: _k, ...l }) => l), draft.lines.map(({ key: _k, ...l }) => l))
  const estimate = issuedFrom({ id: 1, draft_id: 7, sequence: 1, version: 1, snapshot_json: json, shared_at: null, shared_via: null })
  assert.equal(estimate.number, 'E-0001')
  // $620.00 taxable + 7.25% ($44.95, rounded half up) + $50.00 untaxed = $714.95
  assert.equal(estimate.total, 71495)
  assert.equal(estimate.unpriced, 0)
})

test('D-15: version 2 keeps the number with a suffix', () => {
  const json = serializeSnapshot(snapshotOf(draft, sampleProfile, 0))
  assert.equal(issuedFrom({ id: 2, draft_id: 7, sequence: 12, version: 2, snapshot_json: json, shared_at: null, shared_via: null }).number, 'E-0012 v2')
})

test('a changed or partial snapshot is refused, never shown', () => {
  const json = serializeSnapshot(snapshotOf(draft, sampleProfile, 0))
  const tampered = JSON.parse(json)
  tampered.lines[0].rate = -5
  assert.throws(() => parseSnapshot(JSON.stringify(tampered)), SnapshotUnreadable)
  assert.throws(() => parseSnapshot('{'), SnapshotUnreadable)
  const noProfile = JSON.parse(json); delete noProfile.profile
  assert.throws(() => parseSnapshot(JSON.stringify(noProfile)), SnapshotUnreadable)
})

test('valid until uses the expiry days frozen at issue', () => {
  const at = new Date(2026, 11, 11).getTime()
  assert.equal(validUntil({ issuedAt: at, profile: { ...sampleProfile, expiryDays: 30 } }).getDate(), new Date(2027, 0, 10).getDate())
})
