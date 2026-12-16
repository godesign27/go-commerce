// Welcome-to-Pro slideshow card on Home (PRD R-79; D-94 to D-110; design doc DD-92, DD-104; ux-copy §3.17). PROTOTYPE,
// test builds only (rules in proSlides.ts). PM, 2026-12-15: no Back, Next, Play or Pause; swipe between slides, or tap
// the left or right half of the picture (PM, 2026-12-16); an
// "x" in the top right closes it; it always moves on after 10 seconds and loops.
// Kept so it works for everyone [H]: a finger held on the card stops it changing (so "Show me" can be tapped, D-103);
// with VoiceOver on it never moves by itself, and swiping up or down steps through the slides (an adjustable element);
// with Reduce Motion on, slides change without sliding. It moves only while the app is active, at least half the card
// is on screen and no tip is over Home, and it comes back at the slide last shown (DD-92 (5)).
// Not built [H]: closed state kept with the account (kept on this phone), "welcome back" wording, Switch Control.
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { AccessibilityInfo, Animated, AppState, PanResponder, Pressable, View, useWindowDimensions } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoCard } from '@go-commerce/mobile-design-system'
import { Icon } from './icons'
import { useColors } from './colors'
import { ILLUSTRATION_HEIGHT, ProIllustration } from './ProIllustrations'
import { readNumber, writeNumber } from './drafts'
import { SLIDE_MS, autoAdvance, proSlides, stepSlide, type ProSlide } from './proSlides'
import { Body, Helper, SheetTitle } from './ui'

/** Where the slideshow was left (DD-92: "at the slide last shown") [H — kept on this phone]. */
export const PRO_SLIDE_INDEX = 'pro_slides_index'

