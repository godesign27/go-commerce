import identity from './identity.json'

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

export const sampleJobs: Job[] = [
  { id: 1, title: 'Replace porch steps', customer: 'Pat Henley', stage: 'Draft', total: 85000, cost: null },
  { id: 2, title: 'Repair the garden gate', customer: 'Sam Rivera', stage: 'Invoice shared', total: 34000, cost: null },
  { id: 3, title: 'Install laundry shelves', customer: 'Jordan Ellis', stage: 'Paid', total: 42000, cost: 11600 },
  { id: 4, title: 'Paint the back fence', customer: 'Avery Chen', stage: 'Invoiced', total: 61050, cost: null },
  { id: 5, title: 'Fix the kitchen faucet', customer: 'Morgan Diaz', stage: 'Paid', total: 18500, cost: 4200 },
]
