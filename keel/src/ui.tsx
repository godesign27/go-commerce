// Keel's screen building blocks on top of the GO mobile design system (DESIGN.md).
// Colours come only from the theme roles of createGoConfig('keel'); geometry and type from GO tokens.
// Components DESIGN.md doesn't provide (screen shell, text styles, field, choice, tag, notice, list group,
// money row) are composed here from those roles and tokens. Choice is a design-system gap (no chip or
// segmented control in DESIGN.md yet); see the design doc's open questions.
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AccessibilityInfo, ActionSheetIOS, Alert, Animated, findNodeHandle, Keyboard, Easing, Platform, Pressable, Text as RNText, ScrollView, TextInput, View, useWindowDimensions, type NativeScrollEvent, type ScrollViewInstance, type NativeSyntheticEvent, type TextInputProps } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, XStack, YStack, useTheme, type TamaguiTextElement } from 'tamagui'
import { GoBrandMark, GoGlassFooter } from '@go-commerce/mobile-design-system'
import { APP_NAME } from './practice'
import { Badge, Icon, type SFSymbol } from './icons'

export { useColors } from './colors'
import { useColors } from './colors'
import { hardwareKeyboard } from './keyboard'
import { anchorTag } from './popoverAnchor'
import { useSideInsets, useUsableWidth } from './sideInsets'

// ─── Screen shell ─────────────────────────────────────────────────────────────

/**
 * A scrolling screen with an optional glass footer for its main action (DESIGN.md, "Glass bars").
 * Lists of cards use the grouped background; plain screens use background.
 *
 * The footer slides away while the person scrolls down, so it doesn't cover the content or block a swipe
 * that starts on it, and comes back on any scroll up, near the top, at the end of the page, and when scrolling pauses for 3 seconds (DD-52).
 * It never hides while VoiceOver is on, and moves without animation when Reduce Motion is on.
 */
const FOOTER_IDLE_MS = 3000

/**
 * Regular width (R-63, D-11): two columns on iPad. Below it, every screen uses the phone layout. 700 pt is Keel's line
 * [H — ux-lead]: iPad full screen (portrait and landscape) and the larger Split View and Stage Manager sizes are above it;
 * Slide Over and the narrow Split View sizes are below it.
 */
export const REGULAR_WIDTH = 700

export function useRegularWidth(): boolean {
  return useUsableWidth() >= REGULAR_WIDTH
}

