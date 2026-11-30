import { useEffect, useMemo, useRef, useState } from 'react'
import { AccessibilityInfo, Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { DraftConflict, listDrafts, saveDraft, validateDraft, type LocalDraft } from './drafts'
import {
  UNITS, blankLine, blockers, lineAmount, newLineKey, parseQuantity, parseRate, parseTaxRate,
  quantityText, rateInput, taxRateText, totals, unitText,
  type EstimateLine, type TaxChoice, type Totals, type Unit,
} from './estimate'
import { money } from './money'
import { APP_NAME } from './practice'
import {
  Body, Chip, Field, Heading, MoneyRow, Notice, SecondaryButton, Tag, TextLink, Title, k, s as ui,
} from './ui'

// ─── Saved drafts list ────────────────────────────────────────────────────────

export function DraftWorkspace({ onPractice }: { onPractice: () => void }) {
  const [drafts, setDrafts] = useState<LocalDraft[]>()
  const [editing, setEditing] = useState<LocalDraft | 'new'>()
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [loadFailed, setLoadFailed] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    listDrafts().then(
      (rows) => { if (active) setDrafts(rows) },
      () => { if (active) setLoadFailed(true) },
    )
    return () => { active = false }
  }, [loadAttempt])

  function reload() {
    setEditing(undefined)
    setDrafts(undefined)
    setLoadFailed(false)
    setLoadAttempt((attempt) => attempt + 1)
  }

  if (editing) {
    return (
      <View style={styles.workspace}>
        <DraftEditor
          existing={editing === 'new' ? undefined : editing}
          onClose={() => setEditing(undefined)}
          onConflict={reload}
          onSaved={(draft) => {
            setDrafts((rows) => [draft, ...(rows ?? []).filter((row) => row.id !== draft.id)])
            setEditing(draft)
          }}
          onDone={(message) => { setEditing(undefined); setNotice(message) }}
        />
      </View>
    )
  }

  return (
    <View style={styles.workspace}>
      <Title>Estimate drafts</Title>
      <Body>Drafts are saved on this device.</Body>
      {notice ? <Text accessibilityLiveRegion="polite" style={[ui.body, ui.strong]}>{notice}</Text> : null}
      {loadFailed ? (
        <Notice title="Drafts couldn’t be opened" alert>Nothing was deleted. Try again.</Notice>
      ) : null}
      {loadFailed ? <SecondaryButton label="Try again" onPress={reload} /> : drafts ? (
        <View>
          {drafts.length === 0 && <Body>No saved drafts yet.</Body>}
          {drafts.map((draft) => (
            <Pressable key={draft.id} accessibilityRole="button"
              accessibilityLabel={`${draft.title}, ${draft.customer}, ${draftStatus(draft)}`}
              onPress={() => { setNotice(''); setEditing(draft) }}
              style={({ pressed }) => [ui.row, pressed && ui.pressed]}>
              <View style={ui.grow}>
                <Text style={[ui.body, ui.bold]}>{draft.title}</Text>
                <Text style={ui.small}>{draft.customer} · {draft.lines.length} {draft.lines.length === 1 ? 'line' : 'lines'}</Text>
                {draft.unpriced > 0 && <Tag label={`${draft.unpriced} not priced`} flag />}
              </View>
              <View>
                <Text style={[ui.body, ui.amount, ui.strong]}>{money(draft.total)}</Text>
                {draft.unpriced > 0 && <Text style={[ui.small, ui.amount]}>so far</Text>}
              </View>
            </Pressable>
          ))}
        </View>
      ) : <Text accessibilityLiveRegion="polite" style={ui.body}>Loading drafts…</Text>}
      <GoButton label="New estimate" onPress={() => { setNotice(''); setEditing('new') }} />
      <TextLink label="Try with sample records" onPress={onPractice} />
    </View>
  )
}

function draftStatus(draft: LocalDraft) {
  const total = `${draft.unpriced ? 'total so far' : 'total'} ${money(draft.total)}`
  return draft.unpriced ? `${total}, ${draft.unpriced} not priced` : total
}

// ─── Editor (R-9) ─────────────────────────────────────────────────────────────

