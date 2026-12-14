// Saved rates under My Biz (PRD R-7, R-12, R-13; D-82; F-10). PM, 2026-12-14: "do all 3 items". Rules in rates.ts,
// storage in rateStore.ts. Wording is [H — copy]: ux-copy has the glossary's "Markup" and M-04's noRates line only.
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert, Switch } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { UNITS, unitSpokenName, type Unit } from './estimate'
import { money } from './money'
import { formatDate } from './profile'
import { RATE_TYPES, checkRate, rateTypeLabel, sortRates, type RateInput, type RateProblems, type SavedRate } from './rates'
import { addRate, editRate, setRateArchived } from './rateStore'
import { Body, Choice, Field, Helper, ListGroup, ListRow, Screen, Tag, Title, returnSubmits } from './ui'

const per = (unit: Unit) => `per ${unit}`
export const rateLine = (r: SavedRate) => `${money(r.rate)} ${per(r.unit)} · ${rateTypeLabel(r.type)}${r.taxable ? '' : ' · no tax'}`
/** The row as VoiceOver reads it: "per square foot", not "per sq ft" (accessibility-review §2.5; §9, finding 16). */
const rateSpoken = (r: SavedRate) =>
  `${r.name}, ${money(r.rate)} per ${unitSpokenName(r.unit, false)}, ${rateTypeLabel(r.type)}${r.taxable ? '' : ', no tax'}`

/** My Biz → Saved rates: Active or Archived, A to Z, Add a rate. */
export function RateList({ rates, notice, onOpen, onAdd, onBack }: {
  rates: SavedRate[]; notice: string; onOpen: (rate: SavedRate) => void; onAdd: () => void; onBack: () => void
}) {
  const [archived, setArchived] = useState(false)
  const shown = sortRates(rates.filter((r) => (r.archivedAt !== null) === archived))
  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to My Biz', onPress: onBack },
      { key: 'add', symbol: 'plus', fallback: '+', label: 'Add a rate', primary: true, onPress: onAdd },
    ]} />}>
      <YStack gap="$1">
        <Title>Saved rates</Title>
        <Body>Your prices, per hour, per square foot, per room or per item. Drafts are priced only from these, or from a price you say.</Body>
      </YStack>
      {notice ? <Helper live>{notice}</Helper> : null}
      <Choice label="Show" options={['Active', 'Archived'] as const} value={archived ? 'Archived' : 'Active'}
        onChange={(v) => setArchived(v === 'Archived')} />
      {rates.length === 0 ? (
        <YStack gap="$2">
          <Body>No saved rates yet. Add the prices you use most, like your hourly labor rate.</Body>
          <GoButton label="Add a rate" variant="primary" size="md" icon={<ButtonIcon name="plus" primary />} onPress={onAdd} />
        </YStack>
      ) : shown.length === 0 ? <Helper live>{archived ? 'No archived rates.' : 'No active rates.'}</Helper> : (
        <ListGroup>
          {shown.map((r, i) => <ListRow key={r.id} icon="tag" title={r.name} detail={rateLine(r)} accessibilityLabel={rateSpoken(r)} last={i === shown.length - 1} onPress={() => onOpen(r)} />)}
        </ListGroup>
      )}
      <Helper>Changing a rate never changes estimates or invoices you’ve already made.</Helper>
    </Screen>
  )
}

