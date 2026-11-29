import type { ReactNode } from 'react'
import { Text, XStack, YStack } from 'tamagui'

export type GoBrandMarkProps = {
  /** The app's name, e.g. "Listly". Also the accessible label. */
  name: string
  /** The app's glyph, drawn in the accent colour's foreground (the app supplies it, sized about 56% of the box). */
  glyph: ReactNode
  /** sm (24 pt) for setup steps and Plans, md (30 pt) for Home, lg (40 pt) for Welcome. */
  size?: 'sm' | 'md' | 'lg'
}

const BOX = { sm: 24, md: 30, lg: 40 } as const
const NAME = { sm: 16, md: 20, lg: 26 } as const

/**
 * The app's name and glyph in an accent-coloured rounded square (DESIGN.md, "Say which app this is").
 * Every first-impression screen carries it: Welcome, each setup step, Home and Plans.
 */
export function GoBrandMark({ name, glyph, size = 'md' }: GoBrandMarkProps) {
  const box = BOX[size]
  return (
    <XStack alignItems="center" gap="$2" accessible accessibilityRole="header" accessibilityLabel={name}>
      <YStack width={box} height={box} borderRadius={box * 0.3} backgroundColor="$actionBackground" alignItems="center" justifyContent="center">
        {glyph}
      </YStack>
      <Text color="$color" fontFamily="$heading" fontSize={NAME[size]} fontWeight="700" letterSpacing={-0.3}>
        {name}
      </Text>
    </XStack>
  )
}
