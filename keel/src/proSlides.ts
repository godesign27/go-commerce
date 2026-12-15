// Welcome-to-Pro slideshow (PRD R-79; D-94 to D-105; M-51 to M-56; design doc DD-92; copy ux-copy §3.17). PROTOTYPE,
// test builds only: it shows when Pro is turned on with the test switch, because real subscriptions, sign-in and the
// first-sign-in upload (D-92) aren't built. The rules below are DD-92's proposals [H — ux-lead]; the copy is [H — copy].
// No price and no customer data on any slide (R-79 AC 5, 6).

export type ProSlide = {
  id: 'M-51' | 'M-52' | 'M-53' | 'M-54' | 'M-55' | 'M-56'
  title: string
  line: string
  /**
   * "Show me" (D-98, D-103; PM 2026-12-15, "Drop Show me on 1 and 5"): only on the every-job, AI-drafts and link slides
   * (to New, New, and the latest estimate) and the live briefing slide (the opt-in). Never on "coming later" (D-96).
   */
  showMe: boolean
}

/** The six slides in R-79's order (D-98). `briefingLive` is false until a briefing channel is live for this user (D-96). */
export function proSlides(briefingLive: boolean): ProSlide[] {
  return [
    { id: 'M-51', title: 'Welcome to Pro', line: 'Here’s what you can do now.', showMe: false },
    { id: 'M-52', title: 'Every job, start to paid', line: 'Issue estimates and invoices for every job now.', showMe: true },
    // D-34: a fair-use limit exists, so never "unlimited".
    { id: 'M-53', title: 'AI drafts, no countdown', line: 'Talk or type a job and Keel drafts the estimate. There’s no drafts-left count on Pro.', showMe: true },
    // D-84: the deposit is optional; no amount or percentage.
    { id: 'M-54', title: 'Send estimates as a link', line: 'Your customer opens it on their phone to review, approve and sign. Add a deposit when you want one.', showMe: true },
    { id: 'M-55', title: 'On your iPhone and iPad', line: 'Pro covers Keel on every iPhone and iPad signed in to your account. Your records now sync and are backed up.', showMe: false },
    briefingLive
      // The live variant needs the live channel names (Q-164); none is live in any build yet.
      ? { id: 'M-56', title: 'Get a morning briefing', line: 'A short summary each morning of what changed. It reads your records and never changes them. It’s off until you turn it on.', showMe: true }
      : { id: 'M-56', title: 'Coming later: a morning briefing', line: 'A short summary each morning of what changed in Keel. It isn’t available yet.', showMe: false },
  ]
}

/**
 * Each slide stays 10 seconds, then the next one shows, looping back to the first after the last (PM, 2026-12-15:
 * "cycle after 10 seconds or the user can swipe"; replaces DD-92's per-slide timing and D-107's single pass).
 */
export const SLIDE_MS = 10_000

/** The slide after `index` (or before, with -1), wrapping round at either end. */
export function stepSlide(index: number, count: number, by: 1 | -1): number {
  return (index + by + count) % count
}

/**
 * Whether the slides move on by themselves: always, except while a finger is on the card (so "Show me" can be tapped,
 * D-103) and with VoiceOver on, where a slide must never change while it's being read (R-79 AC 8).
 */
export function autoAdvance(state: { holding: boolean; screenReader: boolean }): boolean {
  return !state.holding && !state.screenReader
}