export function Screen({ children, footer, actions, grouped = true, scrollRef }: {
  children: ReactNode; footer?: ReactNode; grouped?: boolean
  /** For a screen that scrolls itself, for example to a line it just added (Q-190). */
  scrollRef?: RefObject<ScrollViewInstance | null>
  /** A vertical stack of icon buttons at the bottom right, in place of a footer (DD-53). */
  actions?: ReactNode
}) {
  const insets = useSafeAreaInsets()
  const side = useSideInsets()
  const [footerHeight, setFooterHeight] = useState(0)
  const [actionsHeight, setActionsHeight] = useState(0)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined)
  const offset = useRef(new Animated.Value(0)).current
  const { reduceMotion, screenReader } = useAccessibilitySettings()
  // The glass footer floats over the content and reports its height; the plain one sits in the layout
  // flow and reports 0, and there is nothing to hide.
  const floating = footerHeight > 0
  const canHide = floating && !screenReader

  useEffect(() => { if (!canHide) setHidden(false) }, [canHide])
  useEffect(() => () => clearTimeout(idle.current), [])
  useEffect(() => {
    Animated.timing(offset, {
      toValue: hidden ? footerHeight + 16 : 0,
      duration: reduceMotion ? 0 : hidden ? 200 : 260,
      easing: hidden ? Easing.in(Easing.quad) : Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start()
  }, [hidden, footerHeight, reduceMotion, offset])

  function onScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent
    const y = contentOffset.y
    const delta = y - lastY.current
    lastY.current = y
    if (!canHide) return
    // Whenever scrolling pauses for 3 seconds, the footer comes back.
    clearTimeout(idle.current)
    idle.current = setTimeout(() => setHidden(false), FOOTER_IDLE_MS)
    const nearTop = y < 24
    const nearEnd = y + layoutMeasurement.height >= contentSize.height - 48
    if (nearTop || nearEnd || delta < -6) setHidden(false)
    else if (delta > 6) setHidden(true)
  }

  return (
    <YStack flex={1} backgroundColor={grouped ? '$groupedBackground' : '$background'}>
      <ScrollView ref={scrollRef} automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled"
        onScroll={footer ? onScroll : undefined} scrollEventThrottle={32}
        contentContainerStyle={{ paddingLeft: side.left, paddingRight: side.right, paddingTop: insets.top + 8, paddingBottom: footerHeight + (actionsHeight ? actionsHeight + 24 : 0) + 24 }}>
        <YStack width="100%" maxWidth={640} alignSelf="center" paddingHorizontal="$4" gap="$4">
          {children}
        </YStack>
      </ScrollView>
      {footer ? (
        <Animated.View pointerEvents={hidden ? 'none' : 'box-none'}
          accessibilityElementsHidden={hidden} importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
          style={floating
            ? { position: 'absolute', left: side.left, right: side.right, bottom: 0, height: footerHeight, transform: [{ translateY: offset }] }
            : { paddingLeft: side.left, paddingRight: side.right }}>
          <GoGlassFooter bottomInset={insets.bottom} onHeight={setFooterHeight}>{footer}</GoGlassFooter>
        </Animated.View>
      ) : null}
      {actions ? (
        <View pointerEvents="box-none" onLayout={(event) => setActionsHeight(event.nativeEvent.layout.height)}
          style={{ position: 'absolute', right: 12 + side.right, bottom: Math.max(insets.bottom - 8, 8) }}>
          {actions}
        </View>
      ) : null}
    </YStack>
  )
}

/** Reduce Motion and VoiceOver, kept current while the screen is open. */
function useAccessibilitySettings() {
  const [reduceMotion, setReduceMotion] = useState(false)
  const [screenReader, setScreenReader] = useState(false)
  useEffect(() => {
    let live = true
    void AccessibilityInfo.isReduceMotionEnabled().then((on) => { if (live) setReduceMotion(on) })
    void AccessibilityInfo.isScreenReaderEnabled().then((on) => { if (live) setScreenReader(on) })
    const a = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion)
    const b = AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReader)
    return () => { live = false; a.remove(); b.remove() }
  }, [])
  return { reduceMotion, screenReader }
}

/** Keel's brand mark. The glyph is a placeholder until the founder supplies one [TBD — founder]. */
export function KeelMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const box = { sm: 24, md: 30, lg: 40 }[size] // GoBrandMark's box sizes
  return <GoBrandMark name={APP_NAME} size={size} glyph={<KeelGlyph box={box} />} />
}

/**
 * Keel's logo glyph (keel-icon-6h-margin-steps.svg, a 120-unit grid): three rising steps over a deck line and a keel.
 * Drawn with Views (there's no SVG library), in the accent's foreground so it follows the theme. Decorative: the
 * mark's accessible name is the app's name.
 */
function KeelGlyph({ box }: { box: number }) {
  const theme = useTheme()
  const ink = theme.actionColor?.val as string
  const u = box / 120
  const block = (x: number, y: number, w: number, h: number, r: number, opacity = 1) => (
    <View style={{ position: 'absolute', left: x * u, top: y * u, width: w * u, height: h * u, borderRadius: r * u, backgroundColor: ink, opacity }} />
  )
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ width: box, height: box }}>
      {block(31, 41, 14, 12, 3, 0.52)}
      {block(53, 33, 14, 20, 3, 0.76)}
      {block(75, 24, 14, 29, 3)}
      {block(24, 58, 72, 9, 4.5)}
      {/* The keel: a triangle from (60,73) to a base from x 45 to 75 at y 94. */}
      <View style={{ position: 'absolute', left: 45 * u, top: 73 * u, width: 0, height: 0,
        borderLeftWidth: 15 * u, borderRightWidth: 15 * u, borderBottomWidth: 21 * u,
        borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: ink }} />
    </View>
  )
}

