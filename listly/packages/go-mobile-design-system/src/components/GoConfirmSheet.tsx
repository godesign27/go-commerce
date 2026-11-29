import type { ReactNode } from 'react'
import { Modal, Pressable } from 'react-native'
import { Text, YStack } from 'tamagui'
import { GoButton } from './GoButton'

export type GoConfirmSheetProps = {
  visible: boolean
  /** What happened, plainly: "Live on eBay", "Marked as listed on Poshmark". Never claim more than is confirmed. */
  title: string
  body: string
  /** The success mark (a check icon), supplied by the app so it can use its own icon set. */
  mark: ReactNode
  /** A summary of the thing it happened to, e.g. a photo, name and price row. */
  summary?: ReactNode
  /** An optional next step above Done, e.g. "View on eBay". */
  action?: { label: string; onPress: () => void }
  onClose: () => void
  bottomInset: number
}

/**
 * A short bottom sheet confirming that something left the app or reached its destination (DESIGN.md,
 * "Confirm what happened"). Done always closes it; tapping outside does too.
 */
export function GoConfirmSheet({ visible, title, body, mark, summary, action, onClose, bottomInset }: GoConfirmSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <YStack flex={1} justifyContent="flex-end">
        <Pressable style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.4)' }} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" />
        <YStack accessibilityViewIsModal backgroundColor="$surface" borderTopLeftRadius="$6" borderTopRightRadius="$6" paddingHorizontal="$5" paddingTop="$3" paddingBottom={Math.max(bottomInset, 16)} gap="$5">
          <YStack width={40} height={6} borderRadius="$pill" backgroundColor="$borderColor" alignSelf="center" />
          <YStack alignItems="center" gap="$3">
            <YStack width={56} height={56} borderRadius="$pill" backgroundColor="$successSoft" alignItems="center" justifyContent="center">
              {mark}
            </YStack>
            <Text role="heading" color="$color" fontFamily="$heading" fontSize="$2" lineHeight="$2" fontWeight="$2" textAlign="center">
              {title}
            </Text>
            <Text color="$mutedColor" fontFamily="$body" fontSize="$2" lineHeight="$2" textAlign="center">
              {body}
            </Text>
          </YStack>
          {summary ? (
            <YStack backgroundColor="$groupedBackground" borderRadius="$4" padding="$3">
              {summary}
            </YStack>
          ) : null}
          <YStack gap="$2">
            {action ? <GoButton label={action.label} onPress={action.onPress} variant="secondary" /> : null}
            <GoButton label="Done" onPress={onClose} />
          </YStack>
        </YStack>
      </YStack>
    </Modal>
  )
}
