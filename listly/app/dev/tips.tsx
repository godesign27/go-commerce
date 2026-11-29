// Development only: the first-run tips demo (R-36). Open /dev/tips on the web, or listly://dev/tips on a device.
// Not a Listly screen: it exercises GoCoachmark and the tips manager with three tips, outside sign-in.
import { GoButton, GoCard, GoConfirmSheet } from '@go-commerce/mobile-design-system'
import { Redirect, router } from 'expo-router'
import { Check, CircleHelp, Search } from 'lucide-react-native'
import { useColorScheme } from 'nativewind'
import { useState } from 'react'
import { ScrollView, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, Theme, XStack, YStack, useTheme } from 'tamagui'
import { TipsProvider, useNoTips, useTips, useTipsControls } from '@/src/tips'

const DEMO_USER = 'dev-tips-demo'

const TIPS = [
  { id: 'start', text: 'Start here. Take photos of everything you want to sell, and Listly writes the listings for you.' },
  { id: 'search', text: 'Find anything you have listed by typing part of its name.' },
  { id: 'help', text: 'Tap Help any time for a short video and step-by-step instructions.' },
]

export default function TipsDemo() {
  const { colorScheme } = useColorScheme()
  if (!__DEV__) return <Redirect href="/" />
  const scheme = colorScheme === 'dark' ? 'dark' : 'light'
  return (
    <Theme name={scheme}>
      {/* Its own provider and user, so the demo works signed out and doesn't touch real seen state. */}
      <TipsProvider userId={DEMO_USER}>
        <Demo />
      </TipsProvider>
    </Theme>
  )
}

function Demo() {
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const window = useWindowDimensions()
  const { colorScheme, toggleColorScheme } = useColorScheme()
  const [showSearch, setShowSearch] = useState(true)
  const [confirming, setConfirming] = useState(false)
  const tips = useTips('dev-tips', TIPS)
  const { reset } = useTipsControls()
  const iconColor = theme.color?.val

  return (
    <YStack flex={1} backgroundColor="$groupedBackground">
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24, paddingLeft: 16 + insets.left, paddingRight: 16 + insets.right, gap: 24 }}>
        <YStack gap="$2">
          <Text role="heading" color="$color" fontFamily="$heading" fontSize="$3" lineHeight="$3" fontWeight="$3">
            First-run tips
          </Text>
          <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1">
            Development demo (R-36). {colorScheme === 'dark' ? 'Dark' : 'Light'} mode · text size {window.fontScale.toFixed(2)}× ·{' '}
            {window.width > window.height ? 'landscape' : 'portrait'} {Math.round(window.width)}×{Math.round(window.height)}
          </Text>
        </YStack>

        <GoCard>
          <Text color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="$1">
            Your first haul
          </Text>
          <Text color="$mutedColor" fontFamily="$body" fontSize="$2" lineHeight="$2">
            Photograph a pile of things, answer a few questions out loud, and copy the listings to your marketplaces.
          </Text>
          <View ref={tips.target('start')} collapsable={false} style={{ alignSelf: 'flex-start' }}>
            <GoButton label="Start your first haul" onPress={() => {}} size="md" />
          </View>
        </GoCard>

        {showSearch ? (
          <View ref={tips.target('search')} collapsable={false} accessible accessibilityRole="search" accessibilityLabel="Search listings">
            <XStack
              minHeight="$4"
              alignItems="center"
              gap="$2"
              paddingHorizontal="$3"
              borderRadius="$pill"
              borderWidth={1}
              borderColor="$borderColor"
              backgroundColor="$surface"
            >
              <Search size={18} color={theme.mutedColor?.val} />
              <Text color="$mutedColor" fontFamily="$body" fontSize="$2" lineHeight="$2">
                Search listings
              </Text>
            </XStack>
          </View>
        ) : null}

        <GoCard>
          <Text color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="$1">
            Try it
          </Text>
          <YStack gap="$2">
            <GoButton label="Show tips again" onPress={reset} variant="secondary" size="md" />
            <GoButton label={colorScheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onPress={toggleColorScheme} variant="secondary" size="md" />
            <GoButton
              label={showSearch ? 'Hide the search field (missing target)' : 'Show the search field'}
              onPress={() => setShowSearch((v) => !v)}
              variant="secondary"
              size="md"
            />
            <GoButton label="Show a confirmation (no tips)" onPress={() => setConfirming(true)} variant="secondary" size="md" />
            <GoButton label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} variant="ghost" size="md" />
          </YStack>
        </GoCard>

        <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1">
          Check: one tip at a time, never over its control; Escape or a tap outside closes it; Skip tips turns them all
          off; Show tips again brings them back. Rotate, change text size or switch mode while a tip is open.
        </Text>

        <View ref={tips.target('help')} collapsable={false} style={{ alignSelf: 'flex-end' }}>
          <GoButton label="Help" icon={<CircleHelp size={18} color={iconColor} />} onPress={() => {}} variant="ghost" size="md" />
        </View>
      </ScrollView>

      <Confirmation visible={confirming} onClose={() => setConfirming(false)} bottomInset={insets.bottom} />
    </YStack>
  )
}

function Confirmation({ visible, onClose, bottomInset }: { visible: boolean; onClose: () => void; bottomInset: number }) {
  const theme = useTheme()
  useNoTips(visible) // never on a confirmation (R-36)
  return (
    <GoConfirmSheet
      visible={visible}
      title="Marked as listed on Poshmark"
      body="A sample confirmation. Tips stay hidden while it's open and come back after."
      mark={<Check size={30} color={theme.success?.val} />}
      onClose={onClose}
      bottomInset={bottomInset}
    />
  )
}
