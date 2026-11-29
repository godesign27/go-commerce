import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import { backendConfigured, supabase } from '@/lib/supabase'
import * as WebBrowser from 'expo-web-browser'
import { useEffect, useState } from 'react'
import Svg, { Path } from 'react-native-svg'

/**
 * Google sign-in through Supabase Auth's Google provider, in the system's secure browser sheet
 * (ASWebAuthenticationSession on iOS). No Google SDK: nothing native to add or rebuild.
 *
 * Needs, in the Supabase dashboard (the founder enters these, never the app):
 *  - Auth > Providers > Google: on, with a Google Cloud OAuth client ID and secret (Web application type).
 *  - Auth > URL Configuration > Redirect URLs: listly://** (and the dev build's scheme, if different).
 * Until the provider is on, the button stays hidden (useGoogleAvailable), so no one hits a dead end.
 */

let providers: Promise<Record<string, boolean>> | null = null
/** Which sign-in providers the Supabase project has turned on. Public endpoint; read once per launch. */
function enabledProviders() {
  providers ??= fetch(`${process.env.EXPO_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
    headers: { apikey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '' },
  })
    .then((r) => r.json())
    .then((d: { external?: Record<string, boolean> }) => d.external ?? {})
    .catch(() => {
      providers = null // try again next time rather than hiding Google for the whole launch
      return {}
    })
  return providers
}

/**
 * 'live': Google signs in to a real Listly account. 'stand-in': no backend (on-device build), the caller fakes it.
 * 'off': the backend has Google turned off, so the button isn't shown.
 */
export function useGoogleAvailable(): 'live' | 'stand-in' | 'off' {
  const [on, setOn] = useState<boolean | null>(null)
  useEffect(() => {
    if (!backendConfigured) return
    let live = true
    enabledProviders().then((p) => live && setOn(!!p.google))
    return () => {
      live = false
    }
  }, [])
  if (!backendConfigured) return 'stand-in'
  return on ? 'live' : 'off'
}

/** Google's "G" mark, in Google's four colours (Google's branding rules: don't recolour it). */
function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" accessibilityElementsHidden importantForAccessibility="no">
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  )
}

/** Outlined pill like the other sign-in options, with Google's mark. Same 56 pt height as Apple's button. */
export function GoogleButton({ onPress, disabled }: { onPress: () => void; disabled?: boolean }) {
  return (
    <Button size="lg" variant="outline" onPress={onPress} disabled={disabled} accessibilityLabel="Continue with Google">
      <GoogleMark />
      <Text>Continue with Google</Text>
    </Button>
  )
}

/** The one redirect the app uses. It's on Supabase's allow list (listly://**); anything else falls back to the Site URL. */
export const AUTH_CALLBACK = 'listly://auth/callback'

/** Query and fragment params from a redirect URL. */
function params(url: string) {
  const out: Record<string, string> = {}
  for (const part of [url.split('?')[1]?.split('#')[0], url.split('#')[1]]) {
    if (!part) continue
    for (const [k, v] of new URLSearchParams(part)) out[k] = v
  }
  return out
}

// A PKCE code works once. The browser sheet and the deep-link route can both see the same redirect.
const exchanged = new Map<string, Promise<OAuthResult>>()

export type OAuthResult = 'cancelled' | 'failed' | { email: string }

/**
 * Finishes an OAuth redirect (listly://auth/callback?code=…): exchanges the one-time code for a session.
 * Used by signInWithGoogle and by app/auth/callback.tsx, which catches the same link on a cold start or resume.
 */
export function completeOAuthRedirect(url: string): Promise<OAuthResult> {
  const p = params(url)
  if (p.error || p.error_description) {
    // Closing Google's page or declining consent is a cancel, not an error (DD-34).
    if (p.error === 'access_denied') return Promise.resolve('cancelled')
    console.warn('Google sign-in error:', p.error_description ?? p.error)
    return Promise.resolve('failed')
  }
  if (!p.code) return Promise.resolve('failed')
  const known = exchanged.get(p.code)
  if (known) return known
  const run = supabase.auth.exchangeCodeForSession(p.code).then(async ({ data, error }) => {
    if (!error && data.user) return { email: data.user.email ?? '' }
    // The other path may already have used the code: a live session for the same sign-in still counts.
    const { data: now } = await supabase.auth.getSession()
    return now.session?.user ? { email: now.session.user.email ?? '' } : ('failed' as const)
  })
  exchanged.set(p.code, run)
  return run
}

/** Cancelling is not an error (DD-34). Success means a Supabase session exists: a real Listly account. */
export async function signInWithGoogle(): Promise<OAuthResult> {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: AUTH_CALLBACK, skipBrowserRedirect: true, queryParams: { prompt: 'select_account' } },
    })
    if (error || !data.url) return 'failed'
    const res = await WebBrowser.openAuthSessionAsync(data.url, AUTH_CALLBACK)
    if (res.type !== 'success') return 'cancelled'
    return await completeOAuthRedirect(res.url)
  } catch (e) {
    console.warn('Google sign-in failed:', e instanceof Error ? e.message : e)
    return 'failed'
  }
}
