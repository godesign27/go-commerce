// Customers under My Biz (PRD R-6, R-66; D-21, D-37; F-17 / ux-flows §5; copy ux-copy §3.8, M-33).
// PM, 2026-12-14: "do all 3 items". Rules in customers.ts, storage in customerStore.ts. Wording not in ux-copy is
// [H — copy]. Merging duplicates is out of V1 (D-21).
import { useEffect, useState } from 'react'
import { AccessibilityInfo, Alert, Linking } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { MAX_ADDRESS, MAX_NAME, MAX_NOTES, SEARCH_FROM, cleanCustomer, customerProblems, duplicateText, findDuplicate,
  formatPhone, jobsFor, searchCustomers, unclaimedFor, type Customer, type CustomerInput, type CustomerProblems } from './customers'
import { addCustomer, deleteCustomer, editCustomer, hasIssued, linkJob, setArchived } from './customerStore'
import type { Invoice } from './invoices'
import { inFilter } from './invoice'
import type { LocalDraft } from './drafts'
import { money } from './money'
import { formatDate } from './profile'
import { Body, Choice, Field, Helper, ListGroup, ListRow, MoneyRow, Screen, SheetTitle, Tag, Title, returnSubmits } from './ui'

type Filter = 'Active' | 'Archived'

/** What a customer owes: the balance across their unpaid issued invoices, the same figure as Invoices → Unpaid (D-44). */
export function owedBy(jobIds: readonly number[], invoices: readonly Invoice[]): number {
  return invoices.filter((i) => jobIds.includes(i.draftId) && inFilter(i, 'Unpaid')).reduce((sum, i) => sum + i.balance, 0)
}

const contactLine = (c: Customer) => (c.phone ? formatPhone(c.phone) : c.email) || 'No phone or email'

/** My Biz → Customers: A to Z, Active or Archived, search from 10 customers, Add customer (ux-flows §5.1). */
export function CustomerList({ customers, drafts, invoices, links, notice, onOpen, onAdd, onBack }: {
  customers: Customer[]; drafts: LocalDraft[]; invoices: Invoice[]; links: Map<number, number>; notice: string
  onOpen: (customer: Customer) => void; onAdd: () => void; onBack: () => void
}) {
  const [filter, setFilter] = useState<Filter>('Active')
  const [query, setQuery] = useState('')
  const active = customers.filter((c) => c.archivedAt === null)
  const pool = filter === 'Active' ? active : customers.filter((c) => c.archivedAt !== null)
  const searching = active.length >= SEARCH_FROM
  const shown = searchCustomers(pool, searching ? query : '')

  function detail(c: Customer): string {
    const jobs = jobsFor(c, drafts, links, customers)
    const last = jobs[0] // drafts are newest first
    const owed = owedBy(jobs.map((j) => j.id), invoices)
    return [contactLine(c), last ? `Last job: ${last.issued?.title ?? last.title}` : 'No jobs yet', owed > 0 ? `Owes ${money(owed)}` : '']
      .filter(Boolean).join(' · ')
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to My Biz', onPress: onBack },
      { key: 'add', symbol: 'person.badge.plus', fallback: '+', label: 'Add customer', primary: true, onPress: onAdd },
    ]} />}>
      <Title>Customers</Title>
      {notice ? <Helper live>{notice}</Helper> : null}
      <Choice label="Show" options={['Active', 'Archived'] as const} value={filter} onChange={setFilter} />
      {searching ? <Field label="Search customers" value={query} onChangeText={setQuery} autoCorrect={false} hint="Name, phone or email" /> : null}
      {customers.length === 0 ? (
        <YStack gap="$2">
          <Body>No customers yet. They’re added when you quote a job, or you can add one here.</Body>
          <GoButton label="Add customer" variant="primary" size="md" icon={<ButtonIcon name="person.badge.plus" primary />} onPress={onAdd} />
        </YStack>
      ) : shown.length === 0 ? (
        <YStack gap="$2">
          <Helper live>{query ? 'No customers match.' : filter === 'Archived' ? 'No archived customers.' : 'No active customers.'}</Helper>
          {query ? <GoButton label="Clear search" variant="secondary" size="md" onPress={() => setQuery('')} /> : null}
        </YStack>
      ) : (
        <ListGroup>
          {shown.map((c, i) => (
            <ListRow key={c.id} icon="person" title={c.name} detail={detail(c)} last={i === shown.length - 1} onPress={() => onOpen(c)} />
          ))}
        </ListGroup>
      )}
      <Helper>{`${active.length} active customer${active.length === 1 ? '' : 's'}, A to Z.${searching ? '' : ' Search appears once you have 10.'}`}</Helper>
    </Screen>
  )
}

