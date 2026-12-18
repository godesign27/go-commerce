// The invoice draft, its review, the issue confirmation and the issued invoice (PRD R-22 to R-24, R-19, G-03, G-04;
// copy ux-copy M-04, M-06, M-08) [H — copy where marked]. PM, 2026-12-11: "Yes, build it".
// Payments and refunds recorded by hand are in PaymentScreens.tsx (R-30, R-31). No pay link or void in this build (R-25 to R-29).
import { useEffect, useMemo, useState } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack, type StackAction } from './ActionStack'
import { DraftConflict, NotCurrent } from './drafts'
import { EstimateDocument, type InvoiceTerms } from './EstimateDocument'
import { blankLine, totals } from './estimate'
import { ButtonIcon } from './icons'
import {
  dueDate, invoiceChangeText, invoiceChanges, invoiceLabel, invoiceNumber, invoiceProblems, MAX_DUE_DAYS, needPriceTitle,
  setPricesLabel, daysOverdue,
} from './invoice'
import {
  deleteInvoiceDraft, issueInvoice, MAX_INVOICE_NOTES, nextInvoiceSequence, recordInvoiceShared, saveInvoiceDraft, type Invoice,
} from './invoices'
import type { IssuedEstimate } from './issue'
import { SHARED_VIA } from './issue'
import { LineEditor, TaxEditor, TotalsBreakdown, parse, taxForm, toForm, type LineForm, type TaxForm } from './LineEditing'
import { money } from './money'
import { PaymentsCard, RecordedNotice, RecordPaymentScreen, RecordRefundScreen, type Recorded } from './PaymentScreens'
import { CostScreen } from './CostScreens'
import { addDays, formatDate, type BusinessProfile } from './profile'
import { chooseShareMethod, shareEstimate } from './sharePdf'
import { Body, Field, Helper, MoneyRow, Notice, Overline, Screen, SheetTitle, Title } from './ui'

