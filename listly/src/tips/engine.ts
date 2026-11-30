// The first-run tips manager (R-36). Pure TypeScript, no React Native, so it runs under `node --test`.
// TipsProvider (./TipsProvider.tsx) connects it to screens, GoCoachmark, storage and analytics.

/** A screen's tip: which control it points at (by id) and what it says. */
export type TipDef = { id: string; text: string }

/** What's saved per user. `seen` lists tip ids per screen; `off` is Skip tips. */
export type TipsState = { version: 1; off: boolean; seen: Record<string, string[]> }

export const emptyTipsState = (): TipsState => ({ version: 1, off: false, seen: {} })

/**
 * Where the seen state lives. Local now (AsyncStorage). R-36 requires it on the account so tips don't repeat
 * on a new phone: TODO(R-36) add an account-backed store (Supabase profile column) behind this interface.
 */
export interface TipsStore {
  load(userId: string): Promise<TipsState | null>
  save(userId: string, state: TipsState): Promise<void>
}

/** R-22 events. Props carry no personal data: screen, tip id and position only (S-41). */
export type TipsEvent = 'tip_shown' | 'tip_advanced' | 'tip_skipped' | 'tip_dismissed' | 'tips_reset'
export type TipsEventProps = { screenId?: string; tipId?: string; index?: number; total?: number; last?: boolean }

export interface TipsAnalytics {
  track(event: TipsEvent, props: TipsEventProps): void
}

/** The tip on screen now, for GoCoachmark. `index` is zero-based within this visit's set. */
export type ActiveTip = { screenId: string; tip: TipDef; index: number; total: number }

/** GO Commerce suite standard and R-36: at most 3 tips per screen. */
export const MAX_TIPS_PER_SCREEN = 3

type Screen = { tips: TipDef[]; noTips: boolean }
type Visit = { screenId: string; queue: TipDef[]; position: number }

export type TipsEngineOptions = {
  store: TipsStore
  analytics: TipsAnalytics
  /** Asked when a tip is about to show. False skips it for this visit (S-37 open question, rule [H]). */
  hasTarget?: (screenId: string, tipId: string) => boolean
  warn?: (message: string) => void
}

/**
 * Rules:
 * - A tip shows once per user. It counts as seen when it is shown.
 * - One tip at a time, across the whole app; at most 3 per screen (extra tips are dropped with a warning).
 * - A tip whose control isn't on screen is skipped for this visit and stays unseen, so it shows on a later
 *   visit once its control exists [H — S-37 open question, ux-lead to confirm].
 * - Closing a tip (tap outside, Escape) ends the set: the rest of this visit's tips are marked seen [H].
 * - Leaving the screen mid-set closes it without marking the unshown tips seen [H].
 * - Skip tips turns off every remaining tip everywhere. Show tips again clears everything.
 * - Nothing shows while suppressed: no user, a noTips screen (onboarding, paywall, walkthrough, a confirmation),
 *   or any other suppression the app holds.
 */
export class TipsEngine {
  private state: TipsState = emptyTipsState()
  private userId: string | null = null
  private loaded = false
  private screens = new Map<string, Screen>()
  private suppressors = new Set<symbol>()
  private visit: Visit | null = null
  /** The screen in view, so its tips can start once loading or a suppression ends. */
  private focused: string | null = null
  private listeners = new Set<() => void>()
  private snapshot: ActiveTip | null = null
  private loadToken = 0
  private readonly store: TipsStore
  private readonly analytics: TipsAnalytics
  private hasTarget: (screenId: string, tipId: string) => boolean
  private readonly warn: (message: string) => void

  constructor(options: TipsEngineOptions) {
    this.store = options.store
    this.analytics = options.analytics
    this.hasTarget = options.hasTarget ?? (() => true)
    this.warn = options.warn ?? (() => {})
  }

  // ---- subscription (useSyncExternalStore) ----

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getActive = (): ActiveTip | null => this.snapshot

  getState(): TipsState {
    return { ...this.state, seen: { ...this.state.seen } }
  }

  setTargetLookup(lookup: (screenId: string, tipId: string) => boolean) {
    this.hasTarget = lookup
  }

  // ---- user ----

  /** Load the user's saved state. Null (signed out) suppresses tips. */
  async setUser(userId: string | null): Promise<void> {
    const token = ++this.loadToken
    this.close()
    this.userId = userId
    this.loaded = false
    this.state = emptyTipsState()
    if (!userId) return this.emit()
    let saved: TipsState | null = null
    try {
      saved = await this.store.load(userId)
    } catch (error) {
      this.warn(`tips: couldn't load seen state (${String(error)}); tips will show as new`)
    }
    if (token !== this.loadToken) return
    this.state = saved && saved.version === 1 ? saved : emptyTipsState()
    this.loaded = true
    this.emit()
    this.retry()
  }

  // ---- screens ----

  /** Declare a screen's tips. More than 3 are dropped. Returns an unregister function. */
  register(screenId: string, tips: TipDef[], options: { noTips?: boolean } = {}) {
    if (tips.length > MAX_TIPS_PER_SCREEN) {
      this.warn(`tips: "${screenId}" declares ${tips.length} tips; only the first ${MAX_TIPS_PER_SCREEN} are used`)
    }
    const ids = new Set<string>()
    const unique = tips.filter((t) => (ids.has(t.id) ? false : (ids.add(t.id), true)))
    this.screens.set(screenId, { tips: unique.slice(0, MAX_TIPS_PER_SCREEN), noTips: !!options.noTips })
    if (this.focused === screenId) this.retry()
    return () => {
      if (this.visit?.screenId === screenId) this.close()
      this.screens.delete(screenId)
    }
  }

