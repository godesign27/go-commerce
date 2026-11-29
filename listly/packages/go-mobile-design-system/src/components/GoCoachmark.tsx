import { useCallback, useEffect, useRef, useState, type ComponentRef, type ReactNode, type RefObject } from 'react'
import {
  AccessibilityInfo,
  Animated,
  BackHandler,
  Platform,
  ScrollView,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
  type HostInstance,
  type LayoutChangeEvent,
} from 'react-native'
import { Text, XStack, useTheme } from 'tamagui'
import { metrics } from '../tokens'
import { GoButton } from './GoButton'
import { placeCoachmark, type GoRect } from './coachmarkLayout'

export type { GoRect } from './coachmarkLayout'

export type GoCoachmarkLabels = {
  /** "Tip 1 of 3". Also starts the accessible label: "Tip 1 of 3: <text>". */
  position: (n: number, total: number) => string
  next: string
  /** Shown in place of Next on the last tip. */
  done: string
  skip: string
}

const defaultLabels: GoCoachmarkLabels = {
  position: (n, total) => `Tip ${n} of ${total}`,
  next: 'Next',
  done: 'Got it',
  skip: 'Skip tips',
}

export type GoCoachmarkProps = {
  /** Ref to the host view of the control the tip points at. The bubble measures it and never covers it. */
  targetRef: RefObject<HostInstance | null>
  /** The tip, in plain words. Supplied by the app. */
  text: string
  /** Zero-based position in the set. */
  index: number
  /** Number of tips in the set (at most 3, enforced by the app's tips manager). */
  total: number
  /** Next, or Got it on the last tip. */
  onNext: () => void
  /** Skip tips: the app turns off every remaining tip. */
  onSkip: () => void
  /** Escape, the VoiceOver escape gesture, Android back, or a tap outside (through GoCoachmarkLayer). */
  onDismiss: () => void
  /** The target isn't on screen (unmounted or zero size). The app decides whether to skip the tip. */
  onTargetMissing?: () => void
  /** Localised chrome. Defaults to English. */
  labels?: Partial<GoCoachmarkLabels>
  /** Safe-area insets the bubble must stay inside. */
  insets?: { top: number; bottom: number; left?: number; right?: number }
  /** Window offset of the container the bubble is drawn in. GoCoachmarkLayer supplies it. */
  origin?: RefObject<{ x: number; y: number }>
  /** The bubble's frame in container coordinates, for outside-tap detection. GoCoachmarkLayer supplies it. */
  onFrame?: (frame: GoRect | null) => void
}

const SPACE = metrics.space
const ARROW = SPACE[3]
const RADIUS = metrics.radius[4]
const REMEASURE_MS = 400

function focusOn(node: HostInstance | null | undefined) {
  if (!node) return
  if (Platform.OS === 'web') {
    // A wrapping view isn't focusable on the web; focus the first focusable control inside it.
    const el = node as unknown as HTMLElement
    const focusable = el.matches?.('button, a, input, [tabindex]') ? el : el.querySelector?.<HTMLElement>('button, a, input, [tabindex]')
    focusable?.focus?.()
  }
  else AccessibilityInfo.sendAccessibilityEvent(node, 'focus')
}

function useReduceMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    let live = true
    AccessibilityInfo.isReduceMotionEnabled().then((value) => live && setReduce(value))
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce)
    return () => {
      live = false
      sub.remove()
    }
  }, [])
  return reduce
}

const sameRect = (a: GoRect | null, b: GoRect | null) =>
  a === b || (!!a && !!b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height)

/**
 * A first-run tip pointing at one control (DESIGN.md, "First-run tips"). Draw it through GoCoachmarkLayer, which
 * adds outside-tap dismissal. It sits above or below the target, flips when it doesn't fit, re-anchors on rotation,
 * resize and Dynamic Type, and never blocks the rest of the screen.
 */
