import { useState } from 'react'
import { Image } from 'react-native'
import { XStack, YStack } from 'tamagui'

export type GoPhotoGridProps = {
  uris: string[]
  /** Overrides the automatic column count (2, or 3 above four photos). */
  columns?: number
  gap?: number
}

/**
 * Photos large enough to judge, filling the width they're given (DESIGN.md, "Photos"). Use it wherever the
 * person has to check photos, not just recognise them. Decorative: the card around it carries the label.
 */
export function GoPhotoGrid({ uris, columns, gap = 8 }: GoPhotoGridProps) {
  const [width, setWidth] = useState(0)
  const cols = columns ?? (uris.length > 4 ? 3 : 2)
  const size = width ? Math.floor((width - gap * (cols - 1)) / cols) : 0
  return (
    <XStack flexWrap="wrap" gap={gap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)} accessible={false}>
      {size
        ? uris.map((uri, i) => (
            <YStack key={`${uri}-${i}`} width={size} height={size} borderRadius="$3" overflow="hidden" backgroundColor="$groupedBackground">
              <Image source={{ uri }} style={{ width: size, height: size }} />
            </YStack>
          ))
        : null}
    </XStack>
  )
}
