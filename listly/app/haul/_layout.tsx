import { useStore } from '@/src/store'
import { TipsHost } from '@/src/tips'
import { Redirect, Stack } from 'expo-router'

export default function HaulLayout() {
  const { s } = useStore()
  // The camera, microphone and AI notice come right before the first haul, however it's started (DD-47, R-23).
  if (!s.noticeAt) return <Redirect href="/before-haul" />
  // A full-screen modal draws above the root, so tips on haul screens (Copy listings, R-36) draw in this host.
  return (
    <TipsHost>
      <Stack screenOptions={{ headerShown: false }} />
    </TipsHost>
  )
}