// ─── Type (DESIGN.md, "Type") ─────────────────────────────────────────────────

export function Greeting({ children }: { children: string }) {
  return <Text accessibilityRole="header" color="$color" fontFamily="$heading" fontSize="$4" lineHeight="$4" fontWeight="$4" letterSpacing="$4">{children}</Text>
}

/**
 * A screen's title. VoiceOver focus moves to it when the screen opens or the title changes, because Keel swaps
 * screens in place (WCAG 2.4.3; accessibility-review §9, finding 6). `focus={false}` for a title that isn't a screen's.
 */
export function Title({ children, focus = true }: { children: string; focus?: boolean }) {
  const ref = useFocusOnShow(focus, children)
  return <Text ref={ref} accessibilityRole="header" color="$color" fontFamily="$heading" fontSize="$3" lineHeight="$3" fontWeight="$3" letterSpacing="$3">{children}</Text>
}

/** Moves VoiceOver focus to an element when it appears (or `key` changes), if `focus` is true at that moment. */
function useFocusOnShow(focus: boolean, key: string) {
  const ref = useRef<TamaguiTextElement>(null)
  useEffect(() => {
    if (!focus) return
    const timer = setTimeout(() => {
      const node = ref.current ? findNodeHandle(ref.current as Parameters<typeof findNodeHandle>[0]) : null
      if (node) AccessibilityInfo.setAccessibilityFocus(node)
    }, 350) // after the screen has laid out
    return () => clearTimeout(timer)
  }, [key]) // `focus` is read when it appears, not watched
  return ref
}

/**
 * Says text aloud with VoiceOver when it appears or changes. iOS ignores accessibilityLiveRegion (Android only), so
 * live text has to be announced (WCAG 4.1.3; accessibility-review §9, finding 3).
 */
export function useAnnounce(text: string | false | null | undefined) {
  useEffect(() => { if (text) AccessibilityInfo.announceForAccessibility(text) }, [text])
}

/** The plain text inside children, for announcing; empty when it holds elements. */
const plainText = (children: ReactNode): string =>
  typeof children === 'string' || typeof children === 'number' ? String(children)
    : Array.isArray(children) && children.every((c) => typeof c === 'string' || typeof c === 'number') ? children.join('') : ''

export function SheetTitle({ children }: { children: string }) {
  return <Text accessibilityRole="header" color="$color" fontFamily="$heading" fontSize="$2" lineHeight="$2" fontWeight="$2" letterSpacing="$2">{children}</Text>
}

/** Section and row titles: 17 semibold. */
export function Section({ children, header = true, focus = false }: { children: ReactNode; header?: boolean
  /** Move VoiceOver focus here when it appears (a line just added from saved rates, Q-190; §9, finding 18). */
  focus?: boolean }) {
  const ref = useFocusOnShow(focus, typeof children === 'string' ? children : '')
  return <Text ref={ref} accessibilityRole={header ? 'header' : undefined} color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="600">{children}</Text>
}

