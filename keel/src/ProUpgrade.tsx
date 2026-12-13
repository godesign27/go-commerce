// The Pro upgrade screen (DD-69; copy: ux-copy.md §3.5a) [H]. Opens only from a locked action or "See what Pro adds".
// No price is shown anywhere: the PM hasn't set one ([Price TBD — PM]). In this test build nothing is bought.
import { useEffect } from 'react'
import { AccessibilityInfo, Alert } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { Badge, ButtonIcon, Icon, type SFSymbol } from './icons'
import { APP_NAME } from './practice'
import type { UpgradeReason } from './plan'
import { Body, Helper, Overline, Screen, SheetTitle, Title } from './ui'
import { ActionStack } from './ActionStack'

function reasonLine(reason: UpgradeReason, freeJob: string | null, subject?: string): { title: string; detail: string } | null {
  const kept = 'Everything you’ve made is still here.'
  switch (reason) {
    case 'new': return {
      title: 'Starting another estimate needs Pro',
      detail: freeJob ? `Your free job is “${freeJob}”. ${kept}` : kept,
    }
    case 'share': return { title: 'Sharing this needs Pro', detail: 'Your draft is saved. Nothing was shared.' }
    // ux-copy, the locked Convert to invoice reason line.
    case 'convert': return { title: 'Invoicing another job needs Pro', detail: `The estimate “${subject ?? 'this job'}” is saved. No invoice was made.` }
    case 'ai': return {
      title: 'Your 3 free AI drafts are used',
      detail: freeJob ? `${kept} You can still finish “${freeJob}” by hand.` : kept,
    }
    case 'plan': return null
  }
}

const ADDS: [SFSymbol, string][] = [
  ['doc.badge.plus', 'New estimates and invoices for every job'],
  ['sparkles', 'AI drafting: talk or type the job, and it’s drafted'],
  ['chart.bar.fill', 'Pay links, costs and what each job made'],
]

function Item({ symbol, children }: { symbol: SFSymbol; children: string }) {
  return (
    <XStack gap="$3" alignItems="center" minHeight={32}>
      <Icon name={symbol} size={18} />
      <YStack flex={1}><Body>{children}</Body></YStack>
    </XStack>
  )
}

export function ProUpgrade({ reason, freeJob, subject, onTestPro, onClose }: {
  reason: UpgradeReason
  /** Development builds only: turns Pro on for testing (PM, 2026-12-13). Absent in a release build. */
  onTestPro?: () => void
  /** The job a locked action was tapped on, where the reason line names it ('convert'). */
  subject?: string
  /** The free job's title, while it exists and isn't finished. */
  freeJob: string | null
  onClose: () => void
}) {
  const line = reasonLine(reason, freeJob, subject)
  useEffect(() => {
    // The reason is the first thing VoiceOver hears (ux-copy §3.5a).
    AccessibilityInfo.announceForAccessibility(line ? `${line.title}.` : `${APP_NAME} Pro`)
  }, [])
  function upgrade() {
    if (onTestPro) {
      Alert.alert('Buying Pro isn’t in this test build',
        'You can turn Pro on for testing instead. Nothing is bought, and it stays on this phone.',
        [{ text: 'Not now', style: 'cancel' }, { text: 'Turn on for testing', onPress: onTestPro }])
      return
    }
    Alert.alert('Buying Pro isn’t in this test build',
      'Nothing was charged and nothing changed. Your drafts are all still here.', [{ text: 'OK' }])
  }
  const keeps: [SFSymbol, string][] = [
    ['tray.full', 'Everything you’ve made, to open and read'],
    ...(freeJob ? [['checkmark.circle', 'Your free job: keep working on it by hand'] as [SFSymbol, string]] : []),
    ['building.2', 'Your business profile and Help'],
  ]
  return (
    // Not now is the way back, at the top of the action bar like every other (PM, 2026-12-11).
    <Screen actions={<ActionStack actions={[
      { key: 'close', symbol: 'xmark', fallback: '✕', label: 'Not now', onPress: onClose },
    ]} />}>
      {line && (
        <YStack gap="$1">
          <SheetTitle>{line.title}</SheetTitle>
          <Helper>{line.detail}</Helper>
        </YStack>
      )}
      <GoCard>
        <XStack gap="$3" alignItems="center">
          <Badge name="star.circle.fill" size={44} />
          <Title>{`${APP_NAME} Pro`}</Title>
        </XStack>
        <Body>Every job, quote to paid, and what each one made.</Body>
      </GoCard>
      <Overline>What Pro adds</Overline>
      <GoCard>{ADDS.map(([symbol, text]) => <Item key={text} symbol={symbol}>{text}</Item>)}</GoCard>
      <Overline>What you keep on Free</Overline>
      <GoCard>{keeps.map(([symbol, text]) => <Item key={text} symbol={symbol}>{text}</Item>)}</GoCard>
      <YStack gap="$2">
        <GoButton label="Upgrade to Pro" variant="primary" size="lg" icon={<ButtonIcon name="star.circle.fill" primary />} onPress={upgrade} />
      </YStack>
      <XStack gap="$2" alignItems="center">
        <Icon name="info.circle" size={16} />
        <YStack flex={1}><Helper>Test build: Upgrade to Pro doesn’t buy anything yet.</Helper></YStack>
      </XStack>
    </Screen>
  )
}
