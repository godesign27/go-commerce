import { createTamagui } from 'tamagui'
import { themes, themesFor, type GoAccent } from './themes'
import { fonts, tokens } from './tokens'

/** One config per app: shared tokens and fonts, the app's own accent (DESIGN.md, "Colour"). */
export const createGoConfig = (accent: GoAccent) =>
  createTamagui({
    tokens,
    fonts,
    themes: themesFor(accent),
    defaultFont: 'body',
  })

export const config = createTamagui({
  tokens,
  fonts,
  themes,
  defaultFont: 'body',
})

type GoConfig = typeof config

declare module 'tamagui' {
  interface TamaguiCustomConfig extends GoConfig {}
}

export default config
