// Ask AI (DD-49): a takeover chat for anything — how to do something, or what's going on with the jobs.
// Replies come from askAgent.ts: the stand-in, not AI, in this build, reading only the records on this iPhone.
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { AccessibilityInfo, KeyboardAvoidingView, Pressable, ScrollView, Text as RNText, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useSideInsets } from './sideInsets'
import { XStack, YStack, useTheme } from 'tamagui'
import { SymbolView } from 'expo-symbols'
import { GoButton } from '@go-commerce/mobile-design-system'
import { ASK_SUGGESTIONS, ask, askGreeting, type AskAction, type AskRecord } from './askAgent'
import { Bubble, RoundButton } from './ChatCapture'
import { APP_NAME } from './practice'
import { SheetTitle, Tag, useColors } from './ui'
import { ChatActions, CHAT_BAR_GUTTER, type StackAction } from './ActionStack'

type Message = { id: number; from: 'agent' | 'person'; text: string; actions?: AskAction[] }

export function AskAI({ records, onAction, onClose, practice = false }: {
  records: AskRecord[]
  onAction: (action: AskAction) => void
  onClose: () => void
  practice?: boolean
}) {
  const insets = useSafeAreaInsets()
  const side = useSideInsets()
  const c = useColors()
  const theme = useTheme()
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'agent', text: askGreeting(APP_NAME) }])
  const [draft, setDraft] = useState('')
  const [thinking, setThinking] = useState(false)
  const nextId = useRef(1)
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
      const reply = ask(text, records, APP_NAME)
      setMessages((list) => [...list, { id: nextId.current++, from: 'agent', text: reply.text, actions: reply.actions }])
      setThinking(false)
      AccessibilityInfo.announceForAccessibility(reply.text)
    }, 500)
  }

  const fresh = messages.length === 1
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingLeft: side.left, paddingRight: side.right, backgroundColor: theme.background?.val as string }}>
      <XStack paddingTop={insets.top + 8} paddingHorizontal="$4" width="100%" maxWidth={640} alignSelf="center"
        justifyContent="space-between" alignItems="center" gap="$2">
        <SheetTitle>Ask AI</SheetTitle>
        {/* [H] Says plainly this build's assistant isn't AI. */}
        <Tag label={practice ? 'Practice · not AI' : 'Test · not AI'} />
      </XStack>

      <View style={{ flex: 1 }}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" style={{ flex: 1 }}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 16, paddingRight: CHAT_BAR_GUTTER }}>
          <YStack width="100%" maxWidth={640} alignSelf="center" paddingHorizontal="$4" gap="$2">
            {messages.map((message, index) => (
              <YStack key={message.id} gap="$2">
                <Bubble message={message} />
                {message.actions?.length && index === messages.length - 1 ? (
                  <XStack gap="$2" flexWrap="wrap">
                    {message.actions.map((action) => (
                      <GoButton key={action.label} label={action.label} variant="secondary" size="md" onPress={() => onAction(action)} />
                    ))}
                  </XStack>
                ) : null}
              </YStack>
            ))}
            {thinking && <Bubble message={{ id: -1, from: 'agent', text: '…' }} />}
          </YStack>
        </ScrollView>
        <ChatActions actions={[{ key: 'close', symbol: 'xmark', fallback: '✕', label: 'Close', onPress: onClose }]} />
      </View>

      <YStack borderTopWidth={1} borderColor="$borderColor" backgroundColor="$background"
        paddingHorizontal="$4" paddingTop="$2" paddingBottom={Math.max(insets.bottom, 12)}>
        <YStack width="100%" maxWidth={640} alignSelf="center" gap="$2">
          {fresh && (
            <XStack gap="$2" flexWrap="wrap">
              {ASK_SUGGESTIONS.map((label) => (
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
            <TextInput ref={input} value={draft} onChangeText={setDraft} multiline maxLength={2000}
              accessibilityLabel={`Ask ${APP_NAME}`} placeholder="Ask anything…"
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

/**
 * Ask AI as the bottom of the action bar, nearest the thumb (PM, 2026-12-11: "an easier thumb reach, especially when
 * working in a car"). Any way back stays at the top. Replaces the header pill on the tabs [H — design review].
 */
export function askAIAction(onPress: () => void): StackAction {
  return { key: 'askAI', symbol: 'sparkles', fallback: '✦', label: 'Ask AI',
    hint: 'Opens a chat. Ask how to do something, or about your jobs.', onPress }
}

/** The "Ask AI" pill once used in screen headers (replaces Help); the tabs now use askAIAction. */
export function AskAIButton({ onPress, hint = 'Opens a chat. Ask how to do something, or about your jobs.' }: { onPress: () => void; hint?: string }) {
  const theme = useTheme()
  const c = useColors()
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Ask AI" accessibilityHint={hint}
      onPress={onPress} hitSlop={4}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 14, borderRadius: 999,
        borderWidth: 1, borderColor: theme.actionBackground?.val as string,
        backgroundColor: pressed ? c.border : c.surface,
      })}>
      <SparkleIcon color={theme.actionBackground?.val as string} size={16} />
      <RNText style={{ color: theme.actionBackground?.val as string, fontSize: 15, fontWeight: '700' }}>Ask AI</RNText>
    </Pressable>
  )
}

export function SparkleIcon({ color, size }: { color: string; size: number }) {
  return <SymbolView name="sparkles" tintColor={color} size={size} type="monochrome" weight="semibold"
    fallback={<RNText style={{ color, fontSize: size, fontWeight: '700' }}>✦</RNText>} />
}