export function Body({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return <Text color="$color" fontFamily="$body" fontSize="$2" lineHeight="$2" fontWeight={strong ? '600' : '400'}>{children}</Text>
}

/** Helper and metadata text: 14/20 in mutedColor. */
export function Helper({ children, live = false }: { children: ReactNode; live?: boolean }) {
  useAnnounce(live && plainText(children))
  return <Text accessibilityLiveRegion={live ? 'polite' : undefined} color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1">{children}</Text>
}

/** Section label above a group: 12, uppercase, tracked, semibold, muted. */
export function Overline({ children }: { children: string }) {
  return (
    <RNText accessibilityRole="header" style={{
      color: useColors().muted, fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 0.6,
      textTransform: 'uppercase', paddingHorizontal: 16, marginBottom: -8,
    }}>{children}</RNText>
  )
}

/** Right-aligned money, tabular figures. */
export function Amount({ children, strong = false, small = false }: { children: string; strong?: boolean; small?: boolean }) {
  return (
    <Text color={small ? '$mutedColor' : '$color'} fontFamily="$body" fontSize={small ? '$1' : '$2'} lineHeight={small ? '$1' : '$2'}
      fontWeight={strong ? '600' : '400'} textAlign="right" numberOfLines={1} style={{ fontVariant: ['tabular-nums'] }}>{children}</Text>
  )
}

// ─── Status ───────────────────────────────────────────────────────────────────

/** A short status in words. `flag` marks something that blocks issuing: bolder and outlined in the text colour. */
export function Tag({ label, flag = false }: { label: string; flag?: boolean }) {
  const c = useColors()
  return (
    <View style={{
      alignSelf: 'flex-start', flexShrink: 0, borderWidth: 1, borderColor: flag ? c.color : c.border, borderRadius: 999,
      paddingHorizontal: 8, paddingVertical: 2, backgroundColor: c.surface,
    }}>
      {/* A tag never breaks inside: "1 not priced" stays one pill and moves to the next row instead (PM, 2026-12-18). */}
      <RNText numberOfLines={1} style={{ color: c.color, fontSize: 13, lineHeight: 18, fontWeight: flag ? '600' : '400' }}>{label}</RNText>
    </View>
  )
}

/** An inline message. Errors use the danger role and always say what happened in words. */
/**
 * A confirmation after saving or changing something ("Business profile saved."), shown the same way on every screen
 * (Notice with a check) and announced (accessibility-review §9, finding 19).
 */
export function SavedNotice({ children }: { children: string }) {
  useAnnounce(children)
  return <Notice title={children} icon="checkmark.circle.fill" />
}

export function Notice({ title, children, alert = false, icon }: { title: string; children?: ReactNode; alert?: boolean; icon?: SFSymbol }) {
  const theme = useTheme()
  const c = useColors()
  return (
    <XStack accessibilityRole={alert ? 'alert' : 'summary'} backgroundColor="$surface" borderRadius="$3" borderWidth={1}
      borderColor={alert ? '$danger' : '$borderColor'} padding="$3" gap="$3" alignItems="flex-start">
      <YStack paddingTop={2}>
        <Icon name={icon ?? (alert ? 'exclamationmark.triangle.fill' : 'info.circle')} size={18}
          color={alert ? theme.danger?.val as string : c.muted} />
      </YStack>
      <YStack flex={1} minWidth={0} gap="$1">
        <Text color={alert ? '$danger' : '$color'} fontFamily="$body" fontSize="$2" lineHeight="$2" fontWeight="600">{title}</Text>
        {children ? <Text color="$color" fontFamily="$body" fontSize="$1" lineHeight="$1">{children}</Text> : null}
      </YStack>
    </XStack>
  )
}

// ─── Inputs ───────────────────────────────────────────────────────────────────

/**
 * iPad hardware keyboard (R-64): Return in a one-line field submits the form, only with a hardware keyboard attached
 * (PM, 2026-12-14). With the on-screen keyboard, Return just closes it, as on iPhone, where Return never submits: a
 * half-filled form isn't saved by a stray Return. How the keyboard is told apart is in keyboard.ts [H].
 */
let keyboardHeight: number | null = null
if (Platform.OS === 'ios' && Platform.isPad) {
  Keyboard.addListener('keyboardDidShow', (e) => { keyboardHeight = e.endCoordinates.height })
  Keyboard.addListener('keyboardDidHide', () => { keyboardHeight = null })
}
export function returnSubmits(submit: () => void): Pick<TextInputProps, 'returnKeyType' | 'onSubmitEditing'> {
  return Platform.OS === 'ios' && Platform.isPad
    ? { returnKeyType: 'done', onSubmitEditing: () => { if (hardwareKeyboard(keyboardHeight)) submit() } }
    : {}
}

export function Field({ label, hint, error, style, basis = 120, ...input }: TextInputProps & {
  label: string; hint?: string; error?: string
  /** Width the field starts from before the row shares out space; smaller lets three fit on one iPhone row. */
  basis?: number
}) {
  useAnnounce(error && `${label}: ${error}`)
  const c = useColors()
  const theme = useTheme()
  return (
    <YStack gap="$1" flexGrow={1} flexBasis={basis}>
      <Text color="$color" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight="600">{label}</Text>
      {/* The error is part of the name, so VoiceOver reads it even with hints off (WCAG 3.3.1; §9, finding 4). */}
      <TextInput accessibilityLabel={error ? `${label}, error: ${error}` : label} accessibilityHint={hint} placeholderTextColor={c.muted}
        selectionColor={c.action} cursorColor={c.action}
        style={[{
          minHeight: 44, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: c.color,
          backgroundColor: theme.background?.val as string, borderRadius: 12,
          borderWidth: error ? 2 : 1, borderColor: error ? theme.danger?.val as string : c.border,
        }, style]} {...input} />
      {error ? (
        <Text accessibilityLiveRegion="polite" color="$danger" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight="600">{error}</Text>
      ) : hint ? <Helper>{hint}</Helper> : null}
    </YStack>
  )
}

/**
 * Pick one of a few options. Selected is shown by a check mark, a heavier outline and bold text,
 * never by colour alone; the accent stays reserved for actions. [Design-system gap: no chip or segmented control.]
 */
export function Choice<T extends string>({ label, options, value, onChange, onClear, disabled = false, describe = (o) => o, speak }: {
  label: string; options: readonly T[]; value: T | null; onChange: (value: T) => void; disabled?: boolean; describe?: (option: T) => string
  /** For an optional choice: tapping the chosen option again clears it (Q-178). */
  onClear?: () => void
  /** What VoiceOver reads for an option, when it differs from the text shown ("square feet" for "sq ft"). */
  speak?: (option: T) => string
}) {
  return (
    <YStack gap="$1">
      <Text color="$color" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight="600">{label}</Text>
      <XStack accessibilityRole="radiogroup" accessibilityLabel={label} flexWrap="wrap" gap="$2">
        {options.map((option) => {
          const selected = option === value
          return (
            <ChoiceOption key={option} label={describe(option)} spoken={speak?.(option)} selected={selected} disabled={disabled}
              hint={selected && onClear ? 'Tap again to clear.' : undefined}
              onPress={() => (selected && onClear ? onClear() : onChange(option))} />
          )
        })}
      </XStack>
    </YStack>
  )
}

function ChoiceOption({ label, spoken, hint, selected, disabled, onPress }: { label: string; spoken?: string; hint?: string; selected: boolean; disabled: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityLabel={spoken ?? label} accessibilityHint={hint} accessibilityState={{ selected, checked: selected, disabled }}
      disabled={disabled} onPress={onPress}>
      {({ pressed }) => (
        <XStack minHeight={44} minWidth={44} paddingHorizontal="$3" alignItems="center" justifyContent="center"
          borderRadius="$pill" borderWidth={selected ? 2 : 1} borderColor={selected ? '$color' : '$borderColor'}
          backgroundColor={selected ? '$surface' : '$groupedBackground'} opacity={disabled ? 0.5 : pressed ? 0.7 : 1}>
          <Text color="$color" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight={selected ? '600' : '400'}>
            {selected ? `✓ ${label}` : label}
          </Text>
        </XStack>
      )}
    </Pressable>
  )
}

// ─── Lists and money ──────────────────────────────────────────────────────────

/** An inset group of rows on surface (Listly's ListGroup): radius 12, hairline separators. */
export function ListGroup({ children }: { children: ReactNode }) {
  return (
    <YStack backgroundColor="$surface" borderRadius="$3" borderWidth={1} borderColor="$borderColor" overflow="hidden">{children}</YStack>
  )
}

export function ListRow({ title, detail, trailing, extra, onPress, accessibilityLabel, actions, last = false, icon, selected = false }: {
  title: string; detail?: string; trailing?: ReactNode; extra?: ReactNode; onPress?: () => void
  /** What VoiceOver reads. Defaults to the title and detail; pass one when `extra` or `trailing` show more (a tag, an amount). */
  accessibilityLabel?: string
  /**
   * Controls shown inside a pressable row (in `trailing`) can't be reached by VoiceOver or Switch Control, because the
   * row is one element. Name them here too, and they're offered as the row's actions (WCAG 2.1.1, 4.1.2; §9, finding 1).
   */
  actions?: { name: string; onAction: () => void }[]
  last?: boolean
  /** The row whose detail is open beside the list (iPad two columns, R-63). */
  selected?: boolean
  /** A leading badge that says what kind of thing the row is (a job, an invoice, a setting). Decorative. */
  icon?: SFSymbol
}) {
  const muted = useColors().muted
  // iPad pointer (R-64): the row shows the pressed fill while a trackpad or mouse pointer is over it.
  const [hovered, setHovered] = useState(false)
  const row = (pressed: boolean) => (
    <XStack minHeight={56} paddingVertical="$3" paddingLeft="$4" paddingRight="$3" gap="$3" alignItems="center"
      backgroundColor={pressed || selected ? '$groupedBackground' : 'transparent'}>
      {selected ? <YStack position="absolute" left={0} top={8} bottom={8} width={3} borderRadius={2} backgroundColor="$color" /> : null}
      {icon ? <Badge name={icon} /> : null}
      <YStack flex={1} minWidth={0} gap={2}>
        {/* Two lines at most, so a long job name can't push the row to a screenful at large text sizes (PM, 2026-12-18).
            VoiceOver still reads the whole title. */}
        <Text color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="600" numberOfLines={2}>{title}</Text>
        {detail ? <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1" numberOfLines={2}>{detail}</Text> : null}
        {extra}
      </YStack>
      {trailing ? <View style={{ flexShrink: 0, alignItems: 'flex-end' }}>{trailing}</View> : null}
      {onPress ? <RNText style={{ color: muted, fontSize: 20, lineHeight: 24 }}>›</RNText> : null}
      {last ? null : <YStack position="absolute" left={icon ? 64 : '$4'} right={0} bottom={0} height={1} backgroundColor="$borderColor" />}
    </XStack>
  )
  const spoken = accessibilityLabel ?? (detail ? `${title}, ${detail}` : title)
  if (!onPress) return <View accessible accessibilityLabel={spoken}>{row(false)}</View>
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={spoken} accessibilityState={{ selected }} onPress={onPress}
      accessibilityActions={actions?.map((a) => ({ name: a.name, label: a.name }))}
      onAccessibilityAction={actions ? (event) => actions.find((a) => a.name === event.nativeEvent.actionName)?.onAction() : undefined}
      onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}>
      {({ pressed }) => row(pressed || hovered)}
    </Pressable>
  )
}

