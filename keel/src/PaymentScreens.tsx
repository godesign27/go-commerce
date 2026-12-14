// Payments and refunds recorded by hand on an issued invoice (PRD R-30, R-31, R-33; D-35, D-48, D-50, D-54; G-07;
// copy ux-copy M-15 manual variant, M-22, §3.4) [H — copy not in ux-copy]. PM, 2026-12-13: "Yes, start Get paid".
// Only Keel's records change: no money moves, nobody is told, no notification is sent (D-50).
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { deleteRecord, recordPayment, recordRefund, undoRecord, type Invoice } from './invoices'
import { DateStepper } from './DateStepper'
import { money } from './money'
import {
  afterRecording, canDeletePayment, checkPayment, checkRefund, MAX_PAYMENT_NOTE, parseAmount, PAY_METHODS, settle, statusWord,
  type MoneyRecord, type PayMethod,
} from './payments'
import { formatDate } from './profile'
import { Body, Choice, Field, Helper, MoneyRow, Notice, Screen, SheetTitle, Title, returnSubmits } from './ui'

const noon = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime() }
const amountText = (cents: number) => (cents / 100).toFixed(2)
const day = (at: number) => formatDate(new Date(at))

/** What just happened, for the in-app confirmation with Undo (M-15 manual variant, D-50; M-22 refund). */
export type Recorded = { kind: 'payment' | 'refund'; id: number; amount: number; extra: number }

/** M-22: Record a payment. The amount defaults to the balance; anything above it is capped (D-54). */
export function RecordPaymentScreen({ invoice, onRecorded, onCancel }: {
  invoice: Invoice; onRecorded: (invoice: Invoice, recorded: Recorded) => void; onCancel: () => void
}) {
  const [amount, setAmount] = useState(amountText(invoice.balance))
  const [method, setMethod] = useState<PayMethod | null>(null)
  const [on, setOn] = useState(noon)
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const entered = parseAmount(amount)
  const check = checkPayment(entered, invoice.balance)
  const over = check.ok && check.extra > 0
  const title = 'Record a payment'
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])

  async function save() {
    if (saving) return
    if (!check.ok) { setError(check.message); return }
    if (!method) { setError('Choose how you were paid.'); return }
    setSaving(true)
    try {
      const result = await recordPayment(invoice, { entered, method, on, note })
      onRecorded(result.invoice, { kind: 'payment', id: result.id, amount: check.recorded, extra: result.extra })
    } catch (e) {
      setSaving(false)
      Alert.alert('The payment wasn’t recorded', `${e instanceof Error ? e.message : 'Try again.'} Nothing changed.`)
    }
  }

  const label = !check.ok ? 'Record payment'
    : over ? `Record ${money(check.recorded)} and note the extra` : `Record ${money(check.recorded)} payment`
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'record', symbol: 'banknote.fill', fallback: '✓', label, primary: true, loading: saving,
        disabled: !method, hint: !method ? 'Choose how you were paid first.' : undefined, onPress: () => void save() },
    ]} />}>
      <YStack gap="$1">
        <Title>{title}</Title>
        <Helper>{`Against invoice ${invoice.number} · ${invoice.customer} · balance ${money(invoice.balance)}`}</Helper>
      </YStack>
      <Field label="Amount received" {...returnSubmits(() => void save())} value={amount} keyboardType="decimal-pad" editable={!saving} inputMode="decimal"
        error={error && !check.ok ? error : undefined}
        hint={`Up to ${money(invoice.balance)} counts toward this invoice`}
        onChangeText={(text) => { setAmount(text); setError('') }} />
      {over && check.ok && (
        // M-22 over the balance (D-54).
        <Notice title="That’s more than the balance" icon="exclamationmark.circle.fill">
          {`${money(entered!)} is ${money(check.extra)} over the ${money(invoice.balance)} owed. Keel records ${money(check.recorded)} and marks the invoice paid. The extra ${money(check.extra)} is noted on the payment as change given or a tip, and isn’t counted as income or cash collected. Keel doesn’t hold credit for a customer.`}
        </Notice>
      )}
      {over && (
        <GoButton label="Fix the amount" variant="secondary" size="md" icon={<ButtonIcon name="pencil" />}
          onPress={() => setAmount(amountText(invoice.balance))} />
      )}
      <Choice label="How were you paid?" options={PAY_METHODS} value={method} disabled={saving}
        onChange={(next) => { setMethod(next); setError('') }} />
      {error && check.ok ? <Helper live>{error}</Helper> : null}
      <DateStepper value={on} min={invoice.issuedAt!} onChange={setOn} />
      <Field label="Note (optional)" value={note} maxLength={MAX_PAYMENT_NOTE} editable={!saving} multiline onChangeText={setNote} />
      <Body>Labelled manual everywhere it appears and counted as cash collected. You can delete it later; the deletion is recorded.</Body>
    </Screen>
  )
}

