// Ask AI fixtures: figures come only from the records given. Run with: npm run test:money
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ask, type AskRecord } from './askAgent.ts'

const records: AskRecord[] = [
  { id: 1, title: 'Replace porch steps', customer: 'Pat Henley', stage: 'Draft', total: 85000, invoice: null },
  { id: 2, title: 'Repair the garden gate', customer: 'Sam Rivera', stage: 'Invoice shared', total: 34000, invoice: 'Unpaid' },
  { id: 4, title: 'Paint the back fence', customer: 'Avery Chen', stage: 'Invoiced', total: 61050, invoice: 'Unpaid' },
  { id: 3, title: 'Install laundry shelves', customer: 'Jordan Ellis', stage: 'Paid', total: 42000, invoice: 'Paid' },
]

test('outstanding invoices are listed and added up exactly', () => {
  const reply = ask("What's my outstanding invoices?", records, 'Keel')
  assert.match(reply.text, /2 invoices are unpaid, \$950\.50 in all/)
  assert.match(reply.text, /Sam Rivera: Repair the garden gate, \$340\.00/)
  assert.match(reply.text, /from the 4 records on this iPhone/)
  assert.deepEqual(reply.actions[0], { kind: 'showInvoices', label: 'Show unpaid invoices', filter: 'Unpaid' })
})

test('nothing owed says so rather than inventing a figure', () => {
  assert.match(ask('anything outstanding?', records.filter((r) => r.invoice !== 'Unpaid'), 'Keel').text, /^Nothing is outstanding/)
})

test('how-to questions get steps, not figures', () => {
  const reply = ask('How do I record a payment?', records, 'Keel')
  assert.match(reply.text, /Record a payment/)
  assert.doesNotMatch(reply.text, /\$/)
  assert.equal(ask('how do I make a quote', records, 'Keel').actions[0].kind, 'newEstimate')
})

test('paid totals and questions about one customer', () => {
  assert.match(ask('What did I get paid?', records, 'Keel').text, /1 invoice is paid, \$420\.00 in all/)
  assert.match(ask('What about Avery?', records, 'Keel').text, /Avery Chen:\n• Paint the back fence: Invoiced, \$610\.50/)
})

test('an unknown question is answered honestly', () => {
  assert.match(ask('What will the weather be tomorrow?', records, 'Keel').text, /^I can’t answer that yet/)
})
