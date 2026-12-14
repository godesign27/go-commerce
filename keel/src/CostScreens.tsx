// Costs on a job and the job profit card (PRD R-36, R-37; D-35, D-48, D-49, D-68, D-70; M-30; copy ux-copy §3.9 and
// the profit card rows) [H — copy not in ux-copy]. PM, 2026-12-14: "Yes, start it" (See what you made).
// Every figure comes from costs.ts (whole cents); nothing is estimated, and what's missing is named.
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { COST_CATEGORIES, MAX_COST_NOTE, MAX_SUPPLIER, parseCost, type Cost, type CostCategory, type CostPrompt, type ProfitCard } from './costs'
import { DateStepper } from './IssuedEstimate'
import { addCost, deleteCost, editCost } from './jobCosts'
import { money } from './money'
import { formatDate } from './profile'
import { Body, Choice, Field, Helper, MoneyRow, Notice, Screen, SheetTitle, Tag, Title } from './ui'

const noon = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime() }
const day = (at: number) => formatDate(new Date(at))
const amountText = (cents: number) => (cents / 100).toFixed(2)
/** How far back the date can go [H — PM]: a cost can be bought before the estimate. */
const earliest = () => noon() - 365 * 24 * 60 * 60 * 1000

/** "Cost of $84.00 · Materials · Supply Co" */
export function costLine(cost: Cost): string {
  return [money(cost.amount), cost.category, cost.supplier].filter(Boolean).join(' · ')
}

/**
 * Add a cost (R-36), or edit one. Amount is required; date defaults to today; supplier, note and category are
 * optional. Receipt photos aren't in this build. `start` prefills the amount and note (the extra from a refund, D-48).
 */
export function CostScreen({ job, existing, start, onSaved, onCancel }: {
  job: { draftId: number; title: string; customer: string }
  existing?: Cost
  start?: { amount: number; note: string }
  onSaved: (message: string) => void
  onCancel: () => void
}) {
  const [amount, setAmount] = useState(existing ? amountText(existing.amount) : start ? amountText(start.amount) : '')
  const [on, setOn] = useState(existing?.on ?? noon())
  const [category, setCategory] = useState<CostCategory | null>(existing?.category ?? (start ? 'Other' : null))
  const [supplier, setSupplier] = useState(existing?.supplier ?? '')
  const [note, setNote] = useState(existing?.note ?? start?.note ?? '')
  const [saving, setSaving] = useState(false)
  const [touched, setTouched] = useState(false)
  const cents = parseCost(amount)
  const title = existing ? 'Edit cost' : 'Add a cost'
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])

  async function save() {
    setTouched(true)
    if (saving || cents === null) return
    setSaving(true)
    const input = { amount: cents, on, supplier, note, category }
    try {
      if (existing) await editCost(existing, input)
      else await addCost(job.draftId, input)
      onSaved(existing ? `Cost updated: ${money(cents)}.` : `Cost added: ${money(cents)}.`)
    } catch (e) {
      setSaving(false)
      Alert.alert('The cost wasn’t saved', `${e instanceof Error ? e.message : 'Try again.'} Nothing changed.`)
    }
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'save', symbol: 'checkmark', fallback: '✓', primary: true, loading: saving,
        label: cents === null ? (existing ? 'Save changes' : 'Save cost') : existing ? `Save ${money(cents)}` : `Save ${money(cents)} cost`,
        disabled: cents === null, hint: cents === null ? 'Enter what it cost first.' : undefined, onPress: () => void save() },
    ]} />}>
      <YStack gap="$1">
        <Title>{title}</Title>
        <Helper>{`On ${job.title} · ${job.customer}`}</Helper>
      </YStack>
      <Field label="What it cost" value={amount} keyboardType="decimal-pad" inputMode="decimal" editable={!saving}
        error={touched && cents === null ? 'Enter what it cost, like 84 or 230.50.' : undefined}
        hint="Materials, supplies, anything you paid for this job"
        onChangeText={(text) => { setAmount(text); setTouched(false) }} />
      <DateStepper value={on} min={earliest()} onChange={setOn} />
      <Choice label="Category (optional)" options={COST_CATEGORIES} value={category} disabled={saving} onChange={setCategory} />
      <Field label="Supplier (optional)" value={supplier} maxLength={MAX_SUPPLIER} editable={!saving} onChangeText={setSupplier} />
      <Field label="Note (optional)" value={note} maxLength={MAX_COST_NOTE} editable={!saving} multiline onChangeText={setNote} />
      <Body>Saved on this phone. It counts toward this job’s profit. You can edit or delete it later; the change is recorded.</Body>
      <Helper>Receipt photos aren’t in this test build yet.</Helper>
    </Screen>
  )
}

