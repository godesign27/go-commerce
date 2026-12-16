// Costs on a job and the job profit card (PRD R-36, R-37; D-35, D-48, D-49, D-68, D-70; M-30; copy ux-copy §3.9 and
// the profit card rows) [H — copy not in ux-copy]. PM, 2026-12-14: "Yes, start it" (See what you made).
// Every figure comes from costs.ts (whole cents); nothing is estimated, and what's missing is named.
import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, ActionSheetIOS, Alert, Image, Platform } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { COST_CATEGORIES, MAX_COST_NOTE, MAX_SUPPLIER, parseCost, type Cost, type CostCategory, type CostPrompt, type ProfitCard, type Receipt } from './costs'
import { DateStepper } from './DateStepper'
import { addCost, deleteCost, editCost, linkCost, releaseUnused } from './jobCosts'
import { money } from './money'
import { anchorTag } from './popoverAnchor'
import { addReceipt, receiptUri } from './receipts'
import { formatDate } from './profile'
import { Body, Choice, Field, Helper, ListGroup, ListRow, MoneyRow, Notice, Screen, SheetTitle, Tag, Title, returnSubmits } from './ui'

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
 * optional, and so is a receipt photo (receipts.ts). `start` prefills the amount and note (the extra from a refund, D-48).
 */
export type CostJob = { draftId: number; title: string; customer: string }

/**
 * "Which job? (optional)" (S-53, ux-copy §3.9): each job, then "Not sure yet". Rows, not a menu, so the customer shows.
 */
function JobPicker({ jobs, value, onChange, disabled = false, allowNone = true }: {
  jobs: CostJob[]; value: number | null; onChange: (draftId: number | null) => void; disabled?: boolean; allowNone?: boolean
}) {
  const rows = [...jobs.map((j) => ({ id: j.draftId as number | null, title: j.title, detail: j.customer })),
    ...(allowNone ? [{ id: null, title: 'Not sure yet', detail: 'Kept on Home until you link it' }] : [])]
  return (
    <YStack gap="$2">
      <SheetTitle>{allowNone ? 'Which job? (optional)' : 'Which job?'}</SheetTitle>
      <ListGroup>
        {rows.map((row, i) => (
          <ListRow key={row.id ?? 'none'} title={row.title} detail={row.detail} last={i === rows.length - 1}
            icon={row.id === null ? 'questionmark.circle' : 'hammer'} selected={value === row.id}
            accessibilityLabel={`${row.title}, ${row.detail}`}
            trailing={value === row.id ? <Tag label="Chosen" /> : undefined}
            onPress={disabled ? undefined : () => onChange(row.id)} />
        ))}
      </ListGroup>
      {allowNone && value === null ? <Helper>Not sure yet? It’s kept on Home until you link it to a job. It doesn’t count toward any job’s profit until then.</Helper> : null}
    </YStack>
  )
}

