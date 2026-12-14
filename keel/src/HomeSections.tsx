// Home: Needs action and This month (PRD R-38; S-55; D-49, D-54, D-68, D-70; ux-copy §3.9, M-30). The rules are in
// home.ts. PM, 2026-12-14: "start the rest of costs". Wording not in ux-copy is [H — copy].
// The costs card (M-30) shows here as well as on the job (D-68): dismissing it in either place clears both, because both
// read the same job_cost_prompts row.
import { YStack } from 'tamagui'
import { GoCard } from '@go-commerce/mobile-design-system'
import { CostPromptCard } from './CostScreens'
import type { NeedsAction } from './home'
import { money } from './money'
import { Helper, ListGroup, ListRow, MoneyRow, SheetTitle, Tag } from './ui'

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`

/** One Needs action row's words [H — copy]. The costs items render as the M-30 card instead. */
function rowText(item: Exclude<NeedsAction, { kind: 'noCosts' }>): { title: string; detail: string; tag: string } {
  switch (item.kind) {
    case 'overdue': return { title: `${item.number} is overdue`, detail: `${money(item.balance)} still owed · ${days(item.days)} past due`, tag: 'Overdue' }
    case 'accepted': return { title: `${item.number} was accepted`, detail: 'Ready to turn into an invoice', tag: 'Accepted' }
    case 'awaiting': return { title: `${item.number} has no answer yet`, detail: `Waiting ${days(item.days)}. Worth a follow-up?`, tag: 'Waiting' }
    case 'expiring': return { title: `${item.number} expires soon`,
      detail: item.days <= 0 ? 'Valid until today' : `Valid for ${days(item.days)} more`, tag: 'Expires soon' }
    case 'expired': return { title: `${item.number} expired with no answer`, detail: 'Extend or revise?', tag: 'Expired' }
    case 'unlinked': return { title: `${item.count} cost${item.count === 1 ? '' : 's'} not linked to a job`, detail: item.count === 1 ? 'Link it so the job’s profit is right' : 'Link them so each job’s profit is right', tag: 'Not linked' }
  }
}

export function NeedsActionSection({ items, jobTitle, onOpenJob, onOpenUnlinked, onAddCost, onDismissCosts, onStopCosts }: {
  items: NeedsAction[]
  jobTitle: (jobId: number) => string
  onOpenJob: (jobId: number) => void
  onOpenUnlinked: () => void
  onAddCost: (jobId: number) => void
  onDismissCosts: (jobId: number, free: boolean) => void
  onStopCosts: (jobId: number) => void
}) {
  if (items.length === 0) return null // an empty section is hidden (R-38)
  const rows = items.filter((i): i is Exclude<NeedsAction, { kind: 'noCosts' }> => i.kind !== 'noCosts')
  const costs = items.filter((i): i is Extract<NeedsAction, { kind: 'noCosts' }> => i.kind === 'noCosts')
  return (
    <YStack gap="$2">
      <SheetTitle>Needs action</SheetTitle>
      {rows.length > 0 && (
        <ListGroup>
          {rows.map((item, i) => {
            const text = rowText(item)
            const job = 'jobId' in item ? jobTitle(item.jobId) : ''
            return (
              <ListRow key={`${item.kind}-${'jobId' in item ? item.jobId : 'unlinked'}`} title={text.title}
                detail={job ? `${job} · ${text.detail}` : text.detail} last={i === rows.length - 1}
                accessibilityLabel={[text.title, job, text.detail, text.tag].filter(Boolean).join(', ')}
                icon={item.kind === 'unlinked' ? 'link' : item.kind === 'overdue' ? 'exclamationmark.circle' : 'doc.text'}
                extra={<Tag label={text.tag} flag={item.kind === 'overdue' || item.kind === 'expired'} />}
                onPress={() => (item.kind === 'unlinked' ? onOpenUnlinked() : onOpenJob(item.jobId))} />
            )
          })}
        </ListGroup>
      )}
      {costs.map((item) => (
        <YStack key={`costs-${item.jobId}`} gap="$1">
          <CostPromptCard job={jobTitle(item.jobId)} prompt={item.free ? { kind: 'free' } : { kind: 'quiet', canStop: item.canStop }}
            onAdd={() => onAddCost(item.jobId)} onDismiss={() => onDismissCosts(item.jobId, item.free)}
            onStop={() => onStopCosts(item.jobId)} />
        </YStack>
      ))}
    </YStack>
  )
}

/** This month (R-38): cash collected (net of refunds, D-54) and what's outstanding, the same figure as Invoices. */
export function ThisMonthCard({ cash, outstanding, overdue }: { cash: number; outstanding: number; overdue: number }) {
  if (cash === 0 && outstanding === 0) return null // nothing to show yet: hidden (R-38)
  return (
    <GoCard>
      <SheetTitle>This month</SheetTitle>
      <MoneyRow label="Cash collected" value={money(cash)} note="Payments minus refunds (net received)" />
      <MoneyRow label="Outstanding" value={money(outstanding)} note={overdue > 0 ? `${money(overdue)} of it overdue · the same as Invoices → Unpaid` : 'The same as Invoices → Unpaid'} />
    </GoCard>
  )
}
