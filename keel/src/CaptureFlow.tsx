// New estimate, talk first (F-1, R-10, R-11, R-51, R-52; DD-46, DD-47). Three ways in, in this order:
// Tap to talk (the main action), then a typed chat with the agent (ChatCapture), then Build by hand as the
// last resort. What was said is shown back ("Heard"), then Keel asks for what's
// missing one question at a time, then the draft opens in the editor. Copy: ux-copy.md M-01, M-02, M-11, M-12, M-18.
//
// Drafting here is the stand-in in drafter.ts (rules on this iPhone, not AI) until the server AI gateway exists.
import { priceFromRates, type SavedRate } from './rates'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AccessibilityInfo, Linking, Pressable, Text as RNText, View } from 'react-native'
import { XStack, YStack, useTheme } from 'tamagui'
import { SymbolView } from 'expo-symbols'
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition'
import { addHeard, heardText, NOTHING_HEARD } from './heardWords'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { draftFromDescription, questionsFor, type DraftProposal, type Question } from './drafter'
import { parseQuantity, parseTaxRate, unitPlural, type EstimateLine, type TaxChoice } from './estimate'
import { readFlag, setFlag } from './drafts'
import { ChatCapture } from './ChatCapture'
import { APP_NAME } from './practice'
import { ActionStack, type StackAction } from './ActionStack'
import { FirstRunTips, TipAnchor } from './Tips'
import { Body, Field, Helper, Notice, Overline, Screen, Tag, Title, useColors } from './ui'

export type CaptureResult = {
  title: string
  customer: string
  lines: EstimateLine[]
  tax: TaxChoice
  transcript: string
  /** Things the person should know about the draft, e.g. a said total that wasn't split into a rate. */
  notes: string[]
}

type Phase = 'idle' | 'notice' | 'listening' | 'chat' | 'typing' | 'heard' | 'drafting' | 'clarify' | 'micDenied' | 'unclear' | 'unavailable'

const NOTICE_FLAG = 'voice-notice-shown'
const DRAFT_DELAY_MS = 900 // the stand-in is instant; a short beat keeps the "Drafting" state and its Cancel visible

