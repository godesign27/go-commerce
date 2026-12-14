// My Biz → Business profile (R-2). Saving applies to new documents only; issued ones keep their snapshot.
// The logo upload isn't in this build: the estimate shows your initials in its place.
import { useState } from 'react'
import { YStack } from 'tamagui'
import { emptyProfile, parseDays, validateProfile, type BusinessProfile } from './profile'
import { ActionStack } from './ActionStack'
import { Field, Helper, Notice, Screen, Title } from './ui'

export function BusinessProfileScreen({ initial, practice = false, onSave, onClose }: {
  initial: BusinessProfile | null
  practice?: boolean
  onSave: (profile: BusinessProfile) => Promise<void> | void
  onClose: () => void
}) {
  const start = initial ?? emptyProfile
  const [form, setForm] = useState({ ...start, expiryDays: String(start.expiryDays), paymentDays: String(start.paymentDays) })
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState('')

  const profile: BusinessProfile = {
    ...form,
    expiryDays: parseDays(form.expiryDays) ?? -1,
    paymentDays: parseDays(form.paymentDays) ?? -1,
  }
  const errors = validateProfile(profile)
  const shown = tried ? errors : {}
  const set = (key: keyof typeof form) => (value: string) => { setForm((current) => ({ ...current, [key]: value })); setFailed('') }

  async function save() {
    setTried(true)
    if (Object.keys(errors).length) return
    setSaving(true)
    try {
      await onSave(profile)
    } catch (error) {
      setFailed(error instanceof Error ? error.message : 'Try again.')
      setSaving(false)
    }
  }

  return (
    <Screen actions={<ActionStack actions={[
      { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', disabled: saving, onPress: onClose },
      { key: 'save', symbol: 'save-disk', fallback: '■', label: 'Save profile', primary: true, loading: saving, onPress: () => void save() },
    ]} />}>
      <YStack gap="$1">
        <Title>Business profile</Title>
        <Helper>{practice
          ? 'Sample business for practice. Changes last until you leave practice.'
          : 'This goes at the top of every estimate you send. Changes apply to new estimates only.'}</Helper>
      </YStack>
      {failed ? <Notice title="Profile wasn’t saved" alert>{failed}</Notice> : null}
      <Field label="Business name" value={form.name} onChangeText={set('name')} error={shown.name}
        autoCapitalize="words" textContentType="organizationName" />
      <Field label="Phone" value={form.phone} onChangeText={set('phone')} error={shown.phone}
        keyboardType="phone-pad" textContentType="telephoneNumber" hint="Optional" />
      <Field label="Email" value={form.email} onChangeText={set('email')} error={shown.email}
        keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" hint="Optional" />
      <Field label="Business address" value={form.address} onChangeText={set('address')} error={shown.address}
        textContentType="fullStreetAddress" hint="Optional" />
      <Field label="Estimates are valid for (days)" value={form.expiryDays} onChangeText={set('expiryDays')}
        error={shown.expiryDays} keyboardType="number-pad" hint="Printed as a “valid until” date" />
      <Field label="Invoices are due in (days)" value={form.paymentDays} onChangeText={set('paymentDays')}
        error={shown.paymentDays} keyboardType="number-pad" hint="0 means due when the work is done" />
      <Field label="Note at the bottom of every estimate" value={form.footer} onChangeText={set('footer')}
        error={shown.footer} multiline hint="Optional. For example: work not listed here is charged separately." />
      <Helper>Logo upload is coming. Until then, your initials appear in its place.</Helper>
    </Screen>
  )
}