/** A customer's detail (ux-flows §5.2): contact, jobs, owed, and New estimate · Edit · Archive (· Delete). */
export function CustomerDetail({ customer, customers, drafts, invoices, links, notice, onBack, onEdit, onOpenJob, onNewEstimate, onChanged, onDeleted }: {
  customer: Customer
  /** Every saved customer, to tell when another one has the same name (Q-194). */
  customers: Customer[]
  drafts: LocalDraft[]; invoices: Invoice[]; links: Map<number, number>; notice: string
  onBack: () => void; onEdit: () => void; onOpenJob: (draft: LocalDraft) => void; onNewEstimate: () => void
  onChanged: (message: string) => void; onDeleted: (message: string) => void
}) {
  const jobs = jobsFor(customer, drafts, links, customers)
  const unclaimed = unclaimedFor(customer, drafts, links, customers)
  const [linking, setLinking] = useState<number | null>(null)
  const jobIds = jobs.map((j) => j.id)
  const owed = owedBy(jobIds, invoices)
  const archived = customer.archivedAt !== null
  const [canDelete, setCanDelete] = useState(false)
  // A job that might be theirs (same name as another customer, never linked, Q-194) also blocks Delete while it's issued.
  const guardIds = [...jobIds, ...unclaimed.map((j) => j.id)]
  useEffect(() => { void hasIssued(guardIds).then((issued) => setCanDelete(!issued), () => setCanDelete(false)) }, [customer.id, guardIds.join(',')])

  const documents = jobs.flatMap((j) => [
    ...(j.versions ?? []).map((v) => v.number),
    ...invoices.filter((i) => i.draftId === j.id && i.number).map((i) => i.number as string),
  ])

  function archive() {
    const go = () => void setArchived(customer, true).then(() => onChanged('Archived. Find them under Archived.'),
      () => Alert.alert('That didn’t save', 'Try again.'))
    Alert.alert(`Archive ${customer.name}?`,
      `${owed > 0 ? `${customer.name} still owes ${money(owed)}. The invoice stays open and stays under Invoices → Unpaid.\n\n` : ''}Archived customers leave your list and the pickers. Their jobs and documents stay as they are. You can restore them any time.`,
      [{ text: 'Cancel', style: 'cancel' }, { text: 'Archive', onPress: go }])
  }

  function remove() {
    Alert.alert(`Delete ${customer.name}?`, 'This can’t be undone. Their draft estimates will have no customer.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete customer', style: 'destructive', onPress: () => void deleteCustomer(customer, jobIds).then(
        () => onDeleted(`${customer.name} was deleted.`),
        (e) => Alert.alert('They weren’t deleted', e instanceof Error ? e.message : 'Try again.')) },
    ])
  }

  const open = (url: string) => void Linking.openURL(url).catch(() => Alert.alert('That couldn’t open', 'This phone has no app for it.'))

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'back', symbol: 'chevron.backward', fallback: '‹', label: 'Back to Customers', onPress: onBack },
      { key: 'edit', symbol: 'pencil', fallback: '✎', label: 'Edit', onPress: onEdit },
    ]} />}>
      <YStack gap="$1">
        <XStack gap="$2" alignItems="center" flexWrap="wrap">
          <Title>{customer.name}</Title>
          {archived ? <Tag label="Archived" /> : null}
        </XStack>
        {notice ? <Helper live>{notice}</Helper> : null}
      </YStack>
      <GoCard>
        <SheetTitle>Contact</SheetTitle>
        {customer.phone ? (
          <XStack gap="$2" flexWrap="wrap" alignItems="center">
            <Body>{formatPhone(customer.phone)}</Body>
            <GoButton label="Call" variant="secondary" size="md" icon={<ButtonIcon name="phone" />} onPress={() => open(`tel:${customer.phone}`)} />
            <GoButton label="Text" variant="secondary" size="md" icon={<ButtonIcon name="message" />} onPress={() => open(`sms:${customer.phone}`)} />
          </XStack>
        ) : null}
        {customer.email ? (
          <XStack gap="$2" flexWrap="wrap" alignItems="center">
            <Body>{customer.email}</Body>
            <GoButton label="Email" variant="secondary" size="md" icon={<ButtonIcon name="envelope" />} onPress={() => open(`mailto:${customer.email}`)} />
          </XStack>
        ) : null}
        {!customer.phone && !customer.email ? <Helper>No phone or email</Helper> : null}
        {customer.address ? <Body>{customer.address}</Body> : null}
        {customer.notes ? <Helper>{customer.notes}</Helper> : null}
        {customer.phone || customer.email ? <Helper>Tapping the phone or email opens your own phone, messages or mail app.</Helper> : null}
      </GoCard>
      <GoCard>
        <MoneyRow label="Owed" value={money(owed)} note="Across unpaid invoices · the same as Invoices → Unpaid" />
      </GoCard>
      <YStack gap="$2">
        <SheetTitle>Jobs</SheetTitle>
        {jobs.length === 0 ? <Helper>No jobs yet</Helper> : (
          <ListGroup>
            {jobs.map((j, i) => (
              <ListRow key={j.id} icon="hammer" title={j.issued?.title ?? j.title} last={i === jobs.length - 1}
                detail={`${j.issued ? j.issued.number : 'Draft'} · ${money(j.issued?.total ?? j.total)}`} onPress={() => onOpenJob(j)} />
            ))}
          </ListGroup>
        )}
        {documents.length ? <Helper>{`Documents: ${documents.join(', ')}`}</Helper> : null}
      </YStack>
      {unclaimed.length ? (
        <YStack gap="$2">
          <SheetTitle>{`Which ${customer.name}?`}</SheetTitle>
          <Helper>{`You have more than one customer called ${customer.name}. ${unclaimed.length === 1 ? 'This job isn’t' : 'These jobs aren’t'} counted for any of them until you link ${unclaimed.length === 1 ? 'it' : 'each one'}.`}</Helper>
          <ListGroup>
            {unclaimed.map((j, i) => {
              const link = () => {
                if (linking !== null) return
                setLinking(j.id)
                void linkJob(j.id, customer.id).then(
                  () => onChanged(`${j.issued?.title ?? j.title} is linked to this ${customer.name}.`),
                  () => Alert.alert('That didn’t save', 'Try again.')).finally(() => setLinking(null))
              }
              // Link here is also the row's VoiceOver and Switch Control action: a control inside a pressable row
              // can't be reached on its own (§9, finding 1). Swipe up or down on the row, then double-tap.
              return (
                <ListRow key={j.id} icon="questionmark.circle" title={j.issued?.title ?? j.title} last={i === unclaimed.length - 1}
                  detail={`${j.issued ? j.issued.number : 'Draft'} · ${money(j.issued?.total ?? j.total)}`}
                  actions={[{ name: 'Link here', onAction: link }]}
                  trailing={<GoButton label="Link here" variant="secondary" size="md" disabled={linking !== null} onPress={link} />}
                  onPress={() => onOpenJob(j)} />
              )
            })}
          </ListGroup>
        </YStack>
      ) : null}
      {!archived ? <GoButton label="New estimate for this customer" variant="primary" size="md" icon={<ButtonIcon name="plus" primary />} onPress={onNewEstimate} /> : null}
      {archived
        ? <GoButton label="Restore" variant="secondary" size="md" onPress={() => void setArchived(customer, false).then(
            () => onChanged('Restored. They’re back in your list and pickers.'), () => Alert.alert('That didn’t save', 'Try again.'))} />
        : <GoButton label="Archive" variant="secondary" size="md" onPress={archive} />}
      {canDelete ? (
        <YStack gap="$1">
          <GoButton label="Delete customer" variant="ghost" size="md" onPress={remove} />
          <Helper>Only offered for a customer with no issued estimates or invoices.</Helper>
        </YStack>
      ) : null}
      <Helper>{`Saved on this phone. Added ${formatDate(new Date(customer.createdAt))}.`}</Helper>
    </Screen>
  )
}

