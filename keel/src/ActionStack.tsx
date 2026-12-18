// A vertical stack of round icon buttons at the bottom right of a screen (DD-53).
// It covers a narrow column on the right, so a thumb can scroll the page anywhere to its left.
// Each button has a spoken name; holding one shows its name beside it, because icons alone can be misread [H] (Q-76).
// The expand button at the top opens the stack across the screen with every action's name (DD-56). Every screen with
// screen-level actions uses this stack, so the actions are always in the same place.
// Names are shown until the operator hides them; that choice is saved on this iPhone (DD-57).
import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, ActivityIndicator, LayoutAnimation, Platform, Pressable, Text as RNText, View } from 'react-native'
import { useUsableWidth } from './sideInsets'
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { useTheme } from 'tamagui'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { readFlag, writeFlag } from './drafts'
import { TipAnchor } from './Tips'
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
  /**
   * Filled green ("go") instead of the action colour, for a step that's ready to take, such as drafting once something
   * was said (PM, 2026-12-17). While disabled it's drawn like any other unavailable button, never green.
   */
  go?: boolean
  /**
   * Needs Pro on this account (DD-70): the lock replaces the icon, "Needs Pro" shows beside the name, and VoiceOver
   * reads "…, needs Pro". Never disabled: tapping it opens the upgrade screen. A locked action is never the filled one.
   */
  locked?: boolean
}

const SIZE = 52
const LABEL_MS = 2500
const PAD = 10
const GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable()
/**
 * Saved on this iPhone when the operator hides the names. Until then a new operator sees them (DD-57).
 * Renamed on 2026-12-17 (was 'action-names-hidden') so every iPhone shows the names again once: testers had hidden
 * them and then couldn't find Share (PM). A hide after that is remembered as before.
 */
const HIDDEN_FLAG = 'action-names-hidden-2'
/** Read once per launch, then kept here so every screen opens the same way without waiting. */
let rememberedExpanded: boolean | null = null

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
  const [expanded, setExpanded] = useState(rememberedExpanded ?? true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const usableWidth = useUsableWidth()
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (rememberedExpanded !== null) return
    let live = true
    void readFlag(HIDDEN_FLAG).catch(() => false).then((hidden) => {
      if (rememberedExpanded === null) rememberedExpanded = !hidden
      if (live) setExpanded(rememberedExpanded)
    })
    return () => { live = false }
  }, [])
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion)
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion)
    return () => sub.remove()
  }, [])

  function toggle() {
    if (!reduceMotion) LayoutAnimation.configureNext(LayoutAnimation.create(220, 'easeInEaseOut', 'opacity'))
    clearTimeout(timer.current)
    setNamed(null)
    rememberedExpanded = !expanded
    setExpanded(!expanded)
    void writeFlag(HIDDEN_FLAG, expanded).catch(() => undefined) // was open, so now hidden
  }

  function showName(key: string) {
    clearTimeout(timer.current)
    setNamed(key)
    timer.current = setTimeout(() => setNamed(null), LABEL_MS)
  }

  const glass = useGlass()
  const c = useColors()
  const toggleAction: StackAction = expanded
    ? { key: 'expand', symbol: 'arrow.down.right.and.arrow.up.left', fallback: '›', label: 'Hide names', onPress: toggle }
    : { key: 'expand', symbol: 'arrow.up.left.and.arrow.down.right', fallback: '‹', label: 'Show names', hint: 'Shows each action with its name.', onPress: toggle }
  const all = [toggleAction, ...actions]
  // Each button is a place a first-run tip can point (R-61): `bar:<key>`; the whole bar is `bar`.
  const buttons = all.map((action) => (
    <TipAnchor key={action.key} id={`bar:${action.key}`}>
      {action.key === 'expand'
        ? <ActionButton action={action} expanded={expanded} quiet onLongPress={() => showName('expand')} />
        : <ActionButton action={action} expanded={expanded} onLongPress={() => showName(action.key)} />}
    </TipAnchor>
  ))
  // Closed: one button wide, and the names pop out to the left. Open: across the screen, a name beside each icon.
  const width = expanded ? Math.min(usableWidth - 24, 640) : SIZE + PAD * 2
  const shape = { borderRadius: SIZE / 2 + PAD, padding: PAD, gap: 10, width, alignItems: expanded ? 'stretch' as const : 'center' as const }
  const index = expanded ? -1 : all.findIndex((action) => action.key === named)
  const label = index < 0 ? null : (
    // Drawn outside the container, so the glass doesn't clip it.
    <View pointerEvents="none" style={{
      position: 'absolute', right: SIZE + PAD * 2 + 8, top: PAD + index * (SIZE + 10) + SIZE / 2 - 16, height: 32,
      justifyContent: 'center', paddingHorizontal: 12, borderRadius: 16, backgroundColor: c.color,
    }}>
      <RNText numberOfLines={1} style={{ color: c.surface, fontSize: 15, fontWeight: '600' }}>
        {all[index].locked ? `${all[index].label} · Needs Pro` : all[index].label}</RNText>
    </View>
  )
  return (
    <View pointerEvents="box-none">
      <TipAnchor id="bar">
      {glass ? <GlassView glassEffectStyle="regular" style={shape}>{buttons}</GlassView> : (
        // Solid fallback: older iOS, Android, or Reduce Transparency.
        <View style={{ ...shape, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border,
          shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6 }}>
          {buttons}
        </View>
      )}
      </TipAnchor>
      {label}
    </View>
  )
}

