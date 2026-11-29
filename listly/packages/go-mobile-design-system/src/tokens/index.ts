import { createFont, createTokens, isWeb } from 'tamagui'

// Shared by every GO app. Only the accent colour differs per app (see src/themes and DESIGN.md).
export const metrics = {
  space: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32 },
  // 3 = cards, 4 = photos, 5 = big photo, 6 = glass footer and sheets, pill = buttons.
  radius: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 28, pill: 999 },
  // 4 = minimum touch target and small button (44 pt), 6 = main action button (56 pt).
  size: { 0: 0, 1: 24, 2: 32, 3: 40, 4: 44, 5: 52, 6: 56 },
  zIndex: { 0: 0, 1: 10, 2: 100 },
  color: {},
} as const

export const tokens = createTokens(metrics)

const family = isWeb ? 'system-ui, sans-serif' : 'System'

const body = createFont({
  family,
  size: { 1: 14, 2: 16, 3: 17, 4: 20, true: 16 },
  lineHeight: { 1: 20, 2: 24, 3: 24, 4: 28, true: 24 },
  weight: { 1: '400', 2: '600', 3: '700', true: '400' },
  letterSpacing: { 1: 0 },
})

/** iOS-style heading scale: 1 section (17), 2 sheet title (22), 3 screen title (28), 4 greeting (30), 5 large title (34). */
const heading = createFont({
  family,
  size: { 1: 17, 2: 22, 3: 28, 4: 30, 5: 34, true: 28 },
  lineHeight: { 1: 22, 2: 28, 3: 34, 4: 36, 5: 41, true: 34 },
  weight: { 1: '600', 2: '700', 3: '700', 4: '700', 5: '700', true: '700' },
  letterSpacing: { 1: 0, 2: -0.2, 3: -0.4, 4: -0.5, 5: -0.6, true: -0.4 },
})

export const fonts = { body, heading }
