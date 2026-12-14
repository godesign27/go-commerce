// Welcome-to-Pro slideshow card on Home (PRD R-79; D-94 to D-105; design doc DD-92; ux-copy §3.17). PROTOTYPE, test
// builds only (rules in proSlides.ts). One GoCard, one slide at a time, below Needs action; never a sheet or alert.
// Not built here [H]: pausing while under half on screen or under a sheet,
// Switch Control detection (React Native can't read it on iOS; touching or focusing the card pauses it, D-103), the
// "welcome back" framing on re-subscribing (D-100), and the closed state kept with the account (D-100: there's no
// account yet, so it's kept on this device).
import { useEffect, useRef, useState } from 'react'
import { AccessibilityInfo, Alert, AppState, PixelRatio } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { ButtonIcon } from './icons'
import { autoAdvance, proSlides, slideInterval } from './proSlides'
import { Body, Helper, SheetTitle } from './ui'

const SLOT = 130 // points; fits the widest footer control at default text size [H]

export function WelcomeProCard({ onClose }: { onClose: () => void }) {
  const slides = proSlides(false) // no briefing channel is live in any build (D-96)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [playChosen, setPlayChosen] = useState(false)
  const [screenReader, setScreenReader] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [active, setActive] = useState(AppState.currentState === 'active')
  const slide = slides[index]
  const last = index === slides.length - 1
  const largeText = PixelRatio.getFontScale() >= 1.35 // about AX1 [H]
  // The slide area keeps the tallest slide's height, so the footer buttons never move between slides (DD-92).
  const [heights, setHeights] = useState<number[]>([])
  const tallest = heights.length === slides.length ? Math.max(...heights) : undefined

  useEffect(() => {
    void AccessibilityInfo.isScreenReaderEnabled().then(setScreenReader)
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion)
    const subs = [
      AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReader),
      AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion),
      AppState.addEventListener('change', (s) => setActive(s === 'active')),
    ]
    return () => subs.forEach((s) => s.remove())
  }, [])

  // Each slide gets a full interval, restarted whenever it becomes allowed to move again (DD-92 (5)).
  const moving = active && autoAdvance({ index, count: slides.length, paused, screenReader, reduceMotion, playChosen })
  useEffect(() => {
    if (!moving) return
    const timer = setTimeout(() => setIndex((i) => Math.min(i + 1, slides.length - 1)), slideInterval(slide, largeText))
    return () => clearTimeout(timer)
  }, [moving, index])

  // Touching the card, or any control on it, pauses (D-103); it resumes only on Play (Q-195 proposal) [H].
  const pause = () => { if (!paused) setPaused(true) }
  // Whether it was moving when this touch began: the touch itself pauses it, before Pause/Play's own press runs.
  const wasPlaying = useRef(false)
  const go = (to: number) => {
    pause()
    setIndex(to)
    AccessibilityInfo.announceForAccessibility(`${to + 1} of ${slides.length}. ${slides[to].title}`)
  }
  const showPausePlay = !screenReader && !last
  const isPlaying = showPausePlay && !paused && (!reduceMotion || playChosen)

  return (
    <YStack onTouchStart={() => { wasPlaying.current = isPlaying; pause() }}>
      <GoCard>
        <Helper>{`Pro · ${index + 1} of ${slides.length}`}</Helper>
        <YStack minHeight={tallest}>
          {/* Every slide laid out once, hidden, to measure it. */}
          {slides.map((s, i) => (
            <YStack key={s.id} position="absolute" left={0} right={0} opacity={0} pointerEvents="none"
              accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
              onLayout={(e) => { const h = e.nativeEvent.layout.height; setHeights((all) => { const next = [...all]; next[i] = h; return next }) }}>
              <SlideBody title={s.title} line={s.line} showMe={s.showMe} />
            </YStack>
          ))}
          <SlideBody title={slide.title} line={slide.line} showMe={slide.showMe} onShowMe={() => {
            pause()
            // Where M-51 to M-55's "Show me" goes is OQ-57 (9)(a), Q-197; not decided, so the prototype says so.
            Alert.alert('Prototype', 'Where “Show me” goes isn’t decided yet (OQ-57 (9)(a)).')
          }} />
        </YStack>
        {/* Fixed slots, so no control moves when another changes (Pause → Play on touch, Back appearing, Next → Done):
            a tap that pauses the card must still land on the button under the finger. */}
        <XStack gap="$2" flexWrap="wrap">
          <YStack width={SLOT}>
            {index > 0 ? <GoButton label="Back" variant="ghost" size="md" onPress={() => go(index - 1)} /> : null}
          </YStack>
          <YStack width={SLOT}>
            {last
              ? <GoButton label="Done" variant="ghost" size="md" onPress={onClose} />
              : <GoButton label="Next" variant="ghost" size="md" onPress={() => go(index + 1)} />}
          </YStack>
        </XStack>
        <XStack gap="$2" flexWrap="wrap">
          <YStack width={SLOT}>
            {showPausePlay ? (
              <GoButton label={isPlaying ? 'Pause' : 'Play'} variant="ghost" size="md"
                icon={<ButtonIcon name={isPlaying ? 'pause.fill' : 'play.fill'} />}
                onPress={() => {
                  if (wasPlaying.current) setPaused(true)
                  else { setPaused(false); setPlayChosen(true) }
                }} />
            ) : null}
          </YStack>
          <YStack width={SLOT}>
            <GoButton label="Close" variant="ghost" size="md" icon={<ButtonIcon name="xmark" />} onPress={onClose} />
          </YStack>
        </XStack>
      </GoCard>
    </YStack>
  )
}

function SlideBody({ title, line, showMe, onShowMe }: { title: string; line: string; showMe: boolean; onShowMe?: () => void }) {
  return (
    <YStack gap="$3">
      <SheetTitle>{title}</SheetTitle>
      <Body>{line}</Body>
      {showMe ? <GoButton label="Show me" variant="secondary" size="md" onPress={onShowMe ?? (() => undefined)} /> : null}
    </YStack>
  )
}
