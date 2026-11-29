import AsyncStorage from '@react-native-async-storage/async-storage'
import type { TipsState, TipsStore } from './engine'

const key = (userId: string) => `listly.tips.v1.${userId}`

/**
 * Seen state on this phone. Decision (2026-11-28): keep it on the phone for now, so a new phone shows tips again.
 * That departs from R-36 and S-37 AC3 until the account sync below is built. TODO(R-36): R-36 and S-37 AC3 need it on the account so a new phone doesn't repeat
 * tips. Add an account-backed TipsStore (for example a `tips_state` jsonb column on `profiles`, read and written
 * by the signed-in user under row-level security) and pass it to TipsProvider; keep this one as the offline cache.
 */
export const asyncStorageTipsStore: TipsStore = {
  async load(userId) {
    const raw = await AsyncStorage.getItem(key(userId))
    return raw ? (JSON.parse(raw) as TipsState) : null
  },
  async save(userId, state) {
    await AsyncStorage.setItem(key(userId), JSON.stringify(state))
  },
}
