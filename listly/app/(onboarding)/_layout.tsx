import { useNoTips } from '@/src/tips'
import { Stack } from 'expo-router'

export default function OnboardingLayout() {
  useNoTips() // never during onboarding (R-36)
  return <Stack screenOptions={{ headerShown: false }} />
}
