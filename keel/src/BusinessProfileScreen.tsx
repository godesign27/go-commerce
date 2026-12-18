// My Biz → Business profile (R-2). Saving applies to new documents only; issued ones keep their snapshot.
// The logo (PM, 2026-12-17) is picked from the photo library and kept on this device (logo.ts); without one, the
// estimate shows the business initials in its place.
import { useState } from 'react'
import { Alert, Image } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { emptyProfile, initials, parseDays, validateProfile, type BusinessProfile } from './profile'
import { ActionStack } from './ActionStack'
import { ButtonIcon } from './icons'
import { logoUri, pickLogo } from './logo'
import { Body, Field, Helper, Notice, Screen, Section, Title } from './ui'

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
  const [picking, setPicking] = useState(false)
  const logo = logoUri(form.logo)
  async function chooseLogo() {
    setPicking(true)
    try {
      const name = await pickLogo()
      if (name) { setForm((current) => ({ ...current, logo: name })); setFailed('') }
    } catch {
      Alert.alert('The logo wasn’t added', 'Try again, or choose another picture.')
    } finally {
      setPicking(false)
    }
  }
  function removeLogo() {
    setForm((current) => { const { logo: _, ...rest } = current; return rest })
  }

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
      {/* Logo first: it's the first thing on the estimate (PM, 2026-12-17) [H — copy]. Saved with the profile. */}
      <GoCard>
        <Section>Logo</Section>
        <XStack gap="$3" alignItems="center">
          <YStack width={96} height={64} borderRadius="$2" borderWidth={1} borderColor="$borderColor" alignItems="center" justifyContent="center"
            overflow="hidden" accessible accessibilityRole="image" accessibilityLabel={logo ? 'Your logo' : 'No logo yet. Your initials are used.'}>
            {logo
              ? <Image source={{ uri: logo }} style={{ width: 88, height: 56 }} resizeMode="contain" />
              : <Body strong>{initials(form.name) || '—'}</Body>}
          </YStack>
          <YStack flex={1} gap="$2">
            <GoButton variant="secondary" size="md" icon={<ButtonIcon name="photo" />} label={logo ? 'Change logo' : 'Add logo'}
              loading={picking} disabled={saving} onPress={() => void chooseLogo()} />
            {logo ? <GoButton variant="ghost" size="md" icon={<ButtonIcon name="trash" />} label="Remove logo" disabled={saving || picking} onPress={removeLogo} /> : null}
          </YStack>
        </XStack>
        <Helper>{logo ? 'Shown at the top of new estimates and invoices.' : 'Optional. Choose a picture of your logo from your photos. Until then, your initials are used.'}</Helper>
      </GoCard>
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
    </Screen>
  )
}