export function CostScreen({ job, jobs, existing, start, onSaved, onCancel }: {
  /** The job it's for. Null: from New → Record a cost, where the job is chosen here or left for later (S-53). */
  job: CostJob | null
  /** The jobs to choose from when `job` is null. */
  jobs?: CostJob[]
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
  const [picked, setPicked] = useState<number | null>(null)
  const [receipt, setReceipt] = useState<Receipt | null>(existing?.receipt ?? null)
  const [receiptBusy, setReceiptBusy] = useState(false)
  // Photos picked while this form is open. Once it's saved or cancelled, any no live cost uses are deleted (PM,
  // 2026-12-14: "Delete when no cost uses it"): a replaced photo, or one added to a form that was then cancelled.
  const pickedFiles = useRef<string[]>([])
  const cancel = () => { void releaseUnused(pickedFiles.current); onCancel() }
  const target = job ? job.draftId : picked
  const pickedJob = job ?? jobs?.find((j) => j.draftId === picked) ?? null
  const cents = parseCost(amount)
  const title = existing ? 'Edit cost' : 'Add cost' // the button's words (PM, 2026-12-15, Q-202)
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])

  async function save() {
    setTouched(true)
    if (saving || cents === null) return
    setSaving(true)
    // On an edit, the receipt is written only if it changed (the earlier file stays for the history).
    const changed = (existing?.receipt?.sha256 ?? null) !== (receipt?.sha256 ?? null)
    const input = { amount: cents, on, supplier, note, category, ...(existing && !changed ? {} : { receipt }) }
    try {
      if (existing) await editCost(existing, input)
      else await addCost(target, input)
      void releaseUnused(pickedFiles.current)
      onSaved(existing ? `Cost updated: ${money(cents)}.`
        : target === null ? 'Cost saved. It’s on Home until you link it to a job.'
        : job ? `Cost added: ${money(cents)}.` : `Cost added to ${pickedJob?.title ?? 'the job'}: ${money(cents)}.`)
    } catch (e) {
      setSaving(false)
      Alert.alert('The cost wasn’t saved', `${e instanceof Error ? e.message : 'Try again.'} Nothing changed.`)
    }
  }

  async function chooseReceipt() {
    const pick = async (source: 'camera' | 'library') => {
      setReceiptBusy(true)
      try {
        const added = await addReceipt(source)
        if (added) { pickedFiles.current.push(added.file); setReceipt(added); AccessibilityInfo.announceForAccessibility('Receipt photo added. Location data removed.') }
      } catch {
        Alert.alert('The photo wasn’t added', 'Try again, or choose another photo.')
      } finally {
        setReceiptBusy(false)
      }
    }
    const labels = ['Take photo', 'Choose from library']
    if (Platform.OS === 'ios') {
      const anchor = await anchorTag()
      ActionSheetIOS.showActionSheetWithOptions(
        { title: 'Receipt photo', options: [...labels, 'Cancel'], cancelButtonIndex: 2, ...(anchor ? { anchor } : {}) },
        (index) => { if (index === 0) void pick('camera'); else if (index === 1) void pick('library') })
    } else {
      Alert.alert('Receipt photo', undefined, [
        { text: labels[0], onPress: () => void pick('camera') }, { text: labels[1], onPress: () => void pick('library') },
        { text: 'Cancel', style: 'cancel' }])
    }
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: cancel },
      { key: 'save', symbol: 'checkmark', fallback: '✓', primary: true, loading: saving,
        label: cents === null ? (existing ? 'Save changes' : 'Save cost') : existing ? `Save ${money(cents)}` : `Save ${money(cents)} cost`,
        disabled: cents === null, hint: cents === null ? 'Enter what it cost first.' : undefined, onPress: () => void save() },
    ]} />}>
      <YStack gap="$1">
        <Title>{title}</Title>
        {job ? <Helper>{`On ${job.title} · ${job.customer}`}</Helper> : null}
      </YStack>
      <Field label="What it cost" {...returnSubmits(() => void save())} value={amount} keyboardType="decimal-pad" inputMode="decimal" editable={!saving}
        error={touched && cents === null ? 'Enter what it cost, like 84 or 230.50.' : undefined}
        hint={job ? 'Materials, supplies, anything you paid for this job' : 'Materials, supplies, anything you paid for a job'}
        onChangeText={(text) => { setAmount(text); setTouched(false) }} />
      <DateStepper value={on} min={earliest()} onChange={setOn} />
      <Choice label="Category (optional)" options={COST_CATEGORIES} value={category} disabled={saving} onChange={setCategory} onClear={() => setCategory(null)} />
      <Field label="Supplier (optional)" {...returnSubmits(() => void save())} value={supplier} maxLength={MAX_SUPPLIER} editable={!saving} onChangeText={setSupplier} />
      <Field label="Note (optional)" value={note} maxLength={MAX_COST_NOTE} editable={!saving} multiline onChangeText={setNote} />
      {!job && !existing ? <JobPicker jobs={jobs ?? []} value={picked} onChange={setPicked} disabled={saving} /> : null}
      <Body>{target === null && !existing
        ? 'Saved on this phone. You can link it to a job later, edit it or delete it; the change is recorded.'
        : 'Saved on this phone. It counts toward this job’s profit. You can edit or delete it later; the change is recorded.'}</Body>
      <YStack gap="$2">
        <SheetTitle>Receipt photo (optional)</SheetTitle>
        {receipt ? (
          <>
            <Image source={{ uri: receiptUri(receipt) }} resizeMode="contain" accessible accessibilityRole="image" accessibilityLabel="Receipt photo"
              style={{ width: '100%', height: 220, borderRadius: 12 }} />
            <XStack gap="$2" flexWrap="wrap">
              <GoButton label="Replace photo" variant="secondary" size="md" disabled={saving || receiptBusy} onPress={() => void chooseReceipt()} />
              <GoButton label="Remove photo" variant="ghost" size="md" disabled={saving || receiptBusy}
                onPress={() => { setReceipt(null); AccessibilityInfo.announceForAccessibility('Receipt photo removed from this cost.') }} />
            </XStack>
          </>
        ) : (
          <GoButton label={receiptBusy ? 'Adding photo…' : 'Add receipt photo'} variant="secondary" size="md" disabled={saving || receiptBusy}
            icon={<ButtonIcon name="camera" />} onPress={() => void chooseReceipt()} />
        )}
        <Helper>Kept on this phone only, with location data removed. Keel doesn’t read it or send it anywhere.</Helper>
      </YStack>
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
          <YStack flex={1} minWidth={180} accessible accessibilityLabel={[`Cost ${money(cost.amount)}`, cost.category, cost.supplier, day(cost.on), cost.note,
            cost.editedAt ? `edited ${day(cost.editedAt)}` : '', cost.receipt ? 'receipt photo attached' : ''].filter(Boolean).join(', ')}>
            <XStack gap="$2" alignItems="center" flexWrap="wrap">
              <Body strong>{`Cost ${money(cost.amount)}`}</Body>
              {cost.receipt ? <Tag label="Receipt" /> : null}
            </XStack>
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
        <GoButton label="Add cost" variant={card.costCount ? 'secondary' : 'primary'} size="md"
          icon={<ButtonIcon name="plus" primary={!card.costCount} />} onPress={onAdd} />
      </XStack>
    </GoCard>
  )
}

