import { GoCoachmarkLayer, type GoCoachmarkLabels, type GoCoachmarkLayerProps } from '@go-commerce/mobile-design-system'
import { useIsFocused } from 'expo-router'
import { createContext, createRef, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from 'react'
import type { HostInstance } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TipsEngine, consoleTipsAnalytics, noopTipsAnalytics, type TipDef, type TipsAnalytics, type TipsStore } from './engine'
import { asyncStorageTipsStore } from './storage'

type TargetRef = RefObject<HostInstance | null>
type Ctx = { engine: TipsEngine; targets: Map<string, TargetRef>; claimHost: () => () => void }
type HostTip = GoCoachmarkLayerProps['tip']

const TipsContext = createContext<Ctx | null>(null)
const TipContext = createContext<HostTip>(null)
const targetKey = (screenId: string, tipId: string) => `${screenId}/${tipId}`

/** Wait for the screen's enter transition and first layout before showing a tip [H]. */
const SETTLE_MS = 350

export type TipsProviderProps = {
  children: ReactNode
  /** The signed-in account. Tips are per user; null shows none. */
  userId: string | null
  /** Hold all tips, e.g. while onboarding isn't finished. Screens can also use `useNoTips`. */
  suppressed?: boolean
  store?: TipsStore
  analytics?: TipsAnalytics
  labels?: Partial<GoCoachmarkLabels>
}

/**
 * Mount once, inside the TamaguiProvider and SafeAreaProvider. Draws the current tip through GoCoachmarkLayer.
 */
export function TipsProvider({ children, userId, suppressed = false, store = asyncStorageTipsStore, analytics, labels }: TipsProviderProps) {
  const targets = useRef(new Map<string, TargetRef>()).current
  const engine = useMemo(
    () =>
      new TipsEngine({
        store,
        analytics: analytics ?? (__DEV__ ? consoleTipsAnalytics : noopTipsAnalytics),
        hasTarget: (screenId, tipId) => !!targets.get(targetKey(screenId, tipId))?.current,
        warn: __DEV__ ? console.warn : undefined,
      }),
    // The engine lives as long as the provider; store and analytics are fixed at mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useEffect(() => {
    engine.setUser(userId)
  }, [engine, userId])

  useEffect(() => (suppressed ? engine.suppress() : undefined), [engine, suppressed])

  const active = useSyncExternalStore(engine.subscribe, engine.getActive, engine.getActive)
  const insets = useSafeAreaInsets()
  const next = useCallback(() => engine.next(), [engine])
  const skip = useCallback(() => engine.skipAll(), [engine])
  const dismiss = useCallback(() => engine.dismiss(), [engine])
  const missing = useCallback(() => engine.targetMissing(), [engine])

  const targetRef = active ? targets.get(targetKey(active.screenId, active.tip.id)) : undefined
  const tip =
    active && targetRef
      ? {
          targetRef,
          text: active.tip.text,
          index: active.index,
          total: active.total,
          onNext: next,
          onSkip: skip,
          onDismiss: dismiss,
          onTargetMissing: missing,
          labels,
          insets: { top: insets.top, bottom: insets.bottom, left: insets.left, right: insets.right },
        }
      : null

  // A native modal stack (the haul) draws above this view, so it mounts its own TipsHost and the root steps aside.
  const [hosts, setHosts] = useState(0)
  const claimHost = useCallback(() => {
    setHosts((n) => n + 1)
    return () => setHosts((n) => n - 1)
  }, [])

  const value = useMemo(() => ({ engine, targets, claimHost }), [engine, targets, claimHost])
  return (
    <TipsContext.Provider value={value}>
      <TipContext.Provider value={tip}>
        <GoCoachmarkLayer tip={hosts ? null : tip}>{children}</GoCoachmarkLayer>
      </TipContext.Provider>
    </TipsContext.Provider>
  )
}

/**
 * Wrap the content of a native modal stack (presentation 'modal' or 'fullScreenModal') that has tipped screens,
 * such as the haul, which holds Copy listings. Tips then draw inside the modal instead of behind it.
 */
export function TipsHost({ children }: { children: ReactNode }) {
  const { claimHost } = useTipsContext()
  const tip = useContext(TipContext)
  useEffect(() => claimHost(), [claimHost])
  return <GoCoachmarkLayer tip={tip}>{children}</GoCoachmarkLayer>
}

function useTipsContext() {
  const ctx = useContext(TipsContext)
  if (!ctx) throw new Error('useTips needs a TipsProvider above it (app/_layout.tsx)')
  return ctx
}

export type UseTipsOptions = {
  /** Onboarding, the paywall, the walkthrough and confirmations declare noTips: nothing shows while they're up. */
  noTips?: boolean
  /** Override focus detection (defaults to the route being focused). */
  active?: boolean
}

/**
 * Declare a screen's first-run tips (at most 3) and get refs for their controls:
 *
 *   const tips = useTips('home', [{ id: 'start', text: 'Start a haul here.' }])
 *   <View ref={tips.target('start')} collapsable={false}><GoButton … /></View>
 *
 * Put the ref on a host view (a View, or a component that forwards its ref to one). Keep `collapsable={false}` on
 * a wrapping View so Android doesn't flatten it away.
 *
 * Tips start when the screen is focused, one at a time, once per user.
 */
export function useTips(screenId: string, tips: TipDef[], options: UseTipsOptions = {}) {
  const { engine, targets } = useTipsContext()
  const focused = useIsFocused()
  const active = options.active ?? focused
  const noTips = !!options.noTips
  const signature = JSON.stringify(tips)

  useEffect(
    () => engine.register(screenId, tips, { noTips }),
    // Re-register only when the declared tips actually change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [engine, screenId, signature, noTips],
  )

  useEffect(() => (noTips && active ? engine.suppress() : undefined), [engine, noTips, active])

  useEffect(() => {
    if (!active || noTips) return
    const id = setTimeout(() => engine.enter(screenId), SETTLE_MS)
    return () => {
      clearTimeout(id)
      engine.leave(screenId)
    }
  }, [engine, screenId, active, noTips])

  const target = useCallback(
    (tipId: string): TargetRef => {
      const key = targetKey(screenId, tipId)
      let ref = targets.get(key)
      if (!ref) {
        ref = createRef<HostInstance>()
        targets.set(key, ref)
      }
      return ref
    },
    [targets, screenId],
  )

  return { target }
}

/** Hold tips off while this component is mounted (and `when` is true): paywall, walkthrough, a confirmation. */
export function useNoTips(when = true) {
  const { engine } = useTipsContext()
  useEffect(() => (when ? engine.suppress() : undefined), [engine, when])
}

/** For Profile → Help → Show tips again, and anything else that needs the controls. */
export function useTipsControls() {
  const { engine } = useTipsContext()
  return useMemo(() => ({ reset: () => engine.reset(), skipAll: () => engine.skipAll() }), [engine])
}