/**
 * Add or edit a customer (ux-flows §5.3): name required; phone and email checked on save; M-33 on a possible
 * duplicate (Open the saved one · Save as a new customer · Cancel). Editing says issued documents keep their details.
 */
export function CustomerForm({ customer, customers, start, onSaved, onOpenSaved, onCancel }: {
  customer?: Customer; customers: Customer[]
  /** Prefill (a name typed on a draft). */
  start?: Partial<CustomerInput>
  onSaved: (saved: Customer, message: string) => void; onOpenSaved: (saved: Customer) => void; onCancel: () => void
}) {
  const [form, setForm] = useState<CustomerInput>({
    name: customer?.name ?? start?.name ?? '', phone: customer?.phone ? formatPhone(customer.phone) : start?.phone ?? '',
    email: customer?.email ?? start?.email ?? '', address: customer?.address ?? start?.address ?? '', notes: customer?.notes ?? start?.notes ?? '',
  })
  const [problems, setProblems] = useState<CustomerProblems>({})
  const [saving, setSaving] = useState(false)
  const title = customer ? 'Edit customer' : 'Add customer'
  useEffect(() => { AccessibilityInfo.announceForAccessibility(title) }, [])
  const set = (key: keyof CustomerInput) => (value: string) => { setForm((f) => ({ ...f, [key]: value })); setProblems((p) => ({ ...p, [key]: undefined })) }

  async function write() {
    setSaving(true)
    try {
      if (customer) onSaved(await editCustomer(customer, form), 'Saved. Anything already issued keeps the details it was issued with.')
      else { const saved = await addCustomer(form); onSaved(saved, `${saved.name} was added to your customers.`) }
    } catch (e) {
      setSaving(false)
      Alert.alert('The customer wasn’t saved', `${e instanceof Error ? e.message : 'Try again.'} Nothing changed.`)
    }
  }

  function save() {
    const found = customerProblems(form)
    setProblems(found)
    if (Object.keys(found).length || saving) {
      AccessibilityInfo.announceForAccessibility(found.name ?? found.phone ?? found.email ?? '')
      return
    }
    const dup = findDuplicate(cleanCustomer(form), customers, customer?.id)
    if (!dup) { void write(); return }
    AccessibilityInfo.announceForAccessibility(`Possible duplicate. ${dup.customer.name} may already be saved.`)
    Alert.alert(`${dup.customer.name} may already be saved`, duplicateText(dup), [
      { text: 'Open the saved one', onPress: () => onOpenSaved(dup.customer) },
      { text: customer ? 'Save anyway' : 'Save as a new customer', onPress: () => void write() },
      { text: 'Cancel', style: 'cancel' },
    ])
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onCancel },
      { key: 'save', symbol: 'checkmark', fallback: '✓', primary: true, loading: saving, label: customer ? 'Save changes' : 'Save customer', onPress: save },
    ]} />}>
      <Title>{title}</Title>
      <Field label="Name" {...returnSubmits(() => void save())} value={form.name} onChangeText={set('name')} maxLength={MAX_NAME} editable={!saving} error={problems.name} autoCapitalize="words" />
      <Field label="Phone (optional)" {...returnSubmits(() => void save())} value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" editable={!saving} error={problems.phone} />
      <Field label="Email (optional)" {...returnSubmits(() => void save())} value={form.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none"
        autoCorrect={false} editable={!saving} error={problems.email} />
      <Field label="Address (optional)" value={form.address} onChangeText={set('address')} maxLength={MAX_ADDRESS} editable={!saving} multiline />
      <Field label="Notes (optional)" value={form.notes} onChangeText={set('notes')} maxLength={MAX_NOTES} editable={!saving} multiline />
      {customer ? <Helper>Changes apply to drafts and new estimates and invoices. Anything already issued keeps the details it was issued with.</Helper>
        : <Helper>Saved on this phone.</Helper>}
    </Screen>
  )
}
