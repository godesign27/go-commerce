// Keel's icons: Apple's SF Symbols (expo-symbols), tinted with theme roles so they follow the accent and dark mode.
// Icons sit beside words, never in place of them (DD-68): every control keeps its text label, and the icons are hidden
// from VoiceOver so nothing is read twice [H]. Where a symbol can't be drawn (Android, older iOS) nothing is shown.
import { View } from 'react-native'
import { useTheme } from 'tamagui'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { useColors } from './colors'

export type { SFSymbol }

/** A plain decorative symbol. */
export function Icon({ name, size = 18, color, weight = 'semibold' }: {
  name: SFSymbol; size?: number; color?: string; weight?: 'regular' | 'medium' | 'semibold' | 'bold'
}) {
  const c = useColors()
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants">
      <SymbolView name={name} tintColor={color ?? c.color} size={size} type="monochrome" weight={weight}
        fallback={<View style={{ width: 0, height: size }} />} />
    </View>
  )
}

/** The leading icon for a GoButton, in the same ink as the button's label. */
export function ButtonIcon({ name, primary = false }: { name: SFSymbol; primary?: boolean }) {
  const theme = useTheme()
  const c = useColors()
  return <Icon name={name} size={17} color={primary ? theme.actionColor?.val as string : c.color} />
}

/** A round badge with a symbol, for list rows and steps: a soft wash of the accent behind an accent symbol. */
export function Badge({ name, size = 36, quiet = false }: { name: SFSymbol; size?: number; quiet?: boolean }) {
  const c = useColors()
  const tint = quiet ? c.muted : c.action
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', inset: 0, borderRadius: size / 2, backgroundColor: tint, opacity: quiet ? 0.12 : 0.13 }} />
      <SymbolView name={name} tintColor={tint} size={Math.round(size * 0.5)} type="monochrome" weight="semibold"
        fallback={<View />} />
    </View>
  )
}
