// Plain theme values, for React Native props that can't take tokens (placeholder, switch, cursor).
// Its own module so ui.tsx and icons.tsx can both use it without importing each other (no require cycle).
import { useTheme } from 'tamagui'

export function useColors() {
  const theme = useTheme()
  return {
    color: theme.color?.val as string,
    muted: theme.mutedColor?.val as string,
    border: theme.borderColor?.val as string,
    action: theme.actionBackground?.val as string,
    surface: theme.surface?.val as string,
  }
}
