import { useEffect, useState } from 'react'
import { Alert, StatusBar, useColorScheme, useWindowDimensions } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { TamaguiProvider, XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { createGoConfig } from '@go-commerce/mobile-design-system/config'
import { AskAI, AskAIButton } from './src/AskAI'
import { TabBar, type Tab } from './src/TabBar'
import type { AskAction, AskRecord } from './src/askAgent'
import { CaptureFlow } from './src/CaptureFlow'
import { BusinessProfileScreen } from './src/BusinessProfileScreen'
import { DraftWorkspace } from './src/DraftWorkspace'
import { EstimateDocument } from './src/EstimateDocument'
import { chooseShareMethod, shareEstimate } from './src/sharePdf'
import { newLineKey, totals } from './src/estimate'
import { cents, money } from './src/money'
import { EmptyState } from './src/EmptyState'
import { HowItWorks } from './src/HowItWorks'
import { Badge, ButtonIcon } from './src/icons'
import { ActionStack, type StackAction } from './src/ActionStack'
import { APP_NAME, advance, invoiceState, isOwed, practiceJob, sampleJobs, type Job } from './src/practice'
import { addDays, estimateNumber, formatDate, sampleProfile, type BusinessProfile } from './src/profile'
import {
  Body, Choice, Field, Greeting, Helper, KeelMark, ListGroup, ListRow, Overline, Screen, SheetTitle, Tag, Title,
} from './src/ui'

// Keel's accent is plum (goThemes.keel, D-23). Loaded once, here.
const config = createGoConfig('keel')

const filters = ['Open', 'Paid', 'Not won', 'All'] as const
type Filter = typeof filters[number]
const invoiceFilters = ['Unpaid', 'Paid', 'All'] as const
type InvoiceFilter = typeof invoiceFilters[number]

function InvoiceRow({ job, open, last }: { job: Job; open: () => void; last?: boolean }) {
  const state = invoiceState(job) ?? 'Draft'
  return (
    <ListRow icon="doc.text" title={job.title} detail={job.customer} last={last} onPress={open}
      extra={<Tag label={state} flag={state === 'Unpaid'} />}
      accessibilityLabel={`${job.title}, ${job.customer}, ${state}, ${money(job.total)}`}
      trailing={<Body strong>{money(job.total)}</Body>} />
  )
}

function JobRow({ job, open, last }: { job: Job; open: () => void; last?: boolean }) {
  return (
    <ListRow icon={job.stage === 'Paid' ? 'checkmark.circle' : 'hammer'} title={job.title} detail={`${job.customer} · ${job.stage}`} last={last} onPress={open}
      accessibilityLabel={`${job.title}, ${job.customer}, ${job.stage}, ${money(job.total)}`}
      trailing={<Body strong>{money(job.total)}</Body>} />
  )
}

function Jobs({ jobs, open }: { jobs: Job[]; open: (job: Job) => void }) {
  return (
    <ListGroup>
      {jobs.map((item, index) => <JobRow key={item.id} job={item} open={() => open(item)} last={index === jobs.length - 1} />)}
    </ListGroup>
  )
}

function DraftEditor({ save }: { save: (title: string, customer: string, lines: Job['lines']) => void }) {
  const [title, setTitle] = useState('')
  const [customer, setCustomer] = useState('')
  const [amount, setAmount] = useState('')
  const total = cents(amount)
  return (
    <GoCard>
      <SheetTitle>New estimate</SheetTitle>
      <Field label="Job" value={title} onChangeText={setTitle} />
      <Field label="Customer" value={customer} onChangeText={setCustomer} />
      <Field label="Set rate" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
      <Helper>{total === null ? "No rate set, so it isn't priced." : 'One line · quantity 1 · rate set by you'}</Helper>
      <GoButton label="Save draft" size="md" icon={<ButtonIcon name="square.and.arrow.down" primary />} disabled={!title.trim() || !customer.trim() || total === null}
        onPress={() => { if (total !== null) save(title.trim(), customer.trim(),
          [{ key: newLineKey(), description: title.trim(), quantity: 1000, unit: 'each', rate: total, taxable: false }]) }} />
    </GoCard>
  )
}

function JobDetail({ job, profile, update, review, setReview }: {
  job: Job; profile: BusinessProfile; update: (job: Job) => void
  /** Held by PracticeApp, so the way back from the review sits in the action bar (PM, 2026-12-11). */
  review: boolean; setReview: (review: boolean) => void
}) {
  const [cost, setCost] = useState(job.cost === null ? '' : (job.cost / 100).toFixed(2))
  const [sharing, setSharing] = useState(false)
  const costValue = cents(cost)

  function confirm(title: string, description: string, action: string) {
    Alert.alert(title, description, [
      { text: 'Cancel', style: 'cancel' },
      { text: action, onPress: () => { update(advance(job, job.stage)); setReview(false) } },
    ])
  }

  const estimateStage = job.stage === 'Draft' || job.stage === 'Issued, not shared' || job.stage === 'Shared'
  const issued = job.stage !== 'Draft'
  const lineCount = `${job.lines.length} ${job.lines.length === 1 ? 'line' : 'lines'}`
  // The practice record's estimate, as the customer sees it (R-18). Issue date is today in practice.
  const estimate = (
    <EstimateDocument profile={profile} number={issued ? estimateNumber(job.id) : null} date={new Date()}
      customer={job.customer} title={job.title} lines={job.lines} tax={job.tax} sums={totals(job.lines, job.tax)} draft={!issued} />
  )

  // R-19: the share sheet can't tell Keel whether it was sent, so the operator says so afterwards.
  async function share() {
    const method = await chooseShareMethod(false)
    if (!method) return
    setSharing(true)
    try {
      const outcome = await shareEstimate({ profile, number: estimateNumber(job.id), date: new Date(), customer: job.customer,
        title: job.title, lines: job.lines, tax: job.tax, draft: false }, method)
      const markShared = () => { update(advance(job, 'Issued, not shared')); setReview(false) }
      // Text and email say when the message was sent, so that records "shared" (never "delivered").
      if (outcome === 'sent') markShared()
      if (outcome === 'saved') Alert.alert('Saved in Mail, not sent', 'Send it from Mail, then share again here to mark it as shared.')
      if (outcome === 'unknown') {
        Alert.alert(`Did you send it to ${job.customer}?`, 'Keel can’t see what happens in that app. This only changes your practice records.', [
          { text: 'Not yet', style: 'cancel' },
          { text: 'Yes, mark as shared', onPress: markShared },
        ])
      }
    } catch (error) {
      Alert.alert('The PDF couldn’t be made', error instanceof Error ? error.message : 'Try again.')
    } finally {
      setSharing(false)
    }
  }

  const invoiceDraft = job.stage === 'Invoice draft'
  const draft = job.stage === 'Draft' || invoiceDraft
  const document = invoiceDraft ? 'invoice' : 'estimate'
  // Each stage has exactly one primary action (DESIGN.md principle 2).
  return (
    <GoCard>
      <SheetTitle>{job.title}</SheetTitle>
      <Helper>{job.customer} · {job.stage}</Helper>
      <Body>{money(job.total)} · {lineCount}</Body>
      {estimateStage && issued && (
        <Helper>{`Estimate ${estimateNumber(job.id)} · valid until ${formatDate(addDays(new Date(), profile.expiryDays))}`}</Helper>
      )}
      {draft && (
        review ? (
          <>
            {invoiceDraft ? (
              <>
                <SheetTitle>Document preview</SheetTitle>
                <Body>Draft · {job.customer} · {money(job.total)}</Body>
              </>
            ) : estimate}
            <GoButton label={`Issue ${document}`} size="md" icon={<ButtonIcon name="checkmark.seal.fill" primary />} onPress={() => confirm(
              `Issue ${document}?`,
              "Issuing makes it final. Issuing doesn't send it. This is a practice record.",
              `Issue ${document}`,
            )} />
          </>
        ) : <GoButton label="Review" size="md" icon={<ButtonIcon name="eye" primary />} onPress={() => setReview(true)} />
      )}
      {job.stage === 'Issued, not shared' && (
        review ? (
          <>
            {estimate}
            <Helper>This is the page your customer gets. Share sends it as a PDF by text message or email, or to another app. You choose who gets it.</Helper>
            <GoButton label="Share estimate PDF" size="md" icon={<ButtonIcon name="square.and.arrow.up" primary />} loading={sharing} onPress={() => void share()} />
          </>
        ) : <GoButton label="Preview and share" size="md" icon={<ButtonIcon name="eye" primary />} onPress={() => setReview(true)} />
      )}
      {job.stage === 'Shared' && (
        review ? (
          <>
            {estimate}
            <GoButton label="Hide the estimate" variant="ghost" size="md" icon={<ButtonIcon name="eye.slash" />} onPress={() => setReview(false)} />
          </>
        ) : <GoButton label="See the estimate" variant="ghost" size="md" icon={<ButtonIcon name="doc.text" />} onPress={() => setReview(true)} />
      )}
      {job.stage === 'Invoiced' && (
        <GoButton label="Share invoice" size="md" icon={<ButtonIcon name="square.and.arrow.up" primary />}
          onPress={() => confirm('Practice share', 'This sample stays in the app.', 'Simulate share')} />
      )}
      {job.stage === 'Shared' && (
        <GoButton label="Mark accepted" size="md" icon={<ButtonIcon name="hand.thumbsup.fill" primary />} onPress={() => confirm(
          `Record that ${job.customer} accepted?`, 'This only changes your practice records.', 'Record acceptance',
        )} />
      )}
      {job.stage === 'Accepted' && (
        <GoButton label="Convert to invoice" size="md" icon={<ButtonIcon name="arrow.right.circle.fill" primary />} onPress={() => update(advance(job, 'Accepted'))} />
      )}
      {job.stage === 'Invoice shared' && (
        <GoButton label="Record a payment" size="md" icon={<ButtonIcon name="dollarsign.circle.fill" primary />} onPress={() => confirm(
          'Record a payment', `Record a manual payment of ${money(job.total)} against this invoice?`,
          `Record ${money(job.total)} payment`,
        )} />
      )}
      {job.stage === 'Paid' && (
        <>
          <Body>Payment · {money(job.total)} · Manual</Body>
          <XStack gap="$3" alignItems="center"><Badge name="chart.bar.fill" /><SheetTitle>What the job made</SheetTitle></XStack>
          <Body>{job.cost === null ? "Not known yet. No costs recorded yet." :
            `${money(Math.abs(job.total - job.cost))} ${job.total < job.cost ? 'loss' : 'profit'} before your own time`}</Body>
          {job.cost !== null && <Helper>How this is calculated · {money(job.total)} received minus {money(job.cost)} in costs.</Helper>}
          <Field label="Cost amount" value={cost} onChangeText={setCost} keyboardType="decimal-pad" />
          <GoButton label={job.cost === null ? 'Add a cost' : 'Update cost'} size="md" icon={<ButtonIcon name="plus.circle.fill" primary />} disabled={costValue === null}
            onPress={() => { if (costValue !== null) update({ ...job, cost: costValue }) }} />
        </>
      )}
    </GoCard>
  )
}

function PracticeApp({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<Tab>('Home')
  const [jobs, setJobs] = useState(sampleJobs)
  const [jobId, setJobId] = useState<number>()
  const [filter, setFilter] = useState<Filter>('Open')
  const [search, setSearch] = useState('')
  const [settings, setSettings] = useState<'Customers' | 'Plan' | 'Help'>()
  const [howOpen, setHowOpen] = useState(false)
  const [byHand, setByHand] = useState(false)
  const [asking, setAsking] = useState(false)
  const [invoiceFilter, setInvoiceFilter] = useState<InvoiceFilter>('Unpaid')
  const [profile, setProfile] = useState<BusinessProfile>(sampleProfile)
  const [profileOpen, setProfileOpen] = useState(false)
  const [review, setReview] = useState(false)
  useEffect(() => setReview(false), [jobId])
  const { width, fontScale } = useWindowDimensions()
  const wide = width >= 760 && fontScale < 1.65
  const job = jobs.find((item) => item.id === jobId)
  const owed = jobs.filter(isOwed)
  const invoices = jobs.filter((item) => invoiceState(item) !== null &&
    (invoiceFilter === 'All' || invoiceState(item) === invoiceFilter))
  const filtered = jobs.filter((item) =>
    (filter === 'All' || (filter === 'Paid' && item.stage === 'Paid') ||
      (filter === 'Open' && item.stage !== 'Paid')) &&
    `${item.title} ${item.customer}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  function navigate(destination: Tab) {
    setTab(destination)
    setByHand(false)
    setJobId(undefined)
    setSettings(undefined)
  }

  function open(item: Job) {
    if (tab === 'Home' || tab === 'My Biz') navigate('Jobs')
    setJobId(item.id)
  }

  function save(title: string, customer: string, lines: Job['lines'], tax: Job['tax'] = { kind: 'none' }) {
    const id = Math.max(...jobs.map((item) => item.id), 0) + 1
    setJobs([...jobs, practiceJob({ id, title, customer, stage: 'Draft', cost: null, lines, tax })])
    setFilter('Open')
    setSearch('')
    navigate('Jobs')
    setJobId(id)
  }

  const navigation = <TabBar tab={tab} navigate={navigate} />

  const detail = job && <JobDetail key={job.id} job={job} profile={profile} review={review} setReview={setReview}
    update={(next) => setJobs((current) => current.map((item) => item.id === next.id ? next : item))} />
  const showingList = tab === 'Jobs' || tab === 'Invoices'

  // Every way back is the top of the action bar, one level at a time (PM, 2026-12-11) [H — design review].
  // At a tab's top level that's leaving the sample records.
  const back: StackAction = job && review && job.stage !== 'Shared'
    ? { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: job.stage === 'Draft' ? 'Back to draft' : 'Back to job', onPress: () => setReview(false) }
    : job && showingList && !wide
      ? { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: tab === 'Jobs' ? 'Back to Jobs' : 'Back to Invoices', onPress: () => setJobId(undefined) }
      : tab === 'My Biz' && settings
        ? { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to My Biz', onPress: () => setSettings(undefined) }
        : { key: 'leave', symbol: 'rectangle.portrait.and.arrow.right', fallback: '⇥', label: 'Leave sample records', onPress: onExit }

  if (profileOpen) {
    return <BusinessProfileScreen practice initial={profile} onClose={() => setProfileOpen(false)}
      onSave={(next) => { setProfile(next); setProfileOpen(false) }} />
  }

  // Ask AI takes over the screen (DD-49). It reads only these practice records.
  if (asking) {
    const records: AskRecord[] = jobs.map((item) => ({ ...item, invoice: invoiceState(item) }))
    return (
      <AskAI practice records={records} onClose={() => setAsking(false)} onAction={(action: AskAction) => {
        setAsking(false)
        if (action.kind === 'newEstimate') navigate('New')
        else if (action.kind === 'showJobs') { navigate('Jobs'); setFilter('Open') }
        else if (action.kind === 'showInvoices') { navigate('Invoices'); setInvoiceFilter(action.filter) }
        else { navigate('Jobs'); setFilter('All'); setJobId(action.id) }
      }} />
    )
  }
  // New is talk first: the capture screen takes the whole screen, like a task (DESIGN.md principle 1 trade-off).
  if (tab === 'New' && !byHand) {
    return (
      <CaptureFlow practice onCancel={() => navigate('Home')} onByHand={() => setByHand(true)}
        onDraft={(result) => save(result.title || 'New job', result.customer || 'Customer to add', result.lines, result.tax)} />
    )
  }
  return (
    <YStack flex={1} backgroundColor="$groupedBackground">
      {wide && navigation}
      <YStack flex={1}>
        <Screen actions={<ActionStack actions={[back]} />}>
          <XStack justifyContent="space-between" alignItems="center" gap="$2">
            {tab === 'Home' ? <KeelMark size="md" /> : <Title>{tab}</Title>}
            <AskAIButton onPress={() => setAsking(true)} />
          </XStack>
          {/* Marks the data as fake on every tab; leaving is in the action bar (PM, 2026-12-11) [H — copy pending design review, Q-104]. */}
          <XStack><Tag label="Sample records" /></XStack>
          {tab === 'Home' && (
            <>
              <Greeting>{`Welcome to ${APP_NAME}`}</Greeting>
              <GoCard>
                <XStack gap="$3" alignItems="center">
                  <Badge name={owed.length ? 'bell.badge.fill' : 'checkmark.circle.fill'} />
                  <SheetTitle>Needs action</SheetTitle>
                </XStack>
                <Body>{owed.length ? `${owed.length} ${owed.length === 1 ? 'invoice' : 'invoices'} waiting for payment` : 'Nothing owed'}</Body>
                <GoButton label="New estimate" size="md" icon={<ButtonIcon name="sparkles" primary />} onPress={() => navigate('New')} />
                <GoButton label={howOpen ? `Hide how ${APP_NAME} works` : `See how ${APP_NAME} works`} variant="ghost" size="md"
                  icon={<ButtonIcon name={howOpen ? 'chevron.up' : 'list.number'} />} onPress={() => setHowOpen(!howOpen)} />
              </GoCard>
              {howOpen && <HowItWorks practice title={`How ${APP_NAME} works`} />}
              <Overline>Recent jobs</Overline>
              <Jobs jobs={jobs.slice(-3).reverse()} open={open} />
            </>
          )}
          {tab === 'New' && <DraftEditor save={save} />}
          {showingList && (
            <XStack gap="$4" flexDirection={wide ? 'row' : 'column'} alignItems="flex-start">
              {(!job || wide) && (
                <YStack flex={1} minWidth={0} gap="$3" width="100%">
                  {tab === 'Jobs' ? (
                    <>
                      <Choice label="Show" options={filters} value={filter}
                        onChange={(option) => { setFilter(option); setJobId(undefined) }} />
                      {jobs.length >= 10 && <Field label="Search jobs" value={search} onChangeText={setSearch} />}
                      {filtered.length === 0 && (search
                        ? <EmptyState kind="job" title="No jobs match" detail="Check the spelling, or clear the search to see every job." />
                        : filter === 'Open'
                          ? <EmptyState kind="job" title="No open jobs" detail="Paid jobs are under Paid. Tap New to start a job." />
                          : <EmptyState kind="job" title="No jobs in this view" detail="Pick another choice under Show to see other jobs." />)}
                      {search.length > 0 && <GoButton label="Clear search" variant="ghost" size="md" icon={<ButtonIcon name="xmark.circle" />} onPress={() => setSearch('')} />}
                      {filtered.length > 0 && <Jobs jobs={filtered} open={open} />}
                    </>
                  ) : (
                    <>
                      <Overline>Unpaid</Overline>
                      <SheetTitle>{owed.length ? `${money(owed.reduce((total, item) => total + item.total, 0))} owed` : 'Nothing owed'}</SheetTitle>
                      <Choice label="Show" options={invoiceFilters} value={invoiceFilter}
                        onChange={(option) => { setInvoiceFilter(option); setJobId(undefined) }} />
                      {invoices.length === 0 ? (
                        invoiceFilter === 'Unpaid'
                          ? <EmptyState kind="invoice" title="No unpaid invoices" detail="Invoices waiting for payment show here until they’re paid." />
                          : invoiceFilter === 'Paid'
                            ? <EmptyState kind="invoice" title="No paid invoices yet" detail="Invoices show here once they’re paid." />
                            : <EmptyState kind="invoice" title="No invoices yet" detail="When a customer accepts an estimate, tap Convert to invoice." />
                      ) : (
                        <ListGroup>
                          {invoices.map((item, index) => (
                            <InvoiceRow key={item.id} job={item} open={() => open(item)} last={index === invoices.length - 1} />
                          ))}
                        </ListGroup>
                      )}
                    </>
                  )}
                </YStack>
              )}
              {job && (
                <YStack flex={1} minWidth={0} gap="$3" width="100%">
                  {detail}
                </YStack>
              )}
            </XStack>
          )}
          {tab === 'My Biz' && (
            settings ? (
              settings === 'Help' ? (
                <YStack gap="$3">
                  <HowItWorks practice title={`How ${APP_NAME} works`} />
                </YStack>
              ) : (
                <GoCard>
                  <SheetTitle>{settings}</SheetTitle>
                  {settings === 'Customers'
                    ? [...new Set(jobs.map((item) => item.customer))].map((customer) => <Body key={customer}>{customer}</Body>)
                    : <Body>Practice: no limits here. Nothing you do here uses your free AI drafts.</Body>}
                </GoCard>
              )
            ) : (
              <>
                <ListGroup>
                  <ListRow icon="building.2" title="Business profile" detail={profile.name} onPress={() => setProfileOpen(true)} />
                  <ListRow icon="person.2" title="Customers" onPress={() => setSettings('Customers')} />
                  <ListRow icon="creditcard" title="Plan" onPress={() => setSettings('Plan')} />
                  <ListRow icon="sparkles" title="Ask AI" detail="How to do something, or about your jobs" onPress={() => setAsking(true)} />
                  {/* Decision row 27: My Biz → Help opens the written steps, with no AI and no connection needed. */}
                  <ListRow icon="questionmark.circle" title="Help" detail={`How ${APP_NAME} works, step by step`} onPress={() => setSettings('Help')} last />
                </ListGroup>
                <Helper>About {APP_NAME} · 0.1.0</Helper>
              </>
            )
          )}
        </Screen>
      </YStack>
      {!wide && navigation}
    </YStack>
  )
}

export default function App() {
  const [practice, setPractice] = useState(false)
  // Keel ships light-only for now (Q-20, app.config userInterfaceStyle), so this resolves to light.
  // The dark theme is ready in goThemes.keel for when that decision changes.
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light'
  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config} defaultTheme={scheme}>
        <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
        {practice ? <PracticeApp onExit={() => setPractice(false)} /> : <DraftWorkspace onPractice={() => setPractice(true)} />}
      </TamaguiProvider>
    </SafeAreaProvider>
  )
}
