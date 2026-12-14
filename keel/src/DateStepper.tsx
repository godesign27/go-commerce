// The day picker used by payments, refunds and costs (G-07's date) [H — control]. Its own file so screens that use it
// don't import IssuedEstimate (which imports them).
import { useEffect, useRef } from 'react'
import { AccessibilityInfo } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton } from '@go-commerce/mobile-design-system'
import { formatDate } from './profile'
import { Body, SheetTitle } from './ui'
import { daysBetween } from './versions'

const dateOf = (at: number) => formatDate(new Date(at))

/** One day earlier or later, kept between the issue date and today (G-07's date) [H — control]. */
export function DateStepper({ value, min, onChange }: { value: number; min: number; onChange: (value: number) => void }) {
  const today = Date.now()
  const step = (by: number) => {
    const d = new Date(value)
    onChange(new Date(d.getFullYear(), d.getMonth(), d.getDate() + by, 12).getTime())
  }
  const label = daysBetween(value, today) === 0 ? `Today, ${dateOf(value)}` : daysBetween(value, today) === 1 ? `Yesterday, ${dateOf(value)}` : dateOf(value)
  // Day before / Day after don't move focus, so the new date is said aloud (§9, finding 15). Not on first show.
  const shown = useRef(false)
  useEffect(() => {
    if (shown.current) AccessibilityInfo.announceForAccessibility(`Date, ${label}`)
    shown.current = true
  }, [label])
  return (
    <YStack gap="$1">
      <SheetTitle>Date</SheetTitle>
      <XStack gap="$2" alignItems="center" flexWrap="wrap">
        <GoButton label="Day before" variant="secondary" size="md" disabled={daysBetween(min, value) <= 0} onPress={() => step(-1)} />
        <YStack flex={1} minWidth={120} accessible accessibilityLabel={`Date, ${label}`}><Body strong>{label}</Body></YStack>
        <GoButton label="Day after" variant="secondary" size="md" disabled={daysBetween(value, today) <= 0} onPress={() => step(1)} />
      </XStack>
    </YStack>
  )
}
