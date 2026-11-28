import { MarketMark, Stepper } from '@/components/listly/bits'
import { SafariSteps } from '@/components/listly/safari-steps'
import { Overline, Screen, Title } from '@/components/listly/screen'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { acknowledgeDisclosure, markOnboarded } from '@/src/backend'
import { connectEbay, fetchEbayConnection, POSTING } from '@/src/marketplaces'
import { DISCLOSURES } from '@/supabase/functions/_shared/disclosures'
import { MARKETS, type MarketId } from '@/src/model'
import { useStore } from '@/src/store'
import { announce, success, warn } from '@/src/ui/feedback'
import { router } from 'expo-router'
import { CircleAlert, Lock } from 'lucide-react-native'
import { useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

// Setup step 3 of 3 (DD-47) · R-34, R-35 · DD-46. Only the marketplaces the seller picked; every one is optional here.
export default function Connect() {
  const { s, set } = useStore()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const picked: MarketId[] = s.markets.length ? s.markets : MARKETS.map((m) => m.id)
  const has = (id: MarketId) => picked.includes(id)
  const viaSafari = MARKETS.filter((m) => POSTING[m.id].mode === 'extension' && has(m.id))
  const manual = MARKETS.filter((m) => POSTING[m.id].mode === 'manual' && has(m.id))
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
    acknowledgeDisclosure(s.userId, 'general-marketplace')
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
      <Title sub="Connect eBay so Listly can post for you. The others, you post yourself with the listing Listly writes.">Connect your marketplaces</Title>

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


      {/* Poshmark, Mercari, Facebook (and Depop until approved): the seller posts them. Listly gets the listing ready. */}
      {manual.length ? (
        <View className="gap-2">
          <Overline>You post these yourself</Overline>
          <Card className="gap-0 overflow-hidden p-0">
            {manual.map((m, i) => (
              <View key={m.id} className={cn('flex-row items-center gap-3 px-4 py-3.5', i && 'border-border border-t')}>
                <MarketMark id={m.id} size={40} />
                <View className="flex-1">
                  <Text className="text-base font-semibold">{m.name}</Text>
                  <Text className="text-muted-foreground text-sm">{POSTING[m.id].note}</Text>
                </View>
              </View>
            ))}
            <View className="border-border border-t px-4 py-4">
              <Text className="text-muted-foreground text-sm">
                On each listing, Copy listing and Open the marketplace get you there. Then tap “I posted it” so Listly can remind you to take it down when it sells.
              </Text>
            </View>
          </Card>
        </View>
      ) : null}

      {viaSafari.length ? (
        <View className="gap-2">
          <Overline>Fills the form, you tap Post (test build)</Overline>
          <Card className="gap-4 px-4 py-5">
            <View className="flex-row flex-wrap gap-2">
              {viaSafari.map((m) => (
                <View key={m.id} className="flex-row items-center gap-2">
                  <MarketMark id={m.id} size={28} />
                  <Text className="text-base font-semibold">{m.name}</Text>
                </View>
              ))}
            </View>
            <SafariSteps />
            <Text className="text-muted-foreground text-sm">Stay signed in to each marketplace in Safari yourself. You can also do this the first time you fill a listing.</Text>
          </Card>
        </View>
      ) : null}


      <View className="flex-row items-center gap-3 px-1">
        <Icon as={Lock} size={18} className="text-muted-foreground" />
        <Text className="text-muted-foreground flex-1 text-sm">Listly never asks for your marketplace passwords.</Text>
      </View>
      <Text className="text-muted-foreground px-1 text-sm">{DISCLOSURES['general-marketplace'].text}</Text>
    </Screen>
  )
}
