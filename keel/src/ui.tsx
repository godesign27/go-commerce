// Keel's local building blocks, matched to the Listly app's look (GO Mobile light theme,
// docs/design/listly-mvp-1): mint surface cards with a 1px border, outlined secondary
// buttons, underlined text links, small square tags, dark-filled selected chips, and
// 2px-bordered notices. Only GoButton and GoCard come from GO Mobile; everything here is
// a GO Mobile gap (design §10.2) styled from GO tokens plus Keel's accent (D-23).
import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native'
import { themes } from '@go-commerce/mobile-design-system'

const go = themes.light
export const k = {
  background: go.background, // #FCFDFD
  surface: go.surface, // #F0F6F4
  text: go.color, // #232925
  border: go.borderColor, // #627C72 (non-text only: 4.44:1 as text)
  accent: '#1F4FB8', // Keel accent, D-23; white on it 6.69:1
  accentPressed: '#183E91',
  onAccent: '#FFFFFF',
} as const

export function Title({ children }: { children: string }) {
  return <Text accessibilityRole="header" style={s.title}>{children}</Text>
}

export function Heading({ children }: { children: string }) {
  return <Text accessibilityRole="header" style={s.heading}>{children}</Text>
}

export function Body({ children, strong = false, small = false }: { children: ReactNode; strong?: boolean; small?: boolean }) {
  return <Text style={[s.body, strong && s.strong, small && s.small]}>{children}</Text>
}

export function Wordmark({ name }: { name: string }) {
  return <Text accessibilityRole="header" style={s.wordmark}>{name}</Text>
}

export function SecondaryButton({ label, onPress, disabled = false, small = false, accessibilityLabel }: {
  label: string; onPress: () => void; disabled?: boolean; small?: boolean; accessibilityLabel?: string
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.secondary, small && s.secondarySmall, pressed && s.pressed, disabled && s.disabled]}>
      <Text style={[s.secondaryLabel, small && s.small]}>{label}</Text>
    </Pressable>
  )
}

export function TextLink({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.link, pressed && s.pressed, disabled && s.disabled]}>
      <Text style={s.linkLabel}>{label}</Text>
    </Pressable>
  )
}

export function Tag({ label, flag = false }: { label: string; flag?: boolean }) {
  return (
    <View style={[s.tag, flag && s.tagFlag]}>
      <Text style={[s.tagLabel, flag && s.tagFlagLabel]}>{label}</Text>
    </View>
  )
}

export function Chip({ label, selected, onPress, accessibilityLabel }: {
  label: string; selected: boolean; onPress: () => void; accessibilityLabel?: string
}) {
  return (
    <Pressable accessibilityRole="radio" accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected, checked: selected }} onPress={onPress}
      style={({ pressed }) => [s.chip, selected && s.chipOn, pressed && !selected && s.pressed]}>
      <Text style={[s.chipLabel, selected && s.chipLabelOn]}>{label}</Text>
    </Pressable>
  )
}

export function Notice({ title, children, alert = false }: { title: string; children?: ReactNode; alert?: boolean }) {
  return (
    <View accessibilityRole={alert ? 'alert' : 'summary'} style={s.notice}>
      <Text style={[s.body, s.bold]}>{title}</Text>
      {children ? <Text style={s.body}>{children}</Text> : null}
    </View>
  )
}

export function Field({ label, hint, error, ...input }: TextInputProps & { label: string; hint?: string; error?: string }) {
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <TextInput accessibilityLabel={label} accessibilityHint={error ?? hint} placeholderTextColor={k.text}
        style={[s.input, error ? s.inputError : null]} {...input} />
      {error ? <Text accessibilityLiveRegion="polite" style={[s.small, s.bold]}>{error}</Text> :
        hint ? <Text style={s.small}>{hint}</Text> : null}
    </View>
  )
}

export function MoneyRow({ label, value, note, total = false }: { label: string; value: string; note?: string; total?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label}, ${value}${note ? `. ${note}` : ''}`} style={[s.mrow, total && s.mrowTotal]}>
      <View style={s.grow}>
        <Text style={[s.body, total && s.bold]}>{label}</Text>
        {note ? <Text style={s.small}>{note}</Text> : null}
      </View>
      <Text style={[s.body, s.amount, total && s.bold]}>{value}</Text>
    </View>
  )
}

export const s = StyleSheet.create({
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: k.text },
  heading: { fontSize: 20, lineHeight: 28, fontWeight: '700', color: k.text },
  wordmark: { fontSize: 20, lineHeight: 28, fontWeight: '700', color: k.accent },
  body: { fontSize: 16, lineHeight: 24, color: k.text },
  small: { fontSize: 14, lineHeight: 20, color: k.text },
  strong: { fontWeight: '600' },
  bold: { fontWeight: '700' },
  grow: { flex: 1, minWidth: 0, gap: 2 },
  amount: { fontVariant: ['tabular-nums'], textAlign: 'right' },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.45 },
  secondary: {
    minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 12,
    borderWidth: 1, borderColor: k.border, borderRadius: 8, backgroundColor: k.background,
  },
  secondarySmall: { paddingHorizontal: 8 },
  secondaryLabel: { fontSize: 16, lineHeight: 24, fontWeight: '600', color: k.text, textAlign: 'center' },
  link: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 4 },
  linkLabel: { fontSize: 16, lineHeight: 24, fontWeight: '600', color: k.text, textDecorationLine: 'underline' },
  tag: { alignSelf: 'flex-start', borderWidth: 1, borderColor: k.border, borderRadius: 4, paddingHorizontal: 6 },
  tagLabel: { fontSize: 13, lineHeight: 20, color: k.text },
  tagFlag: { backgroundColor: k.text, borderColor: k.text },
  tagFlagLabel: { color: k.background, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44, minWidth: 44, justifyContent: 'center', paddingHorizontal: 12,
    borderWidth: 1, borderColor: k.border, borderRadius: 16, backgroundColor: k.background,
  },
  chipOn: { backgroundColor: k.text, borderColor: k.text },
  chipLabel: { fontSize: 14, lineHeight: 20, color: k.text },
  chipLabelOn: { color: k.background, fontWeight: '600' },
  notice: { borderWidth: 2, borderColor: k.text, borderRadius: 8, padding: 12, gap: 8 },
  field: { gap: 4, flexGrow: 1, flexBasis: 120 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: k.text },
  input: {
    minHeight: 44, paddingHorizontal: 12, paddingVertical: 8, fontSize: 16, color: k.text,
    backgroundColor: k.background, borderWidth: 1, borderColor: k.border, borderRadius: 8,
  },
  inputError: { borderWidth: 2, borderColor: k.text },
  mrow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, paddingVertical: 6 },
  mrowTotal: { borderTopWidth: 2, borderTopColor: k.text, paddingTop: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: k.surface,
  },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
})
