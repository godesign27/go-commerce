import { Thumb } from '@/components/listly/bits'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Text } from '@/components/ui/text'
import type { Item } from '@/src/model'
import { useNoTips } from '@/src/tips'
import { CircleCheck } from 'lucide-react-native'
import { Modal, Pressable, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export type Posted = {
  /** eBay confirmed the listing through its API; anything else is the seller's own confirmation. */
  confirmedBy: 'ebay' | 'seller'
  marketName: string
  url?: string
  sandbox?: boolean
}

/**
 * DD-50: after an item goes onto a marketplace, a short sheet confirms it with the item, the price and where
 * it went. Wording keeps the two statuses apart: "Live" only when eBay confirmed it, "Marked as listed" when the
 * seller tapped "I posted it" (docs/compliance, listing-status labels).
 */
export function PostedSheet({ item, posted, onClose, onView }: { item: Item; posted: Posted | null; onClose: () => void; onView?: () => void }) {
  const insets = useSafeAreaInsets()
  useNoTips(!!posted) // never on a confirmation (R-36)
  const ebay = posted?.confirmedBy === 'ebay'
  const title = ebay ? `Live on ${posted?.marketName}` : `Marked as listed on ${posted?.marketName}`
  const body = ebay
    ? `eBay confirmed the listing${posted?.sandbox ? ' on its test site' : ''}.`
    : 'You confirmed you posted it. Listly will remind you to take it down there when it sells.'
  return (
    <Modal visible={!!posted} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" />
        <View accessibilityViewIsModal className="bg-card gap-5 rounded-t-[28px] px-5 pt-3" style={{ paddingBottom: Math.max(insets.bottom, 16), paddingLeft: 20 + insets.left, paddingRight: 20 + insets.right }}>
          <View className="bg-muted-foreground/30 h-1.5 w-10 self-center rounded-full" />
          <View className="items-center gap-3">
            <View className="size-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
              <Icon as={CircleCheck} size={30} className="text-emerald-700 dark:text-emerald-300" />
            </View>
            <Text role="heading" className="text-center text-[22px] font-bold leading-7">
              {title}
            </Text>
            <Text className="text-muted-foreground text-center text-base leading-6">{body}</Text>
          </View>
          <View className="bg-muted/60 flex-row items-center gap-3 rounded-2xl p-3">
            <Thumb uri={item.photos[0]} size={56} />
            <View className="flex-1 gap-0.5">
              <Text className="text-base font-semibold" numberOfLines={2}>
                {item.name}
              </Text>
              {item.price ? <Text className="text-muted-foreground text-sm">${item.price}</Text> : null}
            </View>
          </View>
          <View className="gap-2">
            {ebay && onView ? (
              <Button size="lg" variant="outline" onPress={onView}>
                <Text>View on eBay</Text>
              </Button>
            ) : null}
            <Button size="lg" onPress={onClose}>
              <Text>Done</Text>
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  )
}
