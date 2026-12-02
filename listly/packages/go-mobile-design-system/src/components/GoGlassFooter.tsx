import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { useEffect, useState, type ReactNode } from 'react'
import { AccessibilityInfo, Platform } from 'react-native'
import { YStack } from 'tamagui'

export type GoGlassFooterProps = {
  /** The screen's actions: one primary GoButton, at most one secondary or ghost below it. */
  children: ReactNode
  /** The bottom safe-area inset from react-native-safe-area-context. */
  bottomInset: number
  /** Called with the footer's height, so the screen can pad its scroll content and nothing ends up hidden. */
  onHeight?: (height: number) => void
}

const GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable()

function useGlass() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    if (!GLASS) return
    AccessibilityInfo.isReduceTransparencyEnabled().then(setReduce)
    const sub = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduce)
    return () => sub.remove()
  }, [])
  return GLASS && !reduce
}

/**
 * The sticky action area at the bottom of a screen (DESIGN.md, "Glass bars"). On iOS 26 and later it floats as
 * Liquid Glass over the content; with Reduce Transparency on, on older iOS and on Android it's a solid bar.
 * Place it absolutely at the bottom of a flex container that also holds the scroll view.
 */
export function GoGlassFooter({ children, bottomInset, onHeight }: GoGlassFooterProps) {
  const glass = useGlass()
  if (glass)
    return (
      <YStack position="absolute" left={0} right={0} bottom={0} paddingHorizontal="$3" paddingBottom={Math.max(bottomInset - 8, 8)} onLayout={(e) => onHeight?.(e.nativeEvent.layout.height)}>
        <GlassView glassEffectStyle="regular" style={{ borderRadius: 28, padding: 12, gap: 8 }}>
          {children}
        </GlassView>
      </YStack>
    )
  return (
    <YStack
      backgroundColor="$surface"
      borderTopWidth={1}
      borderColor="$borderColor"
      paddingHorizontal="$4"
      paddingTop="$3"
      paddingBottom={Math.max(bottomInset, 16)}
      gap="$2"
      onLayout={() => onHeight?.(0)} // in the layout flow, so the scroll view needs no extra padding
    >
      {children}
    </YStack>
  )
}