/** "Dec 11, 2026, 4:12 PM" */
function when(at: number): string {
  const date = new Date(at)
  return `${formatDate(date)}, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
}

const dueText = (days: number, date: Date) => (days === 0 ? 'On receipt' : formatDate(date))

/** R-23: what changed from the accepted estimate, on the draft and the review [H — copy]. */
function Changes({ estimate, lines }: { estimate: IssuedEstimate; lines: Parameters<typeof invoiceChanges>[1] }) {
  const changes = invoiceChanges(estimate.lines, lines)
  return (
    <GoCard>
      <SheetTitle>{`Changes from estimate ${estimate.number}`}</SheetTitle>
      {changes.length === 0
        ? <Helper>No changes. Every line is as the customer accepted it.</Helper>
        : changes.map((change) => <Body key={`${change.kind}:${change.description}`}>{invoiceChangeText(change)}</Body>)}
      <Helper>{`The accepted estimate doesn’t change.`}</Helper>
    </GoCard>
  )
}

export function InvoiceDraftScreen({ invoice, estimate, profile, onChange, onIssued, onDeleted, onClose, onSetUpProfile }: {
  invoice: Invoice
  /** The accepted version it was converted from (R-22). */
  estimate: IssuedEstimate
  profile: BusinessProfile | null
  onChange: (invoice: Invoice) => void
  onIssued: (invoice: Invoice) => void
  onDeleted: () => void
  onClose: () => void
  onSetUpProfile: () => void
}) {
  const [saved, setSaved] = useState(invoice)
  // Lines with a price to follow sit at the top when the draft opens (R-22); they don't jump while you type.
  const [forms, setForms] = useState<LineForm[]>(() =>
    [...invoice.lines.filter((l) => l.rate === null), ...invoice.lines.filter((l) => l.rate !== null)].map(toForm))
  const [tax, setTax] = useState<TaxForm>(() => taxForm(invoice.tax))
  const [notes, setNotes] = useState(invoice.notes)
  const [due, setDue] = useState(String(invoice.dueDays))
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [step, setStep] = useState<'edit' | 'review' | 'confirm'>('edit')
  const [sequence, setSequence] = useState<number>()

  const parsed = useMemo(() => parse(forms, tax), [forms, tax])
  const dueDays = /^\d{1,3}$/.test(due.trim()) && Number(due) <= MAX_DUE_DAYS ? Number(due) : NaN
  const sums = totals(parsed.lines, parsed.tax)
  const unpriced = parsed.lines.filter((line) => line.rate === null).length
  const problems = [
    ...Object.values(parsed.errors),
    ...invoiceProblems({ lines: parsed.lines, tax: parsed.tax, dueDays }, profile),
  ]
  const terms: InvoiceTerms = { dueDays: Number.isNaN(dueDays) ? 0 : dueDays, dueDate: addDays(new Date(), Number.isNaN(dueDays) ? 0 : dueDays), fromEstimate: estimate.number }

  useEffect(() => {
    if (step === 'confirm') void nextInvoiceSequence().then(setSequence, () => undefined)
  }, [step])

  function edit<T>(setter: (value: T) => void) {
    return (value: T) => { setter(value); setDirty(true) }
  }
  const setLines = edit(setForms)
  const change = (key: string) => (patch: Partial<LineForm>) => setLines(forms.map((f) => (f.key === key ? { ...f, ...patch } : f)))
  const move = (index: number) => (by: -1 | 1) => {
    const next = [...forms]
    const [line] = next.splice(index, 1)
    next.splice(index + by, 0, line!)
    setLines(next)
  }
  const duplicate = (index: number) => () => {
    const next = [...forms]
    next.splice(index + 1, 0, { ...toForm({ ...parsed.lines[index]!, key: blankLine().key }) })
    setLines(next)
  }
  const remove = (key: string) => () => setLines(forms.filter((f) => f.key !== key))
  const addExtra = () => setLines([...forms, toForm({ ...blankLine(), extra: true })])

  async function save(): Promise<Invoice | null> {
    if (Object.keys(parsed.errors).length) { Alert.alert('Not saved', Object.values(parsed.errors)[0]!); return null }
    if (Number.isNaN(dueDays)) { Alert.alert('Not saved', `Enter when payment is due: 0 to ${MAX_DUE_DAYS} days after issue.`); return null }
    setBusy(true)
    try {
      const next = await saveInvoiceDraft(saved, { lines: parsed.lines, tax: parsed.tax, notes, dueDays })
      setSaved(next); setDirty(false); onChange(next)
      return next
    } catch (error) {
      if (error instanceof DraftConflict) {
        Alert.alert('This invoice changed', 'It was changed somewhere else since you opened it. Open it again to see the latest.', [{ text: 'OK', onPress: onClose }])
      } else Alert.alert('Not saved', error instanceof Error ? error.message : 'Try again.')
      return null
    } finally {
      setBusy(false)
    }
  }

  function back() {
    if (!dirty) return onClose()
    // [H — copy]
    Alert.alert('Save changes to the invoice draft?', 'Nothing has been issued or shared.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Discard changes', style: 'destructive', onPress: onClose },
      { text: 'Save', onPress: () => void save().then((next) => { if (next) onClose() }) },
    ])
  }

  function del() {
    // [H — copy] It was never numbered, so nothing stays on record.
    Alert.alert('Delete this invoice draft?', `It was never numbered. Estimate ${estimate.number} stays accepted, and you can convert it again.`, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Delete draft', style: 'destructive', onPress: async () => {
        try {
          await deleteInvoiceDraft(saved)
          AccessibilityInfo.announceForAccessibility('Invoice draft deleted.')
          onDeleted()
        } catch (error) {
          Alert.alert('It wasn’t deleted', error instanceof Error ? error.message : 'Try again.')
        }
      } },
    ])
  }

  // Share draft PDF (PM, 2026-12-17: "the same Share capabilities" as the estimate; DD-107 for the estimate draft).
  // Marked DRAFT with no number, so it's never taken for the issued invoice. Saves first so the PDF matches the draft.
  const [sharing, setSharing] = useState(false)
  async function shareDraft() {
    if (!profile) {
      Alert.alert('Add your business details first', 'Your name and contact details go at the top of the PDF, so your customer knows who it’s from.', [
        { text: 'Not now', style: 'cancel' },
        { text: 'Set up business profile', onPress: onSetUpProfile },
      ])
      return
    }
    if (dirty && !(await save())) return
    const method = await chooseShareMethod(true, 'invoice')
    if (!method) return
    setSharing(true)
    try {
      await shareEstimate({ profile, number: null, date: new Date(), customer: saved.customer, title: saved.title,
        lines: parsed.lines, tax: parsed.tax, notes, draft: true, invoice: terms }, method)
    } catch (error) {
      Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
    } finally {
      setSharing(false)
    }
  }
  const shareAction: StackAction = { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: 'Share draft PDF',
    hint: 'Marked DRAFT, with no number.', loading: sharing, disabled: busy || Number.isNaN(dueDays) || Object.keys(parsed.errors).length > 0,
    onPress: () => void shareDraft() }

  async function review() {
    if (dirty && !(await save())) return
    setStep('review')
  }

  async function issue() {
    if (!profile) return
    setBusy(true)
    try {
      const issued = await issueInvoice(saved, profile)
      AccessibilityInfo.announceForAccessibility(`Invoice ${issued.number} issued. Not shared yet.`)
      onIssued(issued)
    } catch (error) {
      setBusy(false)
      const message = error instanceof DraftConflict || error instanceof NotCurrent || error instanceof RangeError ? error.message : 'Try again.'
      Alert.alert('It wasn’t issued', `${message} No invoice number was used.`)
    }
  }

  if (step === 'confirm') {
    const number = sequence ? invoiceNumber(sequence) : 'the next number'
    const title = `Issue invoice ${number}?`
    return (
      <Screen actions={<ActionStack actions={[
        { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: busy, onPress: () => setStep('review') },
        { key: 'edit', symbol: 'square.and.pencil', fallback: '✎', label: 'Edit', disabled: busy, onPress: () => setStep('edit') },
        { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: 'Issue invoice', primary: true, loading: busy,
          disabled: !sequence || problems.length > 0, onPress: () => void issue() },
      ]} />}>
        <YStack gap="$1">
          <Title>{title}</Title>
          <Helper>Issuing makes it final: it gets a number and can’t be edited after.</Helper>
        </YStack>
        <GoCard>
          <MoneyRow label="To" value={saved.customer} />
          <MoneyRow label="Total" value={money(sums.total)} total />
          <MoneyRow label="Due" value={dueText(terms.dueDays, terms.dueDate)}
            note={terms.dueDays === 0 ? undefined : `${terms.dueDays} days after today. Change it in the draft.`} />
          <MoneyRow label="From estimate" value={estimate.number} />
        </GoCard>
        <YStack gap="$2">
          <Body>{`This invoice is fixed and numbered ${number}. The number is never reused.`}</Body>
          <Body>{`To correct it later, you void it and reissue; ${number} stays on record.`}</Body>
          <Body>Issuing doesn’t send it. You choose who gets it next.</Body>
        </YStack>
        <Notice title="Where the prices came from" icon="info.circle">
          Every price is from the accepted estimate or set by you. No price was estimated by AI. Totals are worked out by Keel’s money engine.
        </Notice>
      </Screen>
    )
  }

  if (step === 'review') {
    return (
      <Screen actions={<ActionStack actions={[
        { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to edit', onPress: () => setStep('edit') },
        shareAction,
        { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: unpriced ? setPricesLabel(unpriced) : 'Issue invoice',
          primary: true, disabled: problems.length > 0, onPress: () => setStep('confirm') },
      ]} />}>
        <YStack gap="$1">
          <Title>Review invoice</Title>
          <Helper>{`This is what ${saved.customer} gets when you share it.`}</Helper>
        </YStack>
        {/* [H — copy] Same explainer as the estimate preview (DD-107). */}
        <Helper>Share draft PDF sends a copy marked DRAFT, with no number, to check the details with your customer. Issue it to send the final invoice.</Helper>
        {problems.length > 0 && (
          // G-03: everything that blocks Issue, in one place.
          <Notice title={unpriced ? needPriceTitle(unpriced) : 'Before you can issue'} alert>
            {problems.join('\n')}
          </Notice>
        )}
        <Changes estimate={estimate} lines={parsed.lines} />
        <EstimateDocument profile={profile} number={null} date={new Date()} customer={saved.customer} title={saved.title}
          lines={parsed.lines} tax={parsed.tax} notes={notes} sums={sums} draft invoice={terms} onSetUpProfile={onSetUpProfile} />
      </Screen>
    )
  }

  const actions: StackAction[] = [
    { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back', disabled: busy, onPress: back },
    { key: 'delete', symbol: 'trash', fallback: '🗑', label: 'Delete draft', disabled: busy, onPress: del },
    { key: 'save', symbol: 'save-disk', fallback: '💾', label: dirty ? 'Save' : 'Saved', disabled: !dirty || busy, loading: busy, onPress: () => void save() },
    shareAction,
    { key: 'review', symbol: 'doc.text.magnifyingglass', fallback: '→', label: unpriced ? setPricesLabel(unpriced) : 'Review invoice',
      primary: true, disabled: busy || unpriced > 0, onPress: () => void review() },
  ]

  return (
    <Screen actions={<ActionStack actions={actions} />}>
      <YStack gap="$1">
        <Title>Invoice draft</Title>
        <Helper>{`${saved.customer} · ${saved.title} · from estimate ${estimate.number}`}</Helper>
      </YStack>
      {unpriced > 0 && (
        // M-04, the invoice version.
        <Notice title={needPriceTitle(unpriced)} alert>
          They came from the estimate with a price to follow. Nothing was guessed. Set a price or remove each one. The accepted estimate doesn’t change.
        </Notice>
      )}
      <Overline>Lines</Overline>
      {forms.map((form, index) => (
        <LineEditor key={form.key} line={form} parsed={parsed.lines[index]!} index={index} count={forms.length}
          errors={parsed.errors} locked={busy} change={change(form.key)} move={move(index)} duplicate={duplicate(index)} remove={remove(form.key)} />
      ))}
      {forms.length === 0 && <Helper>No lines. Add the work you’re billing for.</Helper>}
      {/* R-23: work beyond the accepted estimate is marked as additional work. */}
      <GoButton label="Add additional work" variant="secondary" size="md" icon={<ButtonIcon name="plus" />} disabled={busy} onPress={addExtra} />
      <Overline>Tax</Overline>
      <TaxEditor noun="invoice" tax={tax} error={parsed.errors['tax:r']} locked={busy} change={(patch) => edit(setTax)({ ...tax, ...patch })} />
      <Overline>Payment terms</Overline>
      <GoCard>
        {/* R-24: from your default terms, editable until issue [H — control]. */}
        <Field label="Due (days after issue)" value={due} keyboardType="number-pad" maxLength={3} editable={!busy}
          onChangeText={edit(setDue)}
          error={Number.isNaN(dueDays) ? `Use a number from 0 to ${MAX_DUE_DAYS}.` : undefined}
          hint={Number.isNaN(dueDays) ? undefined : dueDays === 0 ? 'Due on receipt.' : `Due ${formatDate(addDays(new Date(), dueDays))} if you issue it today.`} />
        {profile ? <Helper>{`Your default is ${profile.paymentDays} days, from your business profile.`}</Helper> : null}
      </GoCard>
      <Field label="Notes to the customer" value={notes} maxLength={MAX_INVOICE_NOTES} editable={!busy} multiline onChangeText={edit(setNotes)} />
      <Changes estimate={estimate} lines={parsed.lines} />
      <GoCard><TotalsBreakdown sums={sums} tax={parsed.tax} /></GoCard>
    </Screen>
  )
}

/** The issued invoice: read only, exactly as issued (R-24). Share sends the PDF (R-19); no pay link in this build. */
export function IssuedInvoiceView({ invoice, justIssued, locked = false, onLocked, onUpdate, onClose }: {
  invoice: Invoice
  /** Show M-08 once, straight after issuing. */
  justIssued: boolean
  locked?: boolean
  onLocked: () => void
  onUpdate: (invoice: Invoice) => void
  onClose: () => void
}) {
  const [sharing, setSharing] = useState(false)
  const [notice, setNotice] = useState(justIssued ? 'issued' : '')
  // Record a payment or refund by hand (R-31), and the confirmation with Undo straight after (M-15, D-50).
  const [recording, setRecording] = useState<'payment' | 'refund' | null>(null)
  const [recorded, setRecorded] = useState<Recorded | null>(null)
  // A refund above net received: the extra can be added as a cost on the job (D-48), then the refund is recorded capped.
  const [extraCost, setExtraCost] = useState<number | null>(null)
  const [refundStart, setRefundStart] = useState<{ amount: string; notice: string } | null>(null)
  const issuedAt = invoice.issuedAt!
  const due = dueDate(issuedAt, invoice.dueDays)
  const terms: InvoiceTerms = { dueDays: invoice.dueDays, dueDate: due, fromEstimate: invoice.fromEstimate }
  const now = new Date()
  const label = invoiceLabel(invoice, now)
  const overdue = daysOverdue(issuedAt, invoice.dueDays, now)
  const sums = totals(invoice.lines, invoice.tax)

  async function share() {
    const method = await chooseShareMethod(false, 'invoice')
    if (!method) return
    setSharing(true)
    try {
      const outcome = await shareEstimate({
        profile: invoice.profile!, number: invoice.number, date: new Date(issuedAt), customer: invoice.customer,
        title: invoice.title, lines: invoice.lines, tax: invoice.tax, notes: invoice.notes, draft: false, invoice: terms,
      }, method)
      if (outcome === 'sent') return await shared(SHARED_VIA[method])
      if (outcome === 'unknown') {
        Alert.alert('Did you send it?', 'The share screen can’t tell Keel. Say yes only if you sent the invoice.', [
          { text: 'Not yet', style: 'cancel', onPress: () => setNotice('cancelled') },
          { text: 'Yes, I sent it', onPress: () => void shared(SHARED_VIA.pdf) },
        ])
        return
      }
      if (outcome === 'cancelled' || outcome === 'saved') setNotice('cancelled')
    } catch (error) {
      Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
    } finally {
      setSharing(false)
    }
  }

  async function shared(via: string) {
    onUpdate(await recordInvoiceShared(invoice, via))
    setNotice('shared')
    AccessibilityInfo.announceForAccessibility(`Shared via ${via}. Shown as shared, not delivered.`)
  }

  function afterRecord(next: Invoice, what: Recorded) {
    onUpdate(next)
    setRecording(null)
    setNotice('')
    setRecorded(what)
  }

  if (recording === 'payment') {
    return <RecordPaymentScreen invoice={invoice} onCancel={() => setRecording(null)} onRecorded={afterRecord} />
  }
  if (extraCost !== null) {
    return (
      <CostScreen job={{ draftId: invoice.draftId, title: invoice.title, customer: invoice.customer }}
        start={{ amount: extraCost, note: `Paid back more than was received on ${invoice.number}` }}
        onCancel={() => setExtraCost(null)}
        onSaved={() => {
          setRefundStart({ amount: (invoice.net / 100).toFixed(2),
            notice: `${money(extraCost)} is on the job as a cost. Now record the ${money(invoice.net)} refund.` })
          setExtraCost(null)
        }} />
    )
  }
  if (recording === 'refund') {
    return <RecordRefundScreen invoice={invoice} start={refundStart ?? undefined}
      onAddExtra={(extra) => setExtraCost(extra)}
      onCancel={() => { setRecording(null); setRefundStart(null) }}
      onRecorded={(next, what) => { setRefundStart(null); afterRecord(next, what) }} />
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back', disabled: sharing, onPress: onClose },
      { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: invoice.sharedAt !== null ? 'Share again' : 'Share invoice',
        hint: 'You choose who gets it.', primary: true, loading: sharing, locked, onPress: locked ? onLocked : () => void share() },
    ]} />}>
      {notice === 'issued' && (
        // M-08, the invoice version.
        <Notice title={`Invoice ${invoice.number} issued`} icon="checkmark.seal.fill">It’s fixed and numbered. It hasn’t been shared yet.</Notice>
      )}
      {notice === 'cancelled' && (
        <Notice title="Issued, not shared">{`Invoice ${invoice.number} is issued and on record. Nobody has it yet. Share it from here any time.`}</Notice>
      )}
      {notice === 'shared' && invoice.sharedAt !== null && (
        <Notice title={`Shared via ${invoice.sharedVia}`} icon="paperplane.fill">{`${when(invoice.sharedAt)}. Shown as shared, not delivered.`}</Notice>
      )}
      {recorded && (
        <RecordedNotice invoice={invoice} recorded={recorded} onDismiss={() => setRecorded(null)}
          onUndone={(next) => { onUpdate(next); setRecorded(null) }} />
      )}
      <YStack gap="$1">
        <Title>{`Invoice ${invoice.number}`}</Title>
        <Helper>{`${invoice.customer} · ${invoice.title}`}</Helper>
      </YStack>
      <GoCard>
        <XStack justifyContent="space-between" alignItems="center"><SheetTitle>{label}</SheetTitle></XStack>
        <MoneyRow label="Owed" value={money(invoice.balance)} total
          note={invoice.paid > 0 ? `of ${money(invoice.total)} invoiced` : undefined} />
        <MoneyRow label="Due" value={dueText(invoice.dueDays, due)}
          note={overdue > 0 ? `${overdue} ${overdue === 1 ? 'day' : 'days'} past the due date` : undefined} />
        <MoneyRow label="From estimate" value={invoice.fromEstimate} />
        {invoice.sharedAt !== null ? <Helper>{`Shared via ${invoice.sharedVia}, ${when(invoice.sharedAt)}. Shown as shared, not delivered.`}</Helper> : null}
      </GoCard>
      <PaymentsCard invoice={invoice} locked={locked} onLocked={onLocked} onChange={(next) => { setRecorded(null); onUpdate(next) }}
        onPay={() => { setRecorded(null); setRecording('payment') }} onRefund={() => { setRecorded(null); setRecording('refund') }} />
      <EstimateDocument profile={invoice.profile} number={invoice.number} date={new Date(issuedAt)} customer={invoice.customer}
        title={invoice.title} lines={invoice.lines} tax={invoice.tax} notes={invoice.notes} sums={sums} draft={false} invoice={terms} />
    </Screen>
  )
}
