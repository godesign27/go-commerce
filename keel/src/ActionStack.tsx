// A vertical stack of round icon buttons at the bottom right of a screen (DD-53).
// It covers a narrow column on the right, so a thumb can scroll the page anywhere to its left.
// Each button has a spoken name; holding one shows its name beside it, because icons alone can be misread [H] (Q-76).
import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, ActivityIndicator, Platform, Pressable, Text as RNText, View } from 'react-native'
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { useTheme } from 'tamagui'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { useColors } from './ui'

export type StackAction = {
  key: string
  /** SF Symbol name, or 'save-disk': Apple has no floppy-disk symbol, so Keel draws one. */
  symbol: SFSymbol | 'save-disk'
  /** Shown when the symbol can't be drawn (Android, older iOS). */
  fallback: string
  /** Spoken by VoiceOver and shown on a long press. */
  label: string
  hint?: string
  onPress: () => void
  disabled?: boolean
  loading?: boolean
  /** The one main action: filled with the action colour. Put it last, nearest the thumb. */
  primary?: boolean
}

const SIZE = 52
const LABEL_MS = 2500
const PAD = 10
const GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable()

/** Liquid Glass unless it's unavailable or Reduce Transparency is on, the same rule as the GO glass footer. */
function useGlass() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    if (!GLASS) return
    void AccessibilityInfo.isReduceTransparencyEnabled().then(setReduce)
    const sub = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setReduce)
    return () => sub.remove()
  }, [])
  return GLASS && !reduce
}

export function ActionStack({ actions }: { actions: StackAction[] }) {
  const [named, setNamed] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  function showName(key: string) {
    clearTimeout(timer.current)
    setNamed(key)
    timer.current = setTimeout(() => setNamed(null), LABEL_MS)
  }

  const glass = useGlass()
  const c = useColors()
  const buttons = actions.map((action) => (
    <ActionButton key={action.key} action={action} named={named === action.key} onLongPress={() => showName(action.key)} />
  ))
  // The names pop out to the left of the container, so the container is only as wide as one button.
  const shape = { borderRadius: SIZE / 2 + PAD, padding: PAD, gap: 10, width: SIZE + PAD * 2, alignItems: 'center' as const }
  const index = actions.findIndex((action) => action.key === named)
  const label = index < 0 ? null : (
    // Drawn outside the container, so the glass doesn't clip it.
    <View pointerEvents="none" style={{
      position: 'absolute', right: SIZE + PAD * 2 + 8, top: PAD + index * (SIZE + 10) + SIZE / 2 - 16, height: 32,
      justifyContent: 'center', paddingHorizontal: 12, borderRadius: 16, backgroundColor: c.color,
    }}>
      <RNText numberOfLines={1} style={{ color: c.surface, fontSize: 15, fontWeight: '600' }}>{actions[index].label}</RNText>
    </View>
  )
  return (
    <View pointerEvents="box-none">
      {glass ? <GlassView glassEffectStyle="regular" style={shape}>{buttons}</GlassView> : (
        // Solid fallback: older iOS, Android, or Reduce Transparency.
        <View style={{ ...shape, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border,
          shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6 }}>
          {buttons}
        </View>
      )}
      {label}
    </View>
  )
}

function ActionButton({ action, onLongPress }: { action: StackAction; named: boolean; onLongPress: () => void }) {
  const theme = useTheme()
  const c = useColors()
  const { primary, disabled, loading } = action
  const fill = primary ? theme.actionBackground?.val as string : c.surface
  const ink = primary ? theme.actionColor?.val as string : c.color
  const off = disabled || loading
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} pointerEvents="box-none">
      {/* A solid backing, so a dimmed button never lets the page show through it. */}
      <View style={{ width: SIZE, height: SIZE, borderRadius: SIZE / 2, backgroundColor: c.surface }}>
      <Pressable accessibilityRole="button" accessibilityLabel={action.label} accessibilityHint={action.hint}
        accessibilityState={{ disabled: !!disabled, busy: !!loading }}
        disabled={off} onPress={action.onPress} onLongPress={onLongPress} delayLongPress={350}
        style={({ pressed }) => ({
          width: SIZE, height: SIZE, borderRadius: SIZE / 2, alignItems: 'center', justifyContent: 'center',
          backgroundColor: pressed ? (primary ? theme.actionPressed?.val as string : c.border) : fill,
          borderWidth: primary ? 0 : 1, borderColor: c.border, opacity: disabled ? 0.45 : 1,
        })}>
        {({ pressed }) => loading ? <ActivityIndicator color={ink} />
          : action.symbol === 'save-disk'
            ? <SaveDisk ink={ink} paper={pressed ? (primary ? theme.actionPressed?.val as string : c.border) : fill} />
            : <SymbolView name={action.symbol} tintColor={ink} size={22} type="monochrome" weight="semibold"
              fallback={<RNText style={{ color: ink, fontSize: 20, fontWeight: '700' }}>{action.fallback}</RNText>} />}
      </Pressable>
      </View>
    </View>
  )
}

/**
 * A save icon in the shape of a floppy disk, 22 points, drawn with views (no SVG library in Keel).
 * `paper` is the button's fill, used to cut the disk's top-right corner.
 */
function SaveDisk({ ink, paper }: { ink: string; paper: string }) {
  const D = 22
  return (
    <View accessible={false} style={{ width: D, height: D, borderWidth: 2, borderColor: ink, borderRadius: 3, overflow: 'hidden' }}>
      {/* The cut corner: a turned square whose inner edge draws the diagonal. */}
      <View style={{ position: 'absolute', top: -6, right: -6, width: 10, height: 10, backgroundColor: paper,
        borderWidth: 2, borderColor: ink, transform: [{ rotate: '45deg' }] }} />
      {/* Shutter at the top. */}
      <View style={{ position: 'absolute', top: -2, left: 3, width: 8, height: 7, borderWidth: 2, borderColor: ink, borderRadius: 1 }} />
      {/* Label at the bottom. */}
      <View style={{ position: 'absolute', bottom: -2, left: 2, right: 2, height: 9, borderWidth: 2, borderColor: ink, borderRadius: 1.5 }} />
    </View>
  )
}