/**
 * M-30: the free job's first-job prompt (R-4), or the quiet costs card on any later job paid in full with no costs
 * (D-49). Not for this job counts once toward the 3 (D-68); the free job's Skip for now doesn't count (D-70).
 */
export function CostPromptCard({ prompt, job, onAdd, onDismiss, onStop }: {
  prompt: Exclude<CostPrompt, null>
  /** On Home, which job the card is about, shown inside the card so each card says it (WCAG 2.4.6; §9, finding 11). */
  job?: string
  onAdd: () => void; onDismiss: () => void; onStop: () => void
}) {
  const jobLine = job ? <Body strong>{job}</Body> : null
  if (prompt.kind === 'free') {
    return (
      <GoCard>
        {jobLine}
        <SheetTitle>This job is paid. Add what it cost you?</SheetTitle>
        <Body>Materials, supplies, anything you paid for this job, so your profit is real. Skipping is fine: until costs are added, profit shows “Costs not added”.</Body>
        <XStack gap="$2" flexWrap="wrap">
          <GoButton label="Add cost" variant="primary" size="md" onPress={onAdd} />
          <GoButton label="Skip for now" variant="secondary" size="md" onPress={onDismiss} />
        </XStack>
      </GoCard>
    )
  }
  function stop() {
    // PM, 2026-12-14: "Turn off reminders" (no first person, ux-copy §1; §9 PM question 4).
    Alert.alert('Turn off these reminders?', 'You can turn them back on in My Biz.', [
      { text: 'Keep them', style: 'cancel' },
      { text: 'Turn off', onPress: onStop },
    ])
  }
  return (
    <GoCard>
      {jobLine}
      <SheetTitle>Add what this job cost?</SheetTitle>
      <Helper>It’s paid. Until costs are added, profit shows “Costs not added”.</Helper>
      <XStack gap="$2" flexWrap="wrap">
        <GoButton label="Add cost" variant="secondary" size="md" onPress={onAdd} />
        <GoButton label="Not for this job" variant="secondary" size="md" onPress={onDismiss} />
        {prompt.canStop ? <GoButton label="Turn off reminders" variant="ghost" size="md" onPress={stop} /> : null}
      </XStack>
    </GoCard>
  )
}

