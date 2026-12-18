// The top of a job: who it's for, where it is on the way from estimate to paid, what to do next, and what's in it
// (PM, 2026-12-11: "show more information at this moment … a graphic and icon") [H — design review, copy pending ux-copy].
// Every amount comes from the money engine (lineAmount, totals); nothing here works out money on its own.
// VoiceOver reads the progress as one line ("Step 2 of 5, Shared"); the drawing is decorative.
import { Text, View } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { Badge } from './icons'
import { lineAmount, taxRateText, totals, unitSpoken, unitText } from './estimate'
import { money } from './money'
import type { Job, Stage } from './practice'
import { Amount, Body, Helper, MoneyRow, SheetTitle, Tag, useColors } from './ui'

/** A small caps label inside the card (Overline is for list sections and sits outside a card). */
function Label({ children }: { children: string }) {
  const c = useColors()
  return <Text accessibilityRole="header" style={{ color: c.muted, fontSize: 12, lineHeight: 16, fontWeight: '600',
    letterSpacing: 0.6, textTransform: 'uppercase' }}>{children}</Text>
}

const MILESTONES = ['Estimate', 'Shared', 'Accepted', 'Invoiced', 'Paid'] as const

const STAGE: Record<Stage, { step: number; symbol: SFSymbol; label: string }> = {
  'Draft': { step: 0, symbol: 'doc.text', label: 'Estimate draft' },
  'Issued, not shared': { step: 0, symbol: 'checkmark.seal', label: 'Estimate issued' },
  'Shared': { step: 1, symbol: 'paperplane.fill', label: 'Estimate shared' },
  'Accepted': { step: 2, symbol: 'hand.thumbsup.fill', label: 'Accepted' },
  'Invoice draft': { step: 3, symbol: 'doc.plaintext', label: 'Invoice draft' },
  'Invoiced': { step: 3, symbol: 'doc.text.fill', label: 'Invoice issued' },
  'Invoice shared': { step: 3, symbol: 'clock.fill', label: 'Waiting for payment' },
  'Paid': { step: 4, symbol: 'checkmark.circle.fill', label: 'Paid' },
}

/** What the header needs: a sample job, or a real draft being edited. */
export type JobSummaryJob = Pick<Job, 'title' | 'customer' | 'stage' | 'total' | 'lines' | 'tax'>

/** One line on what to do now [H — copy]. */
function nextStep(job: JobSummaryJob): string {
  switch (job.stage) {
    case 'Draft': return 'Review the draft, then issue it. Issuing doesn’t send it.'
    case 'Issued, not shared': return `Share the estimate with ${job.customer}.`
    case 'Shared': return `Waiting on ${job.customer}. Record it when they say yes.`
    case 'Accepted': return 'Turn it into an invoice. Nothing is retyped.'
    case 'Invoice draft': return 'Review the invoice, then issue it.'
    case 'Invoiced': return `Share the invoice with ${job.customer}.`
    case 'Invoice shared': return `${money(job.total)} owed. Record the payment when it comes in.`
    case 'Paid': return 'Paid in full. Add your costs to see what the job made.'
  }
}

function Progress({ step }: { step: number }) {
  const c = useColors()
  return (
    <XStack accessible accessibilityLabel={`Step ${step + 1} of ${MILESTONES.length}, ${MILESTONES[step]}`} alignItems="flex-start">
      {MILESTONES.map((name, index) => {
        const done = index < step
        const current = index === step
        return (
          <YStack key={name} flex={1} alignItems="center" gap={6}>
            <XStack width="100%" alignItems="center" height={24}>
              <View style={{ flex: 1, height: 2, backgroundColor: index === 0 ? 'transparent' : index <= step ? c.action : c.border }} />
              <View style={{
                width: current ? 24 : 18, height: current ? 24 : 18, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
                backgroundColor: done || current ? c.action : c.surface, borderWidth: done || current ? 0 : 2, borderColor: c.border,
              }}>
                {done ? <SymbolView name="checkmark" tintColor={c.surface} size={10} weight="bold" fallback={<View />} /> : null}
                {current ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.surface }} /> : null}
              </View>
              <View style={{ flex: 1, height: 2, backgroundColor: index === MILESTONES.length - 1 ? 'transparent' : index < step ? c.action : c.border }} />
            </XStack>
            {/* Five labels share one row: at large text sizes they shrink to fit rather than clip to "Estim…" (PM, 2026-12-18).
                The tracker is one VoiceOver element that reads the full step name, and the next step is spelled out below. */}
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} maxFontSizeMultiplier={1.4}
              style={{ color: current ? c.color : c.muted, fontSize: 12, lineHeight: 16,
              fontWeight: current ? '700' : '400', textAlign: 'center', paddingHorizontal: 2 }}>{name}</Text>
          </YStack>
        )
      })}
    </XStack>
  )
}

