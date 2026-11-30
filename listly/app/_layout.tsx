import '../global.css'

import { createGoConfig } from '@go-commerce/mobile-design-system/config'
import { ThemeProvider } from '@react-navigation/native'
import { PortalHost } from '@rn-primitives/portal'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useColorScheme } from 'nativewind'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { TamaguiProvider } from 'tamagui'
import { NAV_THEME } from '@/lib/theme'
import { useBackend } from '@/src/backend'
import { usePermissionSync } from '@/src/permissions'
import { usePurchaseListener } from '@/src/purchases'
import { StoreProvider, useStore } from '@/src/store'
import { TipsProvider } from '@/src/tips'

// The GO design system (GoCoachmark for first-run tips) with Listly's accent (DD-45).
const goConfig = createGoConfig('listly')

/** First-run tips (R-36): per signed-in account, held until onboarding is finished. */
function Tips({ children }: { children: React.ReactNode }) {
  const { s } = useStore()
  return (
    <TipsProvider userId={s.userId} suppressed={!s.onboarded}>
      {children}
    </TipsProvider>
  )
}

function Navigator() {
  usePermissionSync()
  useBackend()
  usePurchaseListener()
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
      {/* The haul is a full-screen flow without the tab bar (DD-02). */}
      <Stack.Screen name="haul" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      <Stack.Screen name="before-haul" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      <Stack.Screen name="paywall" options={{ presentation: 'modal' }} />
      <Stack.Screen name="setup-defaults" options={{ presentation: 'modal' }} />
      <Stack.Screen name="item/[id]" />
      <Stack.Screen name="connections" options={{ presentation: 'card' }} />
      <Stack.Screen name="sold/[id]" options={{ presentation: 'modal' }} />
      <Stack.Screen name="checklist/[id]" options={{ gestureEnabled: false }} />
      {/* listly://auth/callback arriving as a deep link (Google sign-in, cold start or resume). */}
      <Stack.Screen name="auth/callback" options={{ animation: 'fade', gestureEnabled: false }} />
      {/* Development only: the first-run tips demo (R-36). */}
      <Stack.Screen name="dev/tips" />
    </Stack>
  )
}

export default function RootLayout() {
  const { colorScheme } = useColorScheme()
  const scheme = colorScheme === 'dark' ? 'dark' : 'light'
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={NAV_THEME[scheme]}>
          <TamaguiProvider config={goConfig} defaultTheme={scheme}>
            <StoreProvider>
              <Tips>
                <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
                <Navigator />
                <PortalHost />
              </Tips>
            </StoreProvider>
          </TamaguiProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
