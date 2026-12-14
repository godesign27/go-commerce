import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { Compass } from 'lucide-react-native'
import { View } from 'react-native'

// C-87 · DD-46. One source for the steps, so setup step 3 (S-60) and Profile → Marketplaces (S-34) say the same thing.
export const SAFARI_STEPS = ['Open Settings, then Apps, then Safari, then Extensions.', 'Tap Listly and turn on Allow Extension.', 'Set each marketplace website to Allow.']

/** "Turn on the Listly Safari extension" and its three numbered steps. No on/off status: the app can't see it yet (PQ-34). */
export function SafariSteps() {
  return (
    <View className="gap-4">
      <View className="flex-row items-start gap-3">
        <Icon as={Compass} size={20} className="text-primary mt-0.5" />
        <Text accessibilityRole="header" className="flex-1 text-base font-semibold">
          Turn on the Listly Safari extension
        </Text>
      </View>
      <View className="gap-2">
        {SAFARI_STEPS.map((step, i) => (
          <View key={step} accessible accessibilityLabel={`Step ${i + 1}. ${step}`} className="flex-row items-start gap-3">
            <View className="bg-accent size-6 items-center justify-center rounded-full">
              <Text className="text-accent-foreground text-xs font-bold">{i + 1}</Text>
            </View>
            <Text className="flex-1 text-sm leading-5">{step}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
