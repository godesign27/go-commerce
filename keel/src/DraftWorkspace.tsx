import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AccessibilityInfo, Alert, View, type ScrollViewInstance } from 'react-native'
import { Text, XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { AskAI, askAIAction } from './AskAI'
import { PaneEdges, useSideInsets, useUsableWidth } from './sideInsets'
import { TabBar, type Tab } from './TabBar'
import { CaptureFlow, type CaptureResult } from './CaptureFlow'
import { BusinessProfileScreen } from './BusinessProfileScreen'
import { AlreadyIssued, DraftConflict, discardRevision, issueEstimate, listDrafts, loadDraft, loadProfile, readFlag, saveDraft, startRevision, storeProfile, validateDraft, writeFlag, writeNumber, type LocalDraft } from './drafts'
import { PRO_SLIDE_INDEX, WelcomeProCard } from './WelcomeProCard'
import { changeText, compareVersions, stateLabel } from './versions'
import { IssueConfirm, IssuedView } from './IssuedEstimate'
import { InvoiceDraftScreen, IssuedInvoiceView } from './InvoiceScreens'
import { convertEstimate, listInvoices, type Invoice } from './invoices'
import { daysOverdue, dueDate, inFilter, invoiceLabel, rowAmount, type InvoiceFilter } from './invoice'
import type { IssuedEstimate } from './issue'
import { ActionStack, type StackAction } from './ActionStack'
import { EditChat } from './EditChat'
import { applyEdit } from './editAgent'
import { EstimateDocument } from './EstimateDocument'
import { chooseShareMethod, shareEstimate } from './sharePdf'
import type { BusinessProfile } from './profile'
import { blankLine, blockers, newLineKey, taxRateText, totals, type EstimateLine, type TaxChoice, type Totals } from './estimate'
import { LineEditor, TaxEditor, TotalsBreakdown, parse, taxForm, toForm, type LineForm, type TaxForm } from './LineEditing'
import { EmptyState } from './EmptyState'
import { HowItWorks } from './HowItWorks'
import { FirstRunTips, TipAnchor, resetTips } from './Tips'
import { Badge, ButtonIcon, Icon } from './icons'
import { dismissPrompt, listLiveCosts, loadPrompts, remindersOff, setRemindersOff, stopReminders } from './jobCosts'
import { CostScreen, UnlinkedCostsScreen, type CostJob } from './CostScreens'
import type { Cost } from './costs'
import { cashThisMonth, needsAction, type HomeJob } from './home'
import { NeedsActionSection, ThisMonthCard } from './HomeSections'
import { CustomerDetail, CustomerForm, CustomerList } from './CustomerScreens'
import { addCustomer, linkJob, listCustomerLinks, listCustomers } from './customerStore'
import { findDuplicate, cleanCustomer, suggestCustomers, type Customer } from './customers'
import { RateForm, RateList, RatePicker } from './RateScreens'
import { listRates } from './rateStore'
import { lineFromRate, type SavedRate } from './rates'
import { FREE_AI_DRAFTS, aiDraftsUsed, aiLeftText, draftCounted, markDraftCounted, setTestPro, testProAvailable, testProOn, useAiDraft, type UpgradeReason } from './plan'
import { aiLeftFor, freeJobFor } from './planRules'
import { ProUpgrade } from './ProUpgrade'
import { JobSummary } from './JobSummary'
import { money } from './money'
import { APP_NAME } from './practice'
import {
  Amount, Body, Field, Greeting, Helper, KeelMark, ListGroup, ListRow, MoneyRow, Notice, Overline, SavedNotice, Screen, SheetTitle, Tag, Title, useColors,
  useRegularWidth,
} from './ui'

/** The welcome-to-Pro slideshow was closed (D-99) [H — prototype: kept on this phone, not the account]. */
const PRO_SLIDES_CLOSED = 'pro_slides_closed'

// ─── Saved drafts list (Home for this build) ──────────────────────────────────

export function DraftWorkspace({ onPractice }: { onPractice: () => void }) {
  const [drafts, setDrafts] = useState<LocalDraft[]>()
  const [editing, setEditing] = useState<LocalDraft | 'new'>()
  // An issued estimate opens read only (R-17); justIssued shows M-08 once.
  const [viewing, setViewing] = useState<{ draft: LocalDraft; justIssued: boolean }>()
  // Extend (F-15): the next version with only the date changed, straight to the confirmation.
  const [extending, setExtending] = useState(false)
  const [capturing, setCapturing] = useState(false)
  const [start, setStart] = useState<CaptureResult>()
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [loadFailed, setLoadFailed] = useState(false)
  const [notice, setNotice] = useState('')
  const [asking, setAsking] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [costRemindersOff, setCostRemindersOff] = useState(false)
  // Home's costs data (R-38, D-68, S-53): every live cost and the costs-card dismissals, reloaded whenever Home shows.
  const [homeCosts, setHomeCosts] = useState<Cost[]>([])
  const [homePrompts, setHomePrompts] = useState<{ dismissed: Set<number>; counted: number; remindersOff: boolean }>()
  const [homeTick, setHomeTick] = useState(0)
  /** A cost being added from Home or New (job null: choose one or leave it), or the unlinked costs list. */
  // Customers (R-6, C-8): the list, links from jobs to saved customers, and which customer screen is open.
  const [customers, setCustomers] = useState<Customer[]>([])
  const [customerLinks, setCustomerLinks] = useState<Map<number, number>>(new Map())
  const [customerView, setCustomerView] = useState<{ kind: 'list' } | { kind: 'detail'; id: number } | { kind: 'form'; id?: number; back: 'list' | number }>()
  const [customerNotice, setCustomerNotice] = useState('')
  const [newFor, setNewFor] = useState<Customer>()
  // Saved rates (R-7): the catalog, and which rates screen is open.
  const [rates, setRates] = useState<SavedRate[]>([])
  const [rateView, setRateView] = useState<{ kind: 'list' } | { kind: 'form'; id?: number }>()
  const [rateNotice, setRateNotice] = useState('')
  const [costing, setCosting] = useState<{ kind: 'add'; job: CostJob | null } | { kind: 'unlinked' }>()
  const [tab, setTab] = useState<Tab>('Home')
  // iPad at regular width: list and detail side by side (R-63). The open job, draft and input live in this component's
  // state, so changing size keeps them.
  const regular = useRegularWidth()
  const usableWidth = useUsableWidth()
  const side = useSideInsets()
  const [profile, setProfile] = useState<BusinessProfile | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  // The Free plan in this build (DD-71) [H]: the AI drafts used, and the upgrade screen when a locked action is tapped.
  const [aiUsed, setAiUsed] = useState<number>()
  const [upgrade, setUpgrade] = useState<UpgradeReason>()
  const [planOpen, setPlanOpen] = useState(false)
  const [lastFree, setLastFree] = useState(false)
  const [upgradeSubject, setUpgradeSubject] = useState<string>()
  // Test-only Pro (development builds only, PM 2026-12-13): no free job, no AI countdown, nothing locked.
  const [testPro, setTestProState] = useState(false)
  // Welcome-to-Pro slideshow closed (D-99, D-100). Kept on this phone: there's no account yet [H — prototype].
  const [proSlidesClosed, setProSlidesClosed] = useState<boolean | null>(null)
  const [homeTipShowing, setHomeTipShowing] = useState(false)
  /** Shows the slideshow again from the first slide, moving (D-99, D-100). */
  async function reopenProSlides() {
    await Promise.all([writeFlag(PRO_SLIDES_CLOSED, false), writeNumber(PRO_SLIDE_INDEX, 0)])
    setProSlidesClosed(false)
  }
  useEffect(() => { void readFlag(PRO_SLIDES_CLOSED).then(setProSlidesClosed) }, [])
  async function closeProSlides() {
    setProSlidesClosed(true)
    await writeFlag(PRO_SLIDES_CLOSED, true)
  }
  // Invoices (R-22 to R-24, R-33): the list, the one open, and the Invoices filter (Unpaid by default).
  const [invoices, setInvoices] = useState<Invoice[]>()
  const [invoiceView, setInvoiceView] = useState<{ invoice: Invoice; justIssued: boolean; back?: LocalDraft }>()
  const [invoiceFilter, setInvoiceFilter] = useState<InvoiceFilter>('Unpaid')

  useEffect(() => {
    let active = true
    testProOn().then((on) => { if (active) setTestProState(on) }, () => undefined)
    return () => { active = false }
  }, [])

  async function changeTestPro(on: boolean) {
    await setTestPro(on)
    setTestProState(on)
    // Turning test Pro on stands in for subscribing; doing it again after turning it off is re-subscribing, which shows
    // the slideshow once more (D-100) [H — prototype].
    if (on) await reopenProSlides()
    setUpgrade(undefined)
    setUpgradeSubject(undefined)
    setNotice(on ? 'Pro is on for testing on this phone. Nothing was bought.' : 'Test Pro is off. You’re back on Free.')
  }

  useEffect(() => {
    let active = true
    aiDraftsUsed().then((used) => { if (active) setAiUsed(used) }, () => undefined)
    return () => { active = false }
  }, [])

  /** Uses one free AI draft; returns how many are left. */
  async function spendAiDraft(): Promise<number> {
    if (testPro) return FREE_AI_DRAFTS // Pro: nothing is counted
    const left = await useAiDraft()
    setAiUsed(FREE_AI_DRAFTS - left)
    return left
  }

  useEffect(() => {
    let active = true
    loadProfile().then((saved) => { if (active) setProfile(saved) }, () => undefined)
    return () => { active = false }
  }, [])

  async function saveProfile(next: BusinessProfile) {
    setProfile(await storeProfile(next))
  }

  useEffect(() => {
    if (tab === 'My Biz' && !viewing) void remindersOff().then(setCostRemindersOff, () => undefined)
  }, [tab, viewing])

  async function reloadCustomers() {
    try {
      const [list, links] = await Promise.all([listCustomers(), listCustomerLinks()])
      setCustomers(list); setCustomerLinks(links)
    } catch { /* the list keeps what it had */ }
  }
  useEffect(() => { void reloadCustomers() }, [loadAttempt, editing, customerView])
  useEffect(() => { void listRates().then(setRates, () => undefined) }, [loadAttempt, editing, capturing, rateView])

  useEffect(() => {
    if (tab !== 'Home' || viewing || invoiceView || costing) return
    let active = true
    Promise.all([listLiveCosts(), loadPrompts(), listInvoices()]).then(([costs, prompts, rows]) => {
      if (!active) return
      setHomeCosts(costs); setHomePrompts(prompts); setInvoices(rows)
    }, () => undefined)
    return () => { active = false }
  }, [tab, viewing, invoiceView, costing, homeTick])

  useEffect(() => {
    let active = true
    listInvoices().then((rows) => { if (active) setInvoices(rows) }, () => { if (active) setInvoices([]) })
    return () => { active = false }
  }, [loadAttempt])

  async function refreshInvoices() {
    try { setInvoices(await listInvoices()) } catch { /* the list keeps what it had */ }
  }

  function putInvoice(invoice: Invoice) {
    setInvoices((rows) => [invoice, ...(rows ?? []).filter((row) => row.id !== invoice.id)])
  }

  /** The accepted estimate version an invoice came from. */
  function estimateOf(invoice: Invoice): IssuedEstimate | undefined {
    return (drafts ?? []).flatMap((d) => d.versions ?? (d.issued ? [d.issued] : [])).find((e) => e.id === invoice.estimateId)
  }

  /** Convert to invoice (R-22), or open the invoice already made from this version. */
  async function convert(draft: LocalDraft) {
    const estimate = draft.issued!
    try {
      const invoice = invoices?.find((i) => i.estimateId === estimate.id) ?? await convertEstimate(estimate, profile?.paymentDays ?? 14)
      putInvoice(invoice)
      setViewing(undefined)
      setInvoiceView({ invoice, justIssued: false, back: draft })
    } catch (error) {
      Alert.alert('No invoice was made', `${error instanceof Error ? error.message : 'Try again.'} The estimate didn’t change.`)
    }
  }

  function closeInvoice() {
    const back = invoiceView?.back
    setInvoiceView(undefined)
    if (back) setViewing({ draft: drafts?.find((d) => d.id === back.id) ?? back, justIssued: false })
    else if (regular) setTab('Invoices') // stay on the Invoices list beside an empty detail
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

  const aiLeft = aiLeftFor(aiUsed, FREE_AI_DRAFTS, testPro)
  const freeId = drafts ? freeJobFor(drafts, testPro) : null
  const freeJob = drafts?.find((d) => d.id === freeId) ?? null
  // Once the free job exists, starting another estimate needs Pro (rows 43, 44; DD-71).
  const newLocked = freeId !== null

  /** Each job as Home's rules see it: its current issued version and its invoice (issued before draft). */
  const homeJobs: HomeJob[] = (drafts ?? []).map((d) => {
    const mine = (invoices ?? []).filter((i) => i.draftId === d.id)
    const inv = mine.find((i) => i.number !== null) ?? mine[0] ?? null
    return {
      id: d.id, title: d.issued?.title ?? d.title, customer: d.issued?.customer ?? d.customer, freeJob: d.id === freeId,
      estimate: d.issued ? { number: d.issued.number, issuedAt: d.issued.issuedAt, expiryDays: d.issued.profile.expiryDays,
        sharedAt: d.issued.sharedAt, answer: d.issued.answer } : null,
      invoice: inv ? { number: inv.number, issuedAt: inv.issuedAt, dueDays: inv.dueDays, balance: inv.balance, status: inv.status } : null,
      costCount: homeCosts.filter((c) => c.draftId === d.id).length,
    }
  })
  const unlinkedCount = homeCosts.filter((c) => c.draftId === null).length
  const homeItems = homePrompts ? needsAction(homeJobs, unlinkedCount, homePrompts, new Date()) : []
  const issuedInvoices = (invoices ?? []).filter((i) => inFilter(i, 'Unpaid'))
  const monthCash = cashThisMonth((invoices ?? []).flatMap((i) => i.records), new Date())
  const monthOutstanding = issuedInvoices.reduce((sum, i) => sum + i.balance, 0)
  const monthOverdue = issuedInvoices.filter((i) => i.issuedAt !== null && daysOverdue(i.issuedAt, i.dueDays, new Date()) > 0)
    .reduce((sum, i) => sum + i.balance, 0)
  /** Jobs a cost can be linked to: every job with an issued estimate or a draft, newest first. */
  const costJobs: CostJob[] = homeJobs.map((j) => ({ draftId: j.id, title: j.title, customer: j.customer }))
  const jobTitle = (id: number) => homeJobs.find((j) => j.id === id)?.title ?? 'This job'

  async function dismissHomeCosts(jobId: number, free: boolean, stop = false) {
    try {
      // The free job's "Skip for now" doesn't count toward the 3 (D-70); others count once (D-68).
      if (stop) await stopReminders(jobId)
      else await dismissPrompt(jobId, !free)
      setHomeTick((t) => t + 1)
    } catch { Alert.alert('That didn’t save', 'Try again.') }
  }
  function startNew() {
    setNotice('')
    if (newLocked) setUpgrade('new')
    else setCapturing(true)
  }

  /** A draft opens in the editor; once issued, it opens read only (with its open version draft, if any). */
  function open(draft: LocalDraft) {
    setNotice('')
    // On iPad the list stays visible beside an open item, so opening another replaces it.
    setInvoiceView(undefined)
    if (draft.issued) setViewing({ draft, justIssued: false })
    else { setViewing(undefined); setEditing(draft) }
  }

  function replaceDraft(draft: LocalDraft) {
    setDrafts((rows) => (rows ?? []).map((row) => (row.id === draft.id ? draft : row)))
  }

  /** Revise or Extend (R-21): opens the next version's draft; one at a time, so an open one is reopened. */
  async function revise(draft: LocalDraft, extend: boolean) {
    try {
      const next = await startRevision(draft)
      replaceDraft(next)
      setViewing(undefined)
      setExtending(extend)
      setEditing(next)
    } catch (error) {
      Alert.alert('It couldn’t be opened', `${error instanceof Error ? error.message : 'Try again.'} Nothing changed.`)
    }
  }

  /** Discard draft (M-18): never numbered; the current version stays current. */
  function discard(draft: LocalDraft, after: (draft: LocalDraft) => void) {
    const n = (draft.issued?.version ?? 1) + 1
    Alert.alert(`Discard the version ${n} draft?`, `Version ${n - 1} stays current. The draft can’t be brought back.`, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Discard draft', style: 'destructive', onPress: async () => {
        try {
          const next = await discardRevision(draft)
          replaceDraft(next)
          after(next)
          AccessibilityInfo.announceForAccessibility(`Version ${n} discarded. Version ${n - 1} is still current.`)
          Alert.alert(`Version ${n} discarded`, `Version ${n - 1} is still current. Nothing was issued or shared.`)
        } catch (error) {
          Alert.alert('It wasn’t discarded', error instanceof Error ? error.message : 'Try again.')
        }
      } },
    ])
  }

  // Ask AI takes over the screen (DD-49). Here it reads only the drafts saved on this iPhone.
  if (asking) {
    return (
      <AskAI onClose={() => setAsking(false)}
        records={(drafts ?? []).map((d) => ({ id: d.id, title: d.title, customer: d.customer,
          stage: d.issued ? (d.issued.answer?.kind === 'accepted' ? 'Accepted' : d.issued.sharedAt !== null ? 'Shared' : 'Issued, not shared') : 'Draft',
          total: d.issued?.total ?? d.total, invoice: null }))}
        onAction={(action) => {
          setAsking(false)
          if (action.kind === 'newEstimate') startNew()
          else if (action.kind === 'showJobs') setTab('Jobs')
          else if (action.kind === 'showInvoices') setTab('Invoices')
          else if (action.kind === 'openJob') {
            const draft = drafts?.find((d) => d.id === action.id)
            if (draft) open(draft)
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

  if (upgrade) {
    return <ProUpgrade reason={upgrade} freeJob={freeJob?.title ?? null} subject={upgradeSubject}
      onTestPro={testProAvailable ? () => void changeTestPro(true) : undefined}
      onClose={() => { setUpgrade(undefined); setUpgradeSubject(undefined) }} />
  }

  if (rateView) {
    if (rateView.kind === 'form') {
      return (
        <RateForm rate={rates.find((r) => r.id === rateView.id)} onCancel={() => setRateView({ kind: 'list' })}
          onSaved={(message) => { setRateNotice(message); setRateView({ kind: 'list' }) }} />
      )
    }
    return (
      <RateList rates={rates} notice={rateNotice} onBack={() => { setRateNotice(''); setRateView(undefined) }}
        onAdd={() => { setRateNotice(''); setRateView({ kind: 'form' }) }} onOpen={(r) => { setRateNotice(''); setRateView({ kind: 'form', id: r.id }) }} />
    )
  }

  if (customerView) {
    const byId = (id: number) => customers.find((c) => c.id === id)
    const back = () => { setCustomerNotice(''); setCustomerView(undefined) }
    if (customerView.kind === 'form') {
      const editingCustomer = customerView.id !== undefined ? byId(customerView.id) : undefined
      const leave = () => setCustomerView(customerView.back === 'list' ? { kind: 'list' } : { kind: 'detail', id: customerView.back })
      return (
        <CustomerForm customer={editingCustomer} customers={customers} onCancel={leave}
          onOpenSaved={(saved) => { setCustomerNotice(''); setCustomerView({ kind: 'detail', id: saved.id }) }}
          onSaved={(saved, message) => {
            setCustomerNotice(message)
            void reloadCustomers(); if (editingCustomer) reload()
            setCustomerView({ kind: 'detail', id: saved.id })
          }} />
      )
    }
    const shownCustomer = customerView.kind === 'detail' ? byId(customerView.id) : undefined
    if (customerView.kind === 'detail' && shownCustomer) {
      const picked = shownCustomer
      return (
        <CustomerDetail customer={picked} customers={customers} drafts={drafts ?? []} invoices={invoices ?? []} links={customerLinks} notice={customerNotice}
          onBack={() => { setCustomerNotice(''); setCustomerView({ kind: 'list' }) }}
          onEdit={() => { setCustomerNotice(''); setCustomerView({ kind: 'form', id: picked.id, back: picked.id }) }}
          onOpenJob={(draft) => { back(); setTab('Jobs'); open(draft) }}
          onNewEstimate={() => { back(); setNewFor(picked); if (newLocked) setUpgrade('new'); else { setStart(undefined); setLastFree(false); setEditing('new') } }}
          onChanged={(message) => { setCustomerNotice(message); void reloadCustomers() }}
          onDeleted={(message) => { setCustomerNotice(message); reload(); setCustomerView({ kind: 'list' }) }} />
      )
    }
    return (
      <CustomerList customers={customers} drafts={drafts ?? []} invoices={invoices ?? []} links={customerLinks} notice={customerNotice}
        onBack={back} onAdd={() => { setCustomerNotice(''); setCustomerView({ kind: 'form', back: 'list' }) }}
        onOpen={(c) => { setCustomerNotice(''); setCustomerView({ kind: 'detail', id: c.id }) }} />
    )
  }

  if (costing?.kind === 'add') {
    return (
      <CostScreen job={costing.job} jobs={costJobs}
        onCancel={() => setCosting(undefined)}
        onSaved={(message) => { setCosting(undefined); setTab('Home'); setNotice(message); setHomeTick((t) => t + 1) }} />
    )
  }
  if (costing?.kind === 'unlinked') {
    return (
      <UnlinkedCostsScreen costs={homeCosts} jobs={costJobs} onBack={() => setCosting(undefined)}
        onChange={(message) => { setNotice(message); void listLiveCosts().then(setHomeCosts, () => undefined) }} />
    )
  }

  if (capturing) {
    return (
      <CaptureFlow aiLeft={aiLeft} onLockedAI={() => setUpgrade('ai')} rates={rates}
        onCancel={() => setCapturing(false)}
        onByHand={() => { setCapturing(false); setStart(undefined); setLastFree(false); setEditing('new') }}
        onCost={() => { setCapturing(false); setNotice(''); setCosting({ kind: 'add', job: null }) }}
        onDraft={(result) => {
          // A talk or chat run that returns a draft uses one free AI draft, saved or not (DD-71) [H].
          setCapturing(false); setStart(result); setLastFree(false); setEditing('new')
          void spendAiDraft().then((left) => setLastFree(left === 0), () => undefined)
        }} />
    )
  }

  // The open invoice or issued estimate. On iPhone it fills the screen; on iPad at regular width it sits beside its list.
  let detail: ReactNode = null
  if (invoiceView) {
    const { invoice } = invoiceView
    // On Free, only the free job's invoice can be shared (DD-71) [H].
    const invoiceLocked = freeId !== null && invoice.draftId !== freeId
    const estimate = estimateOf(invoice)
    detail = invoice.issuedAt !== null ? (
      <IssuedInvoiceView key={`invoice-${invoice.id}`} invoice={invoice} justIssued={invoiceView.justIssued} locked={invoiceLocked}
        onLocked={() => setUpgrade('share')} onClose={closeInvoice}
        onUpdate={(next) => { putInvoice(next); setInvoiceView({ ...invoiceView, invoice: next, justIssued: false }) }} />
    ) : !estimate ? (
      <Screen key="invoice-missing" actions={<ActionStack actions={[{ key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back', onPress: closeInvoice }]} />}>
        <Notice title="This invoice couldn’t be opened" alert>Its estimate didn’t load. Nothing was deleted. Go back and try again.</Notice>
      </Screen>
    ) : (
      <InvoiceDraftScreen key={`invoice-${invoice.id}`} invoice={invoice} estimate={estimate} profile={profile}
        onSetUpProfile={() => setProfileOpen(true)}
        onChange={putInvoice}
        onClose={() => { void refreshInvoices(); closeInvoice() }}
        onDeleted={() => { setInvoices((rows) => (rows ?? []).filter((row) => row.id !== invoice.id)); closeInvoice() }}
        onIssued={(issued) => { putInvoice(issued); setInvoiceView({ ...invoiceView, invoice: issued, justIssued: true }) }} />
    )
  } else if (viewing?.draft.issued) {
    const forThis = invoices?.find((i) => i.estimateId === viewing.draft.issued!.id) ?? null
    detail = (
      <IssuedView key={`job-${viewing.draft.id}`} draft={viewing.draft} justIssued={viewing.justIssued}
        freeJob={viewing.draft.id === freeId}
        onClose={() => { if (regular) setTab('Jobs'); setViewing(undefined) }}
        locked={freeId !== null && viewing.draft.id !== freeId}
        onLocked={(reason) => { setUpgradeSubject(viewing.draft.issued!.title); setUpgrade(reason ?? 'share') }}
        invoice={forThis} onConvert={() => void convert(viewing.draft)}
        onUpdate={(draft) => { setViewing({ draft, justIssued: false }); replaceDraft(draft); void refreshInvoices() }}
        onRevise={() => void revise(viewing.draft, false)}
        onExtend={() => void revise(viewing.draft, true)}
        onDiscard={() => discard(viewing.draft, (draft) => setViewing({ draft, justIssued: false }))} />
    )
  }

  // The estimate editor fills the screen at both sizes; at regular width it shows the live preview beside it (R-63).
  if (editing && !detail) {
    return (
      <DraftEditor
        profile={profile}
        saveProfile={saveProfile}
        existing={editing === 'new' ? undefined : editing}
        start={editing === 'new' ? (start ?? (newFor ? { title: '', customer: newFor.name, lines: [], tax: { kind: 'unset' }, transcript: '', notes: [] } : undefined)) : undefined}
        customers={customers}
        rates={rates}
        linkedCustomer={editing === 'new' ? newFor?.id : customerLinks.get(editing.id)}
        aiLeft={aiLeft}
        lastFree={lastFree}
        spendAiDraft={spendAiDraft}
        freeJob={freeJob?.title ?? null}
        readOnly={editing !== 'new' && freeId !== null && editing.id !== freeId}
        extend={extending}
        onDiscard={(draft) => discard(draft, (next) => { setEditing(undefined); setExtending(false); setViewing({ draft: next, justIssued: false }) })}
        onClose={() => { setEditing(undefined); setStart(undefined); setExtending(false); setNewFor(undefined) }}
        onConflict={reload}
        onSaved={(draft) => {
          setDrafts((rows) => [draft, ...(rows ?? []).filter((row) => row.id !== draft.id)])
          setEditing(draft)
        }}
        onDone={(message) => { setEditing(undefined); setStart(undefined); setExtending(false); setNewFor(undefined); setNotice(message) }}
        onIssued={(draft) => {
          setDrafts((rows) => [draft, ...(rows ?? []).filter((row) => row.id !== draft.id)])
          setEditing(undefined); setStart(undefined); setExtending(false)
          setViewing({ draft, justIssued: true })
        }}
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
            <ListRow key={draft.id} icon={draft.issued ? 'checkmark.seal' : 'doc.text'} title={draft.title} last={index === drafts.length - 1}
              // Issued: the number moves to the detail line so the status pill stays short and never clips at large text (PM, 2026-12-18).
              detail={`${draft.customer} · ${draft.issued ? draft.issued.number : `${draft.lines.length} ${draft.lines.length === 1 ? 'line' : 'lines'}`}`}
              extra={draft.issued || draft.id === freeId || draft.unpriced > 0 ? (
                <XStack gap="$2" flexWrap="wrap">
                  {draft.issued ? <Tag label={issuedLabel(draft.issued)} flag /> : null}
                  {draft.revising ? <Tag label={`Version ${(draft.issued?.version ?? 1) + 1} draft`} /> : null}
                  {draft.id === freeId ? <Tag label="Free job" /> : null}
                  {draft.unpriced > 0 ? <Tag label={`${draft.unpriced} ${draft.issued ? 'price to follow' : 'not priced'}`} flag={!draft.issued} /> : null}
                </XStack>
              ) : undefined}
              accessibilityLabel={`${draft.title}${draft.id === freeId ? ', free job' : ''}, ${draft.customer}, ${draft.issued
                ? `estimate ${draft.issued.number}, ${issuedLabel(draft.issued).toLowerCase()}, ${money(draft.issued.total)}${draft.revising ? ', a new version draft is open' : ''}`
                : draftStatus(draft)}`}
              selected={regular && viewing?.draft.id === draft.id}
              onPress={() => open(draft)}
              trailing={
                <YStack>
                  <Amount strong>{money(draft.issued?.total ?? draft.total)}</Amount>
                  {(draft.issued?.unpriced ?? draft.unpriced) > 0 ? <Amount small>so far</Amount> : null}
                </YStack>
              } />
          ))}
        </ListGroup>
      )}
      <Helper>Drafts are saved on this device.</Helper>
    </YStack>
  ) : <Helper live>Loading drafts…</Helper>

  // Which list is showing: the tab, or, with something open, the list it belongs to.
  const shown: Tab = invoiceView ? 'Invoices' : viewing ? 'Jobs' : tab
  // iPad at regular width (R-63): Jobs and Invoices show the list beside the open item. Home and My Biz stay one column [H].
  const split = regular && (shown === 'Jobs' || shown === 'Invoices')
  const listScreen = (
        <Screen key={`tab-${shown}`} actions={<ActionStack actions={[
          ...(shown === 'My Biz' && (helpOpen || planOpen) ? [{ key: 'back', symbol: 'chevron.backward' as const, fallback: '‹',
            label: 'Back to My Biz', onPress: () => { setHelpOpen(false); setPlanOpen(false) } }] : []),
          askAIAction(() => setAsking(true)),
        ]} />}>
          <XStack alignItems="center" minHeight={44}>
            {shown === 'Home' ? <KeelMark size="md" /> : <Title>{shown}</Title>}
          </XStack>
          {/* First-run tips on Home (R-61). New: ux-copy §4. The action bar tip is new copy [H — design review]:
              the bar is where back and Ask AI live since 2026-12-11 (DD-86). Needs action is built (R-38, 2026-12-14). */}
          <FirstRunTips screen="home" enabled={shown === 'Home' && drafts !== null} onShowing={setHomeTipShowing} tips={[
            ...(newLocked ? [] : [{ id: 'tab:New', text: 'Tap New to start an estimate. You can talk, type or build it by hand.' }]),
            { id: 'bar', text: 'Your buttons for each screen are here, near your thumb. The top one takes you back. Ask AI is at the bottom.' },
          ]} />
          {shown === 'Home' && (
            <>
              {/* [H] Greeting wording follows DESIGN.md; Keel's copy deck has no Home greeting yet. */}
              <Greeting>{drafts && drafts.length > 0 ? 'Welcome back' : `Welcome to ${APP_NAME}`}</Greeting>
              {notice ? <SavedNotice>{notice}</SavedNotice> : null}
              <PlanCard freeJob={freeJob?.title ?? null} aiLeft={aiLeft} onPro={() => setUpgrade('plan')}
                onOpenFreeJob={freeJob ? () => { setNotice(''); setLastFree(false); setEditing(freeJob) } : undefined} />
              <NeedsActionSection items={homeItems} jobTitle={jobTitle}
                onOpenJob={(id) => { const d = drafts?.find((x) => x.id === id); if (d) open(d) }}
                onOpenUnlinked={() => { setNotice(''); setCosting({ kind: 'unlinked' }) }}
                onAddCost={(id) => { const j = costJobs.find((x) => x.draftId === id); if (j) { setNotice(''); setCosting({ kind: 'add', job: j }) } }}
                onDismissCosts={(id, free) => void dismissHomeCosts(id, free)}
                onStopCosts={(id) => void dismissHomeCosts(id, false, true)} />
              {/* R-79, DD-92: directly below Needs action, above This month. Prototype: test Pro only. */}
              {testPro && proSlidesClosed === false ? (
                <WelcomeProCard onClose={() => void closeProSlides()} covered={homeTipShowing}
                  onShowMe={(id) => {
                    // M-54: the latest estimate (the list is newest first), or New if there's none; M-52, M-53: New.
                    const latest = drafts?.[0]
                    if (id === 'M-54' && latest) open(latest)
                    else startNew()
                  }} />
              ) : null}
              <ThisMonthCard cash={monthCash} outstanding={monthOutstanding} overdue={monthOverdue} />
              {list}
              {/* Someone with nothing saved yet sees the whole path once, drawn as steps [H]. */}
              {drafts && drafts.length === 0 && <HowItWorks title={`How ${APP_NAME} works`} />}
              <GoButton label="Try with sample records" variant="ghost" size="md" icon={<ButtonIcon name="tray.full" />} onPress={onPractice} />
            </>
          )}
          {shown === 'Jobs' && (
            <>
              {newLocked && <FreeBanner onPro={() => setUpgrade('plan')} />}
              {list}
            </>
          )}
          {shown === 'Invoices' && newLocked && <FreeBanner onPro={() => setUpgrade('plan')} />}
          {shown === 'Invoices' && (
            <InvoiceList invoices={invoices} filter={invoiceFilter} onFilter={setInvoiceFilter}
              selectedId={regular ? invoiceView?.invoice.id : undefined}
              onOpen={(invoice) => { setNotice(''); setViewing(undefined); setInvoiceView({ invoice, justIssued: false }) }} />
          )}
          {shown === 'My Biz' && helpOpen && (
            <>
              <HowItWorks title={`How ${APP_NAME} works`} />
              {/* R-61: My Biz → Help → Show tips again. Confirmation copy [H]. */}
              {notice ? <SavedNotice>{notice}</SavedNotice> : null}
              <GoButton label="Show tips again" variant="secondary" size="md" icon={<ButtonIcon name="lightbulb" />}
                onPress={() => void resetTips().then(() => setNotice('Tips will show again as you open each screen.'))} />
            </>
          )}
          {shown === 'My Biz' && planOpen && (
            <>
              {notice ? <SavedNotice>{notice}</SavedNotice> : null}
              <PlanDetail aiLeft={aiLeft} freeJob={freeJob?.title ?? null} onPro={() => setUpgrade('plan')}
                testPro={testPro} onTestPro={testProAvailable ? (on) => void changeTestPro(on) : undefined}
                onShowProSlides={() => void reopenProSlides().then(() => { setPlanOpen(false); setTab('Home') })} />
            </>
          )}
          {shown === 'My Biz' && !helpOpen && !planOpen && (
            <>
              {notice ? <SavedNotice>{notice}</SavedNotice> : null}
              <ListGroup>
                <ListRow icon="building.2" title="Business profile" detail={profile ? profile.name : 'Not set up yet. It goes on every estimate.'}
                  extra={profile ? undefined : <Tag label="Set up" flag />} onPress={() => setProfileOpen(true)} />
                <ListRow icon="creditcard" title="Plan" detail={testPro ? 'Pro (test build)' : aiLeft === undefined ? 'Free' : `Free · ${aiLeftText(aiLeft)}`}
                  onPress={() => setPlanOpen(true)} />
                <ListRow icon="person.2" title="Customers"
                  detail={(() => { const n = customers.filter((c) => c.archivedAt === null).length; return n ? `${n} active` : 'Add the people you work for' })()}
                  onPress={() => { setNotice(''); setCustomerNotice(''); setCustomerView({ kind: 'list' }) }} />
                <ListRow icon="tag" title="Saved rates"
                  detail={(() => { const n = rates.filter((r) => r.archivedAt === null).length; return n ? `${n} saved · drafts are priced from these` : 'Add your prices so drafts can use them' })()}
                  onPress={() => { setNotice(''); setRateNotice(''); setRateView({ kind: 'list' }) }} />
                <ListRow icon="sparkles" title="Ask AI" detail="How to do something, or about your jobs" onPress={() => setAsking(true)} />
                {/* D-49: "Turn off reminders" can be turned back on here [H — copy]. Shown only while they're off. */}
                {costRemindersOff && (
                  <ListRow icon="bell.slash" title="Costs reminders are off" detail="Turn them back on to be reminded when a job is paid with no costs"
                    onPress={() => void setRemindersOff(false).then(() => { setCostRemindersOff(false); setNotice('Costs reminders are back on.') })} />
                )}
                {/* Decision row 27: My Biz → Help opens the written steps, with no AI and no connection needed. */}
                <ListRow icon="questionmark.circle" title="Help" detail={`How ${APP_NAME} works, step by step`} onPress={() => setHelpOpen(true)} />
                <ListRow icon="tray.full" title="Try with sample records" detail="Practice with sample jobs and invoices" onPress={onPractice} last />
              </ListGroup>
              <Helper>About {APP_NAME} · 0.1.0</Helper>
            </>
          )}
        </Screen>
  )

  // The same tab bar as the practice app (DD-50). New opens the talk-first capture screen. On iPhone, an open item fills
  // the screen and the tab bar hides; on iPad it stays. The main column keeps its key, so an open item survives a resize.
  return (
    <YStack flex={1} backgroundColor="$groupedBackground">
      <XStack flex={1}>
        {split ? (
          <YStack key="list" width={listWidth(usableWidth) + side.left} borderRightWidth={1} borderColor="$borderColor">
            <PaneEdges left right={false}>{listScreen}</PaneEdges>
          </YStack>
        ) : null}
        <YStack key="main" flex={1}>
          <PaneEdges left={!split} right>
            {detail ?? (split ? <EmptyPane key="empty" kind={shown === 'Invoices' ? 'invoice' : 'job'} /> : listScreen)}
          </PaneEdges>
        </YStack>
      </XStack>
      {!detail || regular ? (
        <TabBar tab={shown} newLocked={newLocked} navigate={(next) => {
          setViewing(undefined)
          setInvoiceView(undefined)
          if (next === 'New') { startNew(); return }
          setTab(next)
          setHelpOpen(false)
          setPlanOpen(false)
        }} />
      ) : null}
    </YStack>
  )
}

/** The list column beside a detail at regular width: 38% of the usable width, 320 to 420 pt [H — ux-lead]. */
const listWidth = (window: number) => Math.round(Math.min(420, Math.max(320, window * 0.38)))

/** The detail column before anything is picked (iPad, R-63) [H — copy]. */
function EmptyPane({ kind }: { kind: 'job' | 'invoice' }) {
  return (
    <Screen>
      <EmptyState kind={kind} title={kind === 'invoice' ? 'Pick an invoice' : 'Pick a job'}
        detail={kind === 'invoice' ? 'It opens here, beside the list.' : 'An issued estimate opens here, beside the list. A draft opens the editor.'} />
    </Screen>
  )
}

// ─── Free plan (DD-70, DD-71; ux-copy §3.5a) [H] ────────────────────────────────

/** Top of Home on Free, once the free job exists or the AI drafts are used. */
function PlanCard({ freeJob, aiLeft, onPro, onOpenFreeJob }: {
  freeJob: string | null; aiLeft?: number; onPro: () => void; onOpenFreeJob?: () => void
}) {
  const aiUsedUp = aiLeft === 0
  if (!freeJob && !aiUsedUp) return null
  const title = aiUsedUp ? `Your ${FREE_AI_DRAFTS} free AI drafts are used` : `“${freeJob}” is your free job`
  const detail = aiUsedUp
    ? freeJob ? `Finish your free job, “${freeJob}”, by hand. To start a new estimate or draft with AI, upgrade to Pro.`
      : 'Everything you’ve made is still here. To draft with AI, upgrade to Pro.'
    : 'Keep working on it by hand. To start another estimate, upgrade to Pro.'
  return (
    <GoCard>
      <XStack gap="$3" alignItems="center">
        <Badge name="eye" />
        <YStack flex={1} minWidth={0}><SheetTitle>{title}</SheetTitle></YStack>
      </XStack>
      <Body>{detail}</Body>
      <YStack gap="$2">
        {aiUsedUp && onOpenFreeJob ? (
          <GoButton label="Open your free job" variant="secondary" size="md" icon={<ButtonIcon name="doc.text" />} onPress={onOpenFreeJob} />
        ) : null}
        <GoButton label="See what Pro adds" variant="primary" size="md" icon={<ButtonIcon name="star.circle.fill" primary />} onPress={onPro} />
      </YStack>
    </GoCard>
  )
}

/** One line above the Jobs and Invoices lists once the free job exists (test-build wording). */
/**
 * Jobs and Invoices on Free, once the free job exists: an insight card, not a loose line (PM, 2026-12-11) [H].
 * A light accent tint over the surface, a badge, the message, and its one action. Copy unchanged (ux-copy §3.5a).
 */
function FreeBanner({ onPro }: { onPro: () => void }) {
  const c = useColors()
  return (
    <YStack borderRadius="$3" borderWidth={1} borderColor="$borderColor" backgroundColor="$surface"
      overflow="hidden" padding="$3" gap="$2">
      <View pointerEvents="none" style={{ position: 'absolute', inset: 0, backgroundColor: c.action, opacity: 0.06 }} />
      <XStack gap="$3" alignItems="center">
        <Badge name="star.circle.fill" />
        <YStack flex={1} minWidth={0} gap={2}>
          <Body strong>Free: one estimate.</Body>
          <Helper>Upgrade to Pro to start another.</Helper>
        </YStack>
      </XStack>
      <XStack>
        <GoButton label="See what Pro adds" variant="secondary" size="md" icon={<ButtonIcon name="star.circle.fill" />} onPress={onPro} />
      </XStack>
    </YStack>
  )
}

/** My Biz → Plan. */
function PlanDetail({ aiLeft, freeJob, onPro, testPro = false, onTestPro, onShowProSlides }: {
  aiLeft?: number; freeJob: string | null; onPro: () => void
  /** D-99: the slideshow stays reachable from My Biz → Plan. Label "What Pro gives you" [H — ux-lead]. */
  onShowProSlides?: () => void
  /** Development builds only: Pro switched on for testing (PM, 2026-12-13). Copy [H — ux-lead]. */
  testPro?: boolean; onTestPro?: (on: boolean) => void
}) {
  if (testPro) {
    return (
      <GoCard>
        <XStack gap="$3" alignItems="center">
          <Badge name="star.circle.fill" />
          <SheetTitle>Pro (test build)</SheetTitle>
        </XStack>
        <Body>Pro is on for testing on this phone. Every job can be started, issued and shared.</Body>
        <Helper>Nothing was bought. This switch is only in test builds, never in the App Store app.</Helper>
        {onShowProSlides && <GoButton label="What Pro gives you" variant="secondary" size="md" icon={<ButtonIcon name="star.circle.fill" />} onPress={onShowProSlides} />}
        {onTestPro && <GoButton label="Turn off test Pro" variant="secondary" size="md" icon={<ButtonIcon name="xmark.circle" />} onPress={() => onTestPro(false)} />}
      </GoCard>
    )
  }
  return (
    <GoCard>
      <XStack gap="$3" alignItems="center">
        <Badge name="creditcard" />
        <SheetTitle>Free</SheetTitle>
      </XStack>
      {aiLeft !== undefined && (
        <Body>{aiLeft === 0 ? `AI drafts: none left of ${FREE_AI_DRAFTS}` : `AI drafts: ${aiLeft} of ${FREE_AI_DRAFTS} left`}</Body>
      )}
      <Body>{freeJob ? `Free job: “${freeJob}”` : 'Free job: not started yet'}</Body>
      <Helper>An AI draft is used when AI drafts or changes an estimate. Anything you type yourself doesn’t use one.</Helper>
      <GoButton label="See what Pro adds" variant="primary" size="md" icon={<ButtonIcon name="star.circle.fill" primary />} onPress={onPro} />
      {onTestPro && (
        <>
          <GoButton label="Turn on Pro for testing" variant="secondary" size="md" icon={<ButtonIcon name="hammer" />} onPress={() => onTestPro(true)} />
          <Helper>Test builds only. Nothing is bought, and it stays on this phone.</Helper>
        </>
      )}
    </GoCard>
  )
}

/** The issued estimate's status words on Home: Shared, Accepted, Expires in 3 days… (R-20) */
function issuedLabel(issued: NonNullable<LocalDraft['issued']>): string {
  return stateLabel({ issuedAt: issued.issuedAt, expiryDays: issued.profile.expiryDays, sharedAt: issued.sharedAt, answer: issued.answer }, new Date())
}

function draftStatus(draft: LocalDraft) {
  const total = `${draft.unpriced ? 'total so far' : 'total'} ${money(draft.total)}`
  return draft.unpriced ? `${total}, ${draft.unpriced} not priced` : total
}

// ─── Editor (R-9) ─────────────────────────────────────────────────────────────

function DraftEditor({ profile, saveProfile, existing, start, customers = [], rates = [], linkedCustomer, aiLeft, lastFree, spendAiDraft, freeJob, readOnly, extend = false, onSaved, onClose, onDone, onConflict, onIssued, onDiscard }: {
  profile: BusinessProfile | null
  saveProfile: (profile: BusinessProfile) => Promise<void>
  existing?: LocalDraft
  start?: CaptureResult
  /** Saved customers, for the Customer field's suggestions (R-6, R-11). */
  customers?: Customer[]
  /** The saved customer this job is linked to, if any. */
  linkedCustomer?: number
  /** Saved rates, for Add from saved rates (R-7). */
  rates?: SavedRate[]
  /** Free AI drafts left; undefined where there's no limit. */
  aiLeft?: number
  /** This draft used the last free AI draft: say so once (ux-copy §2). */
  lastFree: boolean
  spendAiDraft: () => Promise<number>
  /** The free job's title, for the upgrade screen's reason line. */
  freeJob: string | null
  /** On Free, drafts other than the free job open read only (DD-71) [H]. */
  readOnly: boolean
  onSaved: (draft: LocalDraft) => void
  onClose: () => void
  onDone: (message: string) => void
  onConflict: () => void
  /** Issued (R-17): the draft, now carrying its issued estimate. */
  onIssued: (draft: LocalDraft) => void
  /** Extend (F-15): opens straight on the confirmation; Cancel there discards the unchanged version draft. */
  extend?: boolean
  /** Discard draft (R-21, M-18), for a version draft. */
  onDiscard: (draft: LocalDraft) => void
}) {
  const source = existing ?? start
  const regular = useRegularWidth()
  const [title, setTitle] = useState(source?.title ?? '')
  const [customer, setCustomer] = useState(source?.customer ?? '')
  const [customerId, setCustomerId] = useState<number | null>(linkedCustomer ?? null)
  const [pickingRate, setPickingRate] = useState(false)
  // After Add from saved rates, the editor scrolls to the line it added so its quantity can be checked (Q-190).
  const scrollRef = useRef<ScrollViewInstance>(null)
  const [scrollToKey, setScrollToKey] = useState<string | null>(null)
  const [addedHere, setAddedHere] = useState<Customer[]>([])
  const known = [...customers, ...addedHere]
  const linked = known.find((c) => c.id === customerId) ?? null
  // Linked only while the text is still that customer's name; typing something else unlinks it [H].
  const linkedNow = linked && linked.name === customer.trim() ? linked : null
  const suggestions = linkedNow ? [] : suggestCustomers(known, customer)
  const [notes, setNotes] = useState(existing?.notes ?? '')
  const [lines, setLines] = useState<LineForm[]>(() => (source?.lines.length ? source.lines : [blankLine()]).map(toForm))
  const [tax, setTax] = useState<TaxForm>(() => taxForm(source?.tax ?? { kind: 'unset' }))
  const transcript = source?.transcript ?? ''
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(!!start) // an assisted draft isn't saved until the operator saves it
  const [error, setError] = useState('')
  const [conflict, setConflict] = useState(false)
  const [preview, setPreview] = useState(false)
  const [sharingDraft, setSharingDraft] = useState(false)
  const [confirming, setConfirming] = useState(extend)
  const [extendMode, setExtendMode] = useState(extend) // off once the operator taps Edit
  // A version draft (R-21): copied from the current version, changes shown against it.
  const revisingFrom = existing?.revising ? existing.issued : undefined
  const nextVersion = (revisingFrom?.version ?? 0) + 1
  const [issuing, setIssuing] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [changing, setChanging] = useState(false) // the "Change this draft" chat (R-16)
  const [changed, setChanged] = useState<string[]>([]) // lines the last chat change touched
  const history = useRef<{ said: string; title: string; customer: string; lines: LineForm[]; tax: TaxForm; dirty: boolean }[]>([])
  const inFlight = useRef(false)
  const savedHere = useRef(false) // only say "saved" if this visit saved it (DESIGN.md principle 4)
  const [upgrade, setUpgrade] = useState<UpgradeReason>()
  // A draft uses at most one free AI draft (rows 37 to 39): a talk-or-type draft already has; a saved one may have.
  const [counted, setCounted] = useState(!!start)
  useEffect(() => {
    let active = true
    if (existing) draftCounted(existing.id).then((yes) => { if (active && yes) setCounted(true) }, () => undefined)
    return () => { active = false }
  }, [existing?.id])
  // At 0 free AI drafts, Ask AI on a draft that hasn't used one needs Pro; read-only drafts need Pro to change at all.
  const askLocked = readOnly || (aiLeft === 0 && !counted)
  const lockedReason: UpgradeReason = readOnly ? 'new' : 'ai'

  const parsed = useMemo(() => parse(lines, tax), [lines, tax])
  const sums = totals(parsed.lines, parsed.tax)
  const versionDiff = useMemo(() => (revisingFrom ? compareVersions(revisingFrom.lines, parsed.lines) : null), [revisingFrom, parsed.lines])
  const hasErrors = Object.keys(parsed.errors).length > 0
  const input = { title, customer, lines: parsed.lines, tax: parsed.tax, transcript, notes }
  const problem = hasErrors ? 'Fix the highlighted fields first.' : validateDraft(input)

  function edit<T>(set: (value: T) => void) {
    return (value: T) => { set(value); setDirty(true); setError('') }
  }
  function changeLine(key: string, patch: Partial<LineForm>) {
    // Changing the rate makes it the operator's own: the "you said" label no longer describes it.
    const own = 'rate' in patch ? { source: undefined } : {}
    // Fixing the quantity or unit by hand settles a Check this mark (M-31: "Tap Looks right, or fix the line").
    const fixed = 'quantity' in patch || 'unit' in patch ? { check: undefined } : {}
    setLines((rows) => rows.map((row) => row.key === key ? { ...row, ...patch, ...own, ...fixed } : row))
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
    // The first AI change to a draft that hasn't used a free AI draft uses one; undo doesn't give it back.
    if (!counted) {
      setCounted(true)
      void spendAiDraft().catch(() => undefined)
      if (existing) void markDraftCounted(existing.id).catch(() => undefined)
    }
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
      // The job's link to a saved customer (R-6): kept while the text is their name, removed otherwise.
      await linkJob(saved.id, linkedNow?.id ?? null).catch(() => undefined)
      if (counted) await markDraftCounted(saved.id).catch(() => undefined)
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

  if (upgrade) {
    // Shown over the editor, so Not now comes back to the same draft with nothing changed (DD-69).
    return <ProUpgrade reason={upgrade} freeJob={freeJob} onClose={() => setUpgrade(undefined)} />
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

  async function issue() {
    if (!existing || !profile || issuing) return
    setIssuing(true)
    try {
      const issued = await issueEstimate(existing, profile)
      onIssued((await loadDraft(existing.id)) ?? { ...existing, issued, revising: false })
    } catch (error) {
      setIssuing(false)
      if (error instanceof DraftConflict) {
        Alert.alert('This draft changed', 'Nothing was issued. It will reload so you see the latest version.', [{ text: 'OK', onPress: onConflict }])
      } else if (error instanceof AlreadyIssued) {
        Alert.alert('Already issued', 'This estimate was already issued. Nothing new was issued.', [{ text: 'OK', onPress: onConflict }])
      } else {
        Alert.alert('It wasn’t issued', `${error instanceof Error ? error.message : 'Try again.'} Nothing was issued and no number was used.`)
      }
    }
  }

  if (pickingRate) {
    return (
      <RatePicker rates={rates} onClose={() => setPickingRate(false)} onPick={(rate) => {
        // A copy of the saved rate: changing the line never changes the rate (R-7).
        const added = toForm(lineFromRate(rate, newLineKey()))
        setLines((rows) => [...rows.filter((row) => row.description.trim() || row.rate.trim() || row.quantity.trim()), added])
        setDirty(true); setPickingRate(false); setScrollToKey(added.key)
        AccessibilityInfo.announceForAccessibility(`${rate.name} added as a line.`)
      }} />
    )
  }

  if (confirming && existing && profile) {
    return (
      <IssueConfirm draft={existing} profile={profile} issuing={issuing} onIssue={() => void issue()}
        previous={revisingFrom} extend={extendMode && !dirty}
        onCancel={extendMode && !dirty ? () => onDiscard(existing) : () => setConfirming(false)}
        onEdit={() => { setConfirming(false); setPreview(false); setExtendMode(false) }} />
    )
  }

  if (preview) {
    return (
      <DraftPreview profile={profile} onSetUpProfile={() => setProfileOpen(true)} title={title} customer={customer} notes={notes} lines={parsed.lines} tax={parsed.tax} sums={sums}
        saved={!!existing && !dirty} saving={saving} canSave={!problem && !conflict && !readOnly}
        shareLocked={readOnly} onLocked={() => setUpgrade('share')}
        onBack={() => setPreview(false)}
        onIssue={() => setConfirming(true)}
        onSave={() => void save()} />
    )
  }

  const savedClean = !!existing && !dirty
  const form = (
    <Screen scrollRef={scrollRef} actions={<ActionStack actions={([
      savedClean
        ? { key: 'close', symbol: 'checkmark', fallback: '✓', label: 'Done', disabled: saving,
          onPress: () => onDone(savedHere.current ? 'Draft saved on this device.' : '') }
        : { key: 'close', symbol: 'xmark', fallback: '✕', label: dirty ? 'Cancel' : 'Close', disabled: saving, onPress: close },
      { key: 'ask', symbol: 'sparkles', fallback: '✦', label: 'Ask AI', hint: 'Change this draft by talking or typing.',
        disabled: saving, locked: askLocked, onPress: askLocked ? () => setUpgrade(lockedReason) : () => setChanging(true) },
      { key: 'preview', symbol: 'eye', fallback: '◉', label: 'Preview', hint: 'See the estimate as your customer will.',
        disabled: saving, onPress: () => setPreview(true) },
      // Share from the editor too, not only from Preview, so it can be found (PM, 2026-12-17). Same rules as Preview's.
      { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: 'Share draft PDF', hint: 'Marked DRAFT, with no number.',
        // The filled main action once the draft is saved with nothing changed; until then Save draft is (PM, 2026-12-17).
        primary: savedClean && !conflict,
        loading: sharingDraft, disabled: saving || hasErrors, locked: readOnly,
        onPress: readOnly ? () => setUpgrade('share')
          : () => void shareDraftPdf({ profile, customer, title, lines: parsed.lines, tax: parsed.tax, notes }, setSharingDraft, () => setProfileOpen(true)) },
      conflict
        ? { key: 'save', symbol: 'arrow.clockwise', fallback: '↻', label: 'Reload drafts', primary: true, onPress: onConflict }
        : readOnly ? null
        : revisingFrom && existing ? { key: 'discard', symbol: 'trash', fallback: '🗑', label: 'Discard draft',
          hint: `Version ${revisingFrom.version} stays current.`, disabled: saving, onPress: () => onDiscard(existing) }
        : null,
      conflict || readOnly ? null
        : { key: 'save', symbol: 'save-disk', fallback: '■', label: savedClean ? 'Saved' : 'Save draft', primary: !savedClean,
          loading: saving, disabled: !!problem || savedClean, onPress: () => void save() },
    ] as (StackAction | null)[]).filter((action): action is StackAction => action !== null)} />}>
      {/* The same header as a sample job: who it's for, the total, where it is, what's next (PM, 2026-12-11) [H].
          Lines are edited below, so the header leaves them out. */}
      <GoCard>
        <JobSummary lines={false}
          job={{ title: title.trim() || 'Untitled job', customer: customer.trim() || 'No customer yet', stage: 'Draft',
            total: sums.total, lines: parsed.lines, tax: parsed.tax }}
          tag={revisingFrom ? `Version ${nextVersion} (draft) · from version ${revisingFrom.version}`
            : savedClean ? 'Draft · saved' : 'Draft · not saved yet'}
          next={readOnly ? 'Read only on Free. Upgrade to Pro to change it.'
            : sums.unpriced > 0 ? 'Price the lines marked “Price to follow”, or leave them. Then preview it.'
            : 'Check each line, then preview it and issue it. Issuing doesn’t send it.'} />
      </GoCard>
      <YStack gap="$1">
        {/* Back from Add from saved rates, the editor scrolls to the new line instead (Q-190), so focus isn't pulled to the top. */}
        <Title focus={scrollToKey === null}>{revisingFrom ? `Version ${nextVersion} (draft) · from version ${revisingFrom.version}`
          : readOnly ? 'Estimate draft' : existing ? 'Edit estimate draft' : 'New estimate'}</Title>
        <Helper>{revisingFrom ? `Every line is copied from version ${revisingFrom.version}. Change what you need; changed lines are marked.` : transcript ?
          'Drafted from what you said by Keel’s test drafter (not AI). A line is priced only from a price you said or your saved rates. Check each line; your edits win.' :
          'Built by hand. You set every quantity and rate.'}{readOnly ? '' : ' Tap Ask AI to change it by talking or typing.'}</Helper>
        {lastFree ? <Helper>That was your last free AI draft.</Helper> : null}
      </YStack>

      {readOnly && (
        // [H] Not in the copy deck yet: what a draft other than the free job shows on Free (DD-71, Q-93).
        <YStack gap="$2">
          <Notice title="Read only on Free" icon="lock.fill">
            {`Your free job is “${freeJob ?? ''}”. You can open and read this draft. To change it, upgrade to Pro.`}
          </Notice>
          <GoButton label="See what Pro adds" variant="secondary" size="md" icon={<ButtonIcon name="star.circle.fill" />} onPress={() => setUpgrade('new')} />
        </YStack>
      )}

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
            <GoButton label="Keep changing" variant="ghost" size="md" icon={<ButtonIcon name="sparkles" />} disabled={saving || askLocked} onPress={() => setChanging(true)} />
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
        <Field label="Job" value={title} onChangeText={edit(setTitle)} editable={!saving && !readOnly} maxLength={200} />
        <Field label="Customer" value={customer} onChangeText={edit(setCustomer)} editable={!saving && !readOnly} maxLength={200}
          hint={linkedNow ? 'From your customers' : undefined} />
        {!readOnly && !saving && suggestions.length > 0 ? (
          <XStack gap="$2" flexWrap="wrap">
            {suggestions.map((c) => (
              <GoButton key={c.id} label={c.name} variant="secondary" size="md" icon={<ButtonIcon name="person" />}
                onPress={() => { setCustomer(c.name); setCustomerId(c.id); setDirty(true) }} />
            ))}
          </XStack>
        ) : null}
        {!readOnly && !saving && !linkedNow && customer.trim() && !known.some((c) => c.archivedAt === null && c.name.toLocaleLowerCase() === customer.trim().toLocaleLowerCase()) ? (
          <XStack gap="$2" alignItems="center" flexWrap="wrap">
            <Helper>Not in your customers yet.</Helper>
            <GoButton label="Save to customers" variant="ghost" size="md" icon={<ButtonIcon name="person.badge.plus" />}
              onPress={() => void (async () => {
                const dup = findDuplicate(cleanCustomer({ name: customer, phone: '', email: '', address: '', notes: '' }), known)
                const saved = dup ? dup.customer : await addCustomer({ name: customer, phone: '', email: '', address: '', notes: '' })
                if (!dup) setAddedHere((list) => [...list, saved])
                setCustomer(saved.name); setCustomerId(saved.id); setDirty(true)
                AccessibilityInfo.announceForAccessibility(`${saved.name} is in your customers. Add a phone or email in My Biz, Customers.`)
              })().catch(() => Alert.alert('The customer wasn’t saved', 'Try again.'))} />
          </XStack>
        ) : null}
      </GoCard>

      <Overline>{`Lines (${lines.length})`}</Overline>
      {sums.unpriced > 0 && (
        <TipAnchor id="unpriced">
          <Notice title={`${sums.unpriced} ${sums.unpriced === 1 ? 'line isn’t' : 'lines aren’t'} priced`}>
            Nothing was guessed. You can set a rate now, or leave it: the estimate shows “Price to follow” and the total doesn’t include it.
          </Notice>
        </TipAnchor>
      )}
      {/* First-run tips on the draft (R-61). ux-copy §4's draft tips name saved prices and Set rate, which this build
          doesn't have yet, so these two say what the build does [H — copy, design review]. */}
      <FirstRunTips screen="draft" enabled={!readOnly} tips={[
        ...(sums.unpriced > 0 ? [{ id: 'unpriced', text: 'Keel leaves a price blank when you didn’t say one. Type your rate in the line, or leave it to show “Price to follow”.' }] : []),
        { id: 'bar:preview', text: 'Tap Preview to see the estimate as your customer will.' },
      ]} />
      {lines.map((line, index) => (
        <View key={line.key} onLayout={line.key === scrollToKey ? (event) => {
          const y = event.nativeEvent.layout.y
          setScrollToKey(null)
          void AccessibilityInfo.isReduceMotionEnabled().then((still) => scrollRef.current?.scrollTo({ y: Math.max(0, y), animated: !still }))
        } : undefined}>
        <LineEditor focus={line.key === scrollToKey} line={line} parsed={parsed.lines[index]} index={index} count={lines.length}
          changed={changed.includes(line.key)} versionTag={versionDiff?.lines[index] ?? null}
          errors={parsed.errors} locked={saving || readOnly}
          change={(patch) => changeLine(line.key, patch)}
          move={(by) => moveLine(index, by)} duplicate={() => duplicateLine(index)} remove={() => removeLine(index)} />
        </View>
      ))}
      <GoButton label="Add a line" variant="secondary" size="md" icon={<ButtonIcon name="plus" />} disabled={saving || readOnly || lines.length >= 200}
        onPress={() => { setLines((rows) => [...rows, toForm(blankLine())]); setDirty(true) }} />
      {rates.some((r) => r.archivedAt === null) ? (
        <GoButton label="Add from saved rates" variant="secondary" size="md" icon={<ButtonIcon name="tag" />} disabled={saving || readOnly || lines.length >= 200}
          onPress={() => setPickingRate(true)} />
      ) : null}

      <Overline>Tax</Overline>
      <TaxEditor tax={tax} error={parsed.errors['tax:r']} locked={saving || readOnly}
        change={(patch) => { setTax((current) => ({ ...current, ...patch })); setDirty(true); setError('') }} />

      {revisingFrom && versionDiff && (
        // ux-copy §3.7: the Changes list above the totals.
        <>
          <Overline>{`Changes from version ${revisingFrom.version}`}</Overline>
          <GoCard>
            {versionDiff.changes.length
              ? versionDiff.changes.map((item, i) => <Body key={i}>{changeText(item)}</Body>)
              : <Helper>{`No line changes yet. Every line is the same as version ${revisingFrom.version}.`}</Helper>}
            <MoneyRow label={`Version ${revisingFrom.version} total`} value={money(revisingFrom.total)} />
            <MoneyRow label={`Version ${nextVersion} total`} value={money(sums.total)} />
            <MoneyRow label="Difference" value={`${sums.total - revisingFrom.total < 0 ? '−' : '+'}${money(Math.abs(sums.total - revisingFrom.total))}`} total />
          </GoCard>
        </>
      )}

      <Overline>Totals</Overline>
      <GoCard>
        <TotalsBreakdown sums={sums} tax={parsed.tax} />
      </GoCard>

      <Overline>Notes to the customer</Overline>
      <GoCard>
        {/* Written by the operator only; Ask AI doesn't change it (GO Commerce rule: AI drafts never invent facts). */}
        <Field label="Notes" hint="Printed on the estimate as you write it. Optional."
          placeholder="For example: price includes clean-up; work starts within two weeks of approval."
          value={notes} onChangeText={edit(setNotes)} editable={!saving && !readOnly} maxLength={1000} multiline
          style={{ minHeight: 120, textAlignVertical: 'top' }} />
      </GoCard>

      {error ? <Notice title={conflict ? 'This draft changed' : 'Not saved'} alert>{error}</Notice> : null}
      {problem && dirty && !conflict ? <Helper>{problem}</Helper> : null}
    </Screen>
  )

  // iPad at regular width (R-63): the live document preview beside the editor, updating as you type. Both columns keep
  // their keys, so the form (and anything typed) survives a resize. Preview in the bar still opens the full review.
  return (
    <XStack flex={1} backgroundColor="$groupedBackground">
      <YStack key="form" flex={1}>{form}</YStack>
      {regular ? (
        <YStack key="preview" flex={1} borderLeftWidth={1} borderColor="$borderColor">
          <Screen>
            <YStack gap="$1">
              <Overline>Live preview</Overline>
              <Helper>What your customer will see. It updates as you type. Nothing is saved or sent from here.</Helper>
            </YStack>
            <EstimateDocument profile={profile} number={null} date={new Date()} customer={customer} title={title} notes={notes}
              lines={parsed.lines} tax={parsed.tax} sums={sums} draft onSetUpProfile={() => setProfileOpen(true)} />
          </Screen>
        </YStack>
      ) : null}
    </XStack>
  )
}

// ─── Review / document preview (R-18 draft preview, G-03) ─────────────────────


/**
 * Shares a draft PDF (R-18): watermarked DRAFT, no number, and it changes nothing in Keel — only issuing records
 * anything [H]. Used from the editor's action column and from Preview, so both behave the same (PM, 2026-12-17).
 * With no business profile yet, it explains why and offers to set one up instead [H — copy].
 */
async function shareDraftPdf(draft: { profile: BusinessProfile | null; customer: string; title: string; lines: EstimateLine[]; tax: TaxChoice; notes: string },
  setSharing: (busy: boolean) => void, onSetUpProfile: () => void) {
  const { profile } = draft
  if (!profile) {
    Alert.alert('Add your business details first', 'Your name and contact details go at the top of the PDF, so your customer knows who it’s from.', [
      { text: 'Not now', style: 'cancel' },
      { text: 'Set up business profile', onPress: onSetUpProfile },
    ])
    return
  }
  const method = await chooseShareMethod(true)
  if (!method) return
  setSharing(true)
  try {
    await shareEstimate({ ...draft, profile, number: null, date: new Date(), draft: true }, method)
  } catch (error) {
    Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
  } finally {
    setSharing(false)
  }
}

function DraftPreview({ profile, onSetUpProfile, title, customer, notes, lines, tax, sums, saved, saving, canSave, shareLocked = false, onLocked, onBack, onSave, onIssue }: {
  profile: BusinessProfile | null; onSetUpProfile: () => void
  title: string; customer: string; notes: string; lines: EstimateLine[]; tax: TaxChoice; sums: Totals
  saved: boolean; saving: boolean; canSave: boolean; onBack: () => void; onSave: () => void
  /** Sharing a draft other than the free job needs Pro (DD-70, DD-71). */
  shareLocked?: boolean; onLocked?: () => void
  /** Opens the G-04 confirmation. Only a saved, unchanged draft can be issued. */
  onIssue: () => void
}) {
  const [sharing, setSharing] = useState(false)
  const shareDraft = () => shareDraftPdf({ profile, customer, title, lines, tax, notes }, setSharing, onSetUpProfile)
  const blocked = blockers(lines, tax)
  if (!profile) blocked.unshift({ key: 'empty', title: 'No business profile', detail: 'Add your business name and contact details. They go at the top of the estimate.', message: 'M-02' })
  if (!customer.trim()) blocked.unshift({ key: 'empty', title: 'No customer', detail: 'Add who this estimate is for.', message: 'M-02' })
  // Issue takes the saved draft exactly as saved [H — copy].
  if (!saved && blocked.length === 0) blocked.push({ key: 'empty', title: 'Save the draft first', detail: 'Tap Save draft. Only a saved draft can be issued.', message: 'M-02' })
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(blocked.length ? 'Not ready to issue yet.' : 'Ready to issue.')
  }, [blocked.length])

  return (
    // One primary: Issue, last, nearest the thumb. Disabled until it can be issued; the card below says why (G-03).
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to edit', onPress: onBack },
      // Shown with or without a business profile: without one, it says why and offers to set it up (PM, 2026-12-17).
      { key: 'share', symbol: 'square.and.arrow.up', fallback: '↑', label: 'Share draft PDF',
        hint: 'Marked DRAFT, with no number.', loading: sharing, locked: shareLocked,
        onPress: shareLocked ? () => onLocked?.() : () => void shareDraft() },
      ...(saved ? [] : [{ key: 'save', symbol: 'save-disk' as const, fallback: '■', label: 'Save draft', loading: saving,
        disabled: !canSave, onPress: onSave }]),
      { key: 'issue', symbol: 'checkmark.seal', fallback: '✓', label: 'Issue estimate', hint: 'Asks you to confirm first.',
        primary: true, disabled: blocked.length > 0 || shareLocked, onPress: onIssue },
    ]} />}>
      <Tag label={saved ? 'Draft · saved on this device' : 'Draft · not saved yet'} />
      <YStack gap="$1">
        <Title>Review estimate</Title>
        <Helper>This is what your customer will see. Issue makes it final and gives it a number — after that you change it by making a new version. Issuing doesn’t send it.</Helper>
      </YStack>

      <TipAnchor id="preview">
        <EstimateDocument profile={profile} number={null} date={new Date()} customer={customer} title={title} notes={notes}
          lines={lines} tax={tax} sums={sums} draft onSetUpProfile={onSetUpProfile} />
      </TipAnchor>
      {/* First-run tip on review (R-61; ux-copy §4), on the preview before Issue. */}
      <FirstRunTips screen="review" tips={[{ id: 'preview',
        text: 'This is what your customer will see. Issue makes it final and gives it a number — after that you change it by making a new version. Issuing doesn’t send it.' }]} />
      <Helper>Share draft PDF sends a copy marked DRAFT, with no number, to check the details with your customer. It isn’t the final estimate.</Helper>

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
      {/* [H — copy] Replaces "Issuing isn't in this build yet" now that Issue is built (PM, 2026-12-11). */}
      <Helper>{blocked.length ? 'Fix what’s listed, then tap Issue estimate.' : 'Tap Issue estimate. You’ll confirm before anything is fixed.'} Issuing doesn’t send it. Keel sends nothing unless you share it.</Helper>
    </Screen>
  )
}


// ─── Invoices (R-33, D-44, D-67) ──────────────────────────────────────────────

const INVOICE_FILTERS: readonly InvoiceFilter[] = ['Unpaid', 'Paid', 'All']

/**
 * Who owes me: Unpaid (the default) · Paid · All. A draft is listed under All only, never in Unpaid or its total.
 * No payments can be recorded in this build, so Paid stays empty until R-29 [H — copy for the empty filters].
 */
function InvoiceList({ invoices, filter, onFilter, onOpen, selectedId }: {
  invoices: Invoice[] | undefined; filter: InvoiceFilter; onFilter: (filter: InvoiceFilter) => void; onOpen: (invoice: Invoice) => void
  /** The invoice open beside the list (iPad, R-63). */
  selectedId?: number
}) {
  if (!invoices) return <Helper live>Loading invoices…</Helper>
  if (invoices.length === 0) {
    return <EmptyState kind="invoice" title="No invoices yet" detail="When a customer accepts an estimate, tap Convert to invoice." />
  }
  const now = new Date()
  const shown = invoices.filter((i) => inFilter(i, filter))
    .sort((a, b) => filter === 'Unpaid' ? overdueDays(b, now) - overdueDays(a, now) : 0)
  const owed = invoices.filter((i) => inFilter(i, 'Unpaid'))
  const outstanding = owed.reduce((sum, i) => sum + i.balance, 0)
  const overdue = owed.filter((i) => overdueDays(i, now) > 0).reduce((sum, i) => sum + i.balance, 0)
  return (
    <YStack gap="$3">
      <GoCard>
        <MoneyRow label="Outstanding" value={money(outstanding)} total />
        <MoneyRow label="Overdue" value={money(overdue)} />
      </GoCard>
      <XStack gap="$2" flexWrap="wrap" accessibilityRole="tablist">
        {INVOICE_FILTERS.map((option) => (
          <GoButton key={option} label={option} size="md" variant={option === filter ? 'primary' : 'secondary'} onPress={() => onFilter(option)} />
        ))}
      </XStack>
      {shown.length === 0 ? (
        <Helper>{filter === 'Unpaid' ? 'Nothing is owed right now.' : filter === 'Paid' ? 'No paid invoices yet. Open an invoice and tap Record a payment.' : 'No invoices yet.'}</Helper>
      ) : (
        <ListGroup>
          {shown.map((invoice, index) => {
            const label = invoiceLabel(invoice, now)
            const due = invoice.issuedAt !== null ? `due ${invoice.dueDays === 0 ? 'on receipt' : formatShort(dueDate(invoice.issuedAt, invoice.dueDays))}` : `from ${invoice.fromEstimate}`
            return (
              <ListRow key={invoice.id} icon="doc.text" title={invoice.customer} last={index === shown.length - 1}
                detail={`${invoice.number ?? 'Invoice draft'} · ${invoice.title} · ${due}`}
                extra={<XStack gap="$2" flexWrap="wrap"><Tag label={label} flag={label.startsWith('Overdue') || invoice.issuedAt === null} /></XStack>}
                accessibilityLabel={`${invoice.customer}, ${invoice.number ? `invoice ${invoice.number}` : 'invoice draft'}, ${invoice.title}, ${label.toLowerCase()}, ${money(rowAmount(invoice))}, ${due}`}
                selected={invoice.id === selectedId}
                onPress={() => onOpen(invoice)}
                trailing={<Amount strong>{money(rowAmount(invoice))}</Amount>} />
            )
          })}
        </ListGroup>
      )}
      <Helper>Invoices are saved on this device.</Helper>
    </YStack>
  )
}

const overdueDays = (i: Invoice, now: Date) => (i.issuedAt === null ? -Infinity : daysOverdue(i.issuedAt, i.dueDays, now))
const formatShort = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
