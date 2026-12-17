// Space the system takes from the left and right edges. On iPhone Duo's outer screen the clock, Wi-Fi and battery run down
// one side, and iOS reports that as a side inset on that edge only; it can change while the app is open (folding, rotating).
// So each edge keeps its own value: never assume they match, that they're only for landscape, or which side has one.
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const Edges = createContext({ left: true, right: true })

/** A column beside another one: it keeps clear only of the window edges it touches. */
export function PaneEdges({ left, right, children }: { left: boolean; right: boolean; children: ReactNode }) {
  const value = useMemo(() => ({ left, right }), [left, right])
  return <Edges.Provider value={value}>{children}</Edges.Provider>
}

export function useSideInsets(): { left: number; right: number } {
  const insets = useSafeAreaInsets()
  const edges = useContext(Edges)
  return { left: edges.left ? insets.left : 0, right: edges.right ? insets.right : 0 }
}

/** The window's width less what the system takes from its sides: what layouts can really use. */
export function useUsableWidth(): number {
  const insets = useSafeAreaInsets()
  return useWindowDimensions().width - insets.left - insets.right
}