/**
 * The job profit card (R-37): billed, received, refunds, costs, fees and profit before your own time, each with its
 * basis. Missing data is named (D-49): with no costs there is no profit figure, never 100%.
 */
export function ProfitCardView({ card, costs, onAdd, onEdit, onChange }: {
  card: ProfitCard; costs: Cost[]; onAdd: () => void; onEdit: (cost: Cost) => void; onChange: () => void
}) {
  const live = costs.filter((c) => c.deletedAt === null)
  const deleted = costs.filter((c) => c.deletedAt !== null)
  const loss = card.profit !== null && card.profit < 0

  function confirmDelete(cost: Cost) {
    // The G-08 pattern, ux-copy §3.9's delete wording.
    Alert.alert('Delete this cost?', `${costLine(cost)}. This can’t be undone. The deletion is recorded.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete cost', style: 'destructive', onPress: () => void remove(cost) },
    ])
  }

  async function remove(cost: Cost) {
    try {
      await deleteCost(cost)
      AccessibilityInfo.announceForAccessibility(`Cost of ${money(cost.amount)} deleted.`)
      onChange()
    } catch (e) {
      Alert.alert('It wasn’t deleted', e instanceof Error ? e.message : 'Try again.')
    }
  }

  return (
    <GoCard>
      <XStack justifyContent="space-between" alignItems="center" gap="$2">
        <SheetTitle>What this job made</SheetTitle>
        {loss ? <Tag label="Loss" flag /> : null}
      </XStack>
      {card.billed === null ? (
        <MoneyRow label="Billed (before tax)" value="—" note={`Quoted ${money(card.quoted)}, not billed. An estimate isn’t counted as income.`} />
      ) : (
        <>
          <MoneyRow label="Billed (before tax)" value={money(card.billed)} note="What the invoice charges, without the tax" />
          <MoneyRow label="Received (before tax)" value={money(card.received)}
            note={card.owed > 0 ? `Invoice unpaid: ${money(card.owed)} still owed` : 'Payments recorded by you, without the tax'} />
          {card.refunded > 0 && (
            <>
              <MoneyRow label="Refunded (manual)" value={`−${money(card.refunded)}`} note={`${money(card.refundedBeforeTax)} before tax`} />
              <MoneyRow label="Net received (before tax)" value={money(card.net)} note="Used for profit after a refund: payments minus refunds" />
            </>
          )}
        </>
      )}
      <MoneyRow label="Costs recorded" value={card.costCount ? `−${money(card.costs)}` : '—'}
        note={card.costCount ? `${card.costCount} ${card.costCount === 1 ? 'cost' : 'costs'}` : 'Costs not added'} />
      <MoneyRow label="Card fees" value={money(card.fees)} note="None on payments you record yourself" />
      {card.profit === null ? (
        card.billed === null
          ? <MoneyRow label="Profit before your own time" value="—" total note="Worked out once the job is invoiced" />
          // ux-copy: Profit card, no costs (noCosts; D-49).
          : <Notice title="Costs not added">Profit can’t be worked out until you add what the job cost. This isn’t 100% profit.</Notice>
      ) : (
        <>
          <MoneyRow label={loss ? 'Loss before your own time' : 'Profit before your own time'}
            value={loss ? `−${money(-card.profit)}` : money(card.profit)} total
            note={card.basis === 'net' ? 'Net received − costs − card fees' : 'Billed − costs − card fees'} />
          {loss && <Body strong>{`This job lost ${money(-card.profit)} before your own time.`}</Body>}
          {card.basis === 'billed' && card.owed > 0 && card.cash !== null && (
            <MoneyRow label="Cash so far" value={card.cash < 0 ? `−${money(-card.cash)}` : money(card.cash)}
              note="Received (before tax) − costs − card fees" />
          )}
          <Helper>Your own hours aren’t counted. A figure, not a margin.</Helper>
        </>
      )}
      {live.map((cost) => (
        <XStack key={cost.id} justifyContent="space-between" alignItems="center" gap="$2" flexWrap="wrap">
          <YStack flex={1} minWidth={180} accessible accessibilityLabel={`Cost, ${costLine(cost)}, ${day(cost.on)}`}>
            <Body strong>{`Cost ${money(cost.amount)}`}</Body>
            <Helper>{[cost.category, cost.supplier, day(cost.on), cost.note, cost.editedAt ? `edited ${day(cost.editedAt)}` : '']
              .filter(Boolean).join(' · ')}</Helper>
          </YStack>
          <XStack gap="$2">
            <GoButton label="Edit" variant="secondary" size="md" onPress={() => onEdit(cost)} />
            <GoButton label="Delete" variant="secondary" size="md" onPress={() => confirmDelete(cost)} />
          </XStack>
        </XStack>
      ))}
      {deleted.map((cost) => (
        <Helper key={cost.id}>{`Cost of ${money(cost.amount)} deleted by you, ${day(cost.deletedAt!)}.`}</Helper>
      ))}
      <XStack gap="$2" flexWrap="wrap">
        <GoButton label="Add a cost" variant={card.costCount ? 'secondary' : 'primary'} size="md"
          icon={<ButtonIcon name="plus" primary={!card.costCount} />} onPress={onAdd} />
      </XStack>
    </GoCard>
  )
}

/**
 * M-30: the free job's first-job prompt (R-4), or the quiet costs card on any later job paid in full with no costs
 * (D-49). Not for this job counts once toward the 3 (D-68); the free job's Skip for now doesn't count (D-70).
 */
export function CostPromptCard({ prompt, onAdd, onDismiss, onStop }: {
  prompt: Exclude<CostPrompt, null>; onAdd: () => void; onDismiss: () => void; onStop: () => void
}) {
  if (prompt.kind === 'free') {
    return (
      <GoCard>
        <SheetTitle>This job is paid. Add what it cost you?</SheetTitle>
        <Body>Materials, supplies, anything you paid for this job, so your profit is real. Skipping is fine: until costs are added, profit shows “Costs not added”.</Body>
        <XStack gap="$2" flexWrap="wrap">
          <GoButton label="Add costs" variant="primary" size="md" onPress={onAdd} />
          <GoButton label="Skip for now" variant="secondary" size="md" onPress={onDismiss} />
        </XStack>
      </GoCard>
    )
  }
  function stop() {
    Alert.alert('Stop these reminders?', 'You can turn them back on in My Biz.', [
      { text: 'Keep them', style: 'cancel' },
      { text: 'Stop reminding me', onPress: onStop },
    ])
  }
  return (
    <GoCard>
      <SheetTitle>Add what this job cost?</SheetTitle>
      <Helper>It’s paid. Until costs are added, profit shows “Costs not added”.</Helper>
      <XStack gap="$2" flexWrap="wrap">
        <GoButton label="Add cost" variant="secondary" size="md" onPress={onAdd} />
        <GoButton label="Not for this job" variant="secondary" size="md" onPress={onDismiss} />
        {prompt.canStop ? <GoButton label="Stop reminding me" variant="ghost" size="md" onPress={stop} /> : null}
      </XStack>
    </GoCard>
  )
}