type LineForm = { key: string; description: string; quantity: string; unit: Unit; rate: string; taxable: boolean }
type TaxForm = { kind: TaxChoice['kind']; label: string; rate: string }

function toForm(line: EstimateLine): LineForm {
  return {
    key: line.key, description: line.description, unit: line.unit, taxable: line.taxable,
    quantity: line.quantity === null ? '' : quantityText(line.quantity), rate: rateInput(line.rate),
  }
}

function taxForm(tax: TaxChoice): TaxForm {
  return tax.kind === 'rate' ? { kind: 'rate', label: tax.label, rate: taxRateText(tax.rate).slice(0, -1) } :
    { kind: tax.kind, label: 'Sales tax', rate: '' }
}

type Parsed = { lines: EstimateLine[]; tax: TaxChoice; errors: Record<string, string> }

function parse(forms: LineForm[], tax: TaxForm): Parsed {
  const errors: Record<string, string> = {}
  const lines = forms.map((form) => {
    const quantity = form.quantity.trim() === '' ? null : parseQuantity(form.quantity)
    const rate = form.rate.trim() === '' ? null : parseRate(form.rate)
    if (form.quantity.trim() !== '' && quantity === null) errors[`${form.key}:q`] = 'Use a number, up to 3 decimal places.'
    if (form.rate.trim() !== '' && rate === null) errors[`${form.key}:r`] = 'Use an amount, up to 2 decimal places.'
    return { key: form.key, description: form.description, unit: form.unit, taxable: form.taxable, quantity, rate }
  })
  let choice: TaxChoice = { kind: tax.kind === 'rate' ? 'unset' : tax.kind } as TaxChoice
  if (tax.kind === 'rate') {
    const rate = parseTaxRate(tax.rate)
    if (rate === null) {
      if (tax.rate.trim() !== '') errors['tax:r'] = 'Use a percentage from 0 to 100, up to 3 decimal places.'
    } else choice = { kind: 'rate', label: tax.label.trim() || 'Tax', rate }
  }
  return { lines, tax: choice, errors }
}

