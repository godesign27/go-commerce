import { Screen, Title } from '@/components/listly/screen'
import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import { fetchProfile } from '@/src/backend'
import { useStore } from '@/src/store'
import { completeOAuthRedirect } from '@/src/ui/GoogleSignIn'
import { announce } from '@/src/ui/feedback'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

/**
 * listly://auth/callback when it reaches the app as a deep link instead of through the browser sheet: a cold start
 * (the app was closed while the seller was on Google's page), a resume, or Android. Finishes sign-in so the session
 * isn't lost, then goes where sign-in would have: Home for someone who finished setup, step 2 for someone new.
 */
export default function AuthCallback() {
  const { set } = useStore()
  const search = useLocalSearchParams<{ code?: string; error?: string; error_description?: string }>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let live = true
    ;(async () => {
      // Expo Router hands the link's query to this route, on a cold start and on a resume alike.
      const query = new URLSearchParams(Object.entries(search).filter((e): e is [string, string] => typeof e[1] === 'string'))
      const r = await completeOAuthRedirect(`listly://auth/callback?${query}`)
      if (!live) return
      if (r === 'cancelled') return router.replace('/account')
      if (r === 'failed') return setFailed(true)
      const profile = await fetchProfile()
      set({ account: { method: 'google', email: r.email }, onboarded: !!profile?.onboarded })
      announce(profile?.onboarded ? 'Signed in. Home.' : 'Account created. Step 2 of 3.')
      router.replace(profile?.onboarded ? '/(tabs)' : '/markets')
    })()
    return () => {
      live = false
    }
    // Runs once per arrival; the params don't change while this screen is up.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!failed)
    return (
      <View className="bg-background flex-1 items-center justify-center gap-4" aria-busy accessibilityLabel="Signing you in">
        <ActivityIndicator size="large" />
        <Text className="text-xl font-semibold">Signing you in…</Text>
      </View>
    )
  return (
    <Screen
      footer={
        <Button size="lg" onPress={() => router.replace('/account')}>
          <Text>Try again</Text>
        </Button>
      }
    >
      <Title sub="Nothing was saved. Go back and sign in again, or use a different sign-in method.">Couldn't sign you in</Title>
    </Screen>
  )
}
