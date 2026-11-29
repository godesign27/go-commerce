// App Store purchases (PRD R-3, D-15; docs/compliance/APP_STORE_SUBMISSION_CHECKLIST.md §3.1).
// StoreKit 2 through expo-iap. Every purchase carries the seller's Listly user id as its appAccountToken.
// The app never grants a plan itself: it sends the transaction id to the purchases Edge Function, which asks
// Apple, records it and returns the plan. A transaction is finished only after the server has it, so StoreKit
// re-delivers anything that wasn't recorded (a crash, no signal) the next time the app starts.

import { backendConfigured, supabase } from '@/lib/supabase'
import { PRODUCTS } from '@/supabase/functions/_shared/entitlements'
import {
  fetchProducts,
  finishTransaction,
  getAvailablePurchases,
  initConnection,
  isUserCancelledError,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  type Purchase,
} from 'expo-iap'
import * as Linking from 'expo-linking'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import type { Plan } from './model'
import { useStore } from './store'

export type ProductId = keyof typeof PRODUCTS
export const PRODUCT_IDS = Object.keys(PRODUCTS) as ProductId[]

export type Verified = { ok: true; plan: Plan; endsAt: string | null } | { ok: false; error: string; needs?: 'other_account' | 'setup' | 'retry' | 'cancelled' }

const available = () => Platform.OS === 'ios' && backendConfigured

let connected: Promise<boolean> | null = null
const connect = () => (connected ??= initConnection().catch(() => ((connected = null), false)))

/** Store prices as the App Store shows them for this seller's country ("$12.99"). Empty if the store isn't reachable. */
export async function loadPrices(): Promise<Partial<Record<ProductId, string>>> {
  if (!available() || !(await connect())) return {}
  const products = await fetchProducts({ skus: PRODUCT_IDS, type: 'all' }).catch(() => [])
  return Object.fromEntries((products ?? []).map((p) => [p.id, p.displayPrice]))
}

async function verifyOnServer(transactionId: string): Promise<Verified> {
  const { data, error } = await supabase.functions.invoke('purchases/verify', { body: { transactionId } })
  if (error || !data) return { ok: false, needs: 'retry', error: 'Couldn’t confirm the purchase with Listly. You won’t be charged twice; it’ll be confirmed next time you open Listly.' }
  return data.ok ? { ok: true, plan: data.plan ?? null, endsAt: data.endsAt ?? null } : { ok: false, error: data.error, needs: data.needs }
}

/** Server first, then tell StoreKit it's done. A purchase for another Listly account is still finished (it's valid). */
async function settle(p: Purchase): Promise<Verified> {
  const r = await verifyOnServer(p.transactionId ?? p.id)
  if (r.ok || r.needs === 'other_account') await finishTransaction({ purchase: p, isConsumable: false }).catch(() => {})
  return r
}

type Waiter = { productId: string; resolve: (v: Verified) => void }
let waiter: Waiter | null = null

/** One listener for the whole app (root layout): settles every purchase StoreKit delivers, including old ones. */
export function usePurchaseListener() {
  const { s, set } = useStore()
  const signedIn = !!s.userId
  useEffect(() => {
    if (!available() || !signedIn) return
    let live = true
    connect()
    const ok = purchaseUpdatedListener(async (p) => {
      const r = await settle(p)
      if (r.ok && live) set({ plan: r.plan })
      if (waiter && waiter.productId === p.productId) {
        waiter.resolve(r)
        waiter = null
      }
    })
    const bad = purchaseErrorListener((e) => {
      if (!waiter) return
      waiter.resolve(isUserCancelledError(e) ? { ok: false, needs: 'cancelled', error: 'Purchase cancelled. You haven’t been charged.' } : { ok: false, error: 'The purchase didn’t go through. You haven’t been charged. Try again.' })
      waiter = null
    })
    return () => {
      live = false
      ok.remove()
      bad.remove()
    }
  }, [signedIn, set])
}

/** Buys a plan for the signed-in seller and resolves once Listly's server has confirmed it with Apple. */
export async function buyPlan(productId: ProductId, userId: string): Promise<Verified> {
  if (!available()) return { ok: false, needs: 'setup', error: 'Purchases need the iPhone app connected to Listly’s server.' }
  if (!(await connect())) return { ok: false, needs: 'retry', error: 'Couldn’t reach the App Store. Check your connection and try again.' }
  const auto = PRODUCTS[productId].kind === 'auto_renewable'
  const result = new Promise<Verified>((resolve) => (waiter = { productId, resolve }))
  try {
    const apple = { sku: productId, appAccountToken: userId }
    await (auto ? requestPurchase({ type: 'subs', request: { apple } }) : requestPurchase({ type: 'in-app', request: { apple } }))
  } catch (e) {
    waiter = null
    return isUserCancelledError(e) ? { ok: false, needs: 'cancelled', error: 'Purchase cancelled. You haven’t been charged.' } : { ok: false, error: 'The purchase didn’t go through. You haven’t been charged. Try again.' }
  }
  return result
}

/**
 * Restore purchases (DD-39): sends every purchase this Apple ID holds for Listly to the server.
 * restored = a plan is now active; none = nothing found; other_account = it belongs to another Listly account.
 */
export async function restorePlans(): Promise<{ state: 'restored'; plan: Plan } | { state: 'none' } | { state: 'other_account' } | { state: 'error'; error: string }> {
  if (!available() || !(await connect())) return { state: 'error', error: 'Couldn’t reach the App Store. Check your connection and try again.' }
  const purchases = (await getAvailablePurchases({ onlyIncludeActiveItemsIOS: false }).catch(() => null)) ?? []
  const ours = purchases.filter((p) => p.productId in PRODUCTS)
  if (!ours.length) return { state: 'none' }
  let plan: Plan = null
  let other = false
  for (const p of ours) {
    const r = await settle(p)
    if (r.ok && r.plan && (r.plan === 'reseller' || !plan)) plan = r.plan
    if (!r.ok && r.needs === 'other_account') other = true
  }
  if (plan) return { state: 'restored', plan }
  return other ? { state: 'other_account' } : { state: 'none' }
}

/** Apple's own subscription management (cancel, change plan). */
export const manageSubscriptions = () => Linking.openURL('https://apps.apple.com/account/subscriptions')
