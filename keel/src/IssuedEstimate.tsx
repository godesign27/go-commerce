// Issuing and the issued estimate (PRD R-17 to R-21, G-04, G-05, G-07; flows F-14 to F-16; copy ux-copy M-06, M-08,
// M-09, M-13, M-18, M-21, §3.7) [H — copy where marked]. PM, 2026-12-11: "Issue + share the PDF", then "Yes, build it"
// (accept, decline, expiry and revise), then "Yes, build it" again for invoices: Convert to invoice (R-22).
import { DateStepper } from './DateStepper'
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack, type StackAction } from './ActionStack'
import { EstimateDocument } from './EstimateDocument'
import { JobSummary } from './JobSummary'
import { SHARED_VIA, validUntil, type IssuedEstimate } from './issue'
import { estimateNumber, formatDate, addDays, type BusinessProfile } from './profile'
import { chooseShareMethod, shareEstimate } from './sharePdf'
import { clearAnswer, recordAnswer, recordShared, nextEstimateSequence, NotCurrent, type LocalDraft } from './drafts'
import { totals, toFollowNote } from './estimate'
import { money } from './money'
import { Badge, ButtonIcon } from './icons'
import {
  ACCEPT_HOW, DECLINE_REASONS, daysLeft, EXPIRES_SOON_DAYS, estimateState, replacesLine, stateLabel,
  type AcceptHow, type DeclineReason,
} from './versions'
import type { Invoice } from './invoices'
import { Body, Choice, Helper, ListGroup, ListRow, MoneyRow, Notice, Overline, Screen, SheetTitle, Title } from './ui'
import type { Stage } from './practice'
import { CostPromptCard, CostScreen, ProfitCardView } from './CostScreens'
import { costPrompt, dismissalCounts, jobProfit, type Cost } from './costs'
import { dismissPrompt, listCosts, loadPrompt, stopReminders, type PromptRecord } from './jobCosts'