export function WelcomeProCard({ onClose, onShowMe, covered = false }: {
  onClose: () => void
  /** Show me (PM, 2026-12-15): every job and AI drafts → New; the link slide → the latest estimate, or New. */
  onShowMe: (id: ProSlide['id']) => void
  /** Something is over Home (a first-run tip), so the slides wait (DD-92 (5)). */
  covered?: boolean
}) {
  const slides = proSlides(false) // no briefing channel is live in any build (D-96)
  const [index, setIndexState] = useState(0)
  const [restored, setRestored] = useState(false)
  const [holding, setHolding] = useState(false)
  const [screenReader, setScreenReader] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [active, setActive] = useState(AppState.currentState === 'active')
  const slide = slides[index]

  useEffect(() => {
    void readNumber(PRO_SLIDE_INDEX).then((i) => {
      if (i !== null) setIndexState(Math.max(0, Math.min(i, slides.length - 1)))
      setRestored(true)
    })
    void AccessibilityInfo.isScreenReaderEnabled().then(setScreenReader)
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion)
    const subs = [
      AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReader),
      AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion),
      AppState.addEventListener('change', (s) => setActive(s === 'active')),
    ]
    return () => subs.forEach((s) => s.remove())
  }, [])

  // Slides slide in from the side they came from; with Reduce Motion they just change.
  const shift = useRef(new Animated.Value(0)).current
  const go = (by: 1 | -1, announce: boolean) => {
    setIndexState((i) => {
      const next = stepSlide(i, slides.length, by)
      void writeNumber(PRO_SLIDE_INDEX, next)
      if (announce) AccessibilityInfo.announceForAccessibility(`${next + 1} of ${slides.length}. ${slides[next].title}`)
      return next
    })
    if (!reduceMotion) {
      shift.setValue(by * 40)
      Animated.timing(shift, { toValue: 0, duration: 220, useNativeDriver: true }).start()
    }
  }

  // At least half the card on screen (DD-92 (5)): checked once a second, since Home's scrolling isn't passed down.
  const box = useRef<ComponentRef<typeof View>>(null)
  const screen = useWindowDimensions()
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const timer = setInterval(() => {
      box.current?.measureInWindow((_x, y, _w, h) => {
        if (h <= 0) return
        setVisible(Math.min(y + h, screen.height) - Math.max(y, 0) >= h / 2)
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [screen.height])

  // A full 10 seconds on each slide, restarted whenever it changes or may move again.
  const moving = restored && active && visible && !covered && autoAdvance({ holding, screenReader })
  useEffect(() => {
    if (!moving) return
    const timer = setTimeout(() => go(1, false), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [moving, index])

  // A sideways swipe changes the slide; an up-and-down drag is left to Home's scrolling.
  const swipe = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
    onPanResponderTerminationRequest: () => false,
    onPanResponderRelease: (_e, g) => { if (Math.abs(g.dx) > 40) goRef.current(g.dx < 0 ? 1 : -1, true) },
  })).current
  const goRef = useRef(go)
  goRef.current = go

  // The slide area keeps the tallest slide's height, so Home below doesn't jump between slides (DD-92).
  const [heights, setHeights] = useState<number[]>([])
  const tallest = heights.length === slides.length ? Math.max(...heights) : undefined

  return (
    <View ref={box} collapsable={false} {...swipe.panHandlers}
      onTouchStart={() => setHolding(true)} onTouchEnd={() => setHolding(false)} onTouchCancel={() => setHolding(false)}>
      <GoCard>
        <XStack justifyContent="space-between" alignItems="center">
          <Helper>{`Pro · ${index + 1} of ${slides.length}`}</Helper>
          <Pressable onPress={onClose} hitSlop={8} accessibilityRole="button" accessibilityLabel="Close"
            accessibilityHint="Hides these messages about Pro."
            style={({ pressed }) => ({ width: 44, height: 44, marginTop: -10, marginRight: -10, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.5 : 1 })}>
            <Icon name="xmark" size={18} />
          </Pressable>
        </XStack>
        <YStack minHeight={tallest} overflow="hidden">
          {/* Every slide laid out once, hidden, to measure it. */}
          {slides.map((s, i) => (
            <YStack key={s.id} position="absolute" left={0} right={0} opacity={0} pointerEvents="none"
              accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
              onLayout={(e) => { const h = e.nativeEvent.layout.height; setHeights((all) => { const next = [...all]; next[i] = h; return next }) }}>
              <SlideBody slide={s} />
            </YStack>
          ))}
          <Animated.View style={{ transform: [{ translateX: shift }] }}>
            <SlideBody slide={slide} count={slides.length} index={index}
              tapNames={!screenReader} onStep={(by) => go(by, true)} onShowMe={() => onShowMe(slide.id)} />
          </Animated.View>
        </YStack>
      </GoCard>
    </View>
  )
}

function SlideBody({ slide, index, count, tapNames = false, onStep, onShowMe }: {
  slide: ProSlide; index?: number; count?: number; tapNames?: boolean; onStep?: (by: 1 | -1) => void; onShowMe?: () => void
}) {
  return (
    <YStack gap="$3">
      <View>
        <ProIllustration id={slide.id} />
        {onStep ? (
          <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, flexDirection: 'row' }}>
            <TapHalf name="Previous" named={tapNames} onTap={() => onStep(-1)} />
            <TapHalf name="Next" named={tapNames} onTap={() => onStep(1)} />
          </View>
        ) : null}
      </View>
      {/* One adjustable element for VoiceOver: swipe up or down to step through the slides. */}
      <YStack gap="$3" accessible={!!onStep} accessibilityRole="adjustable"
        accessibilityLabel={`${slide.title}. ${slide.line}`}
        accessibilityValue={index !== undefined && count ? { text: `${index + 1} of ${count}` } : undefined}
        accessibilityHint="Swipe up or down for the other messages about Pro."
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => onStep?.(e.nativeEvent.actionName === 'increment' ? 1 : -1)}>
        <SheetTitle>{slide.title}</SheetTitle>
        <Body>{slide.line}</Body>
      </YStack>
      {/* On the picture but last in the order, so VoiceOver reads the slide before its action. */}
      {slide.showMe && onShowMe ? <ShowMeIcon onPress={onShowMe} /> : null}
    </YStack>
  )
}

/**
 * "Show me" as an icon on the picture's bottom right corner, so no slide needs a button row (PM, 2026-12-16: "move the
 * show me button to be an icon on the graphic to shorten the height for all slides"). Outlined like the app's other round
 * buttons, so it doesn't read as part of the filled artwork [H]. 44 pt; still named "Show me".
 */
function ShowMeIcon({ onPress }: { onPress: () => void }) {
  const c = useColors()
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Show me"
      style={({ pressed }) => ({ position: 'absolute', right: 0, top: ILLUSTRATION_HEIGHT - 44, width: 44, height: 44, borderRadius: 22,
        borderWidth: 1.5, borderColor: c.color, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.5 : 1 })}>
      <Icon name="arrow.up.right" size={18} />
    </Pressable>
  )
}

/**
 * Half of the picture: a tap goes back (left) or on (right), so swiping isn't the only way (WCAG 2.5.1; SL-1, Q-203; PM
 * 2026-12-16, "Add the tap"). A long hold only holds the slide: lifting the finger doesn't change it. Named for Voice
 * Control and Switch Control [H]; hidden from VoiceOver, which steps through the slide's adjustable text instead.
 */
function TapHalf({ name, named, onTap }: { name: string; named: boolean; onTap: () => void }) {
  return (
    <Pressable onPress={onTap} onLongPress={() => undefined} delayLongPress={350} style={{ flex: 1 }}
      accessible={named} accessibilityElementsHidden={!named} importantForAccessibility={named ? 'yes' : 'no-hide-descendants'}
      accessibilityRole="button" accessibilityLabel={name} />
  )
}
