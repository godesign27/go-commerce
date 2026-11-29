import { Stepper } from '@/components/listly/bits'
import { Screen, Title } from '@/components/listly/screen'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { backendConfigured } from '@/lib/supabase'
import { useStore } from '@/src/store'
import { AppleButton, signInWithApple } from '@/src/ui/AppleSignIn'
import { announce, warn } from '@/src/ui/feedback'
import { router } from 'expo-router'
import { CircleAlert, Lock, Mail } from 'lucide-react-native'
import { useState } from 'react'
import { View } from 'react-native'

// Setup step 1 of 3 (DD-47) · S-02 · C-03 · DD-34
export default function Account() {
  const { set } = useStore()
  const [failed, setFailed] = useState(false)
  const done = (method: 'apple' | 'google', email: string) => {
    set({ account: { method, email } })
    announce('Account created. Step 2 of 3.')
    router.replace('/markets')
  }
  const apple = async () => {
    const r = await signInWithApple()
    if (r === 'cancelled') return announce('Sign-in cancelled.')
    if (r === 'failed') {
      warn()
      setFailed(true)
      return announce("Couldn't create your account.")
    }
    done('apple', r.email)
  }
  return (
    <Screen
      back={{ label: 'Welcome', onPress: () => router.back() }}
      footer={
        <>
          <AppleButton onPress={apple} />
          {/* Google Sign-In isn't connected yet. Its stand-in makes no Listly account, so it only shows in on-device
              builds with no backend; with a backend, setup never moves on without a real account (eBay needs one). */}
          {backendConfigured ? null : (
            <Button size="lg" variant="outline" onPress={() => done('google', 'seller@example.com')}>
              <Text className="text-lg font-bold">G</Text>
              <Text>Continue with Google</Text>
            </Button>
          )}
          <Button variant="ghost" onPress={() => router.push({ pathname: '/email', params: { mode: 'up' } })}>
            <Icon as={Mail} size={18} />
            <Text>Continue with email</Text>
          </Button>
        </>
      }
    >
      <Stepper step={1} total={3} />
      <Title sub="So your items, listings and sales are kept if you change phones.">Create your account</Title>
      {failed ? (
        <Alert icon={CircleAlert} variant="destructive">
          <AlertTitle>Couldn't create your account.</AlertTitle>
          <AlertDescription>Nothing was saved. Check your connection and try again.</AlertDescription>
          {backendConfigured ? null : (
            <Button variant="outline" size="sm" className="mt-3 self-start" onPress={() => done('apple', 'Not signed in')}>
              <Text>Continue without signing in (prototype)</Text>
            </Button>
          )}
        </Alert>
      ) : null}
      <View className="flex-row items-center gap-3">
        <Icon as={Lock} size={18} className="text-muted-foreground" />
        <Text className="text-muted-foreground flex-1 text-sm">Still free: your first 3 listings need no card. Listly never asks for your marketplace passwords.</Text>
      </View>
    </Screen>
  )
}
