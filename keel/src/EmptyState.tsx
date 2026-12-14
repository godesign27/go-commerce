// An empty list: a small drawing of the thing there are none of, then what it is and how to get one [H].
// The drawings are made with views from the theme roles (no SVG library in Keel), so they follow light and
// dark mode and the accent. They're decorative: VoiceOver reads only the words.
import type { ReactNode } from 'react'
import { Text as RNText, View } from 'react-native'
import { Text, YStack, useTheme } from 'tamagui'
import { useColors } from './ui'

export type EmptyKind = 'estimate' | 'invoice' | 'job'

export function EmptyState({ kind, title, detail }: { kind: EmptyKind; title: string; detail?: string }) {
  return (
    <YStack accessible accessibilityLabel={detail ? `${title}. ${detail}` : title}
      backgroundColor="$surface" borderRadius="$3" borderWidth={1} borderColor="$borderColor"
      paddingVertical="$5" paddingHorizontal="$4" alignItems="center" gap="$3">
      <View accessible={false} importantForAccessibility="no-hide-descendants">
        {kind === 'estimate' ? <Estimate /> : kind === 'invoice' ? <Invoice /> : <Job />}
      </View>
      <YStack alignItems="center" gap={4} maxWidth={320}>
        <Text color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="600" textAlign="center">{title}</Text>
        {detail ? <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1" textAlign="center">{detail}</Text> : null}
      </YStack>
    </YStack>
  )
}

function usePalette() {
  const theme = useTheme()
  const c = useColors()
  return { ...c, page: c.surface, back: theme.groupedBackground?.val as string, ink: theme.actionColor?.val as string }
}

/** A plain bar standing in for a line of text. */
function Bar({ width, color, height = 6, opacity = 1 }: { width: number | `${number}%`; color: string; height?: number; opacity?: number }) {
  return <View style={{ width, height, borderRadius: height / 2, backgroundColor: color, opacity }} />
}

/** A sheet of paper with a second one tucked behind it. */
function Paper({ children, width = 96, height = 116 }: { children: ReactNode; width?: number; height?: number }) {
  const p = usePalette()
  const sheet = { position: 'absolute' as const, width, height, borderRadius: 8, borderWidth: 1.5, borderColor: p.border }
  return (
    <View style={{ width: width + 24, height: height + 8 }}>
      <View style={{ ...sheet, left: 18, top: 0, backgroundColor: p.back, transform: [{ rotate: '6deg' }] }} />
      <View style={{ ...sheet, left: 4, top: 6, backgroundColor: p.page, padding: 10, gap: 7, overflow: 'hidden' }}>{children}</View>
    </View>
  )
}

/** An estimate: a heading, three priced lines and a total. */
function Estimate() {
  const p = usePalette()
  const line = (w: number) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Bar width={w} color={p.muted} opacity={0.45} />
      <Bar width={14} color={p.muted} opacity={0.45} />
    </View>
  )
  return (
    <Paper>
      <Bar width={38} color={p.action} height={8} />
      <Bar width={52} color={p.muted} opacity={0.3} height={4} />
      <View style={{ height: 2 }} />
      {line(40)}
      {line(32)}
      {line(44)}
      <View style={{ height: 1.5, backgroundColor: p.border, marginTop: 2 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Bar width={24} color={p.color} opacity={0.7} />
        <Bar width={22} color={p.color} opacity={0.7} height={7} />
      </View>
    </Paper>
  )
}

/** An invoice: a heading, the amount due, lines, and a coin for the payment. */
function Invoice() {
  const p = usePalette()
  return (
    <View>
      <Paper>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Bar width={34} color={p.action} height={8} />
          <Bar width={18} color={p.muted} opacity={0.3} height={4} />
        </View>
        <Bar width={26} color={p.muted} opacity={0.3} height={4} />
        <Bar width={50} color={p.color} opacity={0.7} height={10} />
        <View style={{ height: 1.5, backgroundColor: p.border }} />
        <Bar width={58} color={p.muted} opacity={0.45} />
        <Bar width={44} color={p.muted} opacity={0.45} />
        <Bar width={52} color={p.muted} opacity={0.45} />
      </Paper>
      <View style={{
        position: 'absolute', right: 0, bottom: -4, width: 38, height: 38, borderRadius: 19,
        backgroundColor: p.action, borderWidth: 3, borderColor: p.page, alignItems: 'center', justifyContent: 'center',
      }}>
        <RNText style={{ color: p.ink, fontSize: 19, lineHeight: 23, fontWeight: '800' }}>$</RNText>
      </View>
    </View>
  )
}

/** A job: two job cards stacked, each with a customer, a job name and a status tag. */
function Job() {
  const p = usePalette()
  const card = (lead: boolean) => (
    <View style={{
      width: 128, height: 46, borderRadius: 10, borderWidth: 1.5, borderColor: p.border,
      backgroundColor: lead ? p.page : p.back, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, gap: 8,
    }}>
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: lead ? p.action : p.border, opacity: lead ? 1 : 0.8 }} />
      <View style={{ flex: 1, gap: 6 }}>
        <Bar width="80%" color={lead ? p.color : p.muted} opacity={lead ? 0.7 : 0.35} />
        <Bar width="55%" color={p.muted} opacity={0.35} height={4} />
      </View>
      <View style={{ width: 18, height: 10, borderRadius: 5, borderWidth: 1.5, borderColor: lead ? p.action : p.border }} />
    </View>
  )
  return (
    <View style={{ width: 150, height: 84 }}>
      <View style={{ position: 'absolute', left: 18, top: 0, transform: [{ rotate: '-4deg' }] }}>{card(false)}</View>
      <View style={{ position: 'absolute', left: 4, top: 30 }}>{card(true)}</View>
    </View>
  )
}