export function GoCoachmark({
  targetRef,
  text,
  index,
  total,
  onNext,
  onSkip,
  onDismiss,
  onTargetMissing,
  labels: labelOverrides,
  insets,
  origin,
  onFrame,
}: GoCoachmarkProps) {
  const theme = useTheme()
  const labels = { ...defaultLabels, ...labelOverrides }
  const window = useWindowDimensions()
  const reduceMotion = useReduceMotion()
  const [target, setTarget] = useState<GoRect | null>(null)
  const [bubbleHeight, setBubbleHeight] = useState(0)
  const opacity = useRef(new Animated.Value(0)).current
  const labelRef = useRef<ComponentRef<typeof View>>(null)
  const lastTarget = useRef(targetRef)
  lastTarget.current = targetRef
  const missingReported = useRef(-1)

  const position = labels.position(index + 1, total)
  const accessibleLabel = `${position}: ${text}`
  const last = index + 1 >= total

  // Measure the target now, whenever the window, its orientation or the text size changes, and on a short
  // interval so the bubble follows the control if the screen scrolls.
  const measure = useCallback(() => {
    const node = targetRef.current
    const report = () => {
      setTarget(null)
      if (missingReported.current !== index) {
        missingReported.current = index
        onTargetMissing?.()
      }
    }
    if (!node) return report()
    node.measureInWindow((x, y, width, height) => {
      if (!width && !height) return report()
      const o = origin?.current ?? { x: 0, y: 0 }
      const next = { x: x - o.x, y: y - o.y, width, height }
      setTarget((prev) => (sameRect(prev, next) ? prev : next))
    })
  }, [targetRef, origin, index, onTargetMissing])

  useEffect(() => {
    measure()
    const id = setInterval(measure, REMEASURE_MS)
    return () => clearInterval(id)
  }, [measure, window.width, window.height, window.fontScale])

  const placement = target
    ? placeCoachmark({
        target,
        bubbleHeight,
        container: { width: window.width, height: window.height },
        insets,
        margin: SPACE[4],
        gap: SPACE[3],
        arrow: ARROW,
        radius: RADIUS,
      })
    : null
  const ready = !!placement && bubbleHeight > 0

  useEffect(() => {
    if (!placement || !ready) return onFrame?.(null)
    onFrame?.({
      x: placement.left,
      y: placement.top,
      width: placement.width,
      height: placement.maxHeight === undefined ? bubbleHeight : Math.min(bubbleHeight, placement.maxHeight),
    })
  })

  // Fade in each tip (instantly with Reduce Motion), announce it and move screen-reader focus to it.
  useEffect(() => {
    if (!ready) return
    opacity.setValue(reduceMotion ? 1 : 0)
    if (!reduceMotion) Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: Platform.OS !== 'web' }).start()
    AccessibilityInfo.announceForAccessibility(accessibleLabel)
    const id = setTimeout(() => focusOn(labelRef.current), 120)
    return () => clearTimeout(id)
    // Re-run per tip, not per re-measure.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, index, text])

  // Focus goes back to the control the last tip pointed at.
  useEffect(() => () => focusOn(lastTarget.current.current), [])

  // Escape (web, hardware keyboards through react-native-web) and Android back close the tip.
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onDismiss()
      document.addEventListener('keydown', onKey)
      return () => document.removeEventListener('keydown', onKey)
    }
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onDismiss()
      return true
    })
    return () => sub.remove()
  }, [onDismiss])

  if (!placement) return null

  const surface = theme.surface?.val
  const border = theme.borderColor?.val
  const arrowStyle = {
    position: 'absolute' as const,
    left: placement.arrowLeft,
    width: ARROW,
    height: ARROW,
    backgroundColor: surface,
    borderColor: border,
    transform: [{ rotate: '45deg' }],
    ...(placement.side === 'below'
      ? { top: -ARROW / 2, borderTopWidth: 1, borderLeftWidth: 1 }
      : { bottom: -ARROW / 2, borderBottomWidth: 1, borderRightWidth: 1 }),
  }

  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: metrics.zIndex[2] }}>
      <Animated.View
        onAccessibilityEscape={onDismiss}
        style={{
          position: 'absolute',
          top: placement.top,
          left: placement.left,
          width: placement.width,
          maxHeight: placement.maxHeight,
          opacity: ready ? opacity : 0,
          backgroundColor: surface,
          borderColor: border,
          borderWidth: 1,
          borderRadius: RADIUS,
          shadowColor: theme.color?.val,
          shadowOpacity: 0.16,
          shadowRadius: SPACE[3],
          shadowOffset: { width: 0, height: SPACE[1] },
          elevation: 6,
        }}
      >
        <View style={arrowStyle} />
        <ScrollView
          scrollEnabled={placement.maxHeight !== undefined}
          bounces={false}
          style={{ borderRadius: RADIUS }}
          contentContainerStyle={{ padding: SPACE[4], gap: SPACE[3] }}
          onContentSizeChange={(_, height) => setBubbleHeight(height)}
        >
          <View
            ref={labelRef}
            accessible
            focusable={Platform.OS === 'web'}
            accessibilityRole="text"
            accessibilityLabel={accessibleLabel}
            style={{ gap: SPACE[1] }}
          >
            <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1" fontWeight="$2">
              {position}
            </Text>
            <Text color="$color" fontFamily="$body" fontSize="$2" lineHeight="$2">
              {text}
            </Text>
          </View>
          <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$2">
            <GoButton label={labels.skip} onPress={onSkip} variant="ghost" size="md" />
            <GoButton label={last ? labels.done : labels.next} onPress={onNext} size="md" />
          </XStack>
        </ScrollView>
      </Animated.View>
    </View>
  )
}

