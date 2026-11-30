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

export function cents(value: string): number | null {
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(value.trim())) return null
  const [whole, fraction = ''] = value.trim().split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export function money(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value / 100)
}

export function isOwed(job: Job): boolean {
  return job.stage === 'Invoiced' || job.stage === 'Invoice shared'
}

export const sampleJobs: Job[] = [
  { id: 1, title: 'Replace porch steps', customer: 'Pat Henley', stage: 'Draft', total: 85000, cost: null },
  { id: 2, title: 'Repair the garden gate', customer: 'Sam Rivera', stage: 'Invoice shared', total: 34000, cost: null },
  { id: 3, title: 'Install laundry shelves', customer: 'Jordan Ellis', stage: 'Paid', total: 42000, cost: 11600 },
]