/** "Dec 11, 2026, 4:12 PM" */
function when(at: number): string {
  const date = new Date(at)
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${formatDate(date)}, ${time}`
}

const dateOf = (at: number) => formatDate(new Date(at))
const expiryOf = (e: IssuedEstimate) => ({ issuedAt: e.issuedAt, expiryDays: e.profile.expiryDays, sharedAt: e.sharedAt, answer: e.answer })

/**
 * G-04: the issue confirmation (M-06). Nothing is issued until Issue is tapped. For version 1 the number shown is the
 * next one; storage takes it for real in the same step that saves the estimate. For a revision (`previous`, R-21) it
 * keeps the estimate's number with the next version (D-15). `extend`: the only change is the date (F-15).
 */
export function IssueConfirm({ draft, profile, issuing, previous, extend = false, onIssue, onEdit, onCancel }: {
  draft: LocalDraft; profile: BusinessProfile; issuing: boolean
  previous?: IssuedEstimate; extend?: boolean
  onIssue: () => void; onEdit: () => void; onCancel: () => void
}) {
  const [sequence, setSequence] = useState<number | undefined>(previous?.sequence)
  useEffect(() => { if (!previous) void nextEstimateSequence().then(setSequence, () => undefined) }, [])
  const version = previous ? previous.version + 1 : 1
  const number = sequence ? estimateNumber(sequence, version) : 'the next number'
  const base = sequence ? estimateNumber(sequence) : number
  const title = previous ? `Issue version ${version} of estimate ${base}?` : `Issue estimate ${number}?`
  const sums = totals(draft.lines, draft.tax)
  const said = draft.lines.filter((line) => line.rate !== null && line.source === 'said').length
  const saved = draft.lines.filter((line) => line.rate !== null && line.source === 'saved').length
  const yours = draft.lines.filter((line) => line.rate !== null && line.source === undefined).length
  const newUntil = addDays(new Date(), profile.expiryDays)
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [sequence])
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: issuing, onPress: onCancel },
      { key: 'edit', symbol: 'square.and.pencil', fallback: '✎', label: 'Edit', disabled: issuing, onPress: onEdit },
      { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: previous ? `Issue version ${version}` : 'Issue estimate',
        primary: true, loading: issuing, disabled: !sequence, onPress: onIssue },
    ]} />}>
      <YStack gap="$1">
        <Title>{title}</Title>
        <Helper>Issuing makes it final: it gets a number and can’t be edited after.</Helper>
      </YStack>
      {previous?.answer?.kind === 'accepted' && (
        <Notice title={`${previous.customer} accepted version ${previous.version}`} icon="exclamationmark.circle.fill">
          {`A yes applies to one exact version, so you’ll record ${previous.customer}’s answer again for version ${version}.`}
        </Notice>
      )}
      <GoCard>
        <MoneyRow label="To" value={draft.customer} />
        <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total
          note={sums.unpriced ? toFollowNote(sums.unpriced) : undefined} />
        <MoneyRow label="Valid until" value={formatDate(newUntil)} />
      </GoCard>
      <YStack gap="$2">
        {extend && previous && (
          // ux-copy §3.7, the extend wording on the confirmation [H — placement].
          <Body>{`Only the date changes. Every line is the same as version ${previous.version}. Valid until: ${formatDate(validUntil(previous))} → ${formatDate(newUntil)} (today + ${profile.expiryDays} days, from your profile).`}</Body>
        )}
        {previous ? (
          <>
            <Body>{`It keeps the estimate’s number: ${number}.`}</Body>
            <Body>{`Version ${previous.version} will show as replaced (superseded). It stays on record${previous.sharedAt !== null ? `, and ${previous.customer} still has the copy you shared` : ''}.`}</Body>
          </>
        ) : (
          <>
            <Body>{`This version is fixed and numbered ${number}. The number is never reused.`}</Body>
            <Body>{`To change it later, you revise it into a new version; ${number} stays on record.`}</Body>
          </>
        )}
        <Body>Issuing doesn’t send it. You choose who gets it next.</Body>
      </YStack>
      {/* M-06's "Where the prices came from", now with saved rates (R-7, 2026-12-14) [H — copy]. */}
      <Notice title="Where the prices came from" icon="info.circle">
        {`${[said ? `${said} ${said === 1 ? 'line' : 'lines'} with a price you said` : '', saved ? `${saved} from your saved rates` : '', yours ? `${yours} set by you` : '']
          .filter(Boolean).join(', ') || 'No line has a price yet'}. No price was estimated by AI. Totals are worked out by Keel’s money engine.`}
      </Notice>
    </Screen>
  )
}


/** G-07: record that the customer said yes or no (M-21). Only Keel's records change. */
function AnswerScreen({ estimate, kind, initialHow = null, onRecorded, onCancel }: {
  estimate: IssuedEstimate; kind: 'accepted' | 'declined'; initialHow?: AcceptHow | null
  onRecorded: (estimate: IssuedEstimate) => void; onCancel: () => void
}) {
  const noon = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime() }
  const [on, setOn] = useState(noon)
  const [how, setHow] = useState<AcceptHow | null>(initialHow)
  const [reason, setReason] = useState<DeclineReason | null>(null)
  const [saving, setSaving] = useState(false)
  const c = estimate.customer
  const sums = totals(estimate.lines, estimate.tax)
  const left = daysLeft(estimate.issuedAt, estimate.profile.expiryDays, new Date())
  const title = kind === 'accepted' ? `Record that ${c} accepted?` : `Record that ${c} declined?`
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])

  async function record() {
    if (saving || (kind === 'accepted' && !how)) return
    setSaving(true)
    try {
      const next = await recordAnswer(estimate, kind === 'accepted' ? { kind, how: how!, on } : { kind, reason, on })
      AccessibilityInfo.announceForAccessibility(kind === 'accepted' ? 'Acceptance recorded.' : 'Decline recorded.')
      onRecorded(next)
    } catch (error) {
      setSaving(false)
      Alert.alert('It wasn’t recorded', `${error instanceof Error ? error.message : 'Try again.'} Nothing changed.`)
    }
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'record', symbol: kind === 'accepted' ? 'hand.thumbsup.fill' : 'hand.thumbsdown.fill', fallback: '✓',
        label: kind === 'accepted' ? 'Record acceptance' : 'Record decline', primary: true, loading: saving,
        disabled: kind === 'accepted' && !how, hint: kind === 'accepted' && !how ? 'Choose how they accepted first.' : undefined,
        onPress: () => void record() },
    ]} />}>
      <Title>{title}</Title>
      {kind === 'accepted' && left < 0 && (
        <Notice title={`Expired ${-left} ${-left === 1 ? 'day' : 'days'} ago`} icon="exclamationmark.circle.fill" alert>
          {`This estimate expired on ${formatDate(validUntil(estimate))}. Recording a yes means you’ll honour its price.`}
        </Notice>
      )}
      <GoCard>
        <MoneyRow label="Estimate" value={`${estimate.number} · version ${estimate.version}`} />
        <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total
          note={sums.unpriced ? toFollowNote(sums.unpriced) : undefined} />
      </GoCard>
      {kind === 'accepted' ? (
        <Choice label="How did they accept?" options={ACCEPT_HOW} value={how} onChange={setHow} disabled={saving} />
      ) : (
        // Optional (D-19): tapping the chosen reason again clears it.
        <Choice label="Why did they say no? (optional)" options={DECLINE_REASONS} value={reason} disabled={saving}
          onChange={(next) => setReason(next === reason ? null : next)} />
      )}
      <DateStepper value={on} min={estimate.issuedAt} onChange={setOn} />
      <YStack gap="$2">
        {kind === 'accepted' ? (
          // M-21.
          <Body>{`This only changes your records; ${c} isn’t told. It unlocks Convert to invoice. You can undo it until an invoice is issued.`}</Body>
        ) : (
          <>
            <Body>{`This only changes your records. ${c} isn’t told.`}</Body>
            <Body>You can undo this until you issue a newer version.</Body>
          </>
        )}
      </YStack>
    </Screen>
  )
}

/** Which progress step and next step a state shows in the job header [H — copy for accepted, declined, expired]. */
function header(estimate: IssuedEstimate, now: Date, invoice: Invoice | null): { stage: Stage; next: string } {
  const sharedStage: Stage = estimate.sharedAt !== null ? 'Shared' : 'Issued, not shared'
  const c = estimate.customer
  // Once an invoice is made from this version, the job has moved on (R-22); payments recorded by hand move it on to
  // Paid (R-30, R-31) [H — copy].
  if (invoice?.number && invoice.balance === 0 && invoice.paid > 0) {
    return { stage: 'Paid', next: invoice.refunded > 0
      ? `Invoice ${invoice.number}: ${invoice.status === 'refunded' ? 'refunded' : 'partly refunded'}. Net received ${money(invoice.net)}.`
      : `Invoice ${invoice.number} is paid in full.` }
  }
  if (invoice?.number && invoice.paid > 0) {
    return { stage: 'Invoice shared', next: `${money(invoice.balance)} still owed on ${invoice.number}. Record the next payment when it comes in.` }
  }
  if (invoice?.number) {
    return invoice.sharedAt !== null
      ? { stage: 'Invoice shared', next: `Invoice ${invoice.number} is shared with ${c}.` }
      : { stage: 'Invoiced', next: `Invoice ${invoice.number} is issued. Open it to share it with ${c}.` }
  }
  if (invoice) return { stage: 'Invoice draft', next: 'Finish the invoice draft, review it, then issue it.' }
  switch (estimateState(expiryOf(estimate), now)) {
    case 'accepted': return { stage: 'Accepted', next: `${c} said yes. Convert it to an invoice, review it, then issue it.` }
    case 'declined': return { stage: sharedStage, next: 'Declined. Revise it and send a new version, or leave it.' }
    case 'expired': return { stage: sharedStage, next: 'Expired. Extend it with a new date, revise it, or record a yes.' }
    case 'shared': return { stage: 'Shared', next: `Waiting on ${c}. Record it when they say yes.` }
    case 'issued': return { stage: 'Issued, not shared', next: `Share the estimate with ${c}.` }
  }
}

/**
 * The issued estimate: read only, exactly as issued (R-17, R-18). Share sends the final PDF (R-19); the customer's
 * answer is recorded on this exact version (R-20); Revise and Extend open the next version (R-21).
 */
export function IssuedView({ draft, justIssued, locked = false, freeJob = false, invoice = null, onConvert, onUpdate, onRevise, onExtend, onDiscard, onLocked, onClose }: {
  draft: LocalDraft
  /** The free job gets the first-job costs prompt once paid (R-4, M-30); skipping it doesn't count (D-70). */
  freeJob?: boolean
  /** The invoice made from this version, draft or issued (R-22). */
  invoice?: Invoice | null
  /** Convert to invoice, or open the invoice already made from this version (R-22). */
  onConvert: () => void
  /** Show M-08 once, straight after issuing. */
  justIssued: boolean
  /** On Free, an estimate other than the free job can be read but not revised or shared (DD-71). */
  locked?: boolean
  onUpdate: (draft: LocalDraft) => void
  onRevise: () => void
  onExtend: () => void
  onDiscard: () => void
  onLocked: (reason?: 'convert') => void
  onClose: () => void
}) {
  const estimate = draft.issued!
  const versions = draft.versions ?? [estimate]
  const previous = versions.length > 1 ? versions[versions.length - 2] : undefined
  const [sharing, setSharing] = useState(false)
  const [notice, setNotice] = useState(justIssued ? 'issued' : '')
  const [answering, setAnswering] = useState<'accepted' | 'declined'>()
  const [older, setOlder] = useState<IssuedEstimate>()
  // Costs on this job and its costs card (R-36, R-37, M-30). Kept on this phone; usable with or without Pro (R-4).
  const [costs, setCosts] = useState<Cost[]>([])
  const [prompt, setPrompt] = useState<PromptRecord | null>(null)
  const [costing, setCosting] = useState<{ existing?: Cost } | null>(null)
  const [costNotice, setCostNotice] = useState('')
  const now = new Date()
  async function reloadCosts() {
    try {
      const [list, record] = await Promise.all([listCosts(draft.id), loadPrompt(draft.id)])
      setCosts(list)
      setPrompt(record)
    } catch { /* the card keeps what it had */ }
  }
  useEffect(() => { void reloadCosts() }, [draft.id])
  useEffect(() => {
    if (justIssued) AccessibilityInfo.announceForAccessibility(`Estimate ${estimate.number} issued. Not shared yet.`)
  }, [])

  const update = (next: IssuedEstimate) =>
    onUpdate({ ...draft, issued: next, versions: versions.map((v) => (v.id === next.id ? next : v)) })

  async function share() {
    const method = await chooseShareMethod(false)
    if (!method) return
    setSharing(true)
    try {
      const outcome = await shareEstimate({
        profile: estimate.profile, number: estimate.number, date: new Date(estimate.issuedAt), customer: estimate.customer,
        title: estimate.title, lines: estimate.lines, tax: estimate.tax, notes: estimate.notes, draft: false,
        replaces: previous ? replacesLine(estimate.version, previous.issuedAt) : undefined,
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
    update(await recordShared(estimate, via))
    setNotice('shared')
    AccessibilityInfo.announceForAccessibility(`Shared via ${via}. Shown as shared, not delivered.`)
  }

  function askAnswer() {
    // [H — copy] Which answer to record, before M-21.
    Alert.alert('Record their answer', `Only your records change. ${estimate.customer} isn’t told.`, [
      { text: 'They said yes', onPress: () => setAnswering('accepted') },
      { text: 'They said no', onPress: () => setAnswering('declined') },
      { text: 'Cancel', style: 'cancel' },
    ])
  }

  // DD-111: the customer replied Y, C or N to the text (or answered another way). One tap records it; the Accepted
  // and Declined cards keep Undo. Only an answer that needs more (a yes shared another way) opens M-21.
  const viaHow: AcceptHow | null = estimate.sharedVia === SHARED_VIA.text ? 'Text' : estimate.sharedVia === SHARED_VIA.email ? 'Email' : null
  const [replying, setReplying] = useState(false)
  async function quickAnswer(kind: 'accepted' | 'declined') {
    if (kind === 'accepted' && !viaHow) { setAnswering('accepted'); return }
    setReplying(true)
    try {
      const d = new Date()
      const on = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime()
      update(await recordAnswer(estimate, kind === 'accepted' ? { kind, how: viaHow!, on } : { kind, reason: null, on }))
      setNotice(kind)
      AccessibilityInfo.announceForAccessibility(kind === 'accepted' ? 'Acceptance recorded.' : 'Decline recorded.')
    } catch (error) {
      Alert.alert('It wasn’t recorded', `${error instanceof Error ? error.message : 'Try again.'} Nothing changed.`)
    } finally {
      setReplying(false)
    }
  }
  function wantsChanges() {
    // [H — copy] C: changes go in a new version; this one stays on record (R-21).
    Alert.alert(`${estimate.customer} wants changes`, `Revise it into version ${estimate.version + 1}, make their changes, then share it again. Version ${estimate.version} stays on record.`, [
      { text: 'Not now', style: 'cancel' },
      { text: `Make version ${estimate.version + 1}`, onPress: locked ? () => onLocked() : onRevise },
    ])
  }

  function undo() {
    const accepted = estimate.answer?.kind === 'accepted'
    // [H — copy] The undo confirmation.
    Alert.alert(accepted ? 'Undo the acceptance?' : 'Undo the decline?',
      `It goes back to ${estimate.sharedAt !== null ? 'Shared' : 'Issued, not shared'}.${accepted && invoice ? ' The invoice draft made from it is deleted.' : ''} Only your records change.`, [
        { text: 'Keep it', style: 'cancel' },
        { text: accepted ? 'Undo acceptance' : 'Undo decline', onPress: async () => {
          try {
            update(await clearAnswer(estimate))
            setNotice('')
            AccessibilityInfo.announceForAccessibility(accepted ? 'Acceptance undone.' : 'Decline undone.')
          } catch (error) {
            Alert.alert('It wasn’t undone', error instanceof NotCurrent ? error.message : 'Try again.')
          }
        } },
      ])
  }

  if (answering) {
    return (
      <AnswerScreen estimate={estimate} kind={answering} initialHow={answering === 'accepted' ? viaHow : null} onCancel={() => setAnswering(undefined)}
        onRecorded={(next) => { update(next); setAnswering(undefined); setNotice(answering) }} />
    )
  }

  if (costing) {
    return (
      <CostScreen job={{ draftId: draft.id, title: estimate.title, customer: estimate.customer }} existing={costing.existing}
        onCancel={() => setCosting(null)}
        onSaved={(message) => { setCosting(null); setCostNotice(message); AccessibilityInfo.announceForAccessibility(message); void reloadCosts() }} />
    )
  }

  async function dismissCosts(stop: boolean) {
    try {
      if (stop) await stopReminders(draft.id)
      else await dismissPrompt(draft.id, dismissalCounts(freeJob))
      AccessibilityInfo.announceForAccessibility(stop ? 'Costs reminders turned off.' : 'Dismissed.')
      await reloadCosts()
    } catch (e) {
      Alert.alert('That didn’t save', e instanceof Error ? e.message : 'Try again.')
    }
  }

  if (older) return <SupersededView estimate={older} replacedAt={versions.find((v) => v.version === older.version + 1)?.issuedAt}
    replaces={versions.find((v) => v.version === older.version - 1)} onClose={() => setOlder(undefined)} />

  const state = estimateState(expiryOf(estimate), now)
  const label = stateLabel(expiryOf(estimate), now)
  const left = daysLeft(estimate.issuedAt, estimate.profile.expiryDays, now)
  const sums = totals(estimate.lines, estimate.tax)
  const { stage, next } = header(estimate, now, invoice)
  const c = estimate.customer
  const nextVersion = estimate.version + 1
  const guard = (fn: () => void) => (locked ? onLocked : fn)
  const billedInvoice = invoice?.number ? invoice : null
  const profit = jobProfit({
    invoice: billedInvoice ? { total: billedInvoice.total, pretax: totals(billedInvoice.lines, billedInvoice.tax).subtotal,
      records: billedInvoice.records, balance: billedInvoice.balance } : null,
    quoted: sums.total, costs, fees: 0,
  })
  const costsPrompt = prompt ? costPrompt({ paidInFull: billedInvoice?.status === 'paid', costCount: profit.costCount,
    dismissed: prompt.dismissed, remindersOff: prompt.remindersOff, freeJob, counted: prompt.counted }) : null
  const accepted = state === 'accepted'
  // [H — copy] The invoice action's label: Convert, then the draft, then the issued invoice (R-22).
  const invoiceAction = invoice === null ? 'Convert to invoice' : invoice.number ? `Open invoice ${invoice.number}` : 'Continue invoice draft'
  const actions: StackAction[] = [
    { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to Home', disabled: sharing, onPress: onClose },
    // Once an invoice is made from this version it can't be revised [H — PM]; see the invoice instead.
    ...(invoice ? [] : [{ key: 'revise', symbol: 'square.and.pencil', fallback: '✎', label: draft.revising ? `Continue version ${nextVersion} draft` : 'Revise',
      hint: draft.revising ? undefined : 'Makes a new version. This one stays on record.', locked, disabled: sharing, onPress: guard(onRevise) } as StackAction]),
    ...(estimate.answer === null ? [{ key: 'answer', symbol: 'hand.raised' as const, fallback: '?', label: 'Record their answer',
      hint: 'Only your records change.', disabled: sharing, onPress: askAnswer }] : []),
    { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: estimate.sharedAt !== null ? 'Share again' : 'Share estimate',
      hint: 'You choose who gets it.', primary: !accepted, loading: sharing, locked, onPress: guard(() => void share()) },
    ...(accepted && !draft.revising ? [{ key: 'invoice', symbol: 'doc.text' as const, fallback: '$', label: invoiceAction,
      hint: invoice ? undefined : 'Every line and the tax come across. Nothing is retyped.', primary: !locked, locked, disabled: sharing,
      onPress: locked ? () => onLocked('convert') : onConvert }] : []),
  ]

  return (
    <Screen actions={<ActionStack actions={actions} />}>
      {notice === 'issued' && (
        <Notice title={`Estimate ${estimate.number} issued`} icon="checkmark.seal.fill">
          {previous
            ? `Version ${estimate.version} is fixed and numbered. It hasn’t been shared yet. Version ${previous.version} now shows as superseded.`
            : 'Version 1 is fixed and numbered. It hasn’t been shared yet.'}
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

      {costNotice ? <Notice title={costNotice} icon="checkmark.circle.fill">It counts toward this job’s profit now.</Notice> : null}
      {costsPrompt && (
        <CostPromptCard prompt={costsPrompt} onAdd={() => { setCostNotice(''); setCosting({}) }}
          onDismiss={() => void dismissCosts(false)} onStop={() => void dismissCosts(true)} />
      )}

      {draft.revising && (
        // [H — copy] The open version draft, seen from the current version.
        <GoCard>
          <SheetTitle>{`Version ${nextVersion} (draft) is open`}</SheetTitle>
          <Helper>{`Version ${estimate.version} stays current until you issue version ${nextVersion}. Nothing was issued or shared.`}</Helper>
          <XStack gap="$2" flexWrap="wrap">
            <GoButton label="Continue" variant="primary" size="md" onPress={guard(onRevise)} />
            <GoButton label="Discard draft" variant="secondary" size="md" onPress={onDiscard} />
          </XStack>
        </GoCard>
      )}

      {state === 'shared' && estimate.answer === null && !draft.revising && (
        // [H — copy] DD-111: the letters match the reply codes in the text message (REPLY_CODES).
        <GoCard>
          <XStack gap="$3" alignItems="center"><Badge name="bubble.left.and.text.bubble.right" quiet /><SheetTitle>{`Did ${c} reply?`}</SheetTitle></XStack>
          <Helper>{estimate.sharedVia === SHARED_VIA.text
            ? 'Their reply comes to your Messages. Tap what they said. Only your records change.'
            : 'Tap what they said. Only your records change.'}</Helper>
          <YStack gap="$2">
            <GoButton label="Accepted (Y)" variant="secondary" size="md" icon={<ButtonIcon name="hand.thumbsup" />} loading={replying}
              disabled={replying} onPress={() => void quickAnswer('accepted')} />
            <GoButton label="Wants changes (C)" variant="secondary" size="md" icon={<ButtonIcon name="square.and.pencil" />}
              disabled={replying} onPress={wantsChanges} />
            <GoButton label="Declined (N)" variant="secondary" size="md" icon={<ButtonIcon name="hand.thumbsdown" />}
              disabled={replying} onPress={() => void quickAnswer('declined')} />
          </YStack>
        </GoCard>
      )}
      {state === 'accepted' && estimate.answer?.kind === 'accepted' && (
        // [H — copy] The accepted card, in the pattern of the Declined card (ux-copy §3.7).
        <GoCard>
          <XStack gap="$3" alignItems="center"><Badge name="hand.thumbsup.fill" quiet /><SheetTitle>Accepted</SheetTitle></XStack>
          <Body>{`Accepted on ${dateOf(estimate.answer.on)} (recorded by you · ${estimate.answer.how.toLowerCase()}).`}</Body>
          <Helper>{`Only your records changed. ${c} wasn’t told.`}</Helper>
          {invoice?.number ? <Helper>{`Invoice ${invoice.number} was issued from it, so the acceptance can’t be undone.`}</Helper> : null}
          <XStack gap="$2" flexWrap="wrap">
            {!draft.revising && <GoButton label={invoiceAction} variant="primary" size="md" onPress={locked ? () => onLocked('convert') : onConvert} />}
            {invoice?.number ? null : <GoButton label="Undo acceptance" variant="secondary" size="md" onPress={undo} />}
          </XStack>
        </GoCard>
      )}
      {state === 'declined' && estimate.answer?.kind === 'declined' && (
        <GoCard>
          <XStack gap="$3" alignItems="center"><Badge name="hand.thumbsdown.fill" quiet /><SheetTitle>Declined</SheetTitle></XStack>
          <Body>{`Declined on ${dateOf(estimate.answer.on)} (recorded by you · ${estimate.answer.reason ? `reason: ${estimate.answer.reason.toLowerCase()}` : 'no reason recorded'}).`}</Body>
          <Helper>{`Only your records changed. ${c} wasn’t told.`}</Helper>
          <XStack gap="$2" flexWrap="wrap">
            {!draft.revising && <GoButton label="Revise and send a new version" variant="primary" size="md" onPress={guard(onRevise)} />}
            <GoButton label="Undo decline" variant="secondary" size="md" onPress={undo} />
          </XStack>
        </GoCard>
      )}
      {state === 'expired' && (
        <GoCard>
          <XStack gap="$3" alignItems="center"><Badge name="clock.badge.exclamationmark" quiet /><SheetTitle>Expired</SheetTitle></XStack>
          <Body>{`Expired on ${formatDate(addDays(validUntil(estimate), 1))}. The price was valid until ${formatDate(validUntil(estimate))}. Nothing was sent to ${c}.`}</Body>
          <Helper>To keep the price open, extend it with a new date. You can also revise it, or record a yes and honour this price.</Helper>
          {!draft.revising && (
            <XStack gap="$2" flexWrap="wrap">
              <GoButton label="Extend with a new date" variant="primary" size="md" onPress={guard(onExtend)} />
              <GoButton label="Revise" variant="secondary" size="md" onPress={guard(onRevise)} />
            </XStack>
          )}
        </GoCard>
      )}
      {(state === 'issued' || state === 'shared') && left <= EXPIRES_SOON_DAYS && (
        <GoCard>
          <XStack gap="$3" alignItems="center"><Badge name="clock" quiet /><SheetTitle>{label}</SheetTitle></XStack>
          <Body>{`This estimate is valid until ${formatDate(validUntil(estimate))}. To keep the price open, extend it with a new date.`}</Body>
          {!draft.revising && (
            <XStack gap="$2" flexWrap="wrap"><GoButton label="Extend with a new date" variant="secondary" size="md" onPress={guard(onExtend)} /></XStack>
          )}
        </GoCard>
      )}

      <GoCard>
        <JobSummary lines={false}
          job={invoice?.number
            // Once invoiced, the header's "Owed" is the invoice's total, never the estimate's (extra work changes it, R-23).
            ? { title: estimate.title, customer: c, stage, total: invoice.total, lines: invoice.lines, tax: invoice.tax }
            : { title: estimate.title, customer: c, stage, total: sums.total, lines: estimate.lines, tax: estimate.tax }}
          tag={`${estimate.number} · ${label}`}
          next={state === 'shared' && estimate.sharedVia
            ? `Shared via ${estimate.sharedVia} · ${when(estimate.sharedAt!)}. Record it when ${c} says yes.` : next} />
      </GoCard>
      <ProfitCardView card={profit} costs={costs} onAdd={() => { setCostNotice(''); setCosting({}) }}
        onEdit={(cost) => { setCostNotice(''); setCosting({ existing: cost }) }} onChange={() => { setCostNotice(''); void reloadCosts() }} />
      <XStack gap="$3" alignItems="center">
        <Badge name="lock.fill" quiet />
        <YStack flex={1}>
          <SheetTitle>{`Estimate ${estimate.number}`}</SheetTitle>
          <Helper>{`Issued ${when(estimate.issuedAt)} · valid until ${formatDate(validUntil(estimate))}. It can’t be edited.`}</Helper>
        </YStack>
      </XStack>
      <EstimateDocument profile={estimate.profile} number={estimate.number} date={new Date(estimate.issuedAt)}
        customer={c} title={estimate.title} notes={estimate.notes} lines={estimate.lines} tax={estimate.tax}
        replaces={previous ? replacesLine(estimate.version, previous.issuedAt) : undefined}
        sums={sums} draft={false} onSetUpProfile={() => undefined} />

      {versions.length > 1 && (
        <YStack gap="$2">
          <Overline>Versions</Overline>
          <ListGroup>
            {[...versions].reverse().map((v, i, all) => {
              const current = v.id === estimate.id
              const replaced = versions.find((x) => x.version === v.version + 1)
              return (
                <ListRow key={v.id} icon={current ? 'checkmark.seal' : 'doc.text'} last={i === all.length - 1}
                  title={`v${v.version} · ${current ? 'current' : 'Superseded'}`}
                  detail={current
                    ? `Issued ${dateOf(v.issuedAt)} · valid until ${formatDate(validUntil(v))}`
                    : `Issued ${dateOf(v.issuedAt)} · ${money(v.total)} · replaced ${replaced ? dateOf(replaced.issuedAt) : ''}. Read only`}
                  onPress={current ? undefined : () => setOlder(v)} />
              )
            })}
          </ListGroup>
        </YStack>
      )}
    </Screen>
  )
}

/** A superseded version: on record, readable, with its number and date (R-21). Nothing can be done to it. */
function SupersededView({ estimate, replacedAt, replaces, onClose }: {
  estimate: IssuedEstimate; replacedAt?: number; replaces?: IssuedEstimate; onClose: () => void
}) {
  const sums = totals(estimate.lines, estimate.tax)
  useEffect(() => { AccessibilityInfo.announceForAccessibility(`Version ${estimate.version}, superseded. Read only.`) }, [])
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to the current version', onPress: onClose },
    ]} />}>
      <Notice title="Superseded" icon="lock.fill">
        {`Replaced by a newer version${replacedAt ? ` on ${dateOf(replacedAt)}` : ''}. It stays on record.`}
      </Notice>
      {estimate.answer && (
        <Helper>{estimate.answer.kind === 'accepted'
          ? `Accepted on ${dateOf(estimate.answer.on)} (recorded by you). A yes applies only to this version.`
          : `Declined on ${dateOf(estimate.answer.on)} (recorded by you).`}</Helper>
      )}
      <XStack gap="$3" alignItems="center">
        <Badge name="lock.fill" quiet />
        <YStack flex={1}>
          <SheetTitle>{`Estimate ${estimate.number}`}</SheetTitle>
          <Helper>{`Issued ${when(estimate.issuedAt)} · valid until ${formatDate(validUntil(estimate))}. Read only.`}</Helper>
        </YStack>
      </XStack>
      <EstimateDocument profile={estimate.profile} number={estimate.number} date={new Date(estimate.issuedAt)}
        customer={estimate.customer} title={estimate.title} notes={estimate.notes} lines={estimate.lines} tax={estimate.tax}
        replaces={replaces ? replacesLine(estimate.version, replaces.issuedAt) : undefined}
        sums={sums} draft={false} onSetUpProfile={() => undefined} />
    </Screen>
  )
}
