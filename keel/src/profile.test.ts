// Business profile fixtures (R-2). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addDays, contactLines, emptyProfile, estimateNumber, formatDate, initials, parseDays, readProfile, sampleProfile, validateProfile,
} from './profile.ts'

test('the sample profile is valid, and an empty one needs a name', () => {
  assert.deepEqual(validateProfile(sampleProfile), {})
  assert.ok(validateProfile(emptyProfile).name)
})

test('email and day counts are checked', () => {
  assert.ok(validateProfile({ ...sampleProfile, email: 'not an email' }).email)
  assert.equal(validateProfile({ ...sampleProfile, email: '' }).email, undefined)
  assert.ok(validateProfile({ ...sampleProfile, expiryDays: 0 }).expiryDays)
  assert.equal(validateProfile({ ...sampleProfile, paymentDays: 0 }).paymentDays, undefined)
  assert.equal(parseDays('30'), 30)
  assert.equal(parseDays('3.5'), null)
  assert.equal(parseDays('1000'), null)
})

test('initials and contact lines', () => {
  assert.equal(initials('Ridgeline Carpentry'), 'RC')
  assert.equal(initials('  joe  '), 'J')
  assert.equal(initials('A & B Roofing Co'), 'AB')
  assert.deepEqual(contactLines({ ...emptyProfile, name: 'X', phone: ' 555 ', email: '' }), ['555'])
})

test('valid-until adds calendar days, across a month and a year end', () => {
  assert.equal(formatDate(addDays(new Date(2026, 11, 9), 30)), 'Jan 8, 2027')
  assert.equal(formatDate(addDays(new Date(2026, 1, 20), 10)), 'Mar 2, 2026')
})

test('estimate numbers carry a version suffix from version 2', () => {
  assert.equal(estimateNumber(1), 'E-0001')
  assert.equal(estimateNumber(12, 2), 'E-0012 v2')
})

test('a stored profile reads back, and bad storage falls back', () => {
  assert.deepEqual(readProfile(JSON.stringify(sampleProfile)), sampleProfile)
  assert.equal(readProfile('{bad json'), null)
  assert.equal(readProfile(JSON.stringify({ ...sampleProfile, name: ' ' })), null)
  assert.equal(readProfile(JSON.stringify({ ...sampleProfile, expiryDays: -4 }))?.expiryDays, 30)
  assert.equal(readProfile(JSON.stringify({ ...sampleProfile, footer: 'x'.repeat(900) }))?.footer.length, 400)
})

test('a stored logo is kept only if it is a file name Keel wrote (PM, 2026-12-17)', () => {
  const good = 'logo-' + 'a'.repeat(64) + '.png'
  assert.equal(readProfile(JSON.stringify({ ...sampleProfile, logo: good }))?.logo, good)
  for (const bad of ['../secret.png', 'logo-abc.png', '/var/mobile/logo.png', 'logo-' + 'a'.repeat(64) + '.jpg', 42])
    assert.equal(readProfile(JSON.stringify({ ...sampleProfile, logo: bad }))?.logo, undefined)
})
