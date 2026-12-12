// The Free plan in this test build (PM decision log rows 42 to 45; design doc DD-69 to DD-71, ux-copy §3.5a) [H].
// Free is a taste: 3 AI drafts in total and one free job. In this build the free job is the first saved draft (lowest id),
// and starting another estimate opens the Pro upgrade. The free job can always be finished by hand (row 45).
// Kept on this device in keel_flags, so deleting the app resets it. Nothing is bought in this build.
import { readFlag, setFlag } from './drafts'

/** Free AI drafts in total, for life (D-79). A setting the eng lead can tune after the Phase 0 cost test [H — eng lead]. */
export const FREE_AI_DRAFTS = 3

const usedFlag = (n: number) => `plan.aiDraft.${n}`
const countedFlag = (draftId: number) => `plan.aiCounted.${draftId}`

/** How many of the free AI drafts are used: one flag per draft, so a crash can never give one back. */
export async function aiDraftsUsed(): Promise<number> {
  let used = 0
  for (let n = 1; n <= FREE_AI_DRAFTS; n += 1) if (await readFlag(usedFlag(n))) used = n
  return used
}

/** Uses one free AI draft. Returns how many are left. Never goes below 0. */
export async function useAiDraft(): Promise<number> {
  const used = await aiDraftsUsed()
  if (used < FREE_AI_DRAFTS) await setFlag(usedFlag(used + 1))
  return Math.max(0, FREE_AI_DRAFTS - used - 1)
}

/** A draft uses at most one AI draft (rows 37 to 39): once AI drafted or changed it, it's marked counted. */
export function draftCounted(draftId: number): Promise<boolean> {
  return readFlag(countedFlag(draftId))
}

export function markDraftCounted(draftId: number): Promise<void> {
  return setFlag(countedFlag(draftId))
}

/** The free job in this build: the first draft saved on this device (DD-71) [H]. */
export function freeJobId(drafts: { id: number }[]): number | null {
  return drafts.length ? Math.min(...drafts.map((d) => d.id)) : null
}

/** Why the upgrade screen opened; each has its own reason line (ux-copy §3.5a). `plan` has none. */
export type UpgradeReason = 'new' | 'share' | 'ai' | 'plan' | 'convert'

export function aiLeftText(left: number) {
  return left === 0 ? 'No AI drafts left' : `${left} AI ${left === 1 ? 'draft' : 'drafts'} left`
}