function DraftEditor({ existing, onSaved, onClose, onDone, onConflict }: {
  existing?: LocalDraft
  onSaved: (draft: LocalDraft) => void
  onClose: () => void
  onDone: (message: string) => void
  onConflict: () => void
}) {
  const [title, setTitle] = useState(existing?.title ?? '')
  const [customer, setCustomer] = useState(existing?.customer ?? '')
  const [lines, setLines] = useState<LineForm[]>(() => (existing?.lines ?? [blankLine()]).map(toForm))
  const [tax, setTax] = useState<TaxForm>(() => taxForm(existing?.tax ?? { kind: 'unset' }))
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')
  const [conflict, setConflict] = useState(false)
  const [preview, setPreview] = useState(false)
  const inFlight = useRef(false)

  const parsed = useMemo(() => parse(lines, tax), [lines, tax])
  const sums = totals(parsed.lines, parsed.tax)
  const hasErrors = Object.keys(parsed.errors).length > 0
  const input = { title, customer, lines: parsed.lines, tax: parsed.tax }
  const problem = hasErrors ? 'Fix the highlighted fields first.' : validateDraft(input)

  function edit<T>(set: (value: T) => void) {
    return (value: T) => { set(value); setDirty(true); setError('') }
  }
  function changeLine(key: string, patch: Partial<LineForm>) {
    setLines((rows) => rows.map((row) => row.key === key ? { ...row, ...patch } : row))
    setDirty(true)
    setError('')
  }
  function moveLine(index: number, by: -1 | 1) {
    setLines((rows) => {
      const next = [...rows]
      const [row] = next.splice(index, 1)
      next.splice(index + by, 0, row)
      return next
    })
    setDirty(true)
    AccessibilityInfo.announceForAccessibility(`Moved to line ${index + by + 1}`)
  }
  function duplicateLine(index: number) {
    setLines((rows) => [...rows.slice(0, index + 1), { ...rows[index], key: newLineKey() }, ...rows.slice(index + 1)])
    setDirty(true)
    AccessibilityInfo.announceForAccessibility(`Line ${index + 1} duplicated`)
  }
  function removeLine(index: number) {
    setLines((rows) => rows.filter((_, at) => at !== index))
    setDirty(true)
    AccessibilityInfo.announceForAccessibility(`Line ${index + 1} removed`)
  }

  async function save(): Promise<boolean> {
    if (inFlight.current || problem) return false
    inFlight.current = true
    setSaving(true)
    setError('')
    try {
      const saved = await saveDraft(input, existing)
      onSaved(saved)
      setDirty(false)
      AccessibilityInfo.announceForAccessibility('Draft saved on this device.')
      return true
    } catch (failure) {
      const stale = failure instanceof DraftConflict
      setConflict(stale)
      setError(stale ? 'This draft changed. Reload drafts to open the latest version.' :
        failure instanceof RangeError ? failure.message :
          'The draft couldn’t be saved. Your entries are still here. Try again.')
      return false
    } finally {
      inFlight.current = false
      setSaving(false)
    }
  }

  function close() {
    if (!dirty) return onClose()
    Alert.alert('Leave without saving?', 'Your changes to this draft aren’t saved yet.', [
      { text: 'Keep editing', style: 'cancel' },
      { text: 'Leave without saving', style: 'destructive', onPress: onClose },
    ])
  }

  if (preview) {
    return (
      <DraftPreview title={title} customer={customer} lines={parsed.lines} tax={parsed.tax} sums={sums}
        saved={!!existing && !dirty} saving={saving} canSave={!problem && !conflict}
        onBack={() => setPreview(false)}
        onSave={() => void save()} />
    )
  }

  return (
    <View style={styles.stack}>
      <View style={styles.topline}>
        <TextLink label={dirty ? 'Cancel' : 'Close'} onPress={close} disabled={saving} />
        <View><Tag label={existing && !dirty ? 'Draft · saved on this device' : 'Draft · not saved yet'} /></View>
      </View>
      <Title>{existing ? 'Edit estimate draft' : 'New estimate'}</Title>
      <Body small>Built by hand. You set every quantity and rate.</Body>

      <GoCard>
        <Field label="Job" value={title} onChangeText={edit(setTitle)} editable={!saving} maxLength={200} />
        <Field label="Customer" value={customer} onChangeText={edit(setCustomer)} editable={!saving} maxLength={200} />
      </GoCard>

      <Heading>{`Lines (${lines.length})`}</Heading>
      {sums.unpriced > 0 && (
        <Notice title={`${sums.unpriced} ${sums.unpriced === 1 ? 'line isn’t' : 'lines aren’t'} priced`}>
          Not priced, and nothing was guessed. Set a rate or remove the line.
        </Notice>
      )}
      {lines.map((line, index) => (
        <LineEditor key={line.key} line={line} parsed={parsed.lines[index]} index={index} count={lines.length}
          errors={parsed.errors} locked={saving}
          change={(patch) => changeLine(line.key, patch)}
          move={(by) => moveLine(index, by)} duplicate={() => duplicateLine(index)} remove={() => removeLine(index)} />
      ))}
      <SecondaryButton label="+ Add a line" disabled={saving || lines.length >= 200}
        onPress={() => { setLines((rows) => [...rows, toForm(blankLine())]); setDirty(true) }} />

      <TaxEditor tax={tax} error={parsed.errors['tax:r']} locked={saving}
        change={(patch) => { setTax((current) => ({ ...current, ...patch })); setDirty(true); setError('') }} />

      <GoCard>
        <TotalsBreakdown sums={sums} tax={parsed.tax} />
      </GoCard>

      {error ? <Notice title={conflict ? 'This draft changed' : 'Not saved'} alert>{error}</Notice> : null}
      {conflict ? <GoButton label="Reload drafts" onPress={onConflict} /> : (
        <GoButton label={saving ? 'Saving…' : 'Save draft'} onPress={() => void save()} disabled={saving || !!problem || (!!existing && !dirty)} />
      )}
      {problem && dirty && !conflict ? <Text style={ui.small}>{problem}</Text> : null}
      <SecondaryButton label="Preview" disabled={saving} onPress={() => setPreview(true)} />
      {existing && !dirty ? <TextLink label="Done" onPress={() => onDone('Draft saved on this device.')} /> : null}
    </View>
  )
}