function ActionButton({ action, expanded, quiet, onLongPress }: {
  action: StackAction; expanded: boolean; quiet?: boolean; onLongPress: () => void
}) {
  const theme = useTheme()
  const c = useColors()
  const [hovered, setHovered] = useState(false)
  const hover = { onHoverIn: () => setHovered(true), onHoverOut: () => setHovered(false) }
  const { disabled, loading, locked } = action
  const go = action.go && !locked && !disabled
  const primary = (action.primary || go) && !locked
  const symbol = locked ? 'lock.fill' as const : action.symbol
  const goFill = theme.success?.val as string
  const fill = go ? goFill : primary ? theme.actionBackground?.val as string : c.surface
  const ink = go ? theme.successSoft?.val as string : primary ? theme.actionColor?.val as string : c.color
  const pressedFill = go ? goFill : primary ? theme.actionPressed?.val as string : c.border
  const off = disabled || loading
  // Closed, the circle is the button. Open, the whole row is the button, and the circle stays where it was.
  const circle = (pressed: boolean) => (
    <View style={{ width: SIZE, height: SIZE, borderRadius: SIZE / 2, backgroundColor: quiet ? "transparent" : c.surface }}>
      <View style={{
        width: SIZE, height: SIZE, borderRadius: SIZE / 2, alignItems: 'center', justifyContent: 'center',
        backgroundColor: quiet ? 'transparent' : pressed ? pressedFill : fill,
        borderWidth: primary || quiet ? 0 : 1, borderColor: c.border, opacity: disabled ? 0.45 : go && pressed ? 0.8 : 1,
      }}>
        {loading ? <ActivityIndicator color={ink} />
          : symbol === 'save-disk'
            ? <SaveDisk ink={ink} paper={pressed ? pressedFill : fill} />
            : <SymbolView name={symbol} tintColor={ink} size={quiet ? 20 : 22} type="monochrome" weight="semibold"
              fallback={<RNText style={{ color: ink, fontSize: 20, fontWeight: '700' }}>{action.fallback}</RNText>} />}
      </View>
    </View>
  )
  const a11y = {
    accessibilityRole: 'button' as const, accessibilityLabel: locked ? `${action.label}, needs Pro` : action.label,
    accessibilityHint: locked ? 'Opens what Pro adds.' : action.hint,
    accessibilityState: { disabled: !!disabled, busy: !!loading, ...(quiet ? { expanded } : {}) },
  }
  if (!expanded) {
    return (
      <Pressable {...a11y} {...hover} disabled={off} onPress={action.onPress} onLongPress={onLongPress} delayLongPress={350}
        // The quiet expand button keeps a full 52-point target although it draws no circle.
        style={quiet ? ({ pressed }) => ({ borderRadius: SIZE / 2, backgroundColor: pressed || hovered ? c.border : 'transparent' }) : undefined}>
        {({ pressed }) => quiet ? circle(false) : circle(pressed || hovered)}
      </Pressable>
    )
  }
  return (
    <Pressable {...a11y} {...hover} disabled={off} onPress={action.onPress}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: SIZE, paddingLeft: 16, borderRadius: SIZE / 2,
        backgroundColor: pressed || hovered ? c.border : 'transparent',
      })}>
      {({ pressed }) => (
        <>
          <View style={{ flex: 1 }}>
            <RNText numberOfLines={1} style={{
              color: c.color, opacity: disabled ? 0.45 : 1, fontSize: 17, fontWeight: primary ? '700' : quiet ? '500' : '600',
            }}>{action.label}</RNText>
            {locked ? <RNText numberOfLines={1} style={{ color: c.muted, fontSize: 13, fontWeight: '600' }}>Needs Pro</RNText> : null}
          </View>
          {quiet ? circle(false) : circle(pressed)}
        </>
      )}
    </Pressable>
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

/**
 * The action bar on a chat screen (PM, 2026-12-11, Q-105): pinned bottom right of the conversation, just above the
 * message box, so close sits where every other way back is. Wrap the conversation in a View with flex 1 and put this
 * after the ScrollView; give the ScrollView's content CHAT_BAR_GUTTER on the right so messages aren't drawn under it.
 */
export const CHAT_BAR_GUTTER = SIZE + PAD * 2 + 12

export function ChatActions({ actions }: { actions: StackAction[] }) {
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', right: 12, bottom: 8 }}>
      <ActionStack actions={actions} />
    </View>
  )
}
