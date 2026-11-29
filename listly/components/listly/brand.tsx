import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import { Tag } from 'lucide-react-native'
import { View } from 'react-native'

/**
 * DD-51: the Listly mark — a tag in a blue rounded square, then the name. Placeholder until there's a real logo
 * and app icon [TBD — founder]. Read by screen readers as "Listly".
 */
export function ListlyMark({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const box = size === 'lg' ? 40 : size === 'sm' ? 24 : 30
  return (
    <View className={cn('flex-row items-center gap-2', className)} accessible accessibilityRole="header" accessibilityLabel="Listly">
      <View className="bg-primary items-center justify-center" style={{ width: box, height: box, borderRadius: box * 0.3 }}>
        <Icon as={Tag} size={box * 0.56} className="text-primary-foreground" />
      </View>
      <Text className={cn('font-bold tracking-tight', size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-base' : 'text-xl')}>Listly</Text>
    </View>
  )
}