function LineEditor({ line, parsed, index, count, errors, locked, change, move, duplicate, remove }: {
  line: LineForm; parsed: EstimateLine; index: number; count: number; errors: Record<string, string>; locked: boolean
  change: (patch: Partial<LineForm>) => void; move: (by: -1 | 1) => void; duplicate: () => void; remove: () => void
}) {
  const n = index + 1
  const amount = lineAmount(parsed)
  const name = line.description.trim() || `Line ${n}`
  return (
    <GoCard>
      <View style={styles.lineHead}>
        <Text accessibilityRole="header" style={[ui.body, ui.bold]}>{`Line ${n}`}</Text>
        {parsed.quantity === null ? <Tag label="Quantity missing" flag /> : parsed.rate === null ? <Tag label="Not priced" flag /> : null}
      </View>
      <Field label={`Line ${n} description`} value={line.description} maxLength={200} editable={!locked}
        onChangeText={(description) => change({ description })} multiline />
      <View style={styles.pair}>
        <Field label="Quantity" value={line.quantity} keyboardType="decimal-pad" maxLength={13} editable={!locked}
          accessibilityLabel={`Line ${n} quantity`} onChangeText={(quantity) => change({ quantity })}
          error={errors[`${line.key}:q`]} />
        <Field label="Rate ($)" value={line.rate} keyboardType="decimal-pad" maxLength={12} editable={!locked}
          accessibilityLabel={`Line ${n} rate in dollars`} onChangeText={(rate) => change({ rate })}
          error={errors[`${line.key}:r`]} hint={line.rate.trim() === '' ? 'Leave blank if you don’t know yet.' : undefined} />
      </View>
      <View style={ui.field}>
        <Text style={ui.label}>Unit</Text>
        <View accessibilityRole="radiogroup" accessibilityLabel={`Line ${n} unit`} style={ui.chips}>
          {UNITS.map((unit) => (
            <Chip key={unit} label={unit} selected={line.unit === unit} onPress={() => change({ unit })}
              accessibilityLabel={`Unit ${unit}`} />
          ))}
        </View>
      </View>
      <View style={styles.switchRow}>
        <Text style={[ui.body, ui.strong]}>Taxable</Text>
        <Switch value={line.taxable} disabled={locked} onValueChange={(taxable) => change({ taxable })}
          accessibilityLabel={`Line ${n} taxable`} trackColor={{ true: k.accent, false: k.surface }} />
      </View>
      {amount === null ? (
        <Body small>{parsed.quantity === null ? 'A quantity is needed before this line can be priced.' :
          'No rate set, so it isn’t priced. Nothing was guessed.'}</Body>
      ) : (
        <MoneyRow label={`${unitText(parsed.quantity!, parsed.unit)} × ${money(parsed.rate!)}${parsed.taxable ? ' · taxable' : ''}`}
          value={money(amount)} />
      )}
      <View style={ui.actions}>
        <SecondaryButton small label="Move up" accessibilityLabel={`Move ${name} up`} disabled={locked || index === 0} onPress={() => move(-1)} />
        <SecondaryButton small label="Move down" accessibilityLabel={`Move ${name} down`} disabled={locked || index === count - 1} onPress={() => move(1)} />
        <SecondaryButton small label="Duplicate" accessibilityLabel={`Duplicate ${name}`} disabled={locked} onPress={duplicate} />
        <SecondaryButton small label="Remove line" accessibilityLabel={`Remove ${name}`} disabled={locked} onPress={remove} />
      </View>
    </GoCard>
  )
}

