// Change a draft by talking or typing (R-16, P-03), opened from Ask AI in the draft editor.
// Each message is applied to the draft straight away; the editor highlights what changed and offers Undo.
// Replies come from editAgent.ts: the stand-in, NOT AI, running on this iPhone. Nothing about the customer
// or the job is sent anywhere (GO Commerce rule; Q-64). Speech is Apple's, as on New estimate.
import { useEffect, useRef, useState, type ComponentRef } from 'react'
import { AccessibilityInfo, Alert, KeyboardAvoidingView, Pressable, ScrollView, Text as RNText, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useSideInsets } from './sideInsets'
import { XStack, YStack, useTheme } from 'tamagui'
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition'
import { addHeard, heardText, NOTHING_HEARD } from './heardWords'
import { Bubble, RoundButton } from './ChatCapture'
import { readFlag, setFlag } from './drafts'
import { EDIT_EXAMPLES } from './editAgent'
import { APP_NAME } from './practice'
import { SheetTitle, Tag, useColors } from './ui'
import { ChatActions, CHAT_BAR_GUTTER } from './ActionStack'

type Message = { id: number; from: 'agent' | 'person'; text: string }

const NOTICE_FLAG = 'voice-notice-shown' // shared with New estimate: the notice is shown once
const REPLY_DELAY_MS = 400