export function CaptureFlow({ onDraft, onByHand, onCost, onCancel, practice = false, aiLeft, onLockedAI, rates = [] }: {
  /** Saved rates (R-7): a drafted line with no price said is priced from one in the same unit (R-12). */
  rates?: SavedRate[]
  /** New → Record a cost instead (S-53, ux-copy §3.9). Not offered in practice. */
  onCost?: () => void
  onDraft: (result: CaptureResult) => void
  onByHand: () => void
  onCancel: () => void
  practice?: boolean
  /** Free AI drafts left (log row 42). Undefined where there's no limit: Pro, and the sample records. */
  aiLeft?: number
  /** At 0 left, Talk and Type open the Pro upgrade instead; building by hand still works (row 45). */
  onLockedAI?: () => void
}) {
  const aiLocked = aiLeft === 0
  const [phase, setPhase] = useState<Phase>('idle')
  const [text, setText] = useState('') // what was said or typed
  const [live, setLive] = useState('')
  const [cancelledNote, setCancelledNote] = useState('')
  const [noticeShown, setNoticeShown] = useState<boolean>()
  const [onDevice, setOnDevice] = useState(false)
  const [proposal, setProposal] = useState<DraftProposal>()
  const [questions, setQuestions] = useState<Question[]>([])
  const [step, setStep] = useState(0)
  const phaseRef = useRef<Phase>('idle')
  const heardRef = useRef(NOTHING_HEARD)
  // Development builds log how a recording went (level, length, what ended it), never the words.
  const trace = useRef({ startedAt: 0, peak: -99, levels: 0, results: 0, stoppedBy: 'system' })
  const aborted = useRef(false)
  const draftTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const press = useRef({ startedAt: 0, startedHere: false, handled: false })
  const draftWhenDone = useRef(false) // the green arrow was tapped while listening

  phaseRef.current = phase
  useEffect(() => {
    readFlag(NOTICE_FLAG).then(setNoticeShown, () => setNoticeShown(false))
    try { setOnDevice(ExpoSpeechRecognitionModule.supportsOnDeviceRecognition()) } catch { setOnDevice(false) }
    return () => {
      clearTimeout(draftTimer.current)
      if (phaseRef.current === 'listening') ExpoSpeechRecognitionModule.abort()
    }
  }, [])

  useSpeechRecognitionEvent('result', (event) => {
    trace.current.results += 1
    heardRef.current = addHeard(heardRef.current, event.results[0]?.transcript, event.isFinal)
    setLive(heardText(heardRef.current))
  })
  useSpeechRecognitionEvent('volumechange', (event) => {
    trace.current.levels += 1
    trace.current.peak = Math.max(trace.current.peak, event.value)
  })
  function finishListening() {
    const words = heardText(heardRef.current)
    if (__DEV__) console.log(`[talk] finished with ${words.length} characters`, JSON.stringify({ ...trace.current, ms: Date.now() - trace.current.startedAt, onDevice })) // never the words
    if (words.split(/\s+/).length >= 2) {
      setText(words)
      if (draftWhenDone.current) { draftWhenDone.current = false; draft(words); return }
      setPhase('heard')
      AccessibilityInfo.announceForAccessibility(`Heard: ${words}`)
    } else {
      draftWhenDone.current = false
      setPhase('unclear')
      AccessibilityInfo.announceForAccessibility('That didn’t come through clearly.')
    }
  }
  useSpeechRecognitionEvent('end', () => {
    if (phaseRef.current !== 'listening') return
    if (aborted.current) { aborted.current = false; return }
    finishListening()
  })
  useSpeechRecognitionEvent('error', (event) => {
    if (__DEV__) console.log(`[talk] error: ${event.error} · ${event.message}`)
    if (aborted.current) return
    // Words already heard are kept, whatever went wrong after them; 'end' may follow and does nothing more.
    if (phaseRef.current === 'listening' && heardText(heardRef.current)) { phaseRef.current = 'heard'; finishListening(); return }
    if (event.error === 'not-allowed') setPhase('micDenied')
    else if (event.error === 'service-not-allowed' || event.error === 'language-not-supported') setPhase('unavailable')
    else setPhase('unclear')
  })

  async function startListening() {
    setCancelledNote('')
    if (!noticeShown) { setPhase('notice'); return }
    try {
      if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) { setPhase('unavailable'); return }
      const permission = await ExpoSpeechRecognitionModule.requestPermissionsAsync()
      if (!permission.granted) { setPhase('micDenied'); return }
      heardRef.current = NOTHING_HEARD
      setLive('')
      aborted.current = false
      draftWhenDone.current = false
      trace.current = { startedAt: Date.now(), peak: -99, levels: 0, results: 0, stoppedBy: 'system' }
      setPhase('listening')
      AccessibilityInfo.announceForAccessibility('Listening.')
      ExpoSpeechRecognitionModule.start({
        lang: 'en-US', interimResults: true, continuous: true, addsPunctuation: true,
        // On this iPhone when it can; otherwise Apple's speech service (the notice says which).
        requiresOnDeviceRecognition: onDevice,
        volumeChangeEventOptions: { enabled: __DEV__, intervalMillis: 200 },
      })
    } catch {
      setPhase('unavailable')
    }
  }

  function stopListening() {
    ExpoSpeechRecognitionModule.stop() // 'end' moves on to Heard
  }

  function cancelListening() {
    aborted.current = true
    ExpoSpeechRecognitionModule.abort()
    heardRef.current = NOTHING_HEARD
    setLive('')
    setPhase('idle')
    AccessibilityInfo.announceForAccessibility('Cancelled. Nothing was drafted.')
  }

  // Hold to talk, or tap to start and tap again to stop (R-52). The same control does both.
  function micPressIn() {
    if (aiLocked) { press.current = { startedAt: 0, startedHere: false, handled: true }; onLockedAI?.(); return }
    press.current = { startedAt: Date.now(), startedHere: false, handled: false }
    if (phaseRef.current !== 'listening') {
      press.current.startedHere = true
      void startListening()
    }
  }
  function micPressOut() {
    const held = Date.now() - press.current.startedAt > 600
    if (press.current.startedHere && held && phaseRef.current === 'listening') {
      press.current.handled = true
      trace.current.stoppedBy = 'release after hold'
      stopListening()
    }
  }
  function micPress() {
    if (press.current.startedHere || press.current.handled) return
    if (phaseRef.current === 'listening') { trace.current.stoppedBy = 'second tap'; stopListening() }
  }

  async function acceptNotice() {
    setNoticeShown(true)
    await setFlag(NOTICE_FLAG).catch(() => undefined) // shown again next time if it couldn't be stored
    setPhase('idle')
    void startListening()
  }

  /** While listening: stop, and draft as soon as the last words are in. */
  function stopAndDraft() {
    draftWhenDone.current = true
    trace.current.stoppedBy = 'draft arrow'
    stopListening()
  }

  function draft(said?: string) {
    const words = (said ?? text).trim()
    if (!words) return
    setText(words)
    setCancelledNote('')
    setPhase('drafting')
    AccessibilityInfo.announceForAccessibility('Drafting your estimate. You can cancel; what you said is kept.')
    draftTimer.current = setTimeout(() => {
      const drafted = draftFromDescription(words)
      const next = { ...drafted, lines: priceFromRates(drafted.lines, rates).lines }
      const asks = questionsFor(next)
      setProposal(next)
      setQuestions(asks)
      setStep(0)
      if (asks.length) {
        setPhase('clarify')
        AccessibilityInfo.announceForAccessibility('A few questions before the draft.')
      } else finish(next)
    }, DRAFT_DELAY_MS)
  }

  function cancelDrafting() {
    clearTimeout(draftTimer.current)
    setPhase('heard')
    setCancelledNote('Drafting cancelled. What you said is kept. No draft was created.')
  }

  function backToHeard() {
    setPhase('heard')
    setCancelledNote('Drafting cancelled. What you said is kept. No draft was created.')
  }

  function finish(result: DraftProposal) {
    const { lines } = priceFromRates(result.lines, rates)
    const priced = lines.filter((line) => line.rate !== null && line.source === 'saved').length
    onDraft({
      title: result.title,
      customer: result.customer ?? '',
      lines: lines.map(({ heard: _heard, priceNote: _note, ...line }) => line),
      tax: result.tax,
      transcript: result.transcript,
      notes: [
        ...(priced ? [`${priced} ${priced === 1 ? 'line was' : 'lines were'} priced from your saved rates. Check the quantities.`] : []),
        ...result.lines.flatMap((line) => line.priceNote ? [line.priceNote] : []),
      ],
    })
  }

  function answer(update: (current: DraftProposal) => DraftProposal) {
    if (!proposal) return
    const next = update(proposal)
    setProposal(next)
    if (step + 1 < questions.length) setStep(step + 1)
    else finish(next)
  }

  // ─── Screens ────────────────────────────────────────────────────────────────

  // [H] Says plainly that this build's drafting isn't the AI the PRD describes.
  const header = <Tag label={practice ? 'Practice · test drafter, not AI' : 'Test drafter · not AI'} />
  // Cancel is always first in the stack. During questions it goes back and keeps what was said (M-02); elsewhere it leaves New.
  const cancel: StackAction = { key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', onPress: () => {
    if (phase === 'clarify') return backToHeard()
    if (phase === 'drafting') return cancelDrafting()
    if (phase === 'listening') cancelListening()
    onCancel()
  } }
  const stack = (...actions: StackAction[]) => <ActionStack actions={[cancel, ...actions]} />

  if (phase === 'notice') {
    return (
      <Screen grouped={false} actions={stack(
        { key: 'type', symbol: 'keyboard', fallback: '⌨', label: 'Type a message instead', locked: aiLocked,
        onPress: aiLocked ? () => onLockedAI?.() : () => setPhase('chat') },
        { key: 'continue', symbol: 'arrow.right', fallback: '→', label: 'Continue', primary: true, onPress: () => void acceptNotice() },
      )}>
        {header}
        <Title>Before you talk</Title>
        {/* [H] R-51 notice, worded for this build: Apple transcribes and a rule-based stand-in drafts. Deck wording (an outside
            AI company) applies once the AI gateway ships; see the design doc's open questions. */}
        <GoCard>
          <Body>{onDevice ?
            'What you say is turned into text on this iPhone by Apple’s speech recognition.' :
            'What you say is turned into text by Apple’s speech recognition, which may send the audio to Apple.'} No recording is kept.</Body>
          <Body>In this test build, {APP_NAME} drafts the estimate with simple rules on this iPhone. It isn’t AI, and nothing is sent to an AI company.</Body>
          <Body>Nothing is issued, shared or charged without your OK. You can always type, or build an estimate by hand.</Body>
        </GoCard>
        {/* The way on is also here in words, not only as an icon in the action stack, which small screens can hide. */}
        <GoButton label="Continue" variant="primary" size="md" onPress={() => void acceptNotice()} />
        <GoButton label="Type instead" variant="secondary" size="md"
          onPress={aiLocked ? () => onLockedAI?.() : () => setPhase('chat')} />
      </Screen>
    )
  }

  if (phase === 'chat') {
    // Cancel is in the action bar, above the message box, like every other way back (PM, 2026-12-11, Q-105).
    return <ChatCapture header={header} actions={[{ key: 'cancel', symbol: 'xmark', fallback: '✕', label: 'Cancel', onPress: onCancel }]}
      rates={rates} onDone={finish} onTalk={() => setPhase('idle')} />
  }

  // Only for fixing the words of what was heard before drafting ("Change the words").
  if (phase === 'typing') {
    return (
      <Screen grouped={false} actions={stack(
        { key: 'talk', symbol: 'mic', fallback: '●', label: 'Talk instead', onPress: () => { setText(''); setPhase('idle') } },
        { key: 'draft', symbol: 'arrow.right', fallback: '→', label: 'Draft estimate', go: true, disabled: !text.trim(), onPress: () => draft() },
      )}>
        {header}
        <YStack gap="$1">
          <Title>Change the words</Title>
          <Helper>The rooms or areas, the work, how long, and the materials. Say a price only if you know it.</Helper>
        </YStack>
        <Field label="What’s the job?" value={text} onChangeText={setText} multiline autoFocus maxLength={2000}
          placeholder="Paint the Hendersons’ living room, about 12 hours, 6 gallons of eggshell" /* [H] example */ />
      </Screen>
    )
  }

  if (phase === 'heard' || phase === 'drafting') {
    const drafting = phase === 'drafting'
    return (
      // While drafting, Cancel (first in the stack) stops it and keeps what was said.
      <Screen grouped={false} actions={drafting ? stack() : stack(
        // [H] Not in the deck: lets the operator fix a misheard word before drafting.
        { key: 'words', symbol: 'pencil', fallback: '✎', label: 'Change the words', onPress: () => setPhase('typing') },
        { key: 'again', symbol: 'arrow.counterclockwise', fallback: '↺', label: 'Record again', onPress: () => { setText(''); void startListening() } },
        { key: 'draft', symbol: 'arrow.right', fallback: '→', label: 'Draft estimate', go: true, onPress: () => draft() },
      )}>
        {header}
        <Title>{drafting ? 'Drafting your estimate…' : `Here’s what ${APP_NAME} heard`}</Title>
        <GoCard>
          <Overline>Heard</Overline>
          <Body>{`“${text}”`}</Body>
        </GoCard>
        {drafting ? (
          <Helper live>Splitting labor and materials · Pricing only from what you said · Checking what’s missing</Helper>
        ) : (
          <Helper>Check it reads right. You can edit anything in the draft.</Helper>
        )}
        {cancelledNote ? <Notice title="Drafting cancelled">What you said is kept. No draft was created, and nothing was issued or shared.</Notice> : null}
      </Screen>
    )
  }

  if (phase === 'clarify' && proposal && questions[step]) {
    return (
      <ClarifyStep key={step} question={questions[step]} proposal={proposal} index={step} count={questions.length}
        header={header} stack={stack} answer={answer} />
    )
  }

  // idle, listening, and the failures that come back to the talk screen
  const listening = phase === 'listening'
  return (
    // While listening, Cancel stops it and nothing is drafted. Otherwise: chat by typing, or (last resort) fill in every line yourself.
    // While listening, the arrow stays grey until words come through, then turns green: tap it to stop and draft (PM, 2026-12-17).
    <Screen grouped={false} actions={listening ? stack(
      { key: 'draft', symbol: 'arrow.right', fallback: '→', label: 'Draft estimate', go: true, disabled: live.trim().split(/\s+/).length < 2,
        hint: 'Stops listening and drafts the estimate from what you said.', onPress: stopAndDraft },
    ) : stack(
      ...(onCost && !practice ? [{ key: 'cost', symbol: 'dollarsign.circle' as const, fallback: '$', label: 'Record a cost instead', onPress: onCost }] : []),
      { key: 'hand', symbol: 'square.and.pencil', fallback: '✎', label: 'Build it by hand', onPress: onByHand },
      { key: 'type', symbol: 'keyboard', fallback: '⌨', label: 'Type a message instead', locked: aiLocked,
        onPress: aiLocked ? () => onLockedAI?.() : () => setPhase('chat') },
    )}>
      {header}
      <YStack gap="$1">
        <Title>{listening ? 'Listening…' : 'Describe the job'}</Title>
        {!listening && (
          <Body>Say what the job is: the rooms or areas, the work, how long, and the materials. {APP_NAME} drafts the estimate and asks about anything missing. Rather type? Send it as a message.</Body>
        )}
      </YStack>

      <TipAnchor id="mic">
        <MicButton listening={listening} onPressIn={micPressIn} onPressOut={micPressOut} onPress={micPress} />
      </TipAnchor>
      {/* First-run tips (R-61; copy ux-copy §4). Real app only, and not when talking needs Pro. */}
      <FirstRunTips screen="new" enabled={!practice && !listening && !aiLocked} tips={[
        { id: 'mic', text: 'Tap here and say what the job is. Keel writes it down and drafts the estimate for you.' },
        { id: 'bar:type', text: 'Rather type? Tap here to type the job instead.' },
      ]} />
      <Helper>{listening ? 'Tap to stop when you’re done.' : aiLocked ? 'Talking or typing a job needs Pro. You can still build it by hand.' :
        'Hold to talk, or tap to start and tap again to stop.'}</Helper>
      {/* Always shown on Free (ux-copy §3.5a, DD-21). */}
      {aiLeft !== undefined && aiLeft > 0 && !listening ? <Helper>{`${aiLeft} free AI ${aiLeft === 1 ? 'draft' : 'drafts'} left`}</Helper> : null}

      {listening && (
        <GoCard>
          <Overline>Heard so far</Overline>
          <Body>{live ? `“${live}”` : 'Start talking. Your words appear here.'}</Body>
        </GoCard>
      )}
      {phase === 'unclear' && (
        <Notice title="That didn’t come through clearly" alert>
          {live ? `Part of it was caught: “${live}”. ` : ''}Try again somewhere quieter, or type it. Nothing was drafted.
        </Notice>
      )}
      {phase === 'micDenied' && (
        <>
          <Notice title={`${APP_NAME} can’t use the microphone`} alert>
            Microphone access is off for {APP_NAME}. Turn it on in Settings, or type the job instead. Nothing was recorded.
          </Notice>
          <GoButton label="Open Settings" variant="secondary" size="md" onPress={() => void Linking.openSettings()} />
        </>
      )}
      {phase === 'unavailable' && (
        <Notice title="Talking isn’t available right now" alert>
          Speech recognition isn’t available on this iPhone at the moment. Type the job instead, or build it by hand. Nothing was recorded.
        </Notice>
      )}
    </Screen>
  )
}