/** M-22 refund (DD-26): capped at net received (D-48). Keel doesn't send money back. */
export function RecordRefundScreen({ invoice, start, onAddExtra, onRecorded, onCancel }: {
  invoice: Invoice; onRecorded: (invoice: Invoice, recorded: Recorded) => void; onCancel: () => void
  /** Back from adding the extra as a cost: the capped amount and what happened. */
  start?: { amount: string; notice: string }
  /** D-48: add what's above net received as a cost on the job (R-36). */
  onAddExtra?: (extra: number) => void
}) {
  const [amount, setAmount] = useState(start?.amount ?? '')
  const [on, setOn] = useState(noon)
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [touched, setTouched] = useState(false)
  const entered = parseAmount(amount)
  const check = checkRefund(entered, invoice.net)
  const after = check.ok ? afterRecording(invoice.total, invoice.records, { kind: 'refund', amount: check.amount }) : null
  const title = `Record a refund on ${invoice.number}?`
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])

  async function save() {
    setTouched(true)
    if (saving || !check.ok) return
    setSaving(true)
    try {
      const result = await recordRefund(invoice, { entered, on, note })
      onRecorded(result.invoice, { kind: 'refund', id: result.id, amount: check.amount, extra: 0 })
    } catch (e) {
      setSaving(false)
      Alert.alert('The refund wasn’t recorded', `${e instanceof Error ? e.message : 'Try again.'} Nothing changed.`)
    }
  }

  const fieldError = !check.ok && (touched || check.over) && amount.trim() !== ''
    ? check.over ? `That’s more than you received. You received ${money(invoice.net)} on this invoice, so that’s the most you can record as a refund.` : check.message
    : undefined
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'record', symbol: 'arrow.uturn.backward.circle.fill', fallback: '✓', primary: true, loading: saving,
        label: check.ok ? `Record ${money(check.amount)} refund` : 'Record refund', disabled: !check.ok,
        hint: !check.ok ? 'Enter the amount you gave back first.' : undefined, onPress: () => void save() },
    ]} />}>
      <Title>{title}</Title>
      <Notice title="This only changes your records" icon="info.circle">
        {`Keel doesn’t send money back. Refund ${invoice.customer} yourself (cash, cheque, transfer), then record it here.`}
      </Notice>
      <GoCard>
        <MoneyRow label="Received so far" value={money(invoice.net)} />
      </GoCard>
      <Field label="Amount refunded" {...returnSubmits(() => void save())} value={amount} keyboardType="decimal-pad" inputMode="decimal" editable={!saving}
        hint={`Up to ${money(invoice.net)}`} error={fieldError}
        onChangeText={(text) => { setAmount(text); setTouched(false) }} />
      {start?.notice ? <Notice title="Cost added" icon="checkmark.circle.fill">{start.notice}</Notice> : null}
      {check.ok === false && check.over && entered !== null && (
        <>
          {/* ux-copy §3.19: sets the amount to the most that can be refunded (it records nothing itself). */}
          <GoButton label={`Record ${money(invoice.net)} refund`} variant="secondary" size="md" onPress={() => setAmount(amountText(invoice.net))} />
          <Helper>If you paid back more, add the extra as a cost on this job.</Helper>
          {onAddExtra && (
            <GoButton label="Add the extra as a cost" variant="secondary" size="md"
              icon={<ButtonIcon name="plus" />} onPress={() => onAddExtra(entered - invoice.net)} />
          )}
        </>
      )}
      <DateStepper value={on} min={invoice.issuedAt!} onChange={setOn} />
      <Field label="Note (optional)" value={note} maxLength={MAX_PAYMENT_NOTE} editable={!saving} multiline onChangeText={setNote} />
      <Body>{after ? `The invoice will show ${statusWord(after.status)}. It doesn’t go back to owed.` : 'The invoice will show Partly refunded or Refunded. It doesn’t go back to owed.'}</Body>
      <Body>Labelled manual everywhere it appears. You can delete it later; the deletion is recorded. No notification is sent for a refund you record yourself.</Body>
    </Screen>
  )
}

