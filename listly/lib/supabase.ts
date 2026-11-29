import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import { AppState } from 'react-native'
import * as ExpoCrypto from 'expo-crypto'

// React Native has no WebCrypto, so supabase-js would fall back to a "plain" PKCE challenge. Give it SHA-256
// (expo-crypto, native) so the Google sign-in uses the S256 challenge. Only digest is provided; nothing else uses it.
const g = globalThis as unknown as { crypto?: { subtle?: { digest?: unknown } } & Record<string, unknown> }
g.crypto ??= {}
if (!g.crypto.subtle?.digest) {
  g.crypto.subtle = {
    ...(g.crypto.subtle ?? {}),
    digest: (algorithm: string | { name: string }, data: BufferSource) => {
      const name = typeof algorithm === 'string' ? algorithm : algorithm.name
      if (name.toUpperCase() !== 'SHA-256') return Promise.reject(new Error(`Unsupported digest: ${name}`))
      return ExpoCrypto.digest(ExpoCrypto.CryptoDigestAlgorithm.SHA256, data)
    },
  }
}

const url = process.env.EXPO_PUBLIC_SUPABASE_URL
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY

/** True when .env.local has the project URL and publishable key. Without them the app runs on-device only. */
export const backendConfigured = !!(url && key)

export const supabase = createClient(url ?? 'http://localhost', key ?? 'missing', {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    // PKCE: OAuth (Google) returns a one-time ?code that the app exchanges, never tokens in the URL.
    // Email codes (verifyOtp) and Apple (signInWithIdToken) don't use a redirect and work the same.
    flowType: 'pkce',
  },
})

// Refresh the session only while the app is in the foreground (Supabase's guidance for React Native).
AppState.addEventListener('change', (state) => {
  if (!backendConfigured) return
  if (state === 'active') supabase.auth.startAutoRefresh()
  else supabase.auth.stopAutoRefresh()
})
