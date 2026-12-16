// First-run tips (PRD R-61, D-10; design DD-06; copy ux-copy.md §4). PM, 2026-12-11: "R-61 tips, as specified".
// The first time someone opens a key screen, a tip points at one control at a time: "Tip n of N", Next (Got it on the
// last) and Skip tips. At most 3 per screen. A tap outside closes that screen's tips. Skip tips turns off the rest.
// My Biz → Help → Show tips again resets them.
// [H — eng lead]: R-61 saves the seen state to the account; there are no accounts in this build, so it's kept on this
// device (keel_flags) and deleting the app resets it. Tips show in the real app only, not in sample records [H].
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react'
import { AccessibilityInfo, Modal, Pressable, Text, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { XStack, YStack } from 'tamagui'
import { GoButton } from '@go-commerce/mobile-design-system'
import { readFlag, setFlag, writeFlag } from './drafts'
import { useColors } from './colors'

export type TipScreen = 'home' | 'new' | 'draft' | 'review'
export type Tip = { id: string; text: string }

const SCREENS: TipScreen[] = ['home', 'new', 'draft', 'review']
const seenFlag = (screen: TipScreen) => `tips.seen.${screen}`
const OFF_FLAG = 'tips.off'
const MAX_TIPS = 3

/** My Biz → Help → Show tips again. */
export async function resetTips(): Promise<void> {
  await writeFlag(OFF_FLAG, false)
  for (const screen of SCREENS) await writeFlag(seenFlag(screen), false)
}

// Controls a tip can point at, by id. Only one screen is open at a time, so ids stay simple.
const anchors = new Map<string, ComponentRef<typeof View>>()

/** Marks a control a tip can point at. The wrapper adds no layout of its own. */
export function TipAnchor({ id, children, flex }: { id: string; children: ReactNode; flex?: number }) {
  return (
    <View collapsable={false} style={flex === undefined ? undefined : { flex }}
      ref={(view) => { if (view) anchors.set(id, view); else anchors.delete(id) }}>
      {children}
    </View>
  )
}

type Box = { x: number; y: number; width: number; height: number }

function measure(id: string): Promise<Box | null> {
  const view = anchors.get(id)
  if (!view) return Promise.resolve(null)
  return new Promise((resolve) => view.measureInWindow((x: number, y: number, width: number, height: number) =>
    resolve(width > 0 && height > 0 ? { x, y, width, height } : null)))
}

/**
 * Shows a screen's tips once, the first time it opens. Render it anywhere on the screen; it draws over everything.
 * `tips` is read when the tips open; a tip whose control isn't on screen is left out.
 */
export function FirstRunTips({ screen, tips, enabled = true, onShowing }: { screen: TipScreen; tips: Tip[]; enabled?: boolean
  /** Told when a tip is over the screen, and when it's gone (the welcome-to-Pro slides wait meanwhile, DD-92 (5)). */
  onShowing?: (showing: boolean) => void }) {
  const [shown, setShown] = useState<Tip[] | null>(null)
  const [index, setIndex] = useState(0)
  const [box, setBox] = useState<Box | null>(null)
  const [reduceMotion, setReduceMotion] = useState(false)
  const latest = useRef(tips)
  latest.current = tips
  const window = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const c = useColors()

  useEffect(() => {
    if (!enabled) return
    let live = true
    // A short wait so the screen has laid out (and isn't still sliding in) before measuring.
    const timer = setTimeout(async () => {
      if (await readFlag(OFF_FLAG) || await readFlag(seenFlag(screen))) return
      const present: Tip[] = []
      for (const tip of latest.current.slice(0, MAX_TIPS)) if (await measure(tip.id)) present.push(tip)
      if (!live || present.length === 0) return
      setReduceMotion(await AccessibilityInfo.isReduceMotionEnabled())
      setIndex(0)
      setShown(present)
    }, 700)
    return () => { live = false; clearTimeout(timer) }
  }, [enabled, screen])

  const tip = shown?.[index]
  useEffect(() => { onShowing?.(!!tip) }, [!!tip])
  // Re-anchor when the tip changes, or on rotation and iPad resizing (R-61, R-63).
  useEffect(() => {
    if (!tip) return
    let live = true
    void measure(tip.id).then((next) => { if (live) setBox(next) })
    return () => { live = false }
  }, [tip?.id, window.width, window.height])

  useEffect(() => {
    if (tip && shown) AccessibilityInfo.announceForAccessibility(`Tip ${index + 1} of ${shown.length}: ${tip.text}`)
  }, [tip?.id])

  function close(off = false) {
    setShown(null)
    void setFlag(seenFlag(screen))
    if (off) void setFlag(OFF_FLAG)
  }

  if (!shown || !tip || !box) return null
  const last = index === shown.length - 1
  const width = Math.min(window.width - insets.left - insets.right - 32, 360)
  const centre = box.x + box.width / 2
  const left = Math.max(insets.left + 16, Math.min(centre - width / 2, window.width - insets.right - 16 - width))
  const below = box.y + box.height / 2 < window.height / 2
  // A control taller than 40% of the screen (the estimate preview) has no room beside it: the tip sits just inside
  // its top, with no arrow, and the ring still shows what it's about.
  const tall = box.height > window.height * 0.4
  const gap = 12
  const ring = 6
  const arrowLeft = Math.max(16, Math.min(centre - left - 8, width - 32))
  return (
    <Modal transparent visible animationType={reduceMotion ? 'none' : 'fade'} onRequestClose={() => close()} statusBarTranslucent>
      {/* A tap outside closes this screen's tips (DD-06). Nothing is dimmed, so the screen stays readable. */}
      <Pressable accessibilityLabel="Close tips" accessibilityHint="Closes the tips for this screen."
        style={{ position: 'absolute', inset: 0 }} onPress={() => close()} />
      {/* A ring around the control, never over it. */}
      <View pointerEvents="none" style={{
        position: 'absolute', left: box.x - ring, top: box.y - ring, width: box.width + ring * 2, height: box.height + ring * 2,
        borderRadius: Math.min(28, (box.height + ring * 2) / 2), borderWidth: 3, borderColor: c.action,
      }} />
      <View accessibilityViewIsModal style={{
        position: 'absolute', left, width,
        ...(tall ? { top: Math.max(box.y, 60) + gap }
          : below ? { top: box.y + box.height + ring + gap } : { bottom: window.height - box.y + ring + gap }),
      }}>
        {!tall && <View pointerEvents="none" style={{
          position: 'absolute', left: arrowLeft, width: 16, height: 16, backgroundColor: c.color,
          transform: [{ rotate: '45deg' }], ...(below ? { top: -7 } : { bottom: -7 }),
        }} />}
        <YStack backgroundColor={c.color} borderRadius={16} padding="$3" gap="$2"
          shadowColor="#000" shadowOpacity={0.2} shadowRadius={14} shadowOffset={{ width: 0, height: 6 }}>
          <Text style={{ color: c.surface, opacity: 0.8, fontSize: 13, lineHeight: 18, fontWeight: '600' }}>
            {`Tip ${index + 1} of ${shown.length}`}</Text>
          <Text style={{ color: c.surface, fontSize: 17, lineHeight: 24 }}>{tip.text}</Text>
          <XStack justifyContent="space-between" alignItems="center" gap="$2" flexWrap="wrap">
            <Pressable accessibilityRole="button" accessibilityHint="Turns off all remaining tips." hitSlop={8}
              onPress={() => close(true)} style={{ minHeight: 44, justifyContent: 'center', paddingRight: 8 }}>
              <Text style={{ color: c.surface, fontSize: 15, fontWeight: '600', textDecorationLine: 'underline' }}>Skip tips</Text>
            </Pressable>
            <GoButton label={last ? 'Got it' : 'Next'} variant="secondary" size="md"
              onPress={() => (last ? close() : setIndex(index + 1))} />
          </XStack>
        </YStack>
      </View>
    </Modal>
  )
}
