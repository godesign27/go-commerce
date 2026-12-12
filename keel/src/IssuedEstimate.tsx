// Issuing and the issued estimate (PRD R-17 to R-19, G-04, G-05; copy ux-copy M-06, M-08, M-09, M-13) [H — copy where
// marked]. PM, 2026-12-11: "Issue + share the PDF". Revise, accept or decline, and expiry aren't built yet, so the copy
// never offers them.
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { EstimateDocument } from './EstimateDocument'
import { JobSummary } from './JobSummary'
import { SHARED_VIA, validUntil, type IssuedEstimate } from './issue'
import { estimateNumber, formatDate, addDays, type BusinessProfile } from './profile'
import { chooseShareMethod, shareEstimate } from './sharePdf'
import { recordShared, nextEstimateSequence, type LocalDraft } from './drafts'
import { totals, toFollowNote } from './estimate'
import { money } from './money'
import { Badge } from './icons'
import { Body, Helper, MoneyRow, Notice, Screen, SheetTitle, Title } from './ui'

/** "Dec 11, 4:12 PM" */
function when(at: number): string {
  const date = new Date(at)
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${formatDate(date)}, ${time}`
}

/**
 * G-04: the issue confirmation (M-06). Nothing is issued until Issue estimate is tapped. The number shown is the next
 * one; storage takes it for real in the same step that saves the estimate.
 */
export function IssueConfirm({ draft, profile, issuing, onIssue, onEdit, onCancel }: {
  draft: LocalDraft; profile: BusinessProfile; issuing: boolean
  onIssue: () => void; onEdit: () => void; onCancel: () => void
}) {
  const [sequence, setSequence] = useState<number>()
  useEffect(() => { void nextEstimateSequence().then(setSequence, () => undefined) }, [])
  const number = sequence ? estimateNumber(sequence) : 'the next number'
  const sums = totals(draft.lines, draft.tax)
  const said = draft.lines.filter((line) => line.rate !== null && line.source === 'said').length
  const yours = draft.lines.filter((line) => line.rate !== null && line.source !== 'said').length
  useEffect(() => { AccessibilityInfo.announceForAccessibility(`Issue estimate ${number}?`) }, [sequence])
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: issuing, onPress: onCancel },
      { key: 'edit', symbol: 'square.and.pencil', fallback: '✎', label: 'Edit', disabled: issuing, onPress: onEdit },
      { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: 'Issue estimate', primary: true, loading: issuing,
        disabled: !sequence, onPress: onIssue },
    ]} />}>
      <YStack gap="$1">
        <Title>{`Issue estimate ${number}?`}</Title>
        <Helper>Issuing makes it final: it gets a number and can’t be edited after.</Helper>
      </YStack>
      <GoCard>
        <MoneyRow label="To" value={draft.customer} />
        <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total
          note={sums.unpriced ? toFollowNote(sums.unpriced) : undefined} />
        <MoneyRow label="Valid until" value={formatDate(addDays(new Date(), profile.expiryDays))} />
      </GoCard>
      <YStack gap="$2">
        <Body>{`This version is fixed and numbered ${number}. The number is never reused.`}</Body>
        {/* M-06 says "To change it later, you revise it…"; Revise isn't in this build, so it says so [H — copy]. */}
        <Body>Revising an issued estimate isn’t in this test build yet, so check it now. Tap Edit to change anything.</Body>
        <Body>Issuing doesn’t send it. You choose who gets it next.</Body>
      </YStack>
      {/* M-06's "Where the prices came from", without saved rates (not in this build) [H — copy]. */}
      <Notice title="Where the prices came from" icon="info.circle">
        {`${[said ? `${said} ${said === 1 ? 'line' : 'lines'} with a price you said` : '', yours ? `${yours} set by you` : '']
          .filter(Boolean).join(', ') || 'No line has a price yet'}. No price was estimated by AI. Totals are worked out by Keel’s money engine.`}
      </Notice>
    </Screen>
  )
}

/** The issued estimate: read only, exactly as issued (R-17, R-18). Share sends the final PDF (R-19). */
export function IssuedView({ estimate, justIssued, onShared, onClose }: {
  estimate: IssuedEstimate
  /** Show M-08 once, straight after issuing. */
  justIssued: boolean
  onShared: (estimate: IssuedEstimate) => void
  onClose: () => void
}) {
  const [sharing, setSharing] = useState(false)
  const [notice, setNotice] = useState(justIssued ? 'issued' : '')
  useEffect(() => {
    if (justIssued) AccessibilityInfo.announceForAccessibility(`Estimate ${estimate.number} issued. Not shared yet.`)
  }, [])

  async function share() {
    const method = await chooseShareMethod(false)
    if (!method) return
    setSharing(true)
    try {
      const outcome = await shareEstimate({
        profile: estimate.profile, number: estimate.number, date: new Date(estimate.issuedAt), customer: estimate.customer,
        title: estimate.title, lines: estimate.lines, tax: estimate.tax, notes: estimate.notes, draft: false,
      }, method)
      if (outcome === 'sent') return await shared(SHARED_VIA[method])
      if (outcome === 'unknown') {
        // The share sheet can't say whether it went, so Keel asks (R-19: never "delivered") [H — copy].
        Alert.alert('Did you send it?', 'The share screen can’t tell Keel. Say yes only if you sent the estimate.', [
          { text: 'Not yet', style: 'cancel', onPress: () => setNotice('cancelled') },
          { text: 'Yes, I sent it', onPress: () => void shared(SHARED_VIA.pdf) },
        ])
        return
      }
      if (outcome === 'cancelled' || outcome === 'saved') {
        setNotice('cancelled')
        AccessibilityInfo.announceForAccessibility('Share cancelled. Issued, not shared.')
      }
    } catch (error) {
      Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
    } finally {
      setSharing(false)
    }
  }

  async function shared(via: string) {
    const next = await recordShared(estimate, via)
    onShared(next)
    setNotice('shared')
    AccessibilityInfo.announceForAccessibility(`Shared via ${via}. Shown as shared, not delivered.`)
  }

  const isShared = estimate.sharedAt !== null
  const sums = totals(estimate.lines, estimate.tax)
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to Home', disabled: sharing, onPress: onClose },
      { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: isShared ? 'Share again' : 'Share estimate',
        hint: 'You choose who gets it.', primary: true, loading: sharing, onPress: () => void share() },
    ]} />}>
      {notice === 'issued' && (
        <Notice title={`Estimate ${estimate.number} issued`} icon="checkmark.seal.fill">
          Version 1 is fixed and numbered. It hasn’t been shared yet.
        </Notice>
      )}
      {notice === 'cancelled' && (
        <Notice title="Issued, not shared">
          {`Estimate ${estimate.number} is issued and on record. Nobody has it yet. Share it from here any time.`}
        </Notice>
      )}
      {notice === 'shared' && estimate.sharedAt !== null && (
        <Notice title={`Shared via ${estimate.sharedVia}`} icon="paperplane.fill">
          {`${when(estimate.sharedAt)}. Shown as shared, not delivered.`}
        </Notice>
      )}
      <GoCard>
        <JobSummary lines={false}
          job={{ title: estimate.title, customer: estimate.customer, stage: isShared ? 'Shared' : 'Issued, not shared',
            total: sums.total, lines: estimate.lines, tax: estimate.tax }}
          tag={`${estimate.number} · ${isShared ? 'Shared' : 'Issued, not shared'}`}
          next={isShared
            ? `Shared via ${estimate.sharedVia} · ${when(estimate.sharedAt!)}. Recording their answer isn’t in this test build yet.`
            : `Share the estimate with ${estimate.customer}.`} />
      </GoCard>
      <XStack gap="$3" alignItems="center">
        <Badge name="lock.fill" quiet />
        <YStack flex={1}>
          <SheetTitle>{`Estimate ${estimate.number}`}</SheetTitle>
          <Helper>{`Issued ${when(estimate.issuedAt)} · valid until ${formatDate(validUntil(estimate))}. It can’t be edited.`}</Helper>
        </YStack>
      </XStack>
      <EstimateDocument profile={estimate.profile} number={estimate.number} date={new Date(estimate.issuedAt)}
        customer={estimate.customer} title={estimate.title} notes={estimate.notes} lines={estimate.lines} tax={estimate.tax}
        sums={sums} draft={false} onSetUpProfile={() => undefined} />
    </Screen>
  )
}
