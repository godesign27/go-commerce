import { useState } from 'react'
import { Image, Pressable } from 'react-native'
import { XStack, YStack } from 'tamagui'

export type GoHeroPhotoProps = {
  uris: string[]
  /** What the photos show, e.g. the item's name. Used in the accessible labels. */
  subject: string
}

/**
 * One big square photo first, the rest as thumbnails that switch it (DESIGN.md, "Photos"). For an item's own
 * page, where people recognise the thing by sight. Render nothing (or an empty-state icon) when there are no photos.
 */
export function GoHeroPhoto({ uris, subject }: GoHeroPhotoProps) {
  const [shown, setShown] = useState(0)
  if (!uris.length) return null
  const i = Math.min(shown, uris.length - 1)
  return (
    <YStack gap="$2">
      <YStack width="100%" aspectRatio={1} borderRadius="$4" overflow="hidden" backgroundColor="$groupedBackground" accessible accessibilityRole="image" accessibilityLabel={`Photo ${i + 1} of ${uris.length} of ${subject}`}>
        <Image source={{ uri: uris[i] }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      </YStack>
      {uris.length > 1 ? (
        <XStack flexWrap="wrap" gap="$2">
          {uris.map((uri, n) => (
            <Pressable key={`${uri}-${n}`} onPress={() => setShown(n)} accessibilityRole="button" accessibilityLabel={`Show photo ${n + 1}`} accessibilityState={{ selected: n === i }}>
              <YStack width={60} height={60} borderRadius="$3" borderWidth={2} borderColor={n === i ? '$actionBackground' : 'transparent'} overflow="hidden">
                <Image source={{ uri }} style={{ width: '100%', height: '100%' }} />
              </YStack>
            </Pressable>
          ))}
        </XStack>
      ) : null}
    </YStack>
  )
}
