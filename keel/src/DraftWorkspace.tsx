import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AccessibilityInfo, Alert, Switch, View } from 'react-native'
import { Text, XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { AskAI, AskAIButton } from './AskAI'
import { TabBar, type Tab } from './TabBar'
import { CaptureFlow, priceSource, type CaptureResult } from './CaptureFlow'
import { BusinessProfileScreen } from './BusinessProfileScreen'
import { DraftConflict, listDrafts, loadProfile, saveDraft, storeProfile, validateDraft, type LocalDraft } from './drafts'
import { ActionStack } from './ActionStack'
import { EditChat } from './EditChat'
import { applyEdit } from './editAgent'
import { EstimateDocument } from './EstimateDocument'
import { chooseShareMethod, shareEstimate } from './sharePdf'
import type { BusinessProfile } from './profile'
import {
  UNITS, blankLine, blockers, lineAmount, newLineKey, parseQuantity, parseRate, parseTaxRate,
  quantityText, rateInput, taxRateText, totals, unitText,
  type EstimateLine, type TaxChoice, type Totals, type Unit,
} from './estimate'
import { EmptyState } from './EmptyState'
import { HowItWorks } from './HowItWorks'
import { Badge, ButtonIcon } from './icons'
import { money } from './money'
import { APP_NAME } from './practice'
import {
  Actions, Amount, Body, Choice, Field, Greeting, Helper, KeelMark, ListGroup, ListRow, MoneyRow, Notice, Overline,
  Screen, Section, SheetTitle, Tag, Title, useColors,
} from './ui'

// ─── Saved drafts list (Home for this build) ──────────────────────────────────

export function DraftWorkspace({ onPractice }: { onPractice: () => void }) {
  const [drafts, setDrafts] = useState<LocalDraft[]>()
  const [editing, setEditing] = useState<LocalDraft | 'new'>()
  const [capturing, setCapturing] = useState(false)
  const [start, setStart] = useState<CaptureResult>()
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [loadFailed, setLoadFailed] = useState(false)
  const [notice, setNotice] = useState('')
  const [asking, setAsking] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('Home')
  const [profile, setProfile] = useState<BusinessProfile | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    let active = true
    loadProfile().then((saved) => { if (active) setProfile(saved) }, () => undefined)
    return () => { active = false }
  }, [])

  async function saveProfile(next: BusinessProfile) {
    setProfile(await storeProfile(next))
  }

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

  // Ask AI takes over the screen (DD-49). Here it reads only the drafts saved on this iPhone.
  if (asking) {
    return (
      <AskAI onClose={() => setAsking(false)}
        records={(drafts ?? []).map((d) => ({ id: d.id, title: d.title, customer: d.customer, stage: 'Draft', total: d.total, invoice: null }))}
        onAction={(action) => {
          setAsking(false)
          if (action.kind === 'newEstimate') { setNotice(''); setCapturing(true) }
          else if (action.kind === 'showJobs') setTab('Jobs')
          else if (action.kind === 'showInvoices') setTab('Invoices')
          else if (action.kind === 'openJob') {
            const draft = drafts?.find((d) => d.id === action.id)
            if (draft) setEditing(draft)
          }
        }} />
    )
  }

  if (profileOpen) {
    return (
      <BusinessProfileScreen initial={profile} onClose={() => setProfileOpen(false)}
        onSave={async (next) => { await saveProfile(next); setProfileOpen(false); setNotice('Business profile saved.') }} />
    )
  }

  if (capturing) {
    return (
      <CaptureFlow
        onCancel={() => setCapturing(false)}
        onByHand={() => { setCapturing(false); setStart(undefined); setEditing('new') }}
        onDraft={(result) => { setCapturing(false); setStart(result); setEditing('new') }} />
    )
  }

  if (editing) {
    return (
      <DraftEditor
        profile={profile}
        saveProfile={saveProfile}
        existing={editing === 'new' ? undefined : editing}
        start={editing === 'new' ? start : undefined}
        onClose={() => { setEditing(undefined); setStart(undefined) }}
        onConflict={reload}
        onSaved={(draft) => {
          setDrafts((rows) => [draft, ...(rows ?? []).filter((row) => row.id !== draft.id)])
          setEditing(draft)
        }}
        onDone={(message) => { setEditing(undefined); setStart(undefined); setNotice(message) }}
      />
    )
  }

  const list = loadFailed ? (
    <>
      <Notice title="Drafts couldn’t be opened" alert>Nothing was deleted. Try again.</Notice>
      <GoButton label="Try again" variant="secondary" size="md" icon={<ButtonIcon name="arrow.clockwise" />} onPress={reload} />
    </>
  ) : drafts ? (
    <YStack gap="$3">
      <Overline>Estimate drafts</Overline>
      {drafts.length === 0 ? (
        <EmptyState kind="estimate" title="No saved drafts yet" detail="Tap New to talk or type a job." />
      ) : (
        <ListGroup>
          {drafts.map((draft, index) => (
            <ListRow key={draft.id} icon="doc.text" title={draft.title} last={index === drafts.length - 1}
              detail={`${draft.customer} · ${draft.lines.length} ${draft.lines.length === 1 ? 'line' : 'lines'}`}
              extra={draft.unpriced > 0 ? <Tag label={`${draft.unpriced} not priced`} flag /> : undefined}
              accessibilityLabel={`${draft.title}, ${draft.customer}, ${draftStatus(draft)}`}
              onPress={() => { setNotice(''); setEditing(draft) }}
              trailing={
                <YStack>
                  <Amount strong>{money(draft.total)}</Amount>
                  {draft.unpriced > 0 ? <Amount small>so far</Amount> : null}
                </YStack>
              } />
          ))}
        </ListGroup>
      )}
      <Helper>Drafts are saved on this device.</Helper>
    </YStack>
  ) : <Helper live>Loading drafts…</Helper>

  // The same tab bar as the practice app (DD-50). New opens the talk-first capture screen.
  return (
    <YStack flex={1} backgroundColor="$groupedBackground">
      <Screen>
        <XStack justifyContent="space-between" alignItems="center" gap="$2">
          {tab === 'Home' ? <KeelMark size="md" /> : <Title>{tab}</Title>}
          <AskAIButton onPress={() => setAsking(true)} />
        </XStack>
        {tab === 'Home' && (
          <>
            {/* [H] Greeting wording follows DESIGN.md; Keel's copy deck has no Home greeting yet. */}
            <Greeting>{drafts && drafts.length > 0 ? 'Welcome back' : `Welcome to ${APP_NAME}`}</Greeting>
            {notice ? <Helper live>{notice}</Helper> : null}
            {list}
            {/* Someone with nothing saved yet sees the whole path once, drawn as steps [H]. */}
            {drafts && drafts.length === 0 && <HowItWorks title={`How ${APP_NAME} works`} />}
            <GoButton label="Try with sample records" variant="ghost" size="md" icon={<ButtonIcon name="tray.full" />} onPress={onPractice} />
          </>
        )}
        {tab === 'Jobs' && list}
        {tab === 'Invoices' && (
          <EmptyState kind="invoice" title="No invoices yet"
            detail="When a customer says yes to an estimate, convert it to an invoice. It shows here as Unpaid until it’s paid." />
        )}
        {tab === 'My Biz' && helpOpen && (
          <>
            <GoButton label="Back to My Biz" variant="ghost" size="md" icon={<ButtonIcon name="chevron.left" />} onPress={() => setHelpOpen(false)} />
            <HowItWorks title={`How ${APP_NAME} works`} />
          </>
        )}
        {tab === 'My Biz' && !helpOpen && (
          <>
            {notice ? <Helper live>{notice}</Helper> : null}
            <ListGroup>
              <ListRow icon="building.2" title="Business profile" detail={profile ? profile.name : 'Not set up yet. It goes on every estimate.'}
                extra={profile ? undefined : <Tag label="Set up" flag />} onPress={() => setProfileOpen(true)} />
              <ListRow icon="sparkles" title="Ask AI" detail="How to do something, or about your jobs" onPress={() => setAsking(true)} />
              {/* Decision row 27: My Biz → Help opens the written steps, with no AI and no connection needed. */}
              <ListRow icon="questionmark.circle" title="Help" detail={`How ${APP_NAME} works, step by step`} onPress={() => setHelpOpen(true)} />
              <ListRow icon="tray.full" title="Try with sample records" detail="Practice with sample jobs and invoices" onPress={onPractice} last />
            </ListGroup>
            <Helper>About {APP_NAME} · 0.1.0</Helper>
          </>
        )}
      </Screen>
      <TabBar tab={tab} navigate={(next) => {
        if (next === 'New') { setNotice(''); setCapturing(true); return }
        setTab(next)
        setHelpOpen(false)
      }} />
    </YStack>
  )
}

