// The typed chat for New estimate (DD-47): the second way in, after Tap to talk; Build by hand is the last.
// The person messages the job; the agent (chatAgent.ts — the stand-in, not AI, in this build) drafts it,
// asks for what's missing in the thread, then hands over the draft to check and save.
import { useEffect, useRef, useState, type ReactNode, type ComponentRef } from 'react'
import { AccessibilityInfo, KeyboardAvoidingView, Pressable, ScrollView, Text as RNText, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useSideInsets } from './sideInsets'
import { XStack, YStack, useTheme } from 'tamagui'
import { SymbolView } from 'expo-symbols'
import { GoButton } from '@go-commerce/mobile-design-system'
import { respond, start, type AgentTurn } from './chatAgent'
import type { SavedRate } from './rates'
import type { DraftProposal } from './drafter'
import { APP_NAME } from './practice'
import { useColors } from './ui'
import { ChatActions, CHAT_BAR_GUTTER, type StackAction } from './ActionStack'

type Message = { id: number; from: 'agent' | 'person'; text: string }

const REPLY_DELAY_MS = 600 // the stand-in answers instantly; a short beat makes the turn-taking readable

export function ChatCapture({ header, actions, onDone, onTalk, rates = [] }: {
  /** Saved rates, to price lines with no price said (R-12). */
  rates?: SavedRate[]
  header: ReactNode
  /** The action bar: Cancel, at the top like every other way back (Q-105). */
  actions: StackAction[]
  onDone: (proposal: DraftProposal) => void
  onTalk: () => void
}) {
  const insets = useSafeAreaInsets()
  const side = useSideInsets()
  const c = useColors()
  const theme = useTheme()
  const first = useRef(start()).current
  const [turn, setTurn] = useState<AgentTurn>(first)
  const [messages, setMessages] = useState<Message[]>(first.replies.map((text, id) => ({ id, from: 'agent', text })))
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const nextId = useRef(first.replies.length)
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  // Cleared natively as well as in state, so a pending iOS autocorrect can't put the sent text back.
  const input = useRef<ComponentRef<typeof TextInput>>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function send(raw: string) {
    const text = raw.trim().slice(0, 2000)
    if (!text || thinking) return
    // iOS commits a pending autocorrect right after Send and writes the text back, so clear again on the next tick.
    input.current?.clear()
    setDraft('')
    setTimeout(() => { input.current?.clear(); setDraft('') }, 60)
    setMessages((list) => [...list, { id: nextId.current++, from: 'person', text }])
    setThinking(true)
    timer.current = setTimeout(() => {
      const next = respond(turn.state, text, rates)
      setTurn(next)
      setMessages((list) => [...list, ...next.replies.map((reply) => ({ id: nextId.current++, from: 'agent' as const, text: reply }))])
      setThinking(false)
      AccessibilityInfo.announceForAccessibility(next.replies.join(' '))
    }, REPLY_DELAY_MS)
  }

  const done = turn.state.stage === 'done'
  const canTalk = turn.state.stage === 'describe' && messages.length <= first.replies.length

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingLeft: side.left, paddingRight: side.right, backgroundColor: theme.background?.val as string }}>
      <YStack paddingTop={insets.top + 8} paddingHorizontal="$4" width="100%" maxWidth={640} alignSelf="center">{header}</YStack>

      <View style={{ flex: 1 }}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" style={{ flex: 1 }}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 16, paddingRight: CHAT_BAR_GUTTER }}>
          <YStack width="100%" maxWidth={640} alignSelf="center" paddingHorizontal="$4" gap="$2">
            {messages.map((message) => <Bubble key={message.id} message={message} />)}
            {thinking && (
              <Bubble message={{ id: -1, from: 'agent', text: turn.state.stage === 'describe' ? 'Drafting your estimate…' : '…' }} />
            )}
            {done && !thinking && turn.state.stage === 'done' && (
              <YStack paddingTop="$2">
                <GoButton label="Open the draft" onPress={() => turn.state.stage === 'done' && onDone(turn.state.proposal)} />
              </YStack>
            )}
          </YStack>
        </ScrollView>
        <ChatActions actions={actions} />
      </View>

      <YStack borderTopWidth={1} borderColor="$borderColor" backgroundColor="$background"
        paddingHorizontal="$4" paddingTop="$2" paddingBottom={Math.max(insets.bottom, 12)} gap="$2">
        <YStack width="100%" maxWidth={640} alignSelf="center" gap="$2">
          {turn.quickReplies.length > 0 && !thinking && (
            <XStack gap="$2" flexWrap="wrap">
              {turn.quickReplies.map((label) => (
                <Pressable key={label} accessibilityRole="button" onPress={() => send(label)}
                  style={({ pressed }) => ({
                    minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, borderWidth: 1,
                    borderColor: c.border, backgroundColor: pressed ? c.border : c.surface,
                  })}>
                  <RNText style={{ color: c.color, fontSize: 15, fontWeight: '600' }}>{label}</RNText>
                </Pressable>
              ))}
            </XStack>
          )}
          <XStack gap="$2" alignItems="flex-end">
            {canTalk && (
              <RoundButton symbol="mic.fill" fallback="●" label="Talk instead" hint="Goes back to Tap to talk." onPress={onTalk} primary={false} />
            )}
            <TextInput ref={input} value={draft} onChangeText={setDraft} multiline maxLength={2000} autoFocus
              accessibilityLabel={done ? `Message ${APP_NAME}` : turn.state.stage === 'describe' ? 'Describe the job' : 'Your answer'}
              keyboardType={turn.keyboard === 'number' ? 'numbers-and-punctuation' : 'default'}
              placeholder={turn.state.stage === 'describe' ? 'Describe the job…' : 'Type your answer…'}
              placeholderTextColor={c.muted} selectionColor={c.action} cursorColor={c.action}
              style={{
                flex: 1, minHeight: 44, maxHeight: 140, paddingHorizontal: 14, paddingTop: 11, paddingBottom: 11,
                fontSize: 16, color: c.color, backgroundColor: c.surface, borderRadius: 22, borderWidth: 1, borderColor: c.border,
              }} />
            <RoundButton symbol="arrow.up" fallback="↑" label="Send" hint={undefined} disabled={!draft.trim() || thinking}
              onPress={() => send(draft)} primary />
          </XStack>
        </YStack>
      </YStack>
    </KeyboardAvoidingView>
  )
}

