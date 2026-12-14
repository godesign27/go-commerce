// iPad popovers point at the control that opened them (R-64; Q-155). PM, 2026-12-14: "do all 3 items".
// On iPad, the share chooser (an action sheet) and the share sheet are popovers. Without an anchor, UIKit points them at
// the middle of the screen's bottom edge, away from the Share button. Keel records where the operator last touched
// (always on the control that opened the popover) and moves a 1-point invisible view there, which both popovers can
// use: ActionSheetIOS needs a view, the share sheet a rectangle. On iPhone both are ignored (action sheets slide up).
// A popover opened without a touch (VoiceOver or Switch Control activation, a keyboard) has no fresh touch: a touch
// counts only if it's under a second old and hasn't been used, so a stale one is never pointed at (accessibility-review
// §9, finding 10). Those fall back to UIKit's default place [H]. Pointing them at the control itself needs each control's
// view measured; not done yet.
import { useState, type ReactNode } from 'react'
import { findNodeHandle, View, type GestureResponderEvent } from 'react-native'

type Point = { x: number; y: number }
const FRESH_MS = 1000
let last: (Point & { at: number }) | null = null
let anchorView: Parameters<typeof findNodeHandle>[0] = null
let place: ((point: Point) => void) | null = null

/** Wraps the whole app: notes each touch's position and holds the anchor view. */
export function PopoverAnchorRoot({ children }: { children: ReactNode }) {
  const [at, setAt] = useState<Point>({ x: 0, y: 0 })
  place = setAt
  const note = (event: GestureResponderEvent) => { last = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY, at: Date.now() } }
  return (
    <View style={{ flex: 1 }} onTouchStart={note}>
      {children}
      <View ref={(view) => { anchorView = view }} collapsable={false} pointerEvents="none" importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden style={{ position: 'absolute', left: at.x, top: at.y, width: 1, height: 1 }} />
    </View>
  )
}

/** Moves the anchor to the last touch and waits for it to be laid out. */
async function settle(): Promise<Point | null> {
  const touch = last
  last = null // used once
  if (!touch || !place || Date.now() - touch.at > FRESH_MS) return null
  const point = { x: touch.x, y: touch.y }
  place(point)
  await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
  return point
}

/** For ActionSheetIOS's `anchor`: the native view at the last touch, or undefined. */
export async function anchorTag(): Promise<number | undefined> {
  const point = await settle()
  if (!point || !anchorView) return undefined
  return findNodeHandle(anchorView) ?? undefined
}

/** For expo-sharing's `anchor`: a 1-point rectangle at the last touch, in window points, or undefined. */
export async function anchorRect(): Promise<{ x: number; y: number; width: number; height: number } | undefined> {
  const point = await settle()
  return point ? { x: point.x, y: point.y, width: 1, height: 1 } : undefined
}
