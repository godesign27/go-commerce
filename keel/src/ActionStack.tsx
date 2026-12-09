// A vertical stack of round icon buttons at the bottom right of a screen (DD-53).
// It covers a narrow column on the right, so a thumb can scroll the page anywhere to its left.
// Each button has a spoken name; holding one shows its name beside it, because icons alone can be misread [H] (Q-76).
import { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Pressable, Text as RNText, View } from 'react-native'
import { useTheme } from 'tamagui'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { useColors } from './ui'

export type StackAction = {
  key: string
  /** SF Symbol name. */
  symbol: SFSymbol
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

export function ActionStack({ actions }: { actions: StackAction[] }) {
  const [named, setNamed] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  function showName(key: string) {
    clearTimeout(timer.current)
    setNamed(key)
    timer.current = setTimeout(() => setNamed(null), LABEL_MS)
  }

  return (
    <View style={{ gap: 12, alignItems: 'flex-end' }}>
      {actions.map((action) => (
        <ActionButton key={action.key} action={action} named={named === action.key} onLongPress={() => showName(action.key)} />
      ))}
    </View>
  )
}

function ActionButton({ action, named, onLongPress }: { action: StackAction; named: boolean; onLongPress: () => void }) {
  const theme = useTheme()
  const c = useColors()
  const { primary, disabled, loading } = action
  const fill = primary ? theme.actionBackground?.val as string : c.surface
  const ink = primary ? theme.actionColor?.val as string : c.color
  const off = disabled || loading
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} pointerEvents="box-none">
      {named && (
        <View pointerEvents="none" style={{
          paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: c.color,
        }}>
          <RNText style={{ color: c.surface, fontSize: 15, fontWeight: '600' }}>{action.label}</RNText>
        </View>
      )}
      {/* A solid backing, so a dimmed button never lets the page show through it. */}
      <View style={{ width: SIZE, height: SIZE, borderRadius: SIZE / 2, backgroundColor: c.surface,
        shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={action.label} accessibilityHint={action.hint}
        accessibilityState={{ disabled: !!disabled, busy: !!loading }}
        disabled={off} onPress={action.onPress} onLongPress={onLongPress} delayLongPress={350}
        style={({ pressed }) => ({
          width: SIZE, height: SIZE, borderRadius: SIZE / 2, alignItems: 'center', justifyContent: 'center',
          backgroundColor: pressed ? (primary ? theme.actionPressed?.val as string : c.border) : fill,
          borderWidth: primary ? 0 : 1, borderColor: c.border, opacity: disabled ? 0.45 : 1,
        })}>
        {loading ? <ActivityIndicator color={ink} /> : (
          <SymbolView name={action.symbol} tintColor={ink} size={22} type="monochrome" weight="semibold"
            fallback={<RNText style={{ color: ink, fontSize: 20, fontWeight: '700' }}>{action.fallback}</RNText>} />
        )}
      </Pressable>
      </View>
    </View>
  )
}
