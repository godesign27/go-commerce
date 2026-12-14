// AI listing safeguards (docs/compliance/AI_LISTING_SAFEGUARDS.md; PRD R-6, R-10; stories S-14).
// Checks a draft against the facts the seller gave before it's shown or published. Self-contained: no imports.
// The checks are deterministic. They run on every draft, whichever model wrote it.

export type SellerFacts = {
  brand?: string
  dept?: string
  size?: string
  meas?: string
  flaws?: string
  noFlaws?: boolean
  cond?: string
}

export type DraftFieldIn = { key: string; label?: string; value: string | null; limit?: number }

export type Issue = {
  code:
    | 'missing_condition' // condition is a required fact (DD-04)
    | 'missing_flaws' // flaws, or "no flaws", is a required fact
    | 'flaw_dropped' // a stated flaw isn't in the description
    | 'title_over_limit'
    | 'unstated_claim' // the draft claims something the seller didn't say
    | 'brand_not_given'
  field: string
  detail: string
  /** block: can't be shown or published as is. warn: shown, the seller should check. */
  severity: 'block' | 'warn'
}

/** Words that make a factual claim the seller must have made themselves. */
/** block: Listly can't state it unless the seller did. warn: the seller must confirm it (it may come from the photos). */
const CLAIMS: { re: RegExp; what: string; ok?: (f: SellerFacts) => boolean; severity?: 'warn' }[] = [
  { re: /\b(authentic|genuine|100% real|guaranteed real|certified)\b/i, what: 'authenticity' },
  { re: /\b(brand[- ]new|new with tags|nwt|never (been )?(worn|used))\b/i, what: 'new condition', ok: (f) => f.cond === 'New with tags' },
  { re: /\b(mint|flawless|perfect condition|no (flaws|wear|damage|defects))\b/i, what: 'flawless condition', ok: (f) => !!f.noFlaws },
  { re: /\b(made in [a-z]+)\b/i, what: 'country of origin' },
  { re: /\b(retail(s|ed)? (for|at)|msrp|originally \$?\d+)\b/i, what: 'original retail price' },
  { re: /\b(100% )?(leather|cashmere|silk|wool|merino|gold|sterling silver|cotton)\b/i, what: 'material', severity: 'warn' },
  { re: /\b(vintage|antique|limited edition|rare)\b/i, what: 'history or rarity', severity: 'warn' },
  { re: /\b(comes with|includes|with (the )?(box|dust ?bag|tags|receipt|charger|case))\b/i, what: 'included accessories' },
]

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()

/** Every material word the seller used, so their own words never count as an unstated claim. */
const sellerWords = (f: SellerFacts) => norm([f.brand, f.dept, f.size, f.meas, f.flaws, f.cond].filter(Boolean).join(' '))

export function checkDraft(facts: SellerFacts, fields: DraftFieldIn[]): Issue[] {
  const issues: Issue[] = []
  const said = sellerWords(facts)
  const get = (k: string) => fields.find((f) => f.key === k)?.value ?? ''
  const description = get('description')

  if (!facts.cond) issues.push({ code: 'missing_condition', field: 'condition', detail: 'Add the condition.', severity: 'block' })
  if (!facts.noFlaws && !facts.flaws?.trim()) issues.push({ code: 'missing_flaws', field: 'flaws', detail: 'Add any flaws, or say there are none.', severity: 'block' })

  // Every flaw the seller stated appears in the description (R-10). Flaws are split on commas, "and" and full stops.
  if (facts.flaws && !facts.noFlaws) {
    const d = norm(description)
    for (const flaw of facts.flaws.split(/[,.;]|\band\b/i).map(norm).filter((x) => x.length > 2)) {
      if (!d.includes(flaw)) issues.push({ code: 'flaw_dropped', field: 'description', detail: `The description leaves out a flaw you gave: "${flaw}".`, severity: 'block' })
    }
  }

  for (const f of fields) {
    if (f.limit && f.value && f.value.length > f.limit)
      issues.push({ code: 'title_over_limit', field: f.key, detail: `${f.value.length} of ${f.limit} characters.`, severity: 'block' })
    if (!f.value) continue
    for (const c of CLAIMS) {
      const m = f.value.match(c.re)
      if (!m) continue
      if (c.ok?.(facts)) continue
      if (said.includes(norm(m[0]))) continue // the seller said it
      issues.push(
        c.severity === 'warn'
          ? { code: 'unstated_claim', field: f.key, detail: `"${m[0]}" states ${c.what}. Check it's right before you post.`, severity: 'warn' }
          : { code: 'unstated_claim', field: f.key, detail: `"${m[0]}" states ${c.what}, which you didn't give.`, severity: 'block' },
      )
    }
  }

  // A brand in the draft must be the seller's. Brand field present without a stated brand is an invention.
  const brand = fields.find((f) => f.key === 'brand')?.value
  if (brand && norm(brand) !== norm(facts.brand ?? '')) issues.push({ code: 'brand_not_given', field: 'brand', detail: `"${brand}" isn't the brand you gave.`, severity: 'block' })

  return issues
}

/** Shown on every listing review screen (docs/compliance/SELLER_DISCLOSURES.md, D-AI-1). */
export const AI_DRAFT_DISCLOSURE =
  'Your listing was drafted using AI based on the information you provided. AI can make mistakes. Please verify the title, description, brand, condition, dimensions, price and photographs before publishing.'
