// Estimate PDF page fixtures (R-18). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { EstimateLine } from './estimate.ts'
import { escapeHtml, estimateFileName, estimateHtml, estimateMessage, type EstimatePdfInput } from './estimateHtml.ts'
import { sampleProfile } from './profile.ts'

const line = (description: string, rate: number | null): EstimateLine =>
  ({ key: description, description, quantity: 1000, unit: 'each', rate, taxable: true })

const base: EstimatePdfInput = {
  profile: sampleProfile, number: 'E-0001', date: new Date(2026, 11, 9), customer: 'Pat Henley',
  title: 'Replace porch steps', lines: [line('Remove old steps', 15000), line('New steps', 70000)],
  tax: { kind: 'rate', label: 'Sales tax', rate: 7250 }, draft: false,
}

test('the page carries the business, number, dates, lines and exact totals', () => {
  const html = estimateHtml(base)
  for (const text of ['Ridgeline Carpentry', '(555) 010-0142', 'E-0001', 'Dec 9, 2026', 'Valid until: Jan 8, 2027',
    'Pat Henley', 'Replace porch steps', 'Remove old steps', '$850.00', 'Sales tax (7.25%)', '$61.63', '$911.63']) {
    assert.ok(html.includes(text), `missing ${text}`)
  }
  assert.ok(!html.includes('watermark">DRAFT'))
})

test('a draft is watermarked and has no number', () => {
  const html = estimateHtml({ ...base, number: null, draft: true })
  assert.ok(html.includes('<div class="watermark">DRAFT</div>'))
  assert.ok(html.includes('no number yet'))
})

test('unpriced lines and unset tax are shown as such, never as a guess', () => {
  const html = estimateHtml({ ...base, lines: [line('Labour', null)], tax: { kind: 'unset' } })
  assert.ok(html.includes('Price to follow'))
  assert.ok(html.includes('Not set'))
  assert.ok(html.includes('Total so far'))
  assert.ok(html.includes('Doesn’t include 1 item with a price to follow.'))
})

test('notes are printed as written, escaped, and left out when empty', () => {
  const html = estimateHtml({ ...base, notes: 'Price holds if <work> starts\nby March & we have access.' })
  assert.ok(html.includes('<p class="label">Notes</p>'))
  assert.ok(html.includes('Price holds if &lt;work&gt; starts\nby March &amp; we have access.'))
  assert.ok(!estimateHtml({ ...base, notes: '  ' }).includes('class="notes"'))
})

test('typed text is escaped, never markup', () => {
  const html = estimateHtml({ ...base, title: '<script>alert(1)</script>', customer: 'O\'Brien & "Sons"' })
  assert.ok(!html.includes('<script>alert'))
  assert.ok(html.includes('&lt;script&gt;'))
  assert.equal(escapeHtml('O\'Brien & "Sons"'), 'O&#39;Brien &amp; &quot;Sons&quot;')
})

test('file names are readable and safe', () => {
  assert.equal(estimateFileName('E-0001', 'Pat Henley'), 'Estimate E-0001 - Pat Henley.pdf')
  assert.equal(estimateFileName(null, '../../etc/passwd'), 'Estimate draft - ....etcpasswd.pdf')
})

test('the message with the PDF uses saved details only', () => {
  const issued = estimateMessage(base)
  assert.equal(issued.subject, 'Estimate E-0001 from Ridgeline Carpentry')
  for (const text of ['Hi Pat Henley,', 'estimate E-0001 for Replace porch steps', 'Total: $911.63', 'Valid until Jan 8, 2027', 'The PDF is attached.'])
    assert.ok(issued.body.includes(text), `missing ${text}`)
  const draft = estimateMessage({ ...base, number: null, draft: true, customer: ' ', lines: [line('Labour', null)] })
  assert.equal(draft.subject, 'Draft estimate from Ridgeline Carpentry')
  assert.ok(draft.body.startsWith('Hi,'))
  assert.ok(draft.body.includes('isn’t final yet'))
  assert.ok(draft.body.includes('Total so far: $0.00 (doesn’t include 1 item with a price to follow)'))
})
