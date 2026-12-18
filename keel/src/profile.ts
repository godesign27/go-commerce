// The business profile (R-2): who an estimate is from. Pure functions, no I/O.
// Only the fields R-2 names. Licence number, job-site address and a scope note wait on
// open questions Q-67 to Q-69 (estimate-document-research.md). The logo (PM, 2026-12-17) is a file
// name on this device (logo.ts); without one the document shows the business initials in its place.

export type BusinessProfile = {
  name: string
  phone: string
  email: string
  address: string
  /** Days an estimate stays valid after it's issued (R-2, R-20). */
  expiryDays: number
  /** Default payment terms on invoices: due in n days (R-2). */
  paymentDays: number
  /** Printed at the foot of every estimate and invoice. */
  footer: string
  /**
   * The business logo's file in this app's documents folder ("logo-<sha256>.png"), or absent for none (PM, 2026-12-17).
   * Files are named by their content and never deleted, so an issued estimate's snapshot keeps showing its own logo.
   */
  logo?: string
}

/** A logo file name Keel itself wrote. Anything else is ignored, so a stored value can never point outside the folder. */
export const LOGO_FILE = /^logo-[0-9a-f]{64}\.png$/

export const LIMITS = { name: 80, phone: 30, email: 120, address: 200, footer: 400, days: 365 } as const

export const emptyProfile: BusinessProfile = {
  name: '', phone: '', email: '', address: '', expiryDays: 30, paymentDays: 14, footer: '',
}

/** Synthetic profile for the practice records. Not a real business. */
export const sampleProfile: BusinessProfile = {
  name: 'Ridgeline Carpentry',
  phone: '(555) 010-0142',
  email: 'hello@ridgeline.example',
  address: '18 Alder Lane, Springfield',
  expiryDays: 30,
  paymentDays: 14,
  footer: 'Thank you for the chance to quote. Work not listed here is charged separately.',
}

export type ProfileErrors = Partial<Record<keyof BusinessProfile, string>>

export function validateProfile(profile: BusinessProfile): ProfileErrors {
  const errors: ProfileErrors = {}
  if (!profile.name.trim()) errors.name = 'Add your business name. It goes at the top of every estimate.'
  else if (profile.name.trim().length > LIMITS.name) errors.name = `Keep it under ${LIMITS.name} characters.`
  if (profile.phone.trim().length > LIMITS.phone) errors.phone = `Keep it under ${LIMITS.phone} characters.`
  const email = profile.email.trim()
  if (email.length > LIMITS.email) errors.email = `Keep it under ${LIMITS.email} characters.`
  else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Check the email address.'
  if (profile.address.trim().length > LIMITS.address) errors.address = `Keep it under ${LIMITS.address} characters.`
  if (profile.footer.trim().length > LIMITS.footer) errors.footer = `Keep it under ${LIMITS.footer} characters.`
  if (!Number.isInteger(profile.expiryDays) || profile.expiryDays < 1 || profile.expiryDays > LIMITS.days) {
    errors.expiryDays = `Enter a number of days from 1 to ${LIMITS.days}.`
  }
  if (!Number.isInteger(profile.paymentDays) || profile.paymentDays < 0 || profile.paymentDays > LIMITS.days) {
    errors.paymentDays = `Enter a number of days from 0 to ${LIMITS.days}.`
  }
  return errors
}

/** "14" → 14; anything that isn't a plain whole number → null. */
export function parseDays(value: string): number | null {
  const text = value.trim()
  return /^\d{1,3}$/.test(text) ? Number(text) : null
}

/** Up to two initials, used where the logo would go. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word))
  return words.slice(0, 2).map((word) => word.match(/[A-Za-z0-9]/)![0].toUpperCase()).join('')
}

/** The contact lines printed under the business name, blanks left out. */
export function contactLines(profile: BusinessProfile): string[] {
  return [profile.address, profile.phone, profile.email].map((line) => line.trim()).filter(Boolean)
}

/** Adds whole calendar days. Works on the date only, so a clock change never moves it. */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

/** Estimate numbers: E-0001. Numbering is per business and gap-safe at issue (R-17); this only formats. */
export function estimateNumber(sequence: number, version = 1): string {
  const number = `E-${String(sequence).padStart(4, '0')}`
  return version > 1 ? `${number} v${version}` : number
}

/** Sanitises a saved profile read back from storage. Anything unreadable falls back to the empty default. */
export function readProfile(json: string | null): BusinessProfile | null {
  if (!json) return null
  try {
    const value = JSON.parse(json) as Record<string, unknown>
    const text = (key: 'name' | 'phone' | 'email' | 'address' | 'footer') =>
      typeof value[key] === 'string' ? (value[key] as string).slice(0, LIMITS[key]) : ''
    const days = (key: 'expiryDays' | 'paymentDays', fallback: number) => {
      const n = value[key]
      return typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= LIMITS.days ? n : fallback
    }
    const profile: BusinessProfile = {
      name: text('name'), phone: text('phone'), email: text('email'), address: text('address'), footer: text('footer'),
      expiryDays: Math.max(1, days('expiryDays', emptyProfile.expiryDays)), paymentDays: days('paymentDays', emptyProfile.paymentDays),
      ...(typeof value.logo === 'string' && LOGO_FILE.test(value.logo) ? { logo: value.logo } : {}),
    }
    return profile.name.trim() ? profile : null
  } catch {
    return null
  }
}
