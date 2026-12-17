// The bottom tab bar (DD-48, DD-50): Home · Jobs · New · Invoices · My Biz, with New as a filled AI pill.
import { Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text, XStack, YStack, useTheme } from 'tamagui'
import { SparkleIcon } from './AskAI'
import { TipAnchor } from './Tips'
import { Icon, type SFSymbol } from './icons'

export const tabs = ['Home', 'Jobs', 'New', 'Invoices', 'My Biz'] as const
export type Tab = typeof tabs[number]

/** Each tab's symbol, outlined when not selected and filled when selected. */
const symbols: Record<Exclude<Tab, 'New'>, [SFSymbol, SFSymbol]> = {
  Home: ['house', 'house.fill'],
  Jobs: ['hammer', 'hammer.fill'],
  Invoices: ['doc.text', 'doc.text.fill'],
  'My Biz': ['briefcase', 'briefcase.fill'],
}

/**
 * The tab bar, on Home and the practice app. Still drawn in JavaScript: the system tab bar (Expo Router native tabs) is the next
 * piece of work (D-13, D-37). Colours are theme roles; the selected tab is bold, marked and announced, not colour alone.
 */
export function TabBar({ tab, navigate, newLocked = false }: { tab: Tab; navigate: (tab: Tab) => void; newLocked?: boolean }) {
  const insets = useSafeAreaInsets()
  const theme = useTheme()
  return (
    <XStack backgroundColor="$surface" borderTopWidth={1} borderColor="$borderColor" paddingBottom={insets.bottom}
      paddingLeft={insets.left} paddingRight={insets.right} alignItems="center">
      {tabs.map((name) => {
        const selected = name === tab
        if (name === 'New') return (
          <TipAnchor key={name} id="tab:New" flex={1.2}>
            <NewPill selected={selected} locked={newLocked} onPress={() => navigate(name)} />
          </TipAnchor>
        )
        return (
          <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected }} style={{ flex: 1 }}
            accessibilityLabel={name === 'My Biz' ? 'My Biz: business profile and settings' : name} onPress={() => navigate(name)}>
            {({ pressed }) => (
              <YStack minHeight={56} minWidth={44} alignItems="center" justifyContent="center" gap={3} padding="$1" opacity={pressed ? 0.7 : 1}
                borderTopWidth={3} borderColor={selected ? '$actionBackground' : 'transparent'}>
                <Icon name={symbols[name][selected ? 1 : 0]} size={21}
                  color={(selected ? theme.actionBackground?.val : theme.mutedColor?.val) as string} />
                <Text color={selected ? '$actionBackground' : '$mutedColor'} fontFamily="$body" fontSize={12}
                  fontWeight={selected ? '700' : '600'} textAlign="center" numberOfLines={1}>{name}</Text>
              </YStack>
            )}
          </Pressable>
        )
      })}
    </XStack>
  )
}

/**
 * New stands out from the other tabs: a filled pill with the AI mark (DD-48). It starts a talk-first estimate.
 * Locked on Free once the free job exists (DD-70, DD-71): a lock replaces the sparkle and it opens the Pro upgrade.
 */
function NewPill({ selected, locked, onPress }: { selected: boolean; locked: boolean; onPress: () => void }) {
  const theme = useTheme()
  const ink = theme.actionColor?.val as string
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected }} accessibilityLabel={locked ? 'New estimate, needs Pro' : 'New estimate'}
      accessibilityHint={locked ? 'Opens what Pro adds.' : 'Talk or type the job, and it\'s drafted for you.'} onPress={onPress}
      style={{ alignItems: 'center', justifyContent: 'center', minHeight: 56 }}>
      {({ pressed }) => (
        <XStack alignItems="center" gap={6} paddingHorizontal={14} height={40} borderRadius={999}
          backgroundColor={pressed ? '$actionPressed' : '$actionBackground'}
          shadowColor={theme.color?.val as string} shadowOpacity={0.25} shadowRadius={8} shadowOffset={{ width: 0, height: 3 }}>
          {locked ? <Icon name="lock.fill" size={15} color={ink} /> : <SparkleIcon color={ink} size={16} />}
          <Text color="$actionColor" fontFamily="$body" fontSize={15} fontWeight="700" numberOfLines={1}>New</Text>
        </XStack>
      )}
    </Pressable>
  )
}

