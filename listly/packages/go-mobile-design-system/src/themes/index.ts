export type GoThemeName = 'light' | 'dark'

/** Each GO app picks one accent. Everything else in the system is shared (DESIGN.md, "Colour"). */
export type GoAccent = 'listly' | 'emerald' | 'keel'

export type GoTheme = {
  /** Plain screens. */
  background: string
  /** Grouped screens (lists of cards) sit on this, so cards stand out. */
  groupedBackground: string
  /** Cards, sheets and the solid footer. */
  surface: string
  color: string
  /** Secondary text: helper lines, metadata. At least 4.5:1 on surface and background. */
  mutedColor: string
  borderColor: string
  /** The accent. The only colour that means "act". */
  actionBackground: string
  actionPressed: string
  actionColor: string
  /** Status only, never a call to action. */
  success: string
  successSoft: string
  danger: string
}

// Listly blue (from listly/global.css). Cool slate neutrals.
const listly = {
  light: {
    background: '#FFFFFF',
    groupedBackground: '#F1F5F9',
    surface: '#FFFFFF',
    color: '#0F172A',
    mutedColor: '#525D6C',
    borderColor: '#E2E8F0',
    actionBackground: '#1F5FD6',
    actionPressed: '#1A4FB2',
    actionColor: '#FFFFFF',
    success: '#16733F',
    successSoft: '#E3F5EA',
    danger: '#B42318',
  },
  dark: {
    background: '#020817',
    groupedBackground: '#020817',
    surface: '#0B1222',
    color: '#F8FAFC',
    mutedColor: '#94A3B8',
    borderColor: '#1E293B',
    actionBackground: '#7AAEFF',
    actionPressed: '#5296FF',
    actionColor: '#06162E',
    success: '#63D69B',
    successSoft: '#0F2E1E',
    danger: '#FF8A80',
  },
} satisfies Record<GoThemeName, GoTheme>

// Emerald Cyber, the original GO palette. Action colours are tuned for text contrast.
const emerald = {
  light: {
    background: '#FCFDFD',
    groupedBackground: '#E9F1EE',
    surface: '#F0F6F4',
    color: '#232925',
    mutedColor: '#45574F',
    borderColor: '#627C72',
    actionBackground: '#006840',
    actionPressed: '#005333',
    actionColor: '#FFFFFF',
    success: '#16733F',
    successSoft: '#E3F5EA',
    danger: '#B42318',
  },
  dark: {
    background: '#040605',
    groupedBackground: '#040605',
    surface: '#182420',
    color: '#EAF0EE',
    mutedColor: '#9DB3AA',
    borderColor: '#79958A',
    actionBackground: '#38DD98',
    actionPressed: '#26C987',
    actionColor: '#082219',
    success: '#63D69B',
    successSoft: '#0F2E1E',
    danger: '#FF8A80',
  },
} satisfies Record<GoThemeName, GoTheme>

// Keel plum. Hue 302°, clear of Listly blue (219°), success green (146°) and danger red (4°).
// Neutrals are Listly's cool slate set, so only the accent differs between the two apps.
const keel = {
  light: {
    ...listly.light,
    actionBackground: '#8E2C8A',
    actionPressed: '#74226F',
    actionColor: '#FFFFFF',
  },
  dark: {
    ...listly.dark,
    actionBackground: '#F09AE9',
    actionPressed: '#E77FDF',
    actionColor: '#2E0A2C',
  },
} satisfies Record<GoThemeName, GoTheme>

export const goThemes = { listly, emerald, keel } satisfies Record<GoAccent, Record<GoThemeName, GoTheme>>

/** The light and dark themes for one app's accent. */
export const themesFor = (accent: GoAccent) => goThemes[accent]

/** The package default stays Emerald so existing consumers don't change colour. Apps pass their own accent. */
export const themes = emerald