/** M-15 manual variant / M-22 refund: the in-app confirmation, with Undo while it shows (D-50). */
export function RecordedNotice({ invoice, recorded, onUndone, onDismiss }: {
  invoice: Invoice; recorded: Recorded; onUndone: (invoice: Invoice) => void; onDismiss: () => void
}) {
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const spoken = recorded.kind === 'payment'
      ? `Payment recorded, ${money(recorded.amount)}, manual. Balance still due ${money(invoice.balance)}.`
      : `Refund recorded: ${money(recorded.amount)}, manual.`
    AccessibilityInfo.announceForAccessibility(spoken)
    // It stays until dismissed while VoiceOver is on (M-15); otherwise it goes after a few seconds.
    let timer: ReturnType<typeof setTimeout> | undefined
    void AccessibilityInfo.isScreenReaderEnabled().then((on) => { if (!on) timer = setTimeout(onDismiss, 8000) })
    return () => { if (timer) clearTimeout(timer) }
  }, [recorded.id])

  async function undo() {
    setBusy(true)
    try {
      const next = await undoRecord(invoice, recorded.id)
      AccessibilityInfo.announceForAccessibility(recorded.kind === 'payment'
        ? `Payment removed. Balance due: ${money(next.balance)}.` : 'Refund removed.')
      onUndone(next)
    } catch (e) {
      setBusy(false)
      Alert.alert('It couldn’t be undone', e instanceof Error ? e.message : 'Try again.')
    }
  }

  const title = recorded.kind === 'payment' ? `Payment recorded: ${money(recorded.amount)} · Manual` : `Refund recorded: ${money(recorded.amount)} · Manual`
  const detail = recorded.kind === 'payment'
    ? `Balance still due: ${money(invoice.balance)}${invoice.balance === 0 ? ' · Paid' : '.'}${recorded.extra > 0 ? ` The extra ${money(recorded.extra)} is noted as change given or a tip.` : ''}`
    : `Only your records changed: Keel didn’t send any money. Invoice ${invoice.number} now shows ${statusWord(invoice.status) ?? 'Partly refunded'}.`
  return (
    <YStack gap="$2">
      <Notice title={title} icon="checkmark.circle.fill">{detail}</Notice>
      <XStack gap="$2">
        <GoButton label="Undo" variant="secondary" size="md" disabled={busy} icon={<ButtonIcon name="arrow.uturn.backward" />} onPress={() => void undo()} />
        <GoButton label="Done" variant="secondary" size="md" disabled={busy} onPress={onDismiss} />
      </XStack>
    </YStack>
  )
}

