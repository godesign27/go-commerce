import { useEffect, useRef, useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { GoButton, GoCard, themes } from '@go-commerce/mobile-design-system'
import { DraftConflict, listDrafts, saveDraft, type LocalDraft } from './drafts'
import { cents, money } from './money'

const colors = themes.light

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

  return (
    <View style={styles.workspace}>
      {editing ? (
        <LocalDraftEditor
          existing={editing === 'new' ? undefined : editing}
          onCancel={() => setEditing(undefined)}
          onConflict={reload}
          onSaved={(draft) => {
            setDrafts((rows) => [draft, ...(rows ?? []).filter((row) => row.id !== draft.id)])
            setEditing(undefined)
            setNotice('Draft saved on this device.')
          }}
        />
      ) : (
        <GoCard>
          <Text accessibilityRole="header" style={styles.heading}>Estimate drafts</Text>
          <Text style={styles.body}>Drafts are saved on this device.</Text>
          {notice ? <Text accessibilityLiveRegion="polite" style={styles.body}>{notice}</Text> : null}
          {loadFailed ? (
            <>
              <Text accessibilityRole="alert" style={styles.body}>Drafts couldn’t be opened.</Text>
              <GoButton label="Try again" onPress={reload} />
            </>
          ) : drafts ? (
            <>
              {drafts.length === 0 && <Text style={styles.body}>No saved drafts yet.</Text>}
              {drafts.map((draft) => (
                <Pressable key={draft.id} accessibilityRole="button"
                  onPress={() => { setNotice(''); setEditing(draft) }}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
                  <Text style={styles.rowTitle}>{draft.title}</Text>
                  <Text style={styles.body}>{draft.customer} · {money(draft.total)}</Text>
                </Pressable>
              ))}
              <GoButton label="New estimate" onPress={() => { setNotice(''); setEditing('new') }} />
            </>
          ) : <Text accessibilityLiveRegion="polite" style={styles.body}>Loading drafts…</Text>}
          <GoButton label="Try with sample records" onPress={onPractice} />
        </GoCard>
      )}
    </View>
  )
}

function LocalDraftEditor({ existing, onSaved, onCancel, onConflict }: {
  existing?: LocalDraft
  onSaved: (draft: LocalDraft) => void
  onCancel: () => void
  onConflict: () => void
}) {
  const [title, setTitle] = useState(existing?.title ?? '')
  const [customer, setCustomer] = useState(existing?.customer ?? '')
  const [amount, setAmount] = useState(existing ? (existing.total / 100).toFixed(2) : '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [conflict, setConflict] = useState(false)
  const inFlight = useRef(false)
  const total = cents(amount)

  async function save() {
    if (inFlight.current || total === null || !title.trim() || !customer.trim()) return
    inFlight.current = true
    setSaving(true)
    setError('')
    try {
      onSaved(await saveDraft({ title, customer, total }, existing))
    } catch (failure) {
      const stale = failure instanceof DraftConflict
      setConflict(stale)
      setError(stale ? 'This draft changed. Reload drafts to open the latest version.' :
        'The draft couldn’t be saved. Your entries are still here. Try again.')
    } finally {
      inFlight.current = false
      setSaving(false)
    }
  }

  return (
    <GoCard>
      <Text accessibilityRole="header" style={styles.heading}>{existing ? 'Edit estimate draft' : 'New estimate'}</Text>
      <DraftField label="Job" value={title} change={setTitle} locked={saving} />
      <DraftField label="Customer" value={customer} change={setCustomer} locked={saving} />
      <DraftField label="Rate" value={amount} change={setAmount} locked={saving} amount />
      <Text style={styles.body}>{amount && total === null ? 'Enter an amount with up to two decimal places.' :
        'One line · quantity 1 · rate set by you'}</Text>
      {error ? <Text accessibilityRole="alert" style={styles.body}>{error}</Text> : null}
      {conflict ? <GoButton label="Reload drafts" onPress={onConflict} /> : (
        <GoButton label={saving ? 'Saving…' : 'Save draft'} onPress={() => void save()}
          disabled={saving || !title.trim() || !customer.trim() || total === null} />
      )}
      <GoButton label="Cancel" disabled={saving} onPress={onCancel} />
    </GoCard>
  )
}

function DraftField({ label, value, change, locked, amount = false }: {
  label: string; value: string; change: (value: string) => void; locked: boolean; amount?: boolean
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.body}>{label}</Text>
      <TextInput accessibilityLabel={label} editable={!locked} value={value} onChangeText={change}
        maxLength={amount ? 10 : 200} keyboardType={amount ? 'decimal-pad' : 'default'}
        style={styles.input} />
    </View>
  )
}

const styles = StyleSheet.create({
  workspace: { alignSelf: 'center', width: '100%', maxWidth: 640, padding: 16 },
  heading: { fontSize: 24, fontWeight: '700', color: colors.color },
  body: { fontSize: 16, color: colors.color },
  rowTitle: { fontSize: 17, fontWeight: '600', color: colors.color },
  field: { gap: 8 },
  row: { minHeight: 44, padding: 12, gap: 4, borderRadius: 8, backgroundColor: colors.background },
  pressed: { opacity: 0.7 },
  input: { minHeight: 48, padding: 12, fontSize: 16, color: colors.color,
    backgroundColor: colors.background, borderWidth: 1, borderColor: colors.borderColor, borderRadius: 8 },
})