export function EditChat({ apply, undo, canUndo, summary, onClose }: {
  /** Applies the message to the draft and returns what to say back. */
  apply: (text: string) => string[]
  /** Undoes the last change and says what it put back, or null if there's nothing to undo. */
  undo: () => string | null
  canUndo: boolean
  /** One line about the draft as it stands, e.g. "3 lines · total so far $1,097.20 · 1 not priced". */
  summary: string
  onClose: () => void
}) {
  const insets = useSafeAreaInsets()
  const side = useSideInsets()
  const c = useColors()
  const theme = useTheme()
  const [messages, setMessages] = useState<Message[]>([{
    id: 0, from: 'agent',
    text: 'Tell me what to change, by talking or typing. I change the draft as you go, and you can undo each change.',
  }])
  const [text, setText] = useState('')
  const [thinking, setThinking] = useState(false)
  const [listening, setListening] = useState(false)
  const nextId = useRef(1)
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null)
  const input = useRef<ComponentRef<typeof TextInput>>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const heard = useRef(NOTHING_HEARD)
  const listeningRef = useRef(false)
  const aborted = useRef(false)
  // One start at a time: taps queued behind the permission prompt must not start a second audio engine (that deadlocks iOS audio).
  const starting = useRef(false)
  const [startingMic, setStartingMic] = useState(false)

  useEffect(() => () => {
    clearTimeout(timer.current)
    if (listeningRef.current) { aborted.current = true; ExpoSpeechRecognitionModule.abort() }
  }, [])

  function say(from: Message['from'], words: string) {
    setMessages((list) => [...list, { id: nextId.current++, from, text: words }])
  }

  function send(raw: string) {
    const message = raw.trim().slice(0, 2000)
    if (!message || thinking) return
    input.current?.clear()
    setText('')
    setTimeout(() => { input.current?.clear(); setText('') }, 60)
    say('person', message)
    setThinking(true)
    timer.current = setTimeout(() => {
      const replies = /^undo\b/i.test(message) && message.split(/\s+/).length <= 4
        ? [undo() ?? 'There’s nothing to undo.']
        : apply(message)
      replies.forEach((reply) => say('agent', reply))
      setThinking(false)
      AccessibilityInfo.announceForAccessibility(replies.join(' '))
    }, REPLY_DELAY_MS)
  }

  function undoTapped() {
    say('person', 'Undo')
    const reply = undo() ?? 'There’s nothing to undo.'
    say('agent', reply)
    AccessibilityInfo.announceForAccessibility(reply)
  }

  // ─── Talking ────────────────────────────────────────────────────────────────
  useSpeechRecognitionEvent('result', (event) => {
    if (!listeningRef.current) return
    heard.current = addHeard(heard.current, event.results[0]?.transcript, event.isFinal)
    setText(heardText(heard.current))
  })
  useSpeechRecognitionEvent('end', () => {
    if (!listeningRef.current) return
    listeningRef.current = false
    setListening(false)
    if (aborted.current) { aborted.current = false; return }
    const words = heardText(heard.current)
    if (words) send(words)
    else say('agent', 'That didn’t come through. Try again, or type it.')
  })
  useSpeechRecognitionEvent('error', (event) => {
    if (__DEV__) console.log(`[talk] error: ${event.error} · ${event.message}`)
    if (!listeningRef.current) return
    listeningRef.current = false
    setListening(false)
    if (aborted.current) { aborted.current = false; return }
    say('agent', event.error === 'not-allowed'
      ? 'Keel can’t use the microphone. Turn it on in Settings, or type the change.'
      : 'Talking isn’t working right now. Type the change instead.')
  })

  async function startListening() {
    if (starting.current || listeningRef.current) return
    starting.current = true
    setStartingMic(true)
    try {
      if (!(await readFlag(NOTICE_FLAG).catch(() => false))) {
        const ok = await new Promise<boolean>((resolve) => Alert.alert('Before you talk',
          'What you say is turned into text by Apple’s speech recognition. No recording is kept. ' +
          `In this test build, ${APP_NAME} changes the draft with simple rules on this iPhone. It isn’t AI, and nothing is sent to an AI company.`,
          [{ text: 'Cancel', style: 'cancel', onPress: () => resolve(false) }, { text: 'Continue', onPress: () => resolve(true) }]))
        if (!ok) return
        await setFlag(NOTICE_FLAG).catch(() => undefined)
      }
      if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) { say('agent', 'Talking isn’t available on this iPhone. Type the change instead.'); return }
      const permission = await ExpoSpeechRecognitionModule.requestPermissionsAsync()
      if (!permission.granted) { say('agent', 'Keel can’t use the microphone. Turn it on in Settings, or type the change.'); return }
      heard.current = NOTHING_HEARD
      setText('')
      aborted.current = false
      listeningRef.current = true
      setListening(true)
      AccessibilityInfo.announceForAccessibility('Listening. Tap stop when you’re done.')
      let onDevice = false
      try { onDevice = ExpoSpeechRecognitionModule.supportsOnDeviceRecognition() } catch { onDevice = false }
      ExpoSpeechRecognitionModule.start({ lang: 'en-US', interimResults: true, continuous: true, addsPunctuation: true, requiresOnDeviceRecognition: onDevice })
    } catch {
      listeningRef.current = false
      setListening(false)
      say('agent', 'Talking isn’t working right now. Type the change instead.')
    } finally {
      starting.current = false
      setStartingMic(false)
    }
  }

  function stopListening() {
    if (!listeningRef.current) return
    ExpoSpeechRecognitionModule.stop() // 'end' sends what was heard
  }

  const fresh = messages.length === 1
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, paddingLeft: side.left, paddingRight: side.right, backgroundColor: theme.background?.val as string }}>
      <YStack paddingTop={insets.top + 8} paddingHorizontal="$4" width="100%" maxWidth={640} alignSelf="center" gap="$1">
        <XStack justifyContent="space-between" alignItems="center" gap="$2">
          <SheetTitle>Change this draft</SheetTitle>
          {/* [H] Says plainly this build's assistant isn't AI (Q-65). */}
          <Tag label="Test · not AI" />
        </XStack>
        <RNText accessibilityLiveRegion="polite" style={{ color: c.muted, fontSize: 14, textAlign: 'center' }}>{summary}</RNText>
      </YStack>

      <View style={{ flex: 1 }}>
        <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" style={{ flex: 1 }}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 16, paddingRight: CHAT_BAR_GUTTER }}>
          <YStack width="100%" maxWidth={640} alignSelf="center" paddingHorizontal="$4" gap="$2">
            {messages.map((message) => <Bubble key={message.id} message={message} />)}
            {thinking && <Bubble message={{ id: -1, from: 'agent', text: '…' }} />}
          </YStack>
        </ScrollView>
        <ChatActions actions={[{ key: 'close', symbol: 'checkmark', fallback: '✓', label: 'Done', onPress: onClose }]} />
      </View>

      <YStack borderTopWidth={1} borderColor="$borderColor" backgroundColor="$background"
        paddingHorizontal="$4" paddingTop="$2" paddingBottom={Math.max(insets.bottom, 12)}>
        <YStack width="100%" maxWidth={640} alignSelf="center" gap="$2">
          {!listening && !thinking && (
            <XStack gap="$2" flexWrap="wrap">
              {canUndo && <Chip label="Undo last change" onPress={undoTapped} />}
              {fresh && EDIT_EXAMPLES.slice(0, 4).map((label) => <Chip key={label} label={label} onPress={() => send(label)} />)}
            </XStack>
          )}
          <XStack gap="$2" alignItems="flex-end">
            <RoundButton symbol={listening ? 'stop.fill' : 'mic.fill'} fallback={listening ? '■' : '●'}
              label={listening ? 'Stop and apply' : 'Talk'} hint={listening ? undefined : 'Say the change. Tap again when you’re done.'}
              disabled={thinking || startingMic} onPress={listening ? stopListening : () => void startListening()} primary={listening} />
            <TextInput ref={input} value={text} onChangeText={setText} multiline maxLength={2000} editable={!listening}
              accessibilityLabel="Say what to change"
              placeholder={listening ? 'Listening…' : 'Say what to change…'}
              placeholderTextColor={c.muted} selectionColor={c.action} cursorColor={c.action}
              style={{
                flex: 1, minHeight: 44, maxHeight: 140, paddingHorizontal: 14, paddingTop: 11, paddingBottom: 11,
                fontSize: 16, color: c.color, backgroundColor: c.surface, borderRadius: 22, borderWidth: 1,
                borderColor: listening ? c.action : c.border,
              }} />
            {!listening && (
              <RoundButton symbol="arrow.up" fallback="↑" label="Send" hint={undefined} disabled={!text.trim() || thinking}
                onPress={() => send(text)} primary />
            )}
          </XStack>
        </YStack>
      </YStack>
    </KeyboardAvoidingView>
  )
}

function Chip({ label, onPress }: { label: string; onPress: () => void }) {
  const c = useColors()
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, borderWidth: 1,
        borderColor: c.border, backgroundColor: pressed ? c.border : c.surface,
      })}>
      <RNText style={{ color: c.color, fontSize: 15, fontWeight: '600' }}>{label}</RNText>
    </Pressable>
  )
}
