// Plan rules with no device storage, so they can be tested with node (npm run test:money).

/** The free job: the first draft saved on this device (DD-71) [H]. With Pro on there's no free job, so nothing is locked. */
export function freeJobFor(drafts: { id: number }[], pro: boolean): number | null {
  if (pro || drafts.length === 0) return null
  return Math.min(...drafts.map((d) => d.id))
}

/** Free AI drafts left, or undefined when there's no countdown to show (still loading, or Pro). */
export function aiLeftFor(used: number | undefined, free: number, pro: boolean): number | undefined {
  if (pro || used === undefined) return undefined
  return Math.max(0, free - used)
}