// ─── The microphone (DD-43: named "Tap to talk") ──────────────────────────────

function MicButton({ listening, onPressIn, onPressOut, onPress }: {
  listening: boolean; onPressIn: () => void; onPressOut: () => void; onPress: () => void
}) {
  const theme = useTheme()
  const c = useColors()
  const fill = theme.actionBackground?.val as string
  const pressedFill = theme.actionPressed?.val as string
  const ink = theme.actionColor?.val as string
  return (
    <YStack alignItems="center" gap="$3" paddingVertical="$4">
      <View style={{ padding: 8, borderRadius: 999, borderWidth: 4, borderColor: listening ? fill : 'transparent' }}>
        <Pressable accessibilityRole="button" accessibilityLabel={listening ? 'Tap to stop' : 'Tap to talk'}
          accessibilityHint={listening ? 'Stops listening and shows what was heard.' : 'Starts listening. Say what the job is.'}
          accessibilityState={{ selected: listening }}
          onPressIn={onPressIn} onPressOut={onPressOut} onPress={onPress}
          style={({ pressed }) => ({
            width: 136, height: 136, borderRadius: 68, alignItems: 'center', justifyContent: 'center',
            backgroundColor: pressed ? pressedFill : fill,
          })}>
          <SymbolView name={listening ? 'stop.fill' : 'mic.fill'} tintColor={ink} size={52} type="monochrome"
            fallback={<RNText style={{ color: ink, fontSize: 40, fontWeight: '700' }}>{listening ? '■' : '●'}</RNText>} />
        </Pressable>
      </View>
      <RNText style={{ color: c.color, fontSize: 20, lineHeight: 25, fontWeight: '600' }}
        accessibilityElementsHidden importantForAccessibility="no">{listening ? 'Tap to stop' : 'Tap to talk'}</RNText>
    </YStack>
  )
}

