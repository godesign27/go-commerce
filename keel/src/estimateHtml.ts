// The estimate PDF's page (R-18), as HTML for expo-print. Pure: no I/O, so it's tested in node.
// It holds the same content as EstimateDocument.tsx, laid out for US Letter paper.
// Every value from the operator or the customer is escaped: a job title is never markup.
import { lineAmount, taxRateText, toFollowNote, totals, unitText, type EstimateLine, type TaxChoice } from './estimate.ts'
import { money } from './money.ts'
import { addDays, contactLines, formatDate, initials, type BusinessProfile } from './profile.ts'

export type EstimatePdfInput = {
  profile: BusinessProfile
  /** Null on a draft: the PDF then says it has no number yet. */
  number: string | null
  date: Date
  customer: string
  title: string
  lines: EstimateLine[]
  tax: TaxChoice
  draft: boolean
  /** The operator's notes to the customer, printed as written. */
  notes?: string
  /** A revision's header line: "Version 2 · replaces version 1 of Nov 28, 2026" (R-21) [H]. */
  replaces?: string
  /** Set when this is an invoice (R-22 to R-24): due date and the estimate version it came from. No pay link yet (R-28). */
  invoice?: { dueDays: number; dueDate: Date; fromEstimate: string }
}

/** The payment line on an invoice [H — copy]; the same words as the on-screen document. */
export function invoicePayment(invoice: NonNullable<EstimatePdfInput['invoice']>): string {
  return invoice.dueDays === 0 ? 'Payment is due on receipt.' : `Payment is due by ${formatDate(invoice.dueDate)}.`
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

/** A file name the share sheet shows, e.g. "Estimate E-0001 - Pat Henley.pdf" or "Invoice INV-0001 - Pat Henley.pdf". */
export function estimateFileName(number: string | null, customer: string, kind: 'Estimate' | 'Invoice' = 'Estimate'): string {
  const safe = (text: string) => text.replace(/[^A-Za-z0-9 .,'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60)
  return `${[kind, number ? safe(number) : 'draft', '-', safe(customer) || 'customer'].join(' ')}.pdf`
}

export function estimateHtml(input: EstimatePdfInput): string {
  const { profile, number, date, customer, title, lines, tax, draft, notes = '', replaces, invoice } = input
  const e = escapeHtml
  const kind = invoice ? 'Invoice' : 'Estimate'
  const sums = totals(lines, tax)
  const validUntil = formatDate(addDays(date, profile.expiryDays))
  const rows = lines.map((line, index) => {
    const amount = lineAmount(line)
    const quantity = line.quantity === null ? 'Quantity missing' : unitText(line.quantity, line.unit)
    return `<tr>
      <td>${e(line.description.trim() || `Line ${index + 1}`)}${line.extra ? '<div class="muted extra">Additional work</div>' : ''}</td>
      <td class="num">${e(quantity)}</td>
      <td class="num">${line.rate === null ? '—' : e(money(line.rate))}</td>
      <td class="num">${amount === null ? 'Price to follow' : e(money(amount))}</td>
    </tr>`
  }).join('')
  const taxLabel = tax.kind === 'rate' ? `${tax.label} (${taxRateText(tax.rate)})` : 'Tax'
  const taxValue = tax.kind === 'unset' ? 'Not set' : money(sums.tax)
  const payment = profile.paymentDays === 0 ? 'Payment is due when the work is done.'
    : `Payment is due within ${profile.paymentDays} days of the invoice.`

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${e(estimateFileName(number, customer, kind).replace(/\.pdf$/, ''))}</title>
<style>
  @page { size: letter; margin: 0.5in; } /* iOS uses the print call's margins instead */
  * { box-sizing: border-box; }
  body { font-family: -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif; color: #111827; font-size: 11pt; line-height: 1.45; margin: 0; }
  .watermark { position: fixed; top: 38%; left: 0; right: 0; text-align: center; font-size: 110pt; font-weight: 800; color: rgba(17,24,39,0.06); transform: rotate(-24deg); }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding-bottom: 18px; border-bottom: 1.5px solid #111827; }
  .brand { display: flex; gap: 14px; align-items: flex-start; }
  .mark { width: 52px; height: 52px; border: 1.5px solid #111827; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 17pt; flex: none; }
  .name { font-size: 17pt; font-weight: 700; margin: 0 0 4px; }
  .muted { color: #4b5563; }
  .doc { text-align: right; }
  .doc h1 { font-size: 20pt; letter-spacing: 0.08em; margin: 0 0 6px; text-transform: uppercase; }
  .label { font-size: 8pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #6b7280; margin: 0 0 3px; }
  .meta { display: flex; gap: 48px; padding: 18px 0; }
  .job { font-size: 13pt; font-weight: 600; margin: 0 0 12px; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-size: 8pt; letter-spacing: 0.08em; text-transform: uppercase; color: #6b7280; border-bottom: 1.5px solid #111827; padding: 6px 0; }
  td { padding: 9px 0; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
  th.num, td.num { text-align: right; padding-left: 16px; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .totals { margin-left: auto; width: 46%; margin-top: 12px; }
  .totals div { display: flex; justify-content: space-between; padding: 4px 0; font-variant-numeric: tabular-nums; }
  .totals .total { border-top: 1.5px solid #111827; margin-top: 4px; padding-top: 8px; font-weight: 700; font-size: 13pt; }
  .notes { margin-top: 24px; }
  .notes p { margin: 0; white-space: pre-line; }
  .follow { text-align: right; font-size: 9.5pt; color: #4b5563; margin-top: 4px; }
  .extra { font-size: 9pt; }
  .terms { margin-top: 28px; padding-top: 12px; border-top: 1px solid #e5e7eb; }
  .terms p { margin: 0 0 4px; }
  tr { page-break-inside: avoid; }
</style></head>
<body>
${draft ? '<div class="watermark">DRAFT</div>' : ''}
<header>
  <div class="brand">
    <div class="mark">${e(initials(profile.name))}</div>
    <div>
      <p class="name">${e(profile.name)}</p>
      ${contactLines(profile).map((line) => `<div class="muted">${e(line)}</div>`).join('')}
    </div>
  </div>
  <div class="doc">
    <h1>${kind}</h1>
    <div><strong>${number ? e(number) : 'Draft · no number yet'}</strong></div>
    ${replaces ? `<div class="muted">${e(replaces)}</div>` : ''}
    ${invoice ? `<div class="muted">From estimate ${e(invoice.fromEstimate)}</div>` : ''}
    <div class="muted">Date: ${e(formatDate(date))}</div>
    ${invoice ? `<div class="muted">Due: ${invoice.dueDays === 0 ? 'on receipt' : e(formatDate(invoice.dueDate))}</div>`
      : `<div class="muted">Valid until: ${e(validUntil)}</div>`}
  </div>
</header>
<section class="meta">
  <div><p class="label">${invoice ? 'Bill to' : 'Prepared for'}</p><div><strong>${e(customer.trim() || '—')}</strong></div></div>
</section>
<p class="label">Job</p>
<p class="job">${e(title.trim() || 'Untitled job')}</p>
<table>
  <thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
  <tbody>${rows}</tbody>
</table>
<div class="totals">
  <div><span>Subtotal</span><span>${e(money(sums.subtotal))}</span></div>
  <div><span>${e(taxLabel)}</span><span>${e(taxValue)}</span></div>
  <div class="total"><span>${sums.unpriced ? 'Total so far' : 'Total'}</span><span>${e(money(sums.total))}</span></div>
</div>
${sums.unpriced ? `<p class="follow">${e(toFollowNote(sums.unpriced))}</p>` : ''}
${notes.trim() ? `<section class="notes"><p class="label">Notes</p><p>${e(notes.trim())}</p></section>` : ''}
<section class="terms">
  <p class="label">Terms</p>
  ${invoice ? `<p class="muted">${e(invoicePayment(invoice))}</p>` : `<p class="muted">This price is valid until ${e(validUntil)}.</p>
  <p class="muted">${e(payment)}</p>`}
  ${profile.footer ? `<p class="muted">${e(profile.footer)}</p>` : ''}
</section>
</body></html>`
}

/**
 * The words that go with the PDF in a text or email. Built only from saved details, never by AI.
 * Wording is [H] until ux-copy covers sharing.
 */
export function estimateMessage(input: EstimatePdfInput): { subject: string; body: string } {
  const { profile, number, customer, title, lines, tax, draft, date, invoice } = input
  const sums = totals(lines, tax)
  const hello = customer.trim() ? `Hi ${customer.trim()},` : 'Hi,'
  const job = title.trim() || 'the job'
  const total = `${sums.unpriced ? 'Total so far' : 'Total'}: ${money(sums.total)}${sums.unpriced ? ` (${toFollowNote(sums.unpriced).replace(/\.$/, '').toLowerCase()})` : ''}`
  if (invoice && number && !draft) {
    // [H — copy] until ux-copy covers sharing an invoice. No pay link in this build (R-28).
    return {
      subject: `Invoice ${number} from ${profile.name}`,
      body: `${hello}\n\nHere is invoice ${number} for ${job}.\n\nTotal: ${money(sums.total)}\n${invoice.dueDays === 0 ? 'Due on receipt' : `Due ${formatDate(invoice.dueDate)}`}\n\nThe PDF is attached.\n\n${profile.name}`,
    }
  }
  if (draft || !number) {
    return {
      subject: `Draft estimate from ${profile.name}`,
      body: `${hello}\n\nHere is a draft estimate for ${job}, so we can check the details together. It isn’t final yet.\n\n${total}\n\nThe PDF is attached.\n\n${profile.name}`,
    }
  }
  return {
    subject: `Estimate ${number} from ${profile.name}`,
    body: `${hello}\n\nHere is estimate ${number} for ${job}.\n\n${total}\nValid until ${formatDate(addDays(date, profile.expiryDays))}\n\nThe PDF is attached.\n\n${profile.name}`,
  }
}