  /** Hold while a noTips screen or moment is showing. Hides any tip now and blocks new ones. */
  suppress(): () => void {
    const token = Symbol('tips-suppressor')
    this.suppressors.add(token)
    this.close()
    return () => {
      if (!this.suppressors.delete(token)) return
      this.retry()
    }
  }

  get suppressed() {
    return !this.userId || !this.loaded || this.suppressors.size > 0
  }

  /** The screen came into view (first visit or return). Starts its unseen tips if nothing else is showing. */
  enter(screenId: string): boolean {
    this.focused = screenId
    const screen = this.screens.get(screenId)
    if (!screen || screen.noTips || this.suppressed || this.state.off) return false
    if (this.visit) return this.visit.screenId === screenId
    const seen = new Set(this.state.seen[screenId] ?? [])
    const queue = screen.tips.filter((t) => !seen.has(t.id))
    if (!queue.length) return false
    this.visit = { screenId, queue, position: -1 }
    return this.advanceTo(0)
  }

  /** The screen went out of view. Closes its tip; unshown tips stay unseen. */
  leave(screenId: string) {
    if (this.focused === screenId) this.focused = null
    if (this.visit?.screenId === screenId) this.close()
  }

  private retry() {
    if (this.focused && !this.visit) this.enter(this.focused)
  }

  // ---- tip controls ----

  /** Next, or Got it on the last tip. */
  next() {
    const v = this.visit
    if (!v) return
    const tip = v.queue[v.position]
    const last = v.position + 1 >= v.queue.length
    this.analytics.track('tip_advanced', { screenId: v.screenId, tipId: tip.id, index: v.position, total: v.queue.length, last })
    if (last) return this.close()
    if (!this.advanceTo(v.position + 1)) this.close()
  }

  /** Tap outside or Escape: ends this screen's set. */
  dismiss() {
    const v = this.visit
    if (!v) return
    const tip = v.queue[v.position]
    this.analytics.track('tip_dismissed', { screenId: v.screenId, tipId: tip.id, index: v.position, total: v.queue.length })
    this.markSeen(v.screenId, v.queue.map((t) => t.id))
    this.close()
  }

  /** Skip tips: turns off every remaining tip on every screen. */
  skipAll() {
    const v = this.visit
    this.analytics.track('tip_skipped', v ? { screenId: v.screenId, tipId: v.queue[v.position].id, index: v.position, total: v.queue.length } : {})
    this.state = { ...this.state, off: true }
    this.persist()
    this.close()
  }

  /** Profile → Help → Show tips again. */
  reset() {
    this.close()
    this.state = emptyTipsState()
    this.analytics.track('tips_reset', {})
    this.persist()
    this.emit()
    this.retry()
  }

  /** The tip's control vanished while showing. Skip to the next one that has a control. */
  targetMissing() {
    const v = this.visit
    if (!v) return
    const tip = v.queue[v.position]
    // Undo the "seen" mark so it shows on a later visit.
    const ids = (this.state.seen[v.screenId] ?? []).filter((id) => id !== tip.id)
    this.state = { ...this.state, seen: { ...this.state.seen, [v.screenId]: ids } }
    this.persist()
    v.queue.splice(v.position, 1)
    if (!this.advanceTo(v.position)) this.close()
  }

  // ---- internals ----

  /** Show the first tip at or after `from` whose control is on screen. Missing ones drop out of this visit. */
  private advanceTo(from: number): boolean {
    const v = this.visit
    if (!v) return false
    v.queue = [...v.queue.slice(0, from), ...v.queue.slice(from).filter((t) => this.hasTarget(v.screenId, t.id))]
    if (from >= v.queue.length) {
      this.visit = null
      this.emit()
      return false
    }
    v.position = from
    const tip = v.queue[from]
    this.markSeen(v.screenId, [tip.id])
    this.emit()
    this.analytics.track('tip_shown', { screenId: v.screenId, tipId: tip.id, index: from, total: v.queue.length })
    return true
  }

  private markSeen(screenId: string, tipIds: string[]) {
    const seen = new Set(this.state.seen[screenId] ?? [])
    const before = seen.size
    tipIds.forEach((id) => seen.add(id))
    if (seen.size === before) return
    this.state = { ...this.state, seen: { ...this.state.seen, [screenId]: [...seen] } }
    this.persist()
  }

  private close() {
    if (!this.visit) return
    this.visit = null
    this.emit()
  }

  private persist() {
    const userId = this.userId
    if (!userId) return
    this.store.save(userId, this.state).catch((error) => this.warn(`tips: couldn't save seen state (${String(error)})`))
  }

  private emit() {
    const v = this.visit
    const next = v ? { screenId: v.screenId, tip: v.queue[v.position], index: v.position, total: v.queue.length } : null
    const prev = this.snapshot
    const same =
      prev === next ||
      (!!prev && !!next && prev.screenId === next.screenId && prev.tip.id === next.tip.id && prev.index === next.index && prev.total === next.total)
    if (!same) this.snapshot = next
    this.listeners.forEach((l) => l())
  }
}

/** For tests and early sessions. */
export class MemoryTipsStore implements TipsStore {
  data = new Map<string, TipsState>()
  async load(userId: string) {
    const s = this.data.get(userId)
    return s ? structuredClone(s) : null
  }
  async save(userId: string, state: TipsState) {
    this.data.set(userId, structuredClone(state))
  }
}

export const noopTipsAnalytics: TipsAnalytics = { track: () => {} }

/** Development adapter until the analytics tool is chosen (R-22: [TBD — eng lead]). */
export const consoleTipsAnalytics: TipsAnalytics = {
  track: (event, props) => console.log(`[analytics] ${event}`, props),
}
