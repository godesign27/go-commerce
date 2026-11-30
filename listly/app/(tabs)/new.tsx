import { useStore } from '@/src/store'
import { previousTab } from '@/src/ui/last-tab'
import { router, useFocusEffect } from 'expo-router'
import { useCallback } from 'react'
import { View } from 'react-native'

// The New haul tab opens the haul instead of a screen. Native tabs can't cancel the tap (DD-48), so this
// screen is selected for a moment: it starts the haul if none is open, puts the seller back on the tab they
// came from, and opens the haul full screen over it.
export default function NewHaul() {
  const { s, startHaul } = useStore()
  useFocusEffect(
    useCallback(() => {
      if (!s.haul) startHaul()
      router.navigate(previousTab())
      router.push('/haul')
      // Runs once per selection, reading the store at that moment.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  )
  return <View className="bg-background flex-1" />
}
