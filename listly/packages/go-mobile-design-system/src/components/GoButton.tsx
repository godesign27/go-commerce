import type { ReactNode } from 'react'
import { ActivityIndicator, Pressable } from 'react-native'
import { Text, XStack, useTheme } from 'tamagui'

export type GoButtonProps = {
  label: string
  onPress: () => void
  disabled?: boolean
  /** primary: the one main action in a section. secondary: outlined. ghost: text only, for low-priority actions. */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** lg (56 pt) for a screen's main action, md (44 pt, the minimum target) for actions inside cards. */
  size?: 'md' | 'lg'
  /** Shows a spinner in place of the label and blocks presses. The label stays as the accessible name. */
  loading?: boolean
  /** Optional leading icon, sized by the app (18 to 20 pt). */
  icon?: ReactNode
}

/** A pill-shaped action button (DESIGN.md, "Buttons"). */
export function GoButton({ label, onPress, disabled = false, variant = 'primary', size = 'lg', loading = false, icon }: GoButtonProps) {
  const theme = useTheme()
  const blocked = disabled || loading
  const primary = variant === 'primary'
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      hitSlop={size === 'md' ? 4 : 0}
    >
      {({ pressed }) => (
        <XStack
          height={size === 'lg' ? '$6' : '$4'}
          minWidth="$4"
          gap="$2"
          justifyContent="center"
          alignItems="center"
          paddingHorizontal={size === 'lg' ? '$5' : '$4'}
          borderRadius="$pill"
          borderWidth={variant === 'secondary' ? 1 : 0}
          borderColor="$borderColor"
          opacity={disabled ? 0.5 : 1}
          backgroundColor={primary ? (pressed ? '$actionPressed' : '$actionBackground') : variant === 'secondary' ? (pressed ? '$groupedBackground' : '$surface') : pressed ? '$groupedBackground' : 'transparent'}
        >
          {loading ? (
            <ActivityIndicator color={primary ? theme.actionColor?.val : theme.color?.val} />
          ) : (
            <>
              {icon}
              <Text
                color={primary ? '$actionColor' : '$color'}
                fontFamily="$body"
                fontSize={size === 'lg' ? '$3' : '$2'}
                lineHeight="$2"
                fontWeight="$2"
                textAlign="center"
              >
                {label}
              </Text>
            </>
          )}
        </XStack>
      )}
    </Pressable>
  )
}