function TaxEditor({ tax, error, locked, change }: {
  tax: TaxForm; error?: string; locked: boolean; change: (patch: Partial<TaxForm>) => void
}) {
  return (
    <GoCard>
      <Heading>Tax</Heading>
      <Body small>Set by you. {APP_NAME} doesn’t check tax rules.</Body>
      <View accessibilityRole="radiogroup" accessibilityLabel="Tax on this estimate" style={ui.chips}>
        <Chip label="Use a tax rate" selected={tax.kind === 'rate'} onPress={() => !locked && change({ kind: 'rate' })} />
        <Chip label="No tax" selected={tax.kind === 'none'} onPress={() => !locked && change({ kind: 'none' })} />
      </View>
      {tax.kind === 'unset' && <Notice title="Tax isn’t set">{APP_NAME} doesn’t check tax rules. Choose a rate or “no tax”.</Notice>}
      {tax.kind === 'none' && <Body small>No tax on this job (your choice).</Body>}
      {tax.kind === 'rate' && (
        <View style={styles.pair}>
          <Field label="Tax name" value={tax.label} maxLength={60} editable={!locked} onChangeText={(label) => change({ label })} />
          <Field label="Rate (%)" value={tax.rate} keyboardType="decimal-pad" maxLength={7} editable={!locked}
            accessibilityLabel="Tax rate in percent" onChangeText={(rate) => change({ rate })} error={error}
            hint={tax.rate.trim() === '' ? 'Enter your rate, for example 7.25.' : undefined} />
        </View>
      )}
    </GoCard>
  )
}

function taxNote(tax: TaxChoice, sums: Totals) {
  if (tax.kind === 'unset') return 'Choose a rate or “no tax” before issuing'
  if (tax.kind === 'none') return 'No tax on this job (your choice)'
  return `${tax.label} ${taxRateText(tax.rate)} × ${money(sums.taxable)} taxable`
}

function TotalsBreakdown({ sums, tax }: { sums: Totals; tax: TaxChoice }) {
  const [open, setOpen] = useState(false)
  return (
    <View>
      <MoneyRow label="Subtotal" value={money(sums.subtotal)}
        note={sums.unpriced ? `${sums.unpriced} ${sums.unpriced === 1 ? 'line' : 'lines'} not priced — not included` : undefined} />
      <MoneyRow label="Tax" value={tax.kind === 'unset' ? 'Not set' : money(sums.tax)} note={taxNote(tax, sums)} />
      <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total />
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)}
        style={({ pressed }) => [ui.link, pressed && ui.pressed]}>
        <Text style={ui.linkLabel}>{open ? 'Hide how this is calculated' : 'How this is calculated'}</Text>
      </Pressable>
      {open && (
        <View style={styles.basis}>
          <Body small>Each line: quantity × rate, rounded to the cent (half up).</Body>
          <Body small>Subtotal: the sum of priced lines = {money(sums.subtotal)}.</Body>
          <Body small>{tax.kind === 'rate' ?
            `Tax: ${taxRateText(tax.rate)} of the lines marked taxable (${money(sums.taxable)}) = ${money(sums.tax)}, rounded once.` :
            'Tax: none applied.'} Taxable lines are set by you.</Body>
          <Body small>Total: subtotal + tax = {money(sums.total)}. Calculated by {APP_NAME}, not by AI.</Body>
        </View>
      )}
    </View>
  )
}

// ─── Review / document preview (R-18 draft preview, G-03) ─────────────────────

const today = () => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())

