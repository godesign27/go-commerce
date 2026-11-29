// Pure placement maths for GoCoachmark. No React Native imports, so validate.mjs can check it under Node.

export type GoRect = { x: number; y: number; width: number; height: number }

export type CoachmarkPlacement = {
  /** Which side of the target the bubble sits on. */
  side: 'above' | 'below'
  /** Bubble position, in the same coordinates as the target. */
  top: number
  left: number
  width: number
  /** Set when the bubble is taller than the space on either side; the bubble scrolls instead of covering the target. */
  maxHeight: number | undefined
  /** Arrow offset from the bubble's left edge, so it points at the target's centre. */
  arrowLeft: number
  /** The target is scrolled fully out of view: the bubble waits at that edge, pointing towards it. */
  offscreen: boolean
}

export type CoachmarkLayoutInput = {
  target: GoRect
  /** Measured bubble height (0 before the first layout). */
  bubbleHeight: number
  container: { width: number; height: number }
  /** Safe-area insets the bubble must stay inside. left/right matter where a camera sits on the side (iPhone Duo). */
  insets?: { top: number; bottom: number; left?: number; right?: number }
  /** Widest the bubble gets. */
  maxWidth?: number
  /** Screen gutter (DESIGN.md: 16). */
  margin?: number
  /** Space between the target and the bubble, which the arrow sits in. */
  gap?: number
  /** Arrow square size before rotation. */
  arrow?: number
  /** Bubble corner radius, so the arrow never sits on a corner. */
  radius?: number
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max))

/**
 * Below the target when the bubble fits there, above when it doesn't, and otherwise on the roomier side with a
 * capped height. The bubble never overlaps the target's rectangle.
 */
export function placeCoachmark({
  target,
  bubbleHeight,
  container,
  insets = { top: 0, bottom: 0 },
  maxWidth = 320,
  margin = 16,
  gap = 12,
  arrow = 12,
  radius = 12,
}: CoachmarkLayoutInput): CoachmarkPlacement {
  const insetLeft = insets.left ?? 0
  const insetRight = insets.right ?? 0
  const width = Math.max(0, Math.min(maxWidth, container.width - insetLeft - insetRight - margin * 2))
  const targetBottom = target.y + target.height
  const spaceBelow = container.height - insets.bottom - margin - targetBottom - gap
  const spaceAbove = target.y - insets.top - margin - gap

  let side: CoachmarkPlacement['side']
  let maxHeight: number | undefined
  if (bubbleHeight <= spaceBelow) side = 'below'
  else if (bubbleHeight <= spaceAbove) side = 'above'
  else {
    side = spaceBelow >= spaceAbove ? 'below' : 'above'
    maxHeight = Math.max(0, side === 'below' ? spaceBelow : spaceAbove)
  }

  const visibleTop = insets.top + margin
  const visibleBottom = container.height - insets.bottom - margin
  const offscreen = targetBottom <= insets.top || target.y >= container.height - insets.bottom
  if (offscreen) {
    // Wait at the edge nearest the control, pointing at it, until it scrolls into view.
    side = target.y >= container.height - insets.bottom ? 'above' : 'below'
    maxHeight = Math.max(0, visibleBottom - visibleTop)
  }

  const height = maxHeight === undefined ? bubbleHeight : Math.min(bubbleHeight, maxHeight)
  let top = side === 'below' ? targetBottom + gap : target.y - gap - height
  if (offscreen) top = side === 'above' ? visibleBottom - height : visibleTop
  const centre = target.x + target.width / 2
  const left = clamp(centre - width / 2, insetLeft + margin, container.width - insetRight - margin - width)
  const arrowLeft = clamp(centre - left - arrow / 2, radius, width - radius - arrow)

  return { side, top, left, width, maxHeight, arrowLeft, offscreen }
}

/** True when two rectangles share any area. Used by validation to prove the bubble never covers its target. */
export const rectsOverlap = (a: GoRect, b: GoRect) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