// ─── One question at a time (M-02, R-11) ──────────────────────────────────────

function ClarifyStep({ question, index, count, header, stack, answer }: {
  question: Question; proposal: DraftProposal; index: number; count: number; header: ReactNode
  stack: (...actions: StackAction[]) => ReactNode
  answer: (update: (current: DraftProposal) => DraftProposal) => void
}) {
  const [value, setValue] = useState(question.kind === 'customer' ? question.heard ?? '' : '')
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`Question ${index + 1} of ${count}`)
  }, [index, count])

  const footerNote = <Helper>{`${APP_NAME} asks rather than guesses. Cancel keeps what you said.`}</Helper>
  const progress = <Overline>{`Question ${index + 1} of ${count}`}</Overline>

  if (question.kind === 'customer') {
    const name = value.trim()
    return (
      <Screen grouped={false} actions={stack(
        { key: 'skip', symbol: 'forward.end', fallback: '»', label: 'Skip — add the customer later', onPress: () => answer((p) => ({ ...p, customer: null })) },
        { key: 'add', symbol: 'checkmark', fallback: '✓', label: 'Add customer', primary: true, disabled: !name,
          onPress: () => answer((p) => ({ ...p, customer: name.slice(0, 200) })) },
      )}>
        {header}
        {progress}
        <Title>Who’s the customer?</Title>
        <Body>{question.heard ?
          `Heard “${question.heard}”. Check the name.` :
          'No name was heard. Add who this estimate is for.'}</Body>
        <Field label="Customer name" value={value} onChangeText={setValue} maxLength={200} autoFocus={!question.heard}
          autoCapitalize="words" textContentType="name" />
        {footerNote}
      </Screen>
    )
  }

  if (question.kind === 'quantity') {
    const quantity = value.trim() ? parseQuantity(value) : null
    const bad = value.trim() !== '' && quantity === null
    const unitWord = question.unit === 'each' ? '' : ` (${unitPlural(question.unit)})`
    return (
      <Screen grouped={false} actions={stack(
        { key: 'skip', symbol: 'forward.end', fallback: '»', label: 'Skip — leave it unpriced for now', onPress: () => answer((p) => p) },
        { key: 'continue', symbol: 'checkmark', fallback: '✓', label: 'Continue', primary: true, disabled: quantity === null || quantity === 0,
          onPress: () => answer((p) => ({ ...p, lines: p.lines.map((line) => line.key === question.lineKey ? { ...line, quantity } : line) })) },
      )}>
        {header}
        {progress}
        <Title>{`How many for “${question.description}”?`}</Title>
        <Body>{`Heard “${question.heard}”. A number is needed to price the ${question.description} line. Type it.`}</Body>
        <Field label={`Quantity${unitWord}`} value={value} onChangeText={setValue} keyboardType="decimal-pad" maxLength={13} autoFocus
          error={bad ? 'Use a number, up to 3 decimal places.' : undefined} />
        {footerNote}
      </Screen>
    )
  }

  const rate = value.trim() ? parseTaxRate(value) : null
  const bad = value.trim() !== '' && rate === null
  return (
    <Screen grouped={false} actions={stack(
      { key: 'skip', symbol: 'forward.end', fallback: '»', label: 'Skip — decide before issuing', onPress: () => answer((p) => p) },
      { key: 'none', symbol: 'nosign', fallback: '⊘', label: 'No tax on this job', onPress: () => answer((p) => ({ ...p, tax: { kind: 'none' } })) },
      { key: 'rate', symbol: 'checkmark', fallback: '✓', label: 'Use this rate', primary: true, disabled: rate === null,
        onPress: () => answer((p) => ({ ...p, tax: { kind: 'rate', label: 'Sales tax', rate: rate! } })) },
    )}>
      {header}
      {progress}
      <Title>Tax on this job?</Title>
      <Body>{`None was said. ${APP_NAME} doesn’t check tax rules.`}</Body>
      <Field label="Tax rate (%)" value={value} onChangeText={setValue} keyboardType="decimal-pad" maxLength={7}
        hint={value.trim() === '' ? 'Your rate, for example 7.25.' : undefined}
        error={bad ? 'Use a percentage from 0 to 100, up to 3 decimal places.' : undefined} />
      {footerNote}
    </Screen>
  )
}

/** For the editor: how to label where a line's price came from (R-12). */
export function priceSource(line: EstimateLine): string | null {
  if (line.rate === null) return null
  return line.source === 'said' ? 'Price: you said' : line.source === 'saved' ? 'Price: your saved rate' : null
}