export function MoneyRow({ label, value, note, total = false, spoken }: { label: string; value: string; note?: string; total?: boolean; spoken?: string }) {
  return (
    <XStack accessible accessibilityLabel={`${spoken ?? label}, ${value === '—' ? 'none' : value}${note ? `. ${note}` : ''}`} justifyContent="space-between"
      alignItems="flex-start" gap="$2" paddingVertical={6} borderTopWidth={total ? 1 : 0} borderColor="$color" paddingTop={total ? '$2' : 6}>
      <YStack flex={1} minWidth={0} gap={2}>
        <Body strong={total}>{label}</Body>
        {note ? <Helper>{note}</Helper> : null}
      </YStack>
      <Amount strong={total}>{value}</Amount>
    </XStack>
  )
}

/**
 * Pick one of a list in the space of one field: looks like a Field (44 pt, radius 12) with a chevron, and opens the
 * iOS action sheet (a popover on iPad, pointed at the field). For lists too long for Choice's chips, like units.
 * [Design-system gap: no select or menu in DESIGN.md yet.]
 */
export function Select<T extends string>({ label, options, value, onChange, disabled = false, basis = 120, describe = (o) => o, speak, accessibilityLabel }: {
  label: string; options: readonly T[]; value: T; onChange: (value: T) => void; disabled?: boolean; basis?: number
  describe?: (option: T) => string
  /** What VoiceOver reads for an option, when it differs from the text shown ("square feet" for "sq ft"). */
  speak?: (option: T) => string
  /** The name VoiceOver reads, when the visible label is too short on its own ("Line 2 unit"). */
  accessibilityLabel?: string
}) {
  const c = useColors()
  const theme = useTheme()
  const name = accessibilityLabel ?? label
  async function open() {
    const shown = options.map((o) => (o === value ? `✓ ${describe(o)}` : describe(o)))
    const pick = (index: number) => { if (index >= 0 && index < options.length && options[index] !== value) onChange(options[index]) }
    if (Platform.OS === 'ios') {
      const anchor = await anchorTag()
      ActionSheetIOS.showActionSheetWithOptions(
        { title: label, options: [...shown, 'Cancel'], cancelButtonIndex: options.length, ...(anchor ? { anchor } : {}) }, pick)
    } else {
      Alert.alert(label, undefined, [...shown.map((text, index) => ({ text, onPress: () => pick(index) })), { text: 'Cancel', style: 'cancel' as const }])
    }
  }
  return (
    <YStack gap="$1" flexGrow={1} flexBasis={basis}>
      <Text color="$color" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight="600" accessible={false}>{label}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${name}, ${speak?.(value) ?? describe(value)}`}
        accessibilityHint="Opens the list to choose from." accessibilityState={{ disabled }} disabled={disabled} onPress={() => void open()}>
        {({ pressed }) => (
          <XStack minHeight={44} paddingLeft={12} paddingRight={10} alignItems="center" justifyContent="space-between" gap="$1"
            backgroundColor={theme.background?.val as string} borderRadius={12} borderWidth={1} borderColor={c.border}
            opacity={disabled ? 0.5 : pressed ? 0.7 : 1}>
            <Text color="$color" fontFamily="$body" fontSize={16} numberOfLines={1} flexShrink={1}>{describe(value)}</Text>
            <Icon name="chevron.up.chevron.down" size={13} color={c.muted} />
          </XStack>
        )}
      </Pressable>
    </YStack>
  )
}

/**
 * A 44-pt icon-only button for compact rows of repeated actions (a line's move, duplicate, remove).
 * The visible icon has no words, so `label` is required and is what VoiceOver reads; `danger` tints a destructive one.
 */
export function IconAction({ name, label, onPress, disabled = false, danger = false }: {
  name: SFSymbol; label: string; onPress: () => void; disabled?: boolean; danger?: boolean
}) {
  const c = useColors()
  const theme = useTheme()
  const tint = danger ? theme.danger?.val as string : c.color
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled}
      onPress={onPress} hitSlop={4}>
      {({ pressed }) => (
        <View style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
          backgroundColor: pressed ? c.border : 'transparent', opacity: disabled ? 0.35 : 1 }}>
          <Icon name={name} size={18} color={tint} />
        </View>
      )}
    </Pressable>
  )
}

/** A row of secondary actions inside a card. */
export function Actions({ children }: { children: ReactNode }) {
  return <XStack flexWrap="wrap" gap="$2">{children}</XStack>
}