/**
 * `lines`: show what's in the job. Off while the estimate itself is open below, or in the editor, so nothing shows twice.
 * `next` and `tag` replace the stage's own next step and tag, for a real draft whose next step differs in this build.
 */
export function JobSummary({ job, lines = true, next, tag }: { job: JobSummaryJob; lines?: boolean; next?: string; tag?: string }) {
  const c = useColors()
  const stage = STAGE[job.stage]
  const sums = totals(job.lines, job.tax)
  const label = job.stage === 'Paid' ? 'Received' : job.stage === 'Invoice shared' || job.stage === 'Invoiced' ? 'Owed'
    : sums.unpriced > 0 ? 'Total so far' : 'Total'
  return (
    <YStack gap="$3">
      <XStack gap="$3" alignItems="center">
        <Badge name={stage.symbol} size={52} />
        <YStack flex={1} minWidth={0} gap={2}>
          <SheetTitle>{job.title}</SheetTitle>
          <XStack gap="$1" alignItems="center">
            <SymbolView name="person.fill" tintColor={c.muted} size={13} fallback={<View />} />
            <Helper>{job.customer}</Helper>
          </XStack>
        </YStack>
      </XStack>

      <XStack justifyContent="space-between" alignItems="flex-end" gap="$2" flexWrap="wrap">
        <YStack gap={2}>
          <Label>{label}</Label>
          <Text style={{ color: c.color, fontSize: 30, lineHeight: 36, fontWeight: '700', fontVariant: ['tabular-nums'] }}>{money(job.total)}</Text>
        </YStack>
        <Tag label={tag ?? stage.label} flag />
      </XStack>

      <YStack borderRadius="$3" overflow="hidden" padding="$3" gap="$3" borderWidth={1} borderColor="$borderColor">
        <View pointerEvents="none" style={{ position: 'absolute', inset: 0, backgroundColor: c.action, opacity: 0.06 }} />
        <Progress step={stage.step} />
        <XStack gap="$2" alignItems="flex-start">
          <SymbolView name="arrow.turn.down.right" tintColor={c.action} size={15} weight="semibold" fallback={<View />} />
          <YStack flex={1} minWidth={0}><Body>{next ?? nextStep(job)}</Body></YStack>
        </XStack>
      </YStack>

      {lines && (
        <YStack gap="$1">
          <Label>{`What’s in it · ${job.lines.length} ${job.lines.length === 1 ? 'line' : 'lines'}`}</Label>
          {job.lines.map((line) => {
            const amount = lineAmount(line)
            const detail = line.quantity === null ? 'Quantity to add'
              : line.rate === null ? `${unitText(line.quantity, line.unit)} · Price to follow`
              : `${unitText(line.quantity, line.unit)} × ${money(line.rate)}`
            // Spoken in full ("square feet", not "sq ft"), as DD-75 asks.
            const spoken = line.quantity === null ? detail
              : line.rate === null ? `${unitSpoken(line.quantity, line.unit)}, price to follow`
              : `${unitSpoken(line.quantity, line.unit)} at ${money(line.rate)}`
            return (
              <XStack key={line.key} accessible accessibilityLabel={`${line.description}, ${spoken}${amount === null ? '' : `, ${money(amount)}`}`}
                gap="$2" alignItems="flex-start" paddingVertical={6} borderBottomWidth={1} borderColor="$borderColor">
                <YStack flex={1} minWidth={0} gap={2}>
                  <Body>{line.description}</Body>
                  <Helper>{detail}</Helper>
                </YStack>
                <Amount>{amount === null ? '—' : money(amount)}</Amount>
              </XStack>
            )
          })}
          {job.tax.kind === 'rate' && <MoneyRow label="Subtotal" value={money(sums.subtotal)} />}
          {job.tax.kind === 'rate' && <MoneyRow label={`${job.tax.label} ${taxRateText(job.tax.rate)}`} value={money(sums.tax)} />}
          <MoneyRow label="Total" value={money(sums.total)} total note={job.tax.kind === 'none' ? 'No tax' : undefined} />
        </YStack>
      )}
    </YStack>
  )
}
