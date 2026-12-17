// What has been said so far in one recording, built from the speech recognizer's results.
// iOS sends a finished piece each time the person pauses, then starts the next piece from nothing, and can end with a
// final result that has no words. So finished pieces are kept and joined, and an empty result never clears them.

export type HeardWords = { done: string[]; live: string; lastWasFinal: boolean }

export const NOTHING_HEARD: HeardWords = { done: [], live: '', lastWasFinal: false }

export const heardText = (heard: HeardWords): string => [...heard.done, heard.live].filter(Boolean).join(' ')

export function addHeard(heard: HeardWords, transcript: string | undefined, isFinal: boolean): HeardWords {
  const words = (transcript ?? '').trim()
  if (!words) {
    // A final result with no words finishes the piece already heard.
    return isFinal && heard.live ? { done: [...heard.done, heard.live], live: '', lastWasFinal: true } : heard
  }
  if (!isFinal) return { done: heard.done, live: words, lastWasFinal: false }
  // Two finals in a row: the closing one can repeat the last piece, or everything.
  if (heard.lastWasFinal) {
    if (words === heard.done.at(-1)) return heard
    if (words === heard.done.join(' ')) return heard
  }
  return { done: [...heard.done, words], live: '', lastWasFinal: true }
}
