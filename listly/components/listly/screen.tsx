import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { ChevronLeft } from 'lucide-react-native'
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { useEffect, useState, type ReactNode } from 'react'
import { AccessibilityInfo, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable()

/** Glass only where iOS draws it, and never when the seller has turned on Reduce Transparency. */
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

type Props = {
  children: ReactNode
  /** Sticky actions above the home indicator. */
  footer?: ReactNode
  /** A back control. Its label names where it goes. */
  /** close: a modal's Cancel or Close, shown as text without a chevron (iOS convention). */
  back?: { label: string; onPress: () => void; close?: boolean }
  navTitle?: string
  right?: ReactNode
  /** Grouped screens sit on muted, so white cards stand out. */
  tone?: 'default' | 'grouped'
}

/** One layout for every screen: nav bar, scrolling content (16 pt gutter, 24 pt between sections), sticky footer. */
export function Screen({ children, footer, back, navTitle, right, tone = 'default' }: Props) {
  const insets = useSafeAreaInsets()
  const glass = useGlass()
  const [footerH, setFooterH] = useState(0)
  const bar = !!(back || navTitle || right)
  return (
    // Side insets too: some phones (iPhone Duo's outer screen) put the camera on the side, not the top.
    <View
      className={cn('flex-1', tone === 'grouped' ? 'bg-muted/60 dark:bg-background' : 'bg-background')}
      style={{ paddingTop: insets.top, paddingLeft: insets.left, paddingRight: insets.right }}>
      {bar ? (
        <View className="h-11 flex-row items-center px-2">
          <View className="flex-1 flex-row">
            {back ? (
              <Pressable accessibilityRole="button" accessibilityLabel={back.close ? back.label : `Back to ${back.label}`} onPress={back.onPress} hitSlop={8} className="min-h-11 flex-row items-center pr-2 active:opacity-60">
                {back.close ? <View className="w-2" /> : <Icon as={ChevronLeft} size={26} className="text-primary" />}
                <Text className="text-primary text-[17px]">{back.label}</Text>
              </Pressable>
            ) : null}
          </View>
          {navTitle ? (
            <Text className="text-[17px] font-semibold" numberOfLines={1}>
              {navTitle}
            </Text>
          ) : null}
          <View className="flex-1 flex-row justify-end pr-2">{right}</View>
        </View>
      ) : null}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* DD-48: on iOS 26 and later the footer floats over the content as Liquid Glass, so the content
            scrolls under it; the scroll view pads by the footer's height so nothing ends up hidden. */}
        <View style={{ flex: 1 }}>
          <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" scrollIndicatorInsets={glass && footer ? { bottom: footerH } : undefined}>
            <View className={cn('gap-6 px-4 pb-8', bar ? 'pt-2' : 'pt-6')}>{children}</View>
            {glass && footer ? <View style={{ height: footerH }} /> : null}
          </ScrollView>
          {footer ? (
            glass ? (
              <View className="absolute inset-x-0 bottom-0 px-3" style={{ paddingBottom: Math.max(insets.bottom - 8, 8) }} onLayout={(e) => setFooterH(e.nativeEvent.layout.height)}>
                <GlassView glassEffectStyle="regular" style={{ borderRadius: 28, paddingHorizontal: 12, paddingVertical: 12, gap: 8 }}>
                  {footer}
                </GlassView>
              </View>
            ) : (
              <View className="bg-background border-border gap-2 border-t px-4 pt-3" style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
                {footer}
              </View>
            )
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}

export function Title({ children, sub, large }: { children: ReactNode; sub?: ReactNode; large?: boolean }) {
  return (
    <View className="gap-2">
      <Text role="heading" className={cn('font-bold tracking-tight', large ? 'text-[34px] leading-[41px]' : 'text-[28px] leading-[34px]')}>
        {children}
      </Text>
      {sub ? <Text className="text-muted-foreground text-base leading-6">{sub}</Text> : null}
    </View>
  )
}

export function Overline({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <View className="flex-row items-center justify-between px-1">
      <Text role="heading" className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
        {children}
      </Text>
      {right}
    </View>
  )
}
