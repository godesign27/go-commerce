// Which keyboard is typing on iPad (PM, 2026-12-14: Return submits a form only with a hardware keyboard attached;
// accessibility-review §9, PM question 5). iOS doesn't say which keyboard is in use. With a hardware keyboard attached,
// the on-screen keyboard either doesn't show at all or shrinks to the shortcuts bar (about 55 to 70 pt tall); the full
// on-screen keyboard is well over 200 pt on every iPad. So a short or missing keyboard means a hardware one [H — checked
// on the iPad simulator only; confirm on a device with a Magic Keyboard and with Stage Manager's floating keyboard].

/** Taller than this is the on-screen keyboard; the shortcuts bar shown with a hardware keyboard is shorter. */
export const SOFT_KEYBOARD_MIN_HEIGHT = 150

/**
 * Whether Return should submit: only when the last keyboard shown since the field was focused is not the full on-screen
 * keyboard. `shownHeight` is null when no keyboard has shown (a hardware keyboard with the bar hidden).
 */
export function hardwareKeyboard(shownHeight: number | null): boolean {
  return shownHeight === null || shownHeight < SOFT_KEYBOARD_MIN_HEIGHT
}
