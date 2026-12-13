// How Keel works, drawn as a short path: each step has its own symbol, joined by a line, ending at "paid" [H].
// Used on Home for someone with nothing saved yet, from "See how Keel works", and from My Biz → Help (decision row 27).
// Step titles are the old alert's words; the one-line details are new copy [H, ux-lead]. VoiceOver reads each step as one line, in order; the drawing is decorative.
import { View } from 'react-native'
import { Text, XStack, YStack } from 'tamagui'
import { Badge, type SFSymbol } from './icons'
import { Tag, useColors } from './ui'

const STEPS: { symbol: SFSymbol; title: string; detail: string; built: boolean }[] = [
  { symbol: 'mic.fill', title: 'Describe the job', detail: 'Talk or type it. Prices come only from your saved rates.', built: true },
  { symbol: 'doc.text.magnifyingglass', title: 'Check the draft', detail: 'Anything without a price is marked for you to fill in.', built: true },
  { symbol: 'paperplane.fill', title: 'Issue and share', detail: 'Share the estimate as a PDF by text or email.', built: true },
  { symbol: 'hand.thumbsup.fill', title: 'Record the yes', detail: 'Turn it into an invoice without retyping.', built: true },
  { symbol: 'dollarsign.circle.fill', title: 'Get paid', detail: 'Record what you’re paid and see who still owes you.', built: true },
  { symbol: 'chart.bar.fill', title: 'See what you made', detail: 'Add costs to see what the job made.', built: false },
]

/**
 * `practice`: the sample records, where every step works, so none is marked.
 * Otherwise steps this build doesn't have yet carry a "Coming soon" tag (decision row 41) [H].
 */
export function HowItWorks({ title = 'How it works', practice = false }: { title?: string; practice?: boolean }) {
  const c = useColors()
  return (
    <YStack backgroundColor="$surface" borderRadius="$3" borderWidth={1} borderColor="$borderColor" padding="$4" gap="$3">
      <Text accessibilityRole="header" color="$color" fontFamily="$heading" fontSize="$2" lineHeight="$2" fontWeight="700">{title}</Text>
      <YStack>
        {STEPS.map((step, index) => {
          const last = index === STEPS.length - 1
          const soon = !practice && !step.built
          return (
            <XStack key={step.title} gap="$3" accessible
              accessibilityLabel={`Step ${index + 1}. ${step.title}. ${soon ? `${step.detail.replace(/\.$/, '')}, coming soon.` : step.detail}`}>
              <YStack alignItems="center" width={36}>
                <Badge name={step.symbol} />
                {last ? null : <View style={{ flex: 1, width: 2, minHeight: 12, backgroundColor: c.border, marginVertical: 2 }} />}
              </YStack>
              <YStack flex={1} minWidth={0} gap={2} paddingTop={6} paddingBottom={last ? 0 : '$3'}>
                <XStack gap="$2" alignItems="center" flexWrap="wrap">
                  <Text color="$color" fontFamily="$heading" fontSize="$1" lineHeight="$1" fontWeight="600">{step.title}</Text>
                  {soon ? <Tag label="Coming soon" /> : null}
                </XStack>
                <Text color="$mutedColor" fontFamily="$body" fontSize="$1" lineHeight="$1">{step.detail}</Text>
              </YStack>
            </XStack>
          )
        })}
      </YStack>
    </YStack>
  )
}