export function Bubble({ message }: { message: Message }) {
  const theme = useTheme()
  const c = useColors()
  const mine = message.from === 'person'
  return (
    <View accessible accessibilityLabel={`${mine ? 'You' : APP_NAME}: ${message.text}`}
      style={{
        alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '86%', paddingHorizontal: 14, paddingVertical: 10,
        borderRadius: 18, borderBottomRightRadius: mine ? 6 : 18, borderBottomLeftRadius: mine ? 18 : 6,
        backgroundColor: mine ? theme.actionBackground?.val as string : c.surface,
        borderWidth: mine ? 0 : 1, borderColor: c.border,
      }}>
      <RNText style={{ color: mine ? theme.actionColor?.val as string : c.color, fontSize: 16, lineHeight: 22 }}>{message.text}</RNText>
    </View>
  )
}

export function RoundButton({ symbol, fallback, label, hint, onPress, disabled = false, primary }: {
  symbol: 'mic.fill' | 'stop.fill' | 'arrow.up' | 'sparkles'; fallback: string; label: string; hint: string | undefined
  onPress: () => void; disabled?: boolean; primary: boolean
}) {
  const theme = useTheme()
  const c = useColors()
  const fill = primary ? theme.actionBackground?.val as string : c.surface
  const ink = primary ? theme.actionColor?.val as string : c.color
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
      accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => ({
        width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
        backgroundColor: pressed ? (primary ? theme.actionPressed?.val as string : c.border) : fill,
        borderWidth: primary ? 0 : 1, borderColor: c.border, opacity: disabled ? 0.4 : 1,
      })}>
      <SymbolView name={symbol} tintColor={ink} size={20} type="monochrome" weight="semibold"
        fallback={<RNText style={{ color: ink, fontSize: 20, fontWeight: '700' }}>{fallback}</RNText>} />
    </Pressable>
  )
}
