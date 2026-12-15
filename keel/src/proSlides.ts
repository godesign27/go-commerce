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

const words = (text: string) => text.split(/\s+/).filter(Boolean).length

/**
 * How long a slide stays before moving on, in ms (DD-92 (1)): 2 s to find the card plus its words (title, line and the
 * "Show me" label; not the overline) at 120 words a minute, rounded up to a whole second, never under 8 s; 1.5 times
 * longer at accessibility text sizes [H — ux-lead; to test in Phase 0, Q-168].
 */
export function slideInterval(slide: ProSlide, largeText = false): number {
  const count = words(slide.title) + words(slide.line) + (slide.showMe ? 2 : 0)
  const seconds = Math.max(8, 2 + Math.ceil(count / 2))
  return Math.round(seconds * (largeText ? 1.5 : 1) * 1000)
}

/**
 * Whether the slides move on by themselves (DD-92 (4)): never with VoiceOver or Switch Control on; with Reduce Motion on
 * only after the user chooses Play; otherwise until paused. It stops after the last slide: no loop (DD-92 (6)).
 */
export function autoAdvance(state: { index: number; count: number; paused: boolean; screenReader: boolean; reduceMotion: boolean; playChosen: boolean }): boolean {
  if (state.screenReader || state.paused || state.index >= state.count - 1) return false
  return !state.reduceMotion || state.playChosen
}
