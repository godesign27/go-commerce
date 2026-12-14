import identity from './identity.json'
import { newLineKey, totals, type EstimateLine, type TaxChoice } from './estimate'

export const APP_NAME = identity.name

const stages = ['Draft', 'Issued, not shared', 'Shared', 'Accepted', 'Invoice draft',
  'Invoiced', 'Invoice shared', 'Paid'] as const

export type Stage = typeof stages[number]

export type Job = {
  id: number
  title: string
  customer: string
  stage: Stage
  total: number
  cost: number | null
  /** The estimate's lines. Total is always totals(lines, tax).total. */
  lines: EstimateLine[]
  tax: TaxChoice
}

export function advance(job: Job, expected: Stage): Job {
  if (job.stage !== expected || expected === 'Paid') return job
  return { ...job, stage: stages[stages.indexOf(expected) + 1] }
}

export function isOwed(job: Job): boolean {
  return job.stage === 'Invoiced' || job.stage === 'Invoice shared'
}

/** An invoice is unpaid once it's issued and until a payment is recorded. Jobs that aren't invoices yet: null. */
export function invoiceState(job: Job): 'Draft' | 'Unpaid' | 'Paid' | null {
  if (job.stage === 'Paid') return 'Paid'
  if (isOwed(job)) return 'Unpaid'
  if (job.stage === 'Invoice draft') return 'Draft'
  return null
}

const line = (description: string, quantity: number, unit: EstimateLine['unit'], rate: number): EstimateLine =>
  ({ key: newLineKey(), description, quantity, unit, rate, taxable: false })

/** A practice job whose total comes from its lines, so the two can never disagree. */
export function practiceJob(job: Omit<Job, 'total' | 'tax'> & { tax?: TaxChoice }): Job {
  const tax = job.tax ?? { kind: 'none' }
  return { ...job, tax, total: totals(job.lines, tax).total }
}

// Synthetic records only. Totals: $850.00, $340.00, $420.00, $610.50, $185.00.
export const sampleJobs: Job[] = [
  practiceJob({ id: 1, title: 'Replace porch steps', customer: 'Pat Henley', stage: 'Draft', cost: null, lines: [
    line('Remove the old steps and haul away', 1000, 'each', 15000),
    line('Build and fit new steps: 3 treads, stringers and risers', 1000, 'each', 52000),
    line('Materials: pressure-treated lumber and fixings', 1000, 'each', 18000),
  ] }),
  practiceJob({ id: 2, title: 'Repair the garden gate', customer: 'Sam Rivera', stage: 'Invoice shared', cost: null, lines: [
    line('Labour: rehang the gate', 2000, 'hour', 8500),
    line('New hinges and latch', 1000, 'each', 17000),
  ] }),
  practiceJob({ id: 3, title: 'Install laundry shelves', customer: 'Jordan Ellis', stage: 'Paid', cost: 11600, lines: [
    line('Install laundry shelves', 1000, 'each', 42000),
  ] }),
  practiceJob({ id: 4, title: 'Paint the back fence', customer: 'Avery Chen', stage: 'Invoiced', cost: null, lines: [
    line('Paint the back fence', 1000, 'each', 61050),
  ] }),
  practiceJob({ id: 5, title: 'Fix the kitchen faucet', customer: 'Morgan Diaz', stage: 'Paid', cost: 4200, lines: [
    line('Fix the kitchen faucet', 1000, 'each', 18500),
  ] }),
]