/**
 * Costs not linked to a job (S-53, ux-copy §3.9): each with Link to a job and Delete. Linking is recorded like an edit.
 */
export function UnlinkedCostsScreen({ costs, jobs, onBack, onChange }: {
  costs: Cost[]; jobs: CostJob[]; onBack: () => void; onChange: (message: string) => void
}) {
  const [linking, setLinking] = useState<Cost | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const done = (text: string) => { setMessage(text); AccessibilityInfo.announceForAccessibility(text); onChange(text) }
  const shown = costs.filter((c) => c.draftId === null && c.deletedAt === null)

  async function link(cost: Cost, draftId: number | null) {
    if (draftId === null || busy) return
    setBusy(true)
    try {
      await linkCost(cost, draftId)
      const title = jobs.find((j) => j.draftId === draftId)?.title ?? 'the job'
      setLinking(null)
      done(`Linked to ${title}. Its profit card now counts it.`)
    } catch (e) {
      Alert.alert('It wasn’t linked', e instanceof Error ? e.message : 'Try again.')
    } finally { setBusy(false) }
  }

  function confirmDelete(cost: Cost) {
    Alert.alert('Delete this cost?', `${costLine(cost)}. This can’t be undone. The deletion is recorded.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete cost', style: 'destructive', onPress: () => void deleteCost(cost).then(() => done(`Cost of ${money(cost.amount)} deleted.`),
        (e) => Alert.alert('It wasn’t deleted', e instanceof Error ? e.message : 'Try again.')) },
    ])
  }

  if (linking) {
    return (
      <Screen actions={<ActionStack actions={[{ key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back', disabled: busy, onPress: () => setLinking(null) }]} />}>
        <YStack gap="$1">
          <Title>Link to a job</Title>
          <Helper>{`${costLine(linking)} · ${day(linking.on)}`}</Helper>
        </YStack>
        {jobs.length === 0
          ? <Body>No jobs yet. Start one from New, then link this cost to it.</Body>
          : <JobPicker jobs={jobs} value={null} allowNone={false} disabled={busy} onChange={(id) => void link(linking, id)} />}
      </Screen>
    )
  }

  return (
    <Screen actions={<ActionStack actions={[{ key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to Home', onPress: onBack }]} />}>
      <YStack gap="$1">
        <Title>Costs not linked to a job</Title>
        <Body>These don’t count toward any job’s profit until you link them.</Body>
      </YStack>
      {message ? <Helper live>{message}</Helper> : null}
      {shown.length === 0 ? <Helper live>Every cost is linked to a job.</Helper> : shown.map((cost) => (
        <GoCard key={cost.id}>
          <XStack gap="$2" alignItems="center" flexWrap="wrap">
            <SheetTitle>{money(cost.amount)}</SheetTitle>
            <Tag label="Not linked" />
          </XStack>
          <Helper>{[cost.category, cost.supplier, day(cost.on)].filter(Boolean).join(' · ')}</Helper>
          {cost.note ? <Body>{cost.note}</Body> : null}
          <XStack gap="$2" flexWrap="wrap">
            <GoButton label="Link to a job" variant="secondary" size="md" icon={<ButtonIcon name="link" />} onPress={() => setLinking(cost)} />
            <GoButton label="Delete" variant="ghost" size="md" onPress={() => confirmDelete(cost)} />
          </XStack>
        </GoCard>
      ))}
    </Screen>
  )
}