export type GoCoachmarkLayerProps = {
  children: ReactNode
  /** The tip to show, or null for none. */
  tip: Omit<GoCoachmarkProps, 'origin' | 'onFrame'> | null
}

/**
 * Wrap the app (or a screen) once. Draws the current tip above the content and closes it when someone taps
 * anywhere outside the bubble. The tap still reaches what was tapped, so the tip never blocks the screen.
 */
export function GoCoachmarkLayer({ children, tip }: GoCoachmarkLayerProps) {
  const layerRef = useRef<ComponentRef<typeof View>>(null)
  const origin = useRef({ x: 0, y: 0 })
  const frame = useRef<GoRect | null>(null)
  const dismiss = useRef(tip?.onDismiss)
  dismiss.current = tip?.onDismiss

  const outside = useCallback((pageX: number, pageY: number) => {
    const f = frame.current
    if (!f) return false
    const x = pageX - origin.current.x
    const y = pageY - origin.current.y
    return x < f.x || x > f.x + f.width || y < f.y || y > f.y + f.height
  }, [])

  // On the web, presses don't all go through the responder system, so listen on the document instead.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined' || !tip) return
    const onDown = (e: PointerEvent) => {
      if (outside(e.clientX, e.clientY)) dismiss.current?.()
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [tip, outside])

  const onCapture = (e: GestureResponderEvent) => {
    if (Platform.OS !== 'web' && tip && outside(e.nativeEvent.pageX, e.nativeEvent.pageY)) dismiss.current?.()
    return false // never take the touch: it still reaches the control underneath
  }

  const onLayout = (_: LayoutChangeEvent) =>
    layerRef.current?.measureInWindow((x, y) => {
      origin.current = { x, y }
    })

  return (
    <View ref={layerRef} style={{ flex: 1 }} onLayout={onLayout} onStartShouldSetResponderCapture={onCapture}>
      {children}
      {tip ? (
        <GoCoachmark
          {...tip}
          origin={origin}
          onFrame={(f) => {
            frame.current = f
          }}
        />
      ) : null}
    </View>
  )
}
