import { backendConfigured, supabase } from '@/lib/supabase'
import * as AppleAuthentication from 'expo-apple-authentication'
import { useColorScheme } from 'nativewind'
import { useEffect, useState } from 'react'
import { Platform } from 'react-native'

/** Apple's own button (platform UI; Apple's rules say not to restyle it), 52 pt. */
export function AppleButton({ onPress }: { onPress: () => void }) {
  const { colorScheme } = useColorScheme()
  const [ok, setOk] = useState(Platform.OS === 'ios')
  useEffect(() => {
    AppleAuthentication.isAvailableAsync().then(setOk).catch(() => setOk(false))
  }, [])
  if (!ok) return null
  return (
    <AppleAuthentication.AppleAuthenticationButton
      buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
      buttonStyle={colorScheme === 'dark' ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
      cornerRadius={28}
      style={{ height: 56, width: '100%' }}
      onPress={onPress}
    />
  )
}

/** Cancelling is not an error (DD-34). With the backend, success means a real Listly account (Supabase session). */
export async function signInWithApple(): Promise<'cancelled' | 'failed' | { email: string }> {
  try {
    const c = await AppleAuthentication.signInAsync({
      requestedScopes: [AppleAuthentication.AppleAuthenticationScope.EMAIL, AppleAuthentication.AppleAuthenticationScope.FULL_NAME],
    })
    // With the backend connected, Apple's identity token signs the seller in to Supabase (native only: the
    // Apple provider's client ID is the bundle ID com.gocommerce.listly and there's no web/OAuth Apple flow).
    if (backendConfigured) {
      if (!c.identityToken) return 'failed'
      const { data, error } = await supabase.auth.signInWithIdToken({ provider: 'apple', token: c.identityToken })
      if (error || !data.user) return 'failed'
      // Apple shares the name only on the first sign-in with this app, so keep it now. A failure here doesn't
      // undo the sign-in; the account just has no name yet.
      const given = c.fullName?.givenName?.trim()
      const family = c.fullName?.familyName?.trim()
      if (given || family) {
        const full_name = [given, family].filter(Boolean).join(' ')
        await supabase.auth.updateUser({ data: { full_name, given_name: given ?? null, family_name: family ?? null } }).catch(() => undefined)
      }
      return { email: data.user.email ?? c.email ?? 'Hidden by Apple' }
    }
    return { email: c.email ?? 'Hidden by Apple' }
  } catch (e) {
    return (e as { code?: string }).code === 'ERR_REQUEST_CANCELED' ? 'cancelled' : 'failed'
  }
}
