import { useStore } from '@/src/store'
import { Redirect, Stack } from 'expo-router'

export default function HaulLayout() {
  const { s } = useStore()
  // The camera, microphone and AI notice come right before the first haul, however it's started (DD-47, R-23).
  if (!s.noticeAt) return <Redirect href="/before-haul" />
  return <Stack screenOptions={{ headerShown: false }} />
}
