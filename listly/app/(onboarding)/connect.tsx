import { MarketMark, Stepper } from '@/components/listly/bits'
import { Overline, Screen, Title } from '@/components/listly/screen'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { markOnboarded } from '@/src/backend'
import { connectEbay, fetchEbayConnection, POSTING } from '@/src/marketplaces'
import { MARKETS, type MarketId } from '@/src/model'
import { useStore } from '@/src/store'
import { announce, success, warn } from '@/src/ui/feedback'
import { router } from 'expo-router'
import { CircleAlert, Compass, Lock } from 'lucide-react-native'
import { useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

const SAFARI_STEPS = ['Open Settings, then Apps, then Safari, then Extensions.', 'Tap Listly and turn on Allow Extension.', 'Set each marketplace website to Allow.']

// Setup step 3 of 3 (DD-47) · R-34, R-35 · DD-46. Only the marketplaces the seller picked; every one is optional here.
export default function Connect() {
  const { s, set } = useStore()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const picked: MarketId[] = s.markets.length ? s.markets : MARKETS.map((m) => m.id)
  const has = (id: MarketId) => picked.includes(id)
  const viaSafari = MARKETS.filter((m) => POSTING[m.id].mode === 'extension' && has(m.id))
  const ebayOn = s.ebay?.status === 'connected'

  const connect = async () => {
    if (!s.userId) return setError('Sign in to Listly with your email first. eBay connects to your Listly account.')
    setBusy(true)
    setError(undefined)
    const r = await connectEbay()
    set({ ebay: await fetchEbayConnection() })
    setBusy(false)
    if (r.ok) {
      success()
      announce('eBay connected.')
    } else if (r.needs !== 'cancelled') {
      warn()
      setError(r.error)
    } else announce(r.error)
  }

  const finish = () => {
    markOnboarded(s.userId)
    set({ onboarded: true })
    announce('Setup finished. Home.')
    router.replace('/(tabs)')
  }

  return (
    <Screen
      tone="grouped"
      back={{ label: 'Marketplaces', onPress: () => router.back() }}
      footer={
        <>
          <Button size="lg" onPress={finish}>
            <Text>Finish setup</Text>
          </Button>
          <Text className="text-muted-foreground text-center text-sm">You can connect any marketplace later in Profile.</Text>
        </>
      }
    >
      <Stepper step={3} total={3} />
      <Title sub="So Listly can post for you, or fill in each marketplace's own sell page.">Connect your marketplaces</Title>

      {has('ebay') ? (
        <View className="gap-2">
          <Overline>Posts for you</Overline>
          <Card className="gap-4 px-4 py-5">
            <View className="flex-row items-center gap-3">
              <MarketMark id="ebay" size={40} />
              <View className="flex-1">
                <Text className="text-lg font-semibold">eBay</Text>
                <Text className="text-muted-foreground text-sm">{POSTING.ebay.note}</Text>
              </View>
              {ebayOn ? (
                <Badge variant="success">
                  <Text>Connected</Text>
                </Badge>
              ) : null}
            </View>
            {error ? (
              <View className="flex-row items-start gap-2" accessibilityRole="alert">
                <Icon as={CircleAlert} size={16} className="text-destructive mt-0.5" />
                <Text className="text-destructive flex-1 text-sm font-medium">{error}</Text>
              </View>
            ) : null}
            {ebayOn ? null : (
              <Button variant="outline" disabled={busy} onPress={connect}>
                {busy ? <ActivityIndicator /> : <Text>Connect with eBay</Text>}
              </Button>
            )}
          </Card>
        </View>
      ) : null}

      {viaSafari.length ? (
        <View className="gap-2">
          <Overline>Fills the form, you tap Post</Overline>
          <Card className="gap-4 px-4 py-5">
            <View className="flex-row flex-wrap gap-2">
              {viaSafari.map((m) => (
                <View key={m.id} className="flex-row items-center gap-2">
                  <MarketMark id={m.id} size={28} />
                  <Text className="text-base font-semibold">{m.name}</Text>
                </View>
              ))}
            </View>
            <View className="flex-row items-start gap-3">
              <Icon as={Compass} size={20} className="text-primary mt-0.5" />
              <Text className="flex-1 text-base font-semibold">Turn on the Listly Safari extension</Text>
            </View>
            <View className="gap-2">
              {SAFARI_STEPS.map((step, i) => (
                <View key={step} className="flex-row items-start gap-3">
                  <View className="bg-accent size-6 items-center justify-center rounded-full">
                    <Text className="text-accent-foreground text-xs font-bold">{i + 1}</Text>
                  </View>
                  <Text className="flex-1 text-sm leading-5">{step}</Text>
                </View>
              ))}
            </View>
            <Text className="text-muted-foreground text-sm">Stay signed in to each marketplace in Safari yourself. You can also do this the first time you fill a listing.</Text>
          </Card>
        </View>
      ) : null}

      {has('depop') ? (
        <Card className={cn('flex-row items-center gap-3 px-4 py-4')}>
          <MarketMark id="depop" size={40} />
          <View className="flex-1">
            <Text className="text-lg font-semibold">Depop</Text>
            <Text className="text-muted-foreground text-sm">Listly drafts it for you to copy until Depop approves direct posting.</Text>
          </View>
          <Badge variant="secondary">
            <Text>Coming soon</Text>
          </Badge>
        </Card>
      ) : null}

      <View className="flex-row items-center gap-3 px-1">
        <Icon as={Lock} size={18} className="text-muted-foreground" />
        <Text className="text-muted-foreground flex-1 text-sm">Listly never asks for your marketplace passwords.</Text>
      </View>
    </Screen>
  )
}