function DraftPreview({ title, customer, lines, tax, sums, saved, saving, canSave, onBack, onSave }: {
  title: string; customer: string; lines: EstimateLine[]; tax: TaxChoice; sums: Totals
  saved: boolean; saving: boolean; canSave: boolean; onBack: () => void; onSave: () => void
}) {
  const blocked = blockers(lines, tax)
  if (!customer.trim()) blocked.unshift({ key: 'empty', title: 'No customer', detail: 'Add who this estimate is for.', message: 'M-02' })
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(blocked.length ? 'Not ready to issue yet.' : 'Ready to issue.')
  }, [blocked.length])

  return (
    <View style={styles.stack}>
      <View style={styles.topline}>
        <TextLink label="Back to edit" onPress={onBack} />
        <View><Tag label={saved ? 'Draft · saved on this device' : 'Draft · not saved yet'} /></View>
      </View>
      <Title>Review estimate</Title>
      <Body small>This is what your customer will see. Issue makes it final and gives it a number — after that you change it by making a new version. Issuing doesn’t send it.</Body>

      <View style={styles.doc} accessibilityLabel="Estimate preview, draft">
        <Text style={styles.watermark} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">DRAFT</Text>
        <View style={styles.docHead}>
          <View style={ui.grow}>
            <Text style={[ui.body, ui.bold]}>Your business</Text>
            <Text style={ui.small}>Name, logo and contact details come from your business profile.</Text>
          </View>
        </View>
        <View style={styles.docHead}>
          <View style={ui.grow}>
            <Text style={[ui.body, ui.bold]}>Estimate</Text>
            <Text style={ui.small}>Number assigned at issue</Text>
            <Text style={ui.small}>Date: {today()}</Text>
          </View>
          <View style={ui.grow}>
            <Text style={ui.small}>To</Text>
            <Text style={[ui.body, ui.strong]}>{customer.trim() || '—'}</Text>
          </View>
        </View>
        <Text style={[ui.body, ui.bold]}>{title.trim() || 'Untitled job'}</Text>
        {lines.map((line, index) => {
          const amount = lineAmount(line)
          return (
            <View key={line.key} style={styles.docLine} accessible
              accessibilityLabel={`${line.description.trim() || `Line ${index + 1}`}, ${line.quantity === null ? 'quantity missing' :
                `${unitText(line.quantity, line.unit)} at ${line.rate === null ? 'no rate' : money(line.rate)}`}, ${amount === null ? 'not priced' : money(amount)}`}>
              <View style={ui.grow}>
                <Text style={ui.body}>{line.description.trim() || `Line ${index + 1}`}</Text>
                <Text style={ui.small}>{line.quantity === null ? 'Quantity missing' : unitText(line.quantity, line.unit)} × {line.rate === null ? '—' : money(line.rate)}</Text>
              </View>
              {amount === null ? <Tag label="Not priced" flag /> : <Text style={[ui.body, ui.amount]}>{money(amount)}</Text>}
            </View>
          )
        })}
        {lines.length === 0 && <Body small>No lines yet.</Body>}
        <MoneyRow label="Subtotal" value={money(sums.subtotal)} />
        <MoneyRow label={tax.kind === 'rate' ? `${tax.label} (${taxRateText(tax.rate)})` : 'Tax'}
          value={tax.kind === 'unset' ? 'Not set' : money(sums.tax)} />
        <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total />
      </View>

      <GoCard>
        <Heading>{blocked.length ? 'Not ready to issue yet' : 'Ready to issue'}</Heading>
        {blocked.length ? blocked.map((item) => (
          <View key={item.title} style={styles.check}>
            <Text style={[ui.body, ui.bold]}>{item.title}</Text>
            <Text style={ui.small}>{item.detail}</Text>
          </View>
        )) : (
          <>
            <Body>Customer: {customer.trim()}</Body>
            <Body>Every line priced ({lines.length} {lines.length === 1 ? 'line' : 'lines'})</Body>
            <Body>Tax: {tax.kind === 'none' ? 'No tax' : tax.kind === 'rate' ? `${tax.label} ${taxRateText(tax.rate)}` : ''}</Body>
          </>
        )}
      </GoCard>

      <GoButton label="Issue estimate" disabled onPress={() => undefined} />
      <Body small>Issuing isn’t in this build yet. Drafts stay on this device and nothing is sent.</Body>
      {!saved && <SecondaryButton label={saving ? 'Saving…' : 'Save draft'} disabled={saving || !canSave} onPress={onSave} />}
      <SecondaryButton label="Back to edit" onPress={onBack} />
    </View>
  )
}

const styles = StyleSheet.create({
  workspace: { alignSelf: 'center', width: '100%', maxWidth: 640, paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  stack: { gap: 12 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  lineHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  pair: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 },
  basis: { gap: 4, paddingTop: 4 },
  doc: {
    gap: 8, padding: 16, overflow: 'hidden', backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: k.border, borderRadius: 12,
  },
  watermark: {
    position: 'absolute', top: '40%', left: 0, right: 0, textAlign: 'center',
    fontSize: 72, fontWeight: '700', color: k.text, opacity: 0.08, transform: [{ rotate: '-24deg' }],
  },
  docHead: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: k.surface },
  docLine: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: k.surface },
  check: { gap: 2, borderLeftWidth: 3, borderLeftColor: k.text, paddingLeft: 8 },
})