/** Add or edit a saved rate (R-7): name, type, unit, rate, optional cost and markup, taxable. Archive / Restore. */
export function RateForm({ rate, onSaved, onCancel }: { rate?: SavedRate; onSaved: (message: string) => void; onCancel: () => void }) {
  const [form, setForm] = useState<RateInput>({
    name: rate?.name ?? '', type: rate?.type ?? 'Labour', unit: rate?.unit ?? 'hour', rate: rate ? (rate.rate / 100).toFixed(2) : '',
    materialCost: rate?.materialCost != null ? (rate.materialCost / 100).toFixed(2) : '', markup: rate?.markup != null ? String(rate.markup) : '',
    taxable: rate?.taxable ?? true,
  })
  const [problems, setProblems] = useState<RateProblems>({})
  const [saving, setSaving] = useState(false)
  const title = rate ? 'Edit rate' : 'Add a rate'
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])
  const set = <K extends keyof RateInput>(key: K) => (value: RateInput[K]) => {
    setForm((f) => ({ ...f, [key]: value })); setProblems((p) => ({ ...p, [key]: undefined }))
  }

  async function save() {
    if (saving) return
    const { problems: found, values } = checkRate(form)
    setProblems(found)
    if (!values) { AccessibilityInfo.announceForAccessibility(Object.values(found)[0] ?? ''); return }
    setSaving(true)
    try {
      if (rate) await editRate(rate, values)
      else await addRate(values)
      onSaved(rate ? 'Rate saved. Estimates and invoices you’ve already made keep their prices.' : `${values.name} saved: ${money(values.rate)} ${per(values.unit)}.`)
    } catch {
      setSaving(false)
      Alert.alert('The rate wasn’t saved', 'Try again. Nothing changed.')
    }
  }

  function archive(on: boolean) {
    if (!rate) return
    void setRateArchived(rate, on).then(() => onSaved(on ? `${rate.name} archived. It’s no longer used for new drafts.` : `${rate.name} restored.`),
      () => Alert.alert('That didn’t save', 'Try again.'))
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'save', symbol: 'checkmark', fallback: '✓', primary: true, loading: saving, label: rate ? 'Save changes' : 'Save rate', onPress: () => void save() },
    ]} />}>
      <XStack gap="$2" alignItems="center" flexWrap="wrap">
        <Title>{title}</Title>
        {rate?.archivedAt ? <Tag label="Archived" /> : null}
      </XStack>
      <Field label="Name" value={form.name} onChangeText={set('name')} editable={!saving} error={problems.name} {...returnSubmits(() => void save())}
        hint="The words you use for it, so drafts can find it" autoCapitalize="sentences" />
      <Choice label="Type" options={RATE_TYPES} value={form.type} describe={rateTypeLabel} disabled={saving} onChange={(v) => v && set('type')(v)} />
      <Choice label="Unit" options={UNITS} value={form.unit} disabled={saving} speak={(u) => unitSpokenName(u, false)} onChange={(v) => v && set('unit')(v)} />
      <Field label={`Rate per ${unitSpokenName(form.unit, false)}`} {...returnSubmits(() => void save())} value={form.rate} onChangeText={set('rate')} keyboardType="decimal-pad" inputMode="decimal"
        editable={!saving} error={problems.rate} hint="What you charge for one" />
      {form.type === 'Material' ? (
        <>
          <Field label="What it costs you (optional)" {...returnSubmits(() => void save())} value={form.materialCost} onChangeText={set('materialCost')} keyboardType="decimal-pad"
            inputMode="decimal" editable={!saving} error={problems.materialCost} />
          <Field label="Markup % (optional)" {...returnSubmits(() => void save())} value={form.markup} onChangeText={set('markup')} keyboardType="number-pad" editable={!saving}
            error={problems.markup} hint="What you add on top of your cost. Kept for your reference; the rate above is what’s charged." />
        </>
      ) : null}
      <XStack alignItems="center" justifyContent="space-between" gap="$3">
        <Body>Taxable</Body>
        <Switch value={form.taxable} disabled={saving} onValueChange={set('taxable')} accessibilityLabel="Taxable" />
      </XStack>
      <Helper>Set by you. Keel doesn’t check prices or tax rules.</Helper>
      {rate ? <Helper>{`Last updated ${formatDate(new Date(rate.updatedAt))}. Changing it never changes estimates or invoices you’ve already made.`}</Helper> : null}
      {rate ? (rate.archivedAt
        ? <GoButton label="Restore" variant="secondary" size="md" disabled={saving} onPress={() => archive(false)} />
        : <GoButton label="Archive" variant="ghost" size="md" disabled={saving} onPress={() => archive(true)} />) : null}
    </Screen>
  )
}

/** The editor's "Add from saved rates": pick one; it's added as a line you can change. */
export function RatePicker({ rates, onPick, onClose }: { rates: SavedRate[]; onPick: (rate: SavedRate) => void; onClose: () => void }) {
  const shown = sortRates(rates.filter((r) => r.archivedAt === null))
  return (
    <Screen actions={<ActionStack actions={[{ key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to the draft', onPress: onClose }]} />}>
      <Title>Add from saved rates</Title>
      {shown.length === 0 ? <Body>No saved rates yet. Add them in My Biz → Saved rates.</Body> : (
        <ListGroup>
          {shown.map((r, i) => <ListRow key={r.id} icon="tag" title={r.name} detail={rateLine(r)} accessibilityLabel={rateSpoken(r)} last={i === shown.length - 1} onPress={() => onPick(r)} />)}
        </ListGroup>
      )}
      <Helper>It’s added as a new line with a quantity of 1. Change anything on it; your saved rate stays as it is.</Helper>
    </Screen>
  )
}
