// Illustrations for the welcome-to-Pro slides (PM, 2026-12-15: "for each slide add a related illustration").
// Drawn from plain shapes and SF Symbols in Keel's action colour, so they follow light and dark mode and need no
// image files or new native code. Decorative: hidden from VoiceOver (each slide's title and line carry the meaning).
// [H — ux-lead to review; a GO illustration style doesn't exist yet.]
import type { ReactNode } from 'react'
import { View, type ViewStyle } from 'react-native'
import { SymbolView, type SFSymbol } from 'expo-symbols'
import { useColors } from './colors'
import type { ProSlide } from './proSlides'

export const ILLUSTRATION_HEIGHT = 120

export function ProIllustration({ id }: { id: ProSlide['id'] }) {
  return (
    <View accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
      style={{ height: ILLUSTRATION_HEIGHT, alignItems: 'center', justifyContent: 'center' }}>
      {id === 'M-51' && <Welcome />}
      {id === 'M-52' && <EveryJob />}
      {id === 'M-53' && <AiDraft />}
      {id === 'M-54' && <Link />}
      {id === 'M-55' && <Devices />}
      {id === 'M-56' && <Briefing />}
    </View>
  )
}

function Symbol({ name, size, color, style }: { name: SFSymbol; size: number; color?: string; style?: ViewStyle }) {
  const c = useColors()
  return (
    <View style={style}>
      <SymbolView name={name} tintColor={color ?? c.action} size={size} type="monochrome" weight="semibold" fallback={<View />} />
    </View>
  )
}

/** A soft disc in the action colour. */
function Disc({ size, style, children, strong = false }: { size: number; style?: ViewStyle; children?: ReactNode; strong?: boolean }) {
  const c = useColors()
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }, style]}>
      <View style={{ position: 'absolute', inset: 0, borderRadius: size / 2, backgroundColor: c.action, opacity: strong ? 1 : 0.13 }} />
      {children}
    </View>
  )
}

/** A sheet of paper with text lines. */
function Paper({ width, height, style, lines = 3, children }: { width: number; height: number; style?: ViewStyle; lines?: number; children?: ReactNode }) {
  const c = useColors()
  return (
    <View style={[{ width, height, borderRadius: 8, borderWidth: 1.5, borderColor: c.border, backgroundColor: c.surface, padding: 9, gap: 6 }, style]}>
      {Array.from({ length: lines }, (_, i) => (
        <View key={i} style={{ height: 5, borderRadius: 3, width: i === 0 ? '70%' : i === lines - 1 ? '45%' : '90%', backgroundColor: c.border }} />
      ))}
      {children}
    </View>
  )
}

function Welcome() {
  return (
    <View style={{ width: 180, height: 110, alignItems: 'center', justifyContent: 'center' }}>
      <Disc size={84}><Symbol name="star.fill" size={40} /></Disc>
      <Symbol name="sparkle" size={20} style={{ position: 'absolute', left: 28, top: 10 }} />
      <Symbol name="sparkle" size={14} style={{ position: 'absolute', right: 30, top: 22 }} />
      <Symbol name="sparkle" size={16} style={{ position: 'absolute', right: 40, bottom: 8 }} />
      <Disc size={10} style={{ position: 'absolute', left: 44, bottom: 16 }} strong />
    </View>
  )
}

function EveryJob() {
  const c = useColors()
  return (
    <View style={{ width: 200, height: 110 }}>
      <Paper width={64} height={82} style={{ position: 'absolute', left: 26, top: 18, transform: [{ rotate: '-10deg' }] }} />
      <Paper width={64} height={82} style={{ position: 'absolute', left: 68, top: 8 }} lines={4} />
      <Paper width={64} height={82} style={{ position: 'absolute', left: 110, top: 18, transform: [{ rotate: '10deg' }] }} />
      <Disc size={34} strong style={{ position: 'absolute', left: 145, top: 70 }}>
        <Symbol name="checkmark" size={16} color={c.surface} />
      </Disc>
    </View>
  )
}

function AiDraft() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <Disc size={64}><Symbol name="mic.fill" size={28} /></Disc>
      <Symbol name="arrow.right" size={20} />
      <View>
        <Paper width={70} height={88} lines={4} />
        <Disc size={30} strong style={{ position: 'absolute', right: -12, top: -10 }}>
          <Symbol name="sparkles" size={15} color={useColors().surface} />
        </Disc>
      </View>
    </View>
  )
}

function Link() {
  const c = useColors()
  return (
    <View style={{ width: 200, height: 112, alignItems: 'center' }}>
      <View style={{ width: 64, height: 108, borderRadius: 14, borderWidth: 2, borderColor: c.color, backgroundColor: c.surface, padding: 8, gap: 6, opacity: 0.95 }}>
        <View style={{ height: 5, width: '60%', borderRadius: 3, backgroundColor: c.border }} />
        <View style={{ height: 5, width: '90%', borderRadius: 3, backgroundColor: c.border }} />
        <View style={{ height: 5, width: '80%', borderRadius: 3, backgroundColor: c.border }} />
        <Symbol name="signature" size={26} style={{ marginTop: 6, alignSelf: 'center' }} />
      </View>
      <Disc size={40} strong style={{ position: 'absolute', left: 38, top: 34 }}>
        <Symbol name="link" size={18} color={c.surface} />
      </Disc>
    </View>
  )
}

function Devices() {
  const c = useColors()
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Symbol name="iphone" size={58} color={c.color} />
      <Disc size={40}><Symbol name="arrow.triangle.2.circlepath" size={20} /></Disc>
      <Symbol name="ipad.landscape" size={78} color={c.color} />
    </View>
  )
}

function Briefing() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      <Disc size={72}><Symbol name="sun.horizon.fill" size={34} /></Disc>
      <Paper width={92} height={72} lines={4} />
    </View>
  )
}
