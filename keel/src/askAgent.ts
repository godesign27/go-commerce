// Ask AI (DD-49): a full-screen chat for anything — "how do I…", "what's outstanding?".
// NOT AI in this build: fixed how-to answers plus figures read from the records on this iPhone. It never
// invents a figure; every amount it states is added up from the records it was given, and it says so.
// Customer and payment data stay on the device; nothing here calls an AI provider (see Q-64).
import { money } from './money.ts'

export type InvoiceState = 'Draft' | 'Unpaid' | 'Paid'

/** What Ask AI may read: one row per job, in the app's own words. */
export type AskRecord = { id: number; title: string; customer: string; stage: string; total: number; invoice: InvoiceState | null }

export type AskAction =
  | { kind: 'newEstimate'; label: string }
  | { kind: 'showInvoices'; label: string; filter: 'Unpaid' | 'Paid' | 'All' }
  | { kind: 'showJobs'; label: string }
  | { kind: 'openJob'; label: string; id: number }

export type AskReply = { text: string; actions: AskAction[] }

export const ASK_SUGGESTIONS = [
  'What invoices are outstanding?',
  'How do I make an estimate?',
  'How do I record a payment?',
  'What did I get paid?',
]

export function askGreeting(name: string): string {
  return `Ask me anything about ${name} or your jobs. For example, how to do something, or what’s still owed.`
}

const has = (text: string, pattern: RegExp) => pattern.test(text)

export function ask(message: string, records: AskRecord[], name: string): AskReply {
  const text = message.toLowerCase().replace(/[‘’]/g, "'").trim()
  const unpaid = records.filter((r) => r.invoice === 'Unpaid')
  const paid = records.filter((r) => r.invoice === 'Paid')
  const open = records.filter((r) => r.invoice !== 'Paid')
  const sum = (list: AskRecord[]) => money(list.reduce((total, r) => total + r.total, 0))
  const list = (rows: AskRecord[]) => rows.map((r) => `• ${r.customer}: ${r.title}, ${money(r.total)}`).join('\n')
  const source = `Added up from the ${records.length} ${records.length === 1 ? 'record' : 'records'} on this iPhone.`

  // How-to questions first: "how do I invoice" is about the steps, not the figures.
  const howTo = has(text, /\b(?:how|where|can i|what do i|help|steps?)\b/)

  if (howTo && has(text, /\b(?:estimate|quote|bid|new job|add a job)\b/)) {
    return {
      text: `Tap New, then Tap to talk and say what the job is: the rooms or areas, the work, how long, and the materials. Rather type? Tap “Type a message instead”. ${name} drafts the estimate and asks about anything missing. You check it, then save.`,
      actions: [{ kind: 'newEstimate', label: 'Start an estimate' }],
    }
  }
  if (howTo && has(text, /\b(?:payment|paid|pay)\b/)) {
    return {
      text: 'Open the invoice in Invoices, then tap Record a payment and confirm the amount. Only record money you’ve actually received.',
      actions: [{ kind: 'showInvoices', label: 'Show unpaid invoices', filter: 'Unpaid' }],
    }
  }
  if (howTo && has(text, /\b(?:invoice|bill)\b/)) {
    return {
      text: 'When the customer says yes to an estimate, open the job, tap Mark accepted, then Convert to invoice. Review it, issue it, then share it.',
      actions: [{ kind: 'showJobs', label: 'Show jobs' }],
    }
  }
  if (howTo && has(text, /\b(?:share|send)\b/)) {
    return {
      text: 'Open the job and tap Review. Issue it to make it final, then tap Share. Issuing doesn’t send anything; sharing is always your choice.',
      actions: [{ kind: 'showJobs', label: 'Show jobs' }],
    }
  }
  if (howTo && has(text, /\b(?:cost|costs|profit|made|margin)\b/)) {
    return {
      text: 'Open a paid invoice and add what the job cost you. You’ll see what it made before your own time.',
      actions: [{ kind: 'showInvoices', label: 'Show paid invoices', filter: 'Paid' }],
    }
  }

  if (has(text, /\b(?:outstanding|owed|owe|owing|unpaid|overdue|due|waiting|receivable)\b/)) {
    if (!unpaid.length) return { text: `Nothing is outstanding. ${source}`, actions: [] }
    return {
      text: `${unpaid.length} ${unpaid.length === 1 ? 'invoice is' : 'invoices are'} unpaid, ${sum(unpaid)} in all:\n${list(unpaid)}\n${source}`,
      actions: [{ kind: 'showInvoices', label: 'Show unpaid invoices', filter: 'Unpaid' }],
    }
  }
  if (has(text, /\b(?:paid|earned|received|got paid|income|revenue|made)\b/)) {
    if (!paid.length) return { text: `No invoices are paid yet. ${source}`, actions: [] }
    return {
      text: `${paid.length} ${paid.length === 1 ? 'invoice is' : 'invoices are'} paid, ${sum(paid)} in all:\n${list(paid)}\n${source}`,
      actions: [{ kind: 'showInvoices', label: 'Show paid invoices', filter: 'Paid' }],
    }
  }
  if (has(text, /\b(?:open|jobs?|active|in progress|drafts?)\b/)) {
    if (!open.length) return { text: `No open jobs. ${source}`, actions: [{ kind: 'newEstimate', label: 'Start an estimate' }] }
    return {
      text: `${open.length} open ${open.length === 1 ? 'job' : 'jobs'}:\n${open.map((r) => `• ${r.title} (${r.customer}): ${r.stage}`).join('\n')}\n${source}`,
      actions: [{ kind: 'showJobs', label: 'Show jobs' }],
    }
  }
  const customer = records.find((r) => r.customer && text.includes(r.customer.toLowerCase().split(' ')[0]))
  if (customer) {
    const theirs = records.filter((r) => r.customer === customer.customer)
    return {
      text: `${customer.customer}:\n${theirs.map((r) => `• ${r.title}: ${r.stage}, ${money(r.total)}`).join('\n')}\n${source}`,
      actions: [{ kind: 'openJob', label: `Open ${customer.title}`, id: customer.id }],
    }
  }
  if (has(text, /^(?:hi|hello|hey|thanks|thank you)\b/)) {
    return { text: 'Hi. Ask me how to do something, or about your jobs and invoices.', actions: [] }
  }
  return {
    text: `I can’t answer that yet. This test build answers how-to questions about estimates, invoices and payments, and questions about your jobs, like “What invoices are outstanding?”`,
    actions: [],
  }
}