/** The invoice's money: what's owed, what came in, and each record, labelled manual (R-31, §3.4). */
export function PaymentsCard({ invoice, locked, onPay, onRefund, onLocked, onChange }: {
  invoice: Invoice; locked: boolean; onPay: () => void; onRefund: () => void; onLocked: () => void
  onChange: (invoice: Invoice) => void
}) {
  const live = invoice.records.filter((r) => r.deletedAt === null)
  const deleted = invoice.records.filter((r) => r.deletedAt !== null)

  function confirmDelete(record: MoneyRecord) {
    if (record.kind === 'payment' && !canDeletePayment(invoice.records, record.id)) {
      Alert.alert('Delete the refund first', 'A refund on this invoice depends on this payment. Delete the refund, then this payment.')
      return
    }
    const refund = record.kind === 'refund'
    Alert.alert(refund ? 'Delete this manual refund?' : 'Delete this manual payment?',
      refund
        ? `The invoice goes back to ${afterDelete(invoice, record)}. This can’t be undone, but the deletion is recorded. If you did give the money back, keep the refund so your records stay right.`
        : `${money(record.amount)} will be owed again on ${invoice.number}. This can’t be undone, but the deletion is recorded.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: refund ? 'Delete refund' : 'Delete payment', style: 'destructive', onPress: () => void remove(record) },
      ])
  }

  async function remove(record: MoneyRecord) {
    try {
      const next = await deleteRecord(invoice, record.id)
      AccessibilityInfo.announceForAccessibility(`Manual ${record.kind} of ${money(record.amount)} deleted.`)
      onChange(next)
    } catch (e) {
      Alert.alert('It wasn’t deleted', e instanceof Error ? e.message : 'Try again.')
    }
  }

  return (
    <GoCard>
      <SheetTitle>Payments</SheetTitle>
      {invoice.paid > 0 && <MoneyRow label="Received" value={money(invoice.paid)} note="Recorded by you (manual)" />}
      {invoice.refunded > 0 && (
        <>
          <MoneyRow label="Refunded (manual)" value={`−${money(invoice.refunded)}`} note="Back to the customer" />
          <MoneyRow label="Net received" value={money(invoice.net)} note="Payments minus refunds" />
        </>
      )}
      <MoneyRow label="Balance due" value={money(invoice.balance)} total
        note={invoice.refunded > 0 ? (invoice.balance > 0 ? 'The part never paid is still owed' : 'A refund doesn’t create a new balance') : undefined} />
      {live.length === 0 && <Helper>No payments recorded yet. Payments you record yourself say “manual”.</Helper>}
      {live.map((record) => (
        <XStack key={record.id} justifyContent="space-between" alignItems="center" gap="$2" flexWrap="wrap">
          <YStack flex={1} minWidth={180}
            accessible accessibilityLabel={[`${record.kind === 'payment' ? 'Payment' : 'Refund'}, manual, ${record.method ?? ''} ${day(record.on)}, ${money(record.amount)}`,
              record.extra > 0 ? `plus ${money(record.extra)} change or tip, not counted` : '', record.note ?? ''].filter(Boolean).join(', ')}>
            <Body strong>{`${record.kind === 'payment' ? 'Payment' : 'Refund'} ${record.kind === 'refund' ? '−' : ''}${money(record.amount)}`}</Body>
            <Helper>{[`Manual`, record.method, day(record.on), record.extra > 0 ? `+ ${money(record.extra)} change or tip, not counted` : '', record.note]
              .filter(Boolean).join(' · ')}</Helper>
          </YStack>
          <GoButton label="Delete" variant="secondary" size="md" onPress={() => locked ? onLocked() : confirmDelete(record)} />
        </XStack>
      ))}
      {deleted.map((record) => (
        <Helper key={record.id}>{`Manual ${record.kind} of ${money(record.amount)} deleted by you, ${day(record.deletedAt!)}.`}</Helper>
      ))}
      <XStack gap="$2" flexWrap="wrap">
        {invoice.balance > 0 && (
          <GoButton label="Record a payment" variant="primary" size="md" icon={<ButtonIcon name="banknote" primary />}
            onPress={locked ? onLocked : onPay} />
        )}
        {invoice.net > 0 && (
          <GoButton label="Record a refund" variant="secondary" size="md" icon={<ButtonIcon name="arrow.uturn.backward" />}
            onPress={locked ? onLocked : onRefund} />
        )}
      </XStack>
      <Helper>Card payments and pay links aren’t in this test build yet.</Helper>
    </GoCard>
  )
}

/** The status word the invoice goes back to once this record is deleted. */
function afterDelete(invoice: Invoice, record: MoneyRecord): string {
  const status = settle(invoice.total, invoice.records.filter((r) => r.id !== record.id)).status
  return statusWord(status) ?? 'owed'
}