function draftStatus(draft: LocalDraft) {
  const total = `${draft.unpriced ? 'total so far' : 'total'} ${money(draft.total)}`
  return draft.unpriced ? `${total}, ${draft.unpriced} not priced` : total
}

// ─── Editor (R-9) ─────────────────────────────────────────────────────────────

type LineForm = { key: string; description: string; quantity: string; unit: Unit; rate: string; taxable: boolean; source?: 'said' }
type TaxForm = { kind: TaxChoice['kind']; label: string; rate: string }

function toForm(line: EstimateLine): LineForm {
  return {
    key: line.key, description: line.description, unit: line.unit, taxable: line.taxable,
    quantity: line.quantity === null ? '' : quantityText(line.quantity), rate: rateInput(line.rate),
    ...(line.source ? { source: line.source } : {}),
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
    return {
      key: form.key, description: form.description, unit: form.unit, taxable: form.taxable, quantity, rate,
      ...(form.source && rate !== null ? { source: form.source } : {}),
    }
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

function DraftEditor({ profile, saveProfile, existing, start, onSaved, onClose, onDone, onConflict }: {
  profile: BusinessProfile | null
  saveProfile: (profile: BusinessProfile) => Promise<void>
  existing?: LocalDraft
  start?: CaptureResult
  onSaved: (draft: LocalDraft) => void
  onClose: () => void
  onDone: (message: string) => void
  onConflict: () => void
}) {
  const source = existing ?? start
  const [title, setTitle] = useState(source?.title ?? '')
  const [customer, setCustomer] = useState(source?.customer ?? '')
  const [notes, setNotes] = useState(existing?.notes ?? '')
  const [lines, setLines] = useState<LineForm[]>(() => (source?.lines.length ? source.lines : [blankLine()]).map(toForm))
  const [tax, setTax] = useState<TaxForm>(() => taxForm(source?.tax ?? { kind: 'unset' }))
  const transcript = source?.transcript ?? ''
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(!!start) // an assisted draft isn't saved until the operator saves it
  const [error, setError] = useState('')
  const [conflict, setConflict] = useState(false)
  const [preview, setPreview] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [changing, setChanging] = useState(false) // the "Change this draft" chat (R-16)
  const [changed, setChanged] = useState<string[]>([]) // lines the last chat change touched
  const history = useRef<{ said: string; title: string; customer: string; lines: LineForm[]; tax: TaxForm; dirty: boolean }[]>([])
  const inFlight = useRef(false)
  const savedHere = useRef(false) // only say "saved" if this visit saved it (DESIGN.md principle 4)

  const parsed = useMemo(() => parse(lines, tax), [lines, tax])
  const sums = totals(parsed.lines, parsed.tax)
  const hasErrors = Object.keys(parsed.errors).length > 0
  const input = { title, customer, lines: parsed.lines, tax: parsed.tax, transcript, notes }
  const problem = hasErrors ? 'Fix the highlighted fields first.' : validateDraft(input)

  function edit<T>(set: (value: T) => void) {
    return (value: T) => { set(value); setDirty(true); setError('') }
  }
  function changeLine(key: string, patch: Partial<LineForm>) {
    // Changing the rate makes it the operator's own: the "you said" label no longer describes it.
    const own = 'rate' in patch ? { source: undefined } : {}
    setLines((rows) => rows.map((row) => row.key === key ? { ...row, ...patch, ...own } : row))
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

  // ─── Change by talking or typing (R-16) ───
  function summaryText() {
    const total = `${sums.unpriced ? 'total so far' : 'total'} ${money(sums.total)}`
    return [`${lines.length} ${lines.length === 1 ? 'line' : 'lines'}`, total, sums.unpriced ? `${sums.unpriced} not priced` : '']
      .filter(Boolean).join(' · ')
  }
  function applyChange(said: string): string[] {
    if (hasErrors) return ['Some fields have numbers Keel can’t read. Fix the highlighted fields first, then try again.']
    const out = applyEdit({ title, customer, lines: parsed.lines, tax: parsed.tax }, said)
    if (out.undo && !out.applied) return [undoChange() ?? 'There’s nothing to undo.']
    if (!out.applied) return out.replies
    history.current.push({ said, title, customer, lines, tax, dirty })
    setTitle(out.draft.title)
    setCustomer(out.draft.customer)
    setLines(out.draft.lines.map(toForm))
    setTax(taxForm(out.draft.tax))
    setChanged(out.changedKeys)
    setDirty(true)
    setError('')
    const next = totals(out.draft.lines, out.draft.tax)
    return [...out.replies, `${next.unpriced ? 'Total so far' : 'Total'}: ${money(next.total)}.`]
  }
  function undoChange(): string | null {
    const last = history.current.pop()
    if (!last) return null
    setTitle(last.title)
    setCustomer(last.customer)
    setLines(last.lines)
    setTax(last.tax)
    setChanged([])
    setDirty(last.dirty) // undoing back to the saved draft makes it saved again
    return `Undone. The draft is back to how it was before “${last.said}”.`
  }

  async function save(): Promise<boolean> {
    if (inFlight.current || problem) return false
    inFlight.current = true
    setSaving(true)
    setError('')
    try {
      const saved = await saveDraft(input, existing)
      onSaved(saved)
      savedHere.current = true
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

  if (profileOpen) {
    return (
      <BusinessProfileScreen initial={profile} onClose={() => setProfileOpen(false)}
        onSave={async (next) => { await saveProfile(next); setProfileOpen(false) }} />
    )
  }

  if (changing) {
    return (
      <EditChat apply={applyChange} undo={undoChange} canUndo={history.current.length > 0} summary={summaryText()}
        onClose={() => setChanging(false)} />
    )
  }

  if (preview) {
    return (
      <DraftPreview profile={profile} onSetUpProfile={() => setProfileOpen(true)} title={title} customer={customer} notes={notes} lines={parsed.lines} tax={parsed.tax} sums={sums}
        saved={!!existing && !dirty} saving={saving} canSave={!problem && !conflict}
        onBack={() => setPreview(false)}
        onSave={() => void save()} />
    )
  }

  const savedClean = !!existing && !dirty
  return (
    <Screen actions={<ActionStack actions={[
      savedClean
        ? { key: 'close', symbol: 'checkmark', fallback: '✓', label: 'Done', disabled: saving,
          onPress: () => onDone(savedHere.current ? 'Draft saved on this device.' : '') }
        : { key: 'close', symbol: 'xmark', fallback: '✕', label: dirty ? 'Cancel' : 'Close', disabled: saving, onPress: close },
      { key: 'ask', symbol: 'sparkles', fallback: '✦', label: 'Ask AI', hint: 'Change this draft by talking or typing.',
        disabled: saving, onPress: () => setChanging(true) },
      { key: 'preview', symbol: 'eye', fallback: '◉', label: 'Preview', hint: 'See the estimate as your customer will.',
        disabled: saving, onPress: () => setPreview(true) },
      conflict
        ? { key: 'save', symbol: 'arrow.clockwise', fallback: '↻', label: 'Reload drafts', primary: true, onPress: onConflict }
        : { key: 'save', symbol: 'save-disk', fallback: '■', label: savedClean ? 'Saved' : 'Save draft', primary: true,
          loading: saving, disabled: !!problem || savedClean, onPress: () => void save() },
    ]} />}>
      <YStack gap="$1">
        <Tag label={savedClean ? 'Draft · saved on this device' : 'Draft · not saved yet'} />
        <Title>{existing ? 'Edit estimate draft' : 'New estimate'}</Title>
        <Helper>{transcript ?
          'Drafted from what you said by Keel’s test drafter (not AI). A line is priced only if you said its price. Check each line; your edits win.' :
          'Built by hand. You set every quantity and rate.'} Tap Ask AI to change it by talking or typing.</Helper>
      </YStack>

      {history.current.length > 0 && (
        <YStack gap="$2">
          <Notice title="Changed with Ask AI">
            {`Last change: “${history.current[history.current.length - 1].said}”. Check it before you save.`}
          </Notice>
          <XStack gap="$2" flexWrap="wrap">
            <GoButton label="Undo" variant="secondary" size="md" icon={<ButtonIcon name="arrow.uturn.backward" />} disabled={saving} onPress={() => {
              const reply = undoChange()
              if (reply) AccessibilityInfo.announceForAccessibility(reply)
            }} />
            <GoButton label="Keep changing" variant="ghost" size="md" icon={<ButtonIcon name="sparkles" />} disabled={saving} onPress={() => setChanging(true)} />
          </XStack>
        </YStack>
      )}

      {transcript ? (
        <GoCard>
          <Overline>Heard</Overline>
          <Body>{`“${transcript}”`}</Body>
          {start?.notes.map((note) => <Helper key={note}>{note}</Helper>)}
        </GoCard>
      ) : null}

      <GoCard>
        <Field label="Job" value={title} onChangeText={edit(setTitle)} editable={!saving} maxLength={200} />
        <Field label="Customer" value={customer} onChangeText={edit(setCustomer)} editable={!saving} maxLength={200} />
      </GoCard>

      <Overline>{`Lines (${lines.length})`}</Overline>
      {sums.unpriced > 0 && (
        <Notice title={`${sums.unpriced} ${sums.unpriced === 1 ? 'line isn’t' : 'lines aren’t'} priced`}>
          Nothing was guessed. You can set a rate now, or leave it: the estimate shows “Price to follow” and the total doesn’t include it.
        </Notice>
      )}
      {lines.map((line, index) => (
        <LineEditor key={line.key} line={line} parsed={parsed.lines[index]} index={index} count={lines.length}
          changed={changed.includes(line.key)}
          errors={parsed.errors} locked={saving}
          change={(patch) => changeLine(line.key, patch)}
          move={(by) => moveLine(index, by)} duplicate={() => duplicateLine(index)} remove={() => removeLine(index)} />
      ))}
      <GoButton label="Add a line" variant="secondary" size="md" icon={<ButtonIcon name="plus" />} disabled={saving || lines.length >= 200}
        onPress={() => { setLines((rows) => [...rows, toForm(blankLine())]); setDirty(true) }} />

      <Overline>Tax</Overline>
      <TaxEditor tax={tax} error={parsed.errors['tax:r']} locked={saving}
        change={(patch) => { setTax((current) => ({ ...current, ...patch })); setDirty(true); setError('') }} />

      <Overline>Totals</Overline>
      <GoCard>
        <TotalsBreakdown sums={sums} tax={parsed.tax} />
      </GoCard>

      <Overline>Notes to the customer</Overline>
      <GoCard>
        {/* Written by the operator only; Ask AI doesn't change it (GO Commerce rule: AI drafts never invent facts). */}
        <Field label="Notes" hint="Printed on the estimate as you write it. Optional."
          placeholder="For example: price includes clean-up; work starts within two weeks of approval."
          value={notes} onChangeText={edit(setNotes)} editable={!saving} maxLength={1000} multiline
          style={{ minHeight: 120, textAlignVertical: 'top' }} />
      </GoCard>

      {error ? <Notice title={conflict ? 'This draft changed' : 'Not saved'} alert>{error}</Notice> : null}
      {problem && dirty && !conflict ? <Helper>{problem}</Helper> : null}
    </Screen>
  )
}

function LineEditor({ line, parsed, index, count, changed = false, errors, locked, change, move, duplicate, remove }: {
  line: LineForm; parsed: EstimateLine; index: number; count: number; changed?: boolean; errors: Record<string, string>; locked: boolean
  change: (patch: Partial<LineForm>) => void; move: (by: -1 | 1) => void; duplicate: () => void; remove: () => void
}) {
  const c = useColors()
  const n = index + 1
  const amount = lineAmount(parsed)
  // GoButton has no accessibilityLabel prop yet, so these read as "Move up" etc. inside the "Line n" card.
  // Raised as a package gap; the old labels named the line ("Move Tile removal up").
  return (
    <GoCard>
      <XStack justifyContent="space-between" alignItems="center" gap="$2" flexWrap="wrap">
        <XStack gap="$2" alignItems="center">
          <Section>{`Line ${n}`}</Section>
          {changed ? <Tag label="Just changed" /> : null}
        </XStack>
        {parsed.quantity === null ? <Tag label="Quantity missing" flag /> : parsed.rate === null ? <Tag label="Not priced" flag /> :
          priceSource(parsed) ? <Tag label={priceSource(parsed)!} /> : null}
      </XStack>
      <Field label={`Line ${n} description`} value={line.description} maxLength={200} editable={!locked}
        onChangeText={(description) => change({ description })} multiline />
      <XStack flexWrap="wrap" gap="$3">
        <Field label="Quantity" value={line.quantity} keyboardType="decimal-pad" maxLength={13} editable={!locked}
          accessibilityLabel={`Line ${n} quantity`} onChangeText={(quantity) => change({ quantity })}
          error={errors[`${line.key}:q`]} />
        <Field label="Rate ($)" value={line.rate} keyboardType="decimal-pad" maxLength={12} editable={!locked}
          accessibilityLabel={`Line ${n} rate in dollars`} onChangeText={(rate) => change({ rate })}
          error={errors[`${line.key}:r`]} hint={line.rate.trim() === '' ? 'Leave blank if you don’t know yet.' : undefined} />
      </XStack>
      <Choice label={`Line ${n} unit`} options={UNITS} value={line.unit} disabled={locked} onChange={(unit) => change({ unit })} />
      <XStack justifyContent="space-between" alignItems="center" minHeight={44}>
        <Body strong>Taxable</Body>
        {/* System switch; only the on colour is the accent (it's the control's own tint). */}
        <Switch value={line.taxable} disabled={locked} onValueChange={(taxable) => change({ taxable })}
          accessibilityLabel={`Line ${n} taxable`} trackColor={{ true: c.action }} />
      </XStack>
      {amount === null ? (
        <Helper>{parsed.quantity === null ? 'A quantity is needed before this line can be priced.' :
          'No rate set, so it isn’t priced. Nothing was guessed.'}</Helper>
      ) : (
        <MoneyRow label={`${unitText(parsed.quantity!, parsed.unit)} × ${money(parsed.rate!)}${parsed.taxable ? ' · taxable' : ''}`}
          value={money(amount)} />
      )}
      <Actions>
        <GoButton variant="ghost" size="md" icon={<ButtonIcon name="arrow.up" />} label="Move up" disabled={locked || index === 0} onPress={() => move(-1)} />
        <GoButton variant="ghost" size="md" icon={<ButtonIcon name="arrow.down" />} label="Move down" disabled={locked || index === count - 1} onPress={() => move(1)} />
        <GoButton variant="ghost" size="md" icon={<ButtonIcon name="plus.square.on.square" />} label="Duplicate" disabled={locked} onPress={duplicate} />
        <GoButton variant="ghost" size="md" icon={<ButtonIcon name="trash" />} label="Remove line" disabled={locked} onPress={remove} />
      </Actions>
    </GoCard>
  )
}

const TAX_KINDS = ['rate', 'none'] as const

function TaxEditor({ tax, error, locked, change }: {
  tax: TaxForm; error?: string; locked: boolean; change: (patch: Partial<TaxForm>) => void
}) {
  return (
    <GoCard>
      <Helper>Set by you. {APP_NAME} doesn’t check tax rules.</Helper>
      <Choice label="Tax on this estimate" options={TAX_KINDS} value={tax.kind === 'unset' ? null : tax.kind} disabled={locked}
        describe={(kind) => kind === 'rate' ? 'Use a tax rate' : 'No tax'} onChange={(kind) => change({ kind })} />
      {tax.kind === 'unset' && <Notice title="Tax isn’t set">{APP_NAME} doesn’t check tax rules. Choose a rate or “no tax”.</Notice>}
      {tax.kind === 'none' && <Helper>No tax on this job (your choice).</Helper>}
      {tax.kind === 'rate' && (
        <XStack flexWrap="wrap" gap="$3">
          <Field label="Tax name" value={tax.label} maxLength={60} editable={!locked} onChangeText={(label) => change({ label })} />
          <Field label="Rate (%)" value={tax.rate} keyboardType="decimal-pad" maxLength={7} editable={!locked}
            accessibilityLabel="Tax rate in percent" onChangeText={(rate) => change({ rate })} error={error}
            hint={tax.rate.trim() === '' ? 'Enter your rate, for example 7.25.' : undefined} />
        </XStack>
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
    <YStack>
      <MoneyRow label="Subtotal" value={money(sums.subtotal)}
        note={sums.unpriced ? `${sums.unpriced} ${sums.unpriced === 1 ? 'line' : 'lines'} not priced — not included` : undefined} />
      <MoneyRow label="Tax" value={tax.kind === 'unset' ? 'Not set' : money(sums.tax)} note={taxNote(tax, sums)} />
      <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total />
      <XStack marginTop="$2">
        <GoButton variant="ghost" size="md" onPress={() => setOpen(!open)} icon={<ButtonIcon name={open ? 'chevron.up' : 'function'} />}
          label={open ? 'Hide how this is calculated' : 'How this is calculated'} />
      </XStack>
      {open && (
        <YStack gap="$1" paddingTop="$1">
          <Helper>Each line: quantity × rate, rounded to the cent (half up).</Helper>
          <Helper>Subtotal: the sum of priced lines = {money(sums.subtotal)}.</Helper>
          <Helper>{tax.kind === 'rate' ?
            `Tax: ${taxRateText(tax.rate)} of the lines marked taxable (${money(sums.taxable)}) = ${money(sums.tax)}, rounded once.` :
            'Tax: none applied.'} Taxable lines are set by you.</Helper>
          <Helper>Total: subtotal + tax = {money(sums.total)}. Calculated by {APP_NAME}, not by AI.</Helper>
        </YStack>
      )}
    </YStack>
  )
}

// ─── Review / document preview (R-18 draft preview, G-03) ─────────────────────


function DraftPreview({ profile, onSetUpProfile, title, customer, notes, lines, tax, sums, saved, saving, canSave, onBack, onSave }: {
  profile: BusinessProfile | null; onSetUpProfile: () => void
  title: string; customer: string; notes: string; lines: EstimateLine[]; tax: TaxChoice; sums: Totals
  saved: boolean; saving: boolean; canSave: boolean; onBack: () => void; onSave: () => void
}) {
  const [sharing, setSharing] = useState(false)
  // A draft PDF is for checking with the customer before issue (R-18): watermarked, no number, and it
  // changes nothing in Keel — only issuing records anything [H].
  async function shareDraft() {
    if (!profile) return
    const method = await chooseShareMethod(true)
    if (!method) return
    setSharing(true)
    try {
      await shareEstimate({ profile, number: null, date: new Date(), customer, title, lines, tax, notes, draft: true }, method)
    } catch (error) {
      Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
    } finally {
      setSharing(false)
    }
  }
  const blocked = blockers(lines, tax)
  if (!profile) blocked.unshift({ key: 'empty', title: 'No business profile', detail: 'Add your business name and contact details. They go at the top of the estimate.', message: 'M-02' })
  if (!customer.trim()) blocked.unshift({ key: 'empty', title: 'No customer', detail: 'Add who this estimate is for.', message: 'M-02' })
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(blocked.length ? 'Not ready to issue yet.' : 'Ready to issue.')
  }, [blocked.length])

  return (
    // One primary: Issue, last, nearest the thumb. It stays disabled in this build; the card below says why.
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to edit', onPress: onBack },
      ...(profile ? [{ key: 'share', symbol: 'square.and.arrow.up' as const, fallback: '↑', label: 'Share draft PDF',
        hint: 'Marked DRAFT, with no number.', loading: sharing, onPress: () => void shareDraft() }] : []),
      ...(saved ? [] : [{ key: 'save', symbol: 'save-disk' as const, fallback: '■', label: 'Save draft', loading: saving,
        disabled: !canSave, onPress: onSave }]),
      { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: 'Issue estimate', hint: 'Not in this build yet.',
        primary: true, disabled: true, onPress: () => undefined },
    ]} />}>
      <Tag label={saved ? 'Draft · saved on this device' : 'Draft · not saved yet'} />
      <YStack gap="$1">
        <Title>Review estimate</Title>
        <Helper>This is what your customer will see. Issue makes it final and gives it a number — after that you change it by making a new version. Issuing doesn’t send it.</Helper>
      </YStack>

      <EstimateDocument profile={profile} number={null} date={new Date()} customer={customer} title={title} notes={notes}
        lines={lines} tax={tax} sums={sums} draft onSetUpProfile={onSetUpProfile} />
      {profile && (
        <Helper>Share draft PDF sends a copy marked DRAFT, with no number, to check the details with your customer. It isn’t the final estimate.</Helper>
      )}

      <GoCard>
        <XStack gap="$3" alignItems="center">
          <Badge name={blocked.length ? 'exclamationmark.circle.fill' : 'checkmark.seal.fill'} quiet={blocked.length > 0} />
          <SheetTitle>{blocked.length ? 'Not ready to issue yet' : 'Ready to issue'}</SheetTitle>
        </XStack>
        {blocked.length ? blocked.map((item) => (
          <YStack key={item.title} gap={2} borderLeftWidth={3} borderColor="$color" paddingLeft="$2">
            <Body strong>{item.title}</Body>
            <Helper>{item.detail}</Helper>
          </YStack>
        )) : (
          <>
            <Body>Customer: {customer.trim()}</Body>
            <Body>{sums.unpriced
              ? `${lines.length - sums.unpriced} of ${lines.length} lines priced · ${sums.unpriced} with a price to follow`
              : `Every line priced (${lines.length} ${lines.length === 1 ? 'line' : 'lines'})`}</Body>
            <Body>Tax: {tax.kind === 'none' ? 'No tax' : tax.kind === 'rate' ? `${tax.label} ${taxRateText(tax.rate)}` : ''}</Body>
          </>
        )}
      </GoCard>
      <Helper>Issuing isn’t in this build yet. Drafts stay on this device. Keel sends nothing unless you share it.</Helper>
    </Screen>
  )
}

