import { THEME } from '@/lib/theme'
import { useStore } from '@/src/store'
import { tap } from '@/src/ui/feedback'
import { setLastTab } from '@/src/ui/last-tab'
import { Redirect } from 'expo-router'
import { NativeTabs } from 'expo-router/native-tabs'
import { useColorScheme } from 'nativewind'
import { View } from 'react-native'

// R-32 · S-04 · DD-25: five tabs, New haul in the centre. The haul opens full screen without the tab bar.
// DD-48: the system tab bar (Liquid Glass on iOS 26 and later). New haul is the prominent tab on iOS 27 and
// later; on iOS 26 it's an ordinary tab with a plus icon. Native tabs can't cancel a tap, so the New haul tab
// selects (tabs)/new, which starts the haul and returns the seller to the tab they were on.
export default function TabsLayout() {
  const { colorScheme } = useColorScheme()
  const t = THEME[colorScheme === 'dark' ? 'dark' : 'light']
  const { s } = useStore()
  if (!s.booted) return <View className="bg-background flex-1" />   // checking the saved session
  if (!s.onboarded) return <Redirect href={s.userId || s.account ? '/markets' : '/welcome'} />
  return (
    <NativeTabs tintColor={t.primary}>
      <NativeTabs.Trigger name="index" listeners={{ focus: () => setLastTab('/') }}>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="listings" listeners={{ focus: () => setLastTab('/listings') }}>
        <NativeTabs.Trigger.Icon sf={{ default: 'tag', selected: 'tag.fill' }} />
        <NativeTabs.Trigger.Label>Listings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="new" prominent accessibilityLabel="New haul" listeners={{ tabPress: () => tap() }}>
        <NativeTabs.Trigger.Icon sf="plus" />
        <NativeTabs.Trigger.Label>New haul</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profit" listeners={{ focus: () => setLastTab('/profit') }}>
        <NativeTabs.Trigger.Icon sf={{ default: 'chart.bar', selected: 'chart.bar.fill' }} />
        <NativeTabs.Trigger.Label>Profit</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile" listeners={{ focus: () => setLastTab('/profile') }}>
        <NativeTabs.Trigger.Icon sf={{ default: 'person', selected: 'person.fill' }} />
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
