// Estimate PDF page fixtures (R-18). Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { EstimateLine } from './estimate.ts'
import { REPLY_CODES, TEXT_LINES, escapeHtml, estimateFileName, estimateHtml, estimateMessage, textMessage, type EstimatePdfInput } from './estimateHtml.ts'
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
  assert.equal(issued.subject, 'Ridgeline Carpentry: Estimate E-0001')
  for (const text of ['Hi Pat Henley,', 'quote on Replace porch steps. Here is estimate E-0001.', 'Total: $911.63', 'Valid until Jan 8, 2027', 'The PDF is attached.'])
    assert.ok(issued.body.includes(text), `missing ${text}`)
  const draft = estimateMessage({ ...base, number: null, draft: true, customer: ' ', lines: [line('Labour', null)] })
  assert.equal(draft.subject, 'Ridgeline Carpentry: Draft estimate')
  assert.ok(draft.body.startsWith('Hi,'))
  assert.ok(draft.body.includes('isn’t final yet'))
  assert.ok(draft.body.includes('Total so far: $0.00 (doesn’t include 1 item with a price to follow)'))
  // Friendly, from saved details only: the saved phone for questions, signed with the business name (PM, 2026-12-17).
  assert.ok(issued.body.endsWith(`Thanks,\n${base.profile.name}`))
  assert.ok(base.profile.phone ? issued.body.includes(`call me at ${base.profile.phone}`) : issued.body.includes('just reply to this message'))
  const noPhone = estimateMessage({ ...base, profile: { ...base.profile, phone: ' ' } })
  assert.ok(noPhone.body.includes('just reply to this message') && !noPhone.body.includes('call me'))
})

test('the text message says who it is from first, lists the figures and points to the PDF (PM, 2026-12-17)', () => {
  const text = textMessage(base)
  assert.ok(text.startsWith('Hi Pat Henley, this is Ridgeline Carpentry.'))
  for (const part of ['Here’s your estimate E-0001 for Replace porch steps:', '• Remove old steps: $150.00', '• New steps: $700.00',
    'Sales tax (7.25%): $61.63', 'Total: $911.63', 'Valid until Jan 8, 2027', 'The full estimate is attached as a PDF.',
    `call ${sampleProfile.phone}`, 'Thanks for the chance to quote!'])
    assert.ok(text.includes(part), `missing ${part}`)
  // Quantities and rates show when they explain the amount; an unpriced line says so and nothing is guessed.
  const detailed = textMessage({ ...base, lines: [{ ...line('Labor', 6500), quantity: 16000, unit: 'hour' }, line('Patch holes', null)] })
  assert.ok(detailed.includes('• Labor: 16 hours × $65.00 = $1,040.00'))
  assert.ok(detailed.includes('• Patch holes: price to follow'))
  assert.ok(detailed.includes('Total so far: $1,115.40'))
  // Long estimates list the first lines and leave the rest to the PDF.
  const many = textMessage({ ...base, lines: Array.from({ length: TEXT_LINES + 2 }, (_, i) => line(`Item ${i + 1}`, 1000)) })
  assert.ok(many.includes(`• Item ${TEXT_LINES}:`) && !many.includes(`• Item ${TEXT_LINES + 1}:`))
  assert.ok(many.includes('• …and 2 more items in the PDF'))
  // Draft and invoice wording; no customer name, no phone.
  const draft = textMessage({ ...base, number: null, draft: true, customer: ' ', profile: { ...sampleProfile, phone: '' } })
  assert.ok(draft.startsWith('Hi, this is Ridgeline Carpentry.'))
  assert.ok(draft.includes('draft estimate') && draft.includes('The full draft is attached as a PDF. Any questions, just reply here.'))
  assert.ok(!draft.includes('Valid until'))
  const invoice = textMessage({ ...base, number: 'INV-0001', invoice: { dueDays: 14, dueDate: new Date(2026, 11, 23), fromEstimate: 'E-0001' } })
  assert.ok(invoice.includes('Here’s invoice INV-0001 for Replace porch steps:') && invoice.includes('Due Dec 23, 2026'))
  assert.ok(invoice.includes('Thank you for your business!') && !invoice.includes('Valid until'))
})

test('the PDF shows the logo when there is one, and never puts anything else in its place (PM, 2026-12-17)', () => {
  const logoSrc = 'data:image/png;base64,iVBORw0KGgo='
  const withLogo = estimateHtml({ ...base, logoSrc })
  assert.ok(withLogo.includes(`<img class="logo" src="${logoSrc}" alt="">`))
  assert.ok(!withLogo.includes('<div class="mark">'))
  assert.ok(estimateHtml(base).includes('<div class="mark">RC</div>'))
  for (const bad of ['data:image/png;base64,abc" onerror="x', 'file:///etc/passwd', 'https://example.com/logo.png', 'data:text/html;base64,PHNjcmlwdD4='])
    assert.ok(!estimateHtml({ ...base, logoSrc: bad }).includes('<img'), `rejected ${bad}`)
})

test('only an issued estimate text asks for a Y, C or N reply (PM, 2026-12-17)', () => {
  assert.ok(textMessage(base).includes(REPLY_CODES))
  assert.ok(!textMessage({ ...base, number: null, draft: true }).includes(REPLY_CODES))
  assert.ok(!textMessage({ ...base, number: 'INV-0001', invoice: { dueDays: 14, dueDate: new Date(2026, 11, 23), fromEstimate: 'E-0001' } }).includes(REPLY_CODES))
})

test('a draft invoice is worded as a draft invoice in the text and the email (PM, 2026-12-17)', () => {
  const input = { ...base, number: null, draft: true, invoice: { dueDays: 14, dueDate: new Date(2026, 11, 23), fromEstimate: 'E-0001' } }
  const text = textMessage(input)
  assert.ok(text.includes('Here’s a draft invoice for Replace porch steps, so you can check it before I send the final one:'))
  assert.ok(text.includes('The full draft invoice is attached as a PDF.') && !text.includes(REPLY_CODES) && !text.includes('Due '))
  const mail = estimateMessage(input)
  assert.equal(mail.subject, 'Ridgeline Carpentry: Draft invoice')
  assert.ok(mail.body.includes('Here is a draft invoice for Replace porch steps'))
  assert.equal(estimateFileName(null, 'Pat Henley', 'Invoice'), 'Invoice draft - Pat Henley.pdf')
})
