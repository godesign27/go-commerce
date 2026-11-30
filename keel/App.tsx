import { useState, type ReactNode } from 'react'
import { Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { TamaguiProvider, ThemeUpdate } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { config } from '@go-commerce/mobile-design-system/config'
import { DraftWorkspace } from './src/DraftWorkspace'
import { cents, money } from './src/money'
import { APP_NAME, advance, isOwed, sampleJobs, type Job } from './src/practice'

const tabs = ['Home', 'Jobs', 'New', 'Money', 'My Biz'] as const
type Tab = typeof tabs[number]
const filters = ['Open', 'Paid', 'Not won', 'All'] as const
type Filter = typeof filters[number]
const theme = {
  actionBackground: '#1F4FB8',
  actionPressed: '#183E91',
  actionColor: '#FFFFFF',
}

function Heading({ children }: { children: string }) {
  return <Text accessibilityRole="header" style={styles.heading}>{children}</Text>
}

function Body({ children }: { children: ReactNode }) {
  return <Text style={styles.body}>{children}</Text>
}

function Link({ label, onPress, selected }: { label: string; onPress: () => void; selected?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
      style={({ pressed }) => [styles.link, (pressed || selected) && styles.selected]}>
      <Text style={styles.linkLabel}>{label}</Text>
    </Pressable>
  )
}

function Field({ label, value, change, amount = false }: {
  label: string; value: string; change: (value: string) => void; amount?: boolean
}) {
  return (
    <View style={styles.field}>
      <Body>{label}</Body>
      <TextInput accessibilityLabel={label} value={value} onChangeText={change}
        keyboardType={amount ? 'decimal-pad' : 'default'} style={styles.input} />
    </View>
  )
}

function JobRow({ job, open }: { job: Job; open: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={open}
      style={({ pressed }) => [styles.row, pressed && styles.selected]}>
      <Text style={styles.rowTitle}>{job.title}</Text>
      <Body>{job.customer} · {job.stage} · {money(job.total)}</Body>
    </Pressable>
  )
}

function DraftEditor({ save }: { save: (title: string, customer: string, total: number) => void }) {
  const [title, setTitle] = useState('')
  const [customer, setCustomer] = useState('')
  const [amount, setAmount] = useState('')
  const total = cents(amount)
  return (
    <GoCard>
      <Heading>New estimate</Heading>
      <Field label="Job" value={title} change={setTitle} />
      <Field label="Customer" value={customer} change={setCustomer} />
      <Field label="Set rate" value={amount} change={setAmount} amount />
      <Body>{total === null ? "No rate set, so it isn't priced." : 'One line · quantity 1 · rate set by you'}</Body>
      <GoButton label="Save draft" disabled={!title.trim() || !customer.trim() || total === null}
        onPress={() => { if (total !== null) save(title.trim(), customer.trim(), total) }} />
    </GoCard>
  )
}

function JobDetail({ job, update }: { job: Job; update: (job: Job) => void }) {
  const [cost, setCost] = useState(job.cost === null ? '' : (job.cost / 100).toFixed(2))
  const [review, setReview] = useState(false)
  const costValue = cents(cost)

  function confirm(title: string, description: string, action: string) {
    Alert.alert(title, description, [
      { text: 'Cancel', style: 'cancel' },
      { text: action, onPress: () => { update(advance(job, job.stage)); setReview(false) } },
    ])
  }

  const invoiceDraft = job.stage === 'Invoice draft'
  const draft = job.stage === 'Draft' || invoiceDraft
  const document = invoiceDraft ? 'invoice' : 'estimate'
  return (
    <GoCard>
      <Heading>{job.title}</Heading>
      <Body>{job.customer} · {job.stage}</Body>
      <Body>{money(job.total)} · One line · rate set by you</Body>
      {draft && (
        review ? (
          <>
            <Heading>Document preview</Heading>
            <Body>Draft · {job.customer} · {money(job.total)}</Body>
            <Body>How this is calculated · quantity 1 × {money(job.total)}</Body>
            <GoButton label={`Issue ${document}`} onPress={() => confirm(
              `Issue ${document}?`,
              "Issuing makes it final. Issuing doesn't send it. This is a practice record.",
              `Issue ${document}`,
            )} />
            <Link label="Back to draft" onPress={() => setReview(false)} />
          </>
        ) : <GoButton label="Review" onPress={() => setReview(true)} />
      )}
      {(job.stage === 'Issued, not shared' || job.stage === 'Invoiced') && (
        <GoButton label={job.stage === 'Invoiced' ? 'Share invoice' : 'Share estimate'}
          onPress={() => confirm('Practice share', 'This sample stays in the app.', 'Simulate share')} />
      )}
      {job.stage === 'Shared' && (
        <GoButton label="Mark accepted" onPress={() => confirm(
          `Record that ${job.customer} accepted?`, 'This only changes your practice records.', 'Record acceptance',
        )} />
      )}
      {job.stage === 'Accepted' && (
        <GoButton label="Convert to invoice" onPress={() => update(advance(job, 'Accepted'))} />
      )}
      {job.stage === 'Invoice shared' && (
        <GoButton label="Record a payment" onPress={() => confirm(
          'Record a payment', `Record a manual payment of ${money(job.total)} against this invoice?`,
          `Record ${money(job.total)} payment`,
        )} />
      )}
      {job.stage === 'Paid' && (
        <>
          <Body>Payment · {money(job.total)} · Manual</Body>
          <Heading>What the job made</Heading>
          <Body>{job.cost === null ? "Not known yet. No costs recorded yet." :
            `${money(Math.abs(job.total - job.cost))} ${job.total < job.cost ? 'loss' : 'profit'} before your own time`}</Body>
          {job.cost !== null && <Body>How this is calculated · {money(job.total)} received minus {money(job.cost)} in costs.</Body>}
          <Field label="Cost amount" value={cost} change={setCost} amount />
          <GoButton label={job.cost === null ? 'Add a cost' : 'Update cost'} disabled={costValue === null}
            onPress={() => { if (costValue !== null) update({ ...job, cost: costValue }) }} />
        </>
      )}
    </GoCard>
  )
}

const help: Record<Tab, string> = {
  Home: 'Start an estimate, or open a recent job to see what needs your attention.',
  Jobs: 'Review the estimate, issue it, then share it. After the customer says yes, record acceptance and convert it to an invoice.',
  New: 'Enter the job, customer and your rate to start a draft.',
  Money: 'Open an invoice to record a payment. Add your costs to see what the job made.',
  'My Biz': 'Find customer records, your plan and help here.',
}

function PracticeApp({ onExit }: { onExit: () => void }) {
  const [tab, setTab] = useState<Tab>('Home')
  const [jobs, setJobs] = useState(sampleJobs)
  const [jobId, setJobId] = useState<number>()
  const [filter, setFilter] = useState<Filter>('Open')
  const [search, setSearch] = useState('')
  const [settings, setSettings] = useState<'Customers' | 'Plan'>()
  const { width, fontScale } = useWindowDimensions()
  const wide = width >= 760 && fontScale < 1.65
  const job = jobs.find((item) => item.id === jobId)
  const owed = jobs.filter(isOwed)
  const filtered = jobs.filter((item) =>
    (filter === 'All' || (filter === 'Paid' && item.stage === 'Paid') ||
      (filter === 'Open' && item.stage !== 'Paid')) &&
    `${item.title} ${item.customer}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  function navigate(destination: Tab) {
    setTab(destination)
    setJobId(undefined)
    setSettings(undefined)
  }

  function open(item: Job) {
    if (tab === 'Home' || tab === 'My Biz') navigate('Jobs')
    setJobId(item.id)
  }

  function save(title: string, customer: string, total: number) {
    const id = Math.max(...jobs.map((item) => item.id), 0) + 1
    setJobs([...jobs, { id, title, customer, total, stage: 'Draft', cost: null }])
    setFilter('Open')
    setSearch('')
    navigate('Jobs')
    setJobId(id)
  }

  const navigation = (
    <View style={styles.tabs}>
      {tabs.map((name) => (
        <Pressable key={name} onPress={() => navigate(name)} accessibilityRole="tab"
          accessibilityState={{ selected: name === tab }}
          accessibilityLabel={name === 'My Biz' ? 'My Biz: business profile and settings' : name}
          style={[styles.tab, name === tab && styles.tabSelected]}>
          <Text style={[styles.tabLabel, name === 'New' && styles.newLabel]}>{name === 'New' ? '+ New' : name}</Text>
        </Pressable>
      ))}
    </View>
  )

  const detail = job && <JobDetail key={job.id} job={job}
    update={(next) => setJobs((current) => current.map((item) => item.id === next.id ? next : item))} />
  const showingList = tab === 'Jobs' || tab === 'Money'
  return (
    <SafeAreaView style={styles.screen}>
      {wide && navigation}
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={[styles.content, wide && showingList && styles.wide]}>
          <View style={styles.header}>
            <Text accessibilityRole="header" accessibilityLabel={tab === 'Home' ? `${APP_NAME}, Home` : undefined}
              style={[styles.title, tab === 'Home' && styles.linkLabel]}>{tab === 'Home' ? APP_NAME : tab}</Text>
            <Pressable style={styles.link} accessibilityRole="button" accessibilityLabel={`Help with ${tab}`}
              onPress={() => Alert.alert(`${tab} help`, help[tab])}>
              <Text style={styles.linkLabel}>?</Text>
            </Pressable>
          </View>
          <Body>Practice · sample records</Body>
          <Link label="Back to saved drafts" onPress={onExit} />
          {tab === 'Home' && (
            <>
              <GoCard>
                <Heading>Needs action</Heading>
                <Body>{owed.length ? `${owed.length} ${owed.length === 1 ? 'invoice' : 'invoices'} waiting for payment` : 'Nothing owed'}</Body>
                <GoButton label="New estimate" onPress={() => navigate('New')} />
                <Link label={`See how ${APP_NAME} works`} onPress={() => Alert.alert('How it works',
                  'Describe the job. Check the draft. Issue and share. Record the yes. Invoice and get paid. Add costs to see what you made.')} />
              </GoCard>
              <Heading>Recent jobs</Heading>
              {jobs.slice(-3).reverse().map((item) => <JobRow key={item.id} job={item} open={() => open(item)} />)}
            </>
          )}
          {tab === 'New' && <DraftEditor save={save} />}
          {showingList && (
            <View style={[styles.columns, wide && styles.columnsWide]}>
              {(!job || wide) && (
                <View style={styles.column}>
                  {tab === 'Jobs' ? (
                    <>
                      <View style={styles.filters}>
                        {filters.map((option) => <Link key={option} label={option} selected={filter === option}
                          onPress={() => { setFilter(option); setJobId(undefined) }} />)}
                      </View>
                      {jobs.length >= 10 && <Field label="Search jobs" value={search} change={setSearch} />}
                      {filtered.length === 0 && <Body>{search ? 'No jobs match' : filter === 'Open' ? 'No open jobs' : 'No jobs in this view'}</Body>}
                      {search.length > 0 && <Link label="Clear search" onPress={() => setSearch('')} />}
                      {filtered.map((item) => <JobRow key={item.id} job={item} open={() => open(item)} />)}
                    </>
                  ) : (
                    <>
                      <Heading>Owed</Heading>
                      <Body>{owed.length ? money(owed.reduce((total, item) => total + item.total, 0)) : 'Nothing owed'}</Body>
                      {owed.map((item) => <JobRow key={item.id} job={item} open={() => open(item)} />)}
                    </>
                  )}
                </View>
              )}
              {job && (
                <View style={styles.column}>
                  {!wide && <Link label={tab === 'Jobs' ? 'Back to Jobs' : 'Back to Owed'} onPress={() => setJobId(undefined)} />}
                  {detail}
                </View>
              )}
            </View>
          )}
          {tab === 'My Biz' && (
            <GoCard>
              {settings === 'Customers' && (
                <>
                  <Heading>Customers</Heading>
                  {[...new Set(jobs.map((item) => item.customer))].map((customer) => <Body key={customer}>{customer}</Body>)}
                </>
              )}
              {settings === 'Plan' && (
                <>
                  <Heading>Plan</Heading>
                  <Body>Free · 10 AI drafts left in this sample account.</Body>
                </>
              )}
              {settings ? <Link label="Back to My Biz" onPress={() => setSettings(undefined)} /> : (
                <>
                  <Link label="Customers" onPress={() => setSettings('Customers')} />
                  <Link label="Plan" onPress={() => setSettings('Plan')} />
                  <Link label="Help" onPress={() => Alert.alert('Help', help.Jobs)} />
                  <Body>About {APP_NAME} · 0.1.0</Body>
                </>
              )}
            </GoCard>
          )}
        </View>
      </ScrollView>
      {!wide && navigation}
    </SafeAreaView>
  )
}

export default function App() {
  const [practice, setPractice] = useState(false)
  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config} defaultTheme="light">
        <ThemeUpdate {...theme}>
          <StatusBar barStyle="dark-content" />
          {practice ? <PracticeApp onExit={() => setPractice(false)} /> : (
            <SafeAreaView style={styles.screen}>
              <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled">
                <View style={[styles.content, styles.scroll]}>
                  <Text accessibilityRole="header" style={styles.wordmark}>{APP_NAME}</Text>
                </View>
                <DraftWorkspace onPractice={() => setPractice(true)} />
              </ScrollView>
            </SafeAreaView>
          )}
        </ThemeUpdate>
      </TamaguiProvider>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FCFDFD' },
  scroll: { paddingHorizontal: 16, paddingVertical: 20 },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', gap: 16 },
  wide: { maxWidth: 1056 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '700', color: '#232925', flexShrink: 1 },
  heading: { fontSize: 22, fontWeight: '700', color: '#232925' },
  body: { fontSize: 16, color: '#232925' },
  wordmark: { fontSize: 20, lineHeight: 28, fontWeight: '700', color: '#1F4FB8' },
  // Rows, filters and tabs follow the Listly app: separator rows, dark-filled selection, accent tab bar.
  row: { minHeight: 52, paddingVertical: 12, gap: 4, borderBottomWidth: 1, borderBottomColor: '#F0F6F4' },
  rowTitle: { fontSize: 17, fontWeight: '600', color: '#232925' },
  link: { minHeight: 44, minWidth: 44, paddingHorizontal: 10, paddingVertical: 8, justifyContent: 'center', borderRadius: 8 },
  linkLabel: { color: '#1F4FB8', fontWeight: '700' },
  selected: { backgroundColor: '#F0F6F4' },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', borderTopColor: '#627C72', borderTopWidth: 1, backgroundColor: '#FCFDFD' },
  tab: { flexGrow: 1, flexBasis: '18%', minHeight: 52, minWidth: 44, alignItems: 'center', justifyContent: 'center', padding: 4, borderTopWidth: 3, borderTopColor: 'transparent' },
  tabSelected: { borderTopColor: '#1F4FB8' },
  tabLabel: { color: '#232925', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  newLabel: { color: '#1F4FB8' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  columns: { gap: 16 },
  columnsWide: { flexDirection: 'row', alignItems: 'flex-start' },
  column: { flex: 1, minWidth: 0, gap: 12 },
  field: { gap: 6 },
  input: { minHeight: 48, borderWidth: 1, borderRadius: 8, padding: 10, fontSize: 16, color: '#232925', borderColor: '#627C72', backgroundColor: '#FCFDFD' },
})
