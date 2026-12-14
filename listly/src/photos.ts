import { File, Paths } from 'expo-file-system'
import * as MediaLibrary from 'expo-media-library/legacy'
import type { Item } from './model'

/**
 * Saves an item's photos to the phone's photo library, original first, so the seller can add them when they
 * post on a marketplace by hand (PRD R-41, S-57). Asks for add-only access, which can't read the library.
 * Photos stored on the server come down as private links first. Listly's stored copies are used, never the
 * marketplace's. [TBD — eng lead] S-57's own album needs full library access on iOS, so it's left out.
 */
export async function savePhotos(item: Item): Promise<{ ok: true; saved: number } | { ok: false; error: string; denied?: boolean }> {
  if (!item.photos.length) return { ok: false, error: 'This item has no photos to save.' }
  const perm = await MediaLibrary.requestPermissionsAsync(true)
  if (!perm.granted) return { ok: false, denied: true, error: 'Listly can’t save to your photos. Allow it in Settings, under Listly, Photos, then try again.' }
  let saved = 0
  for (const [i, uri] of item.photos.entries()) {
    try {
      let local = uri
      if (/^https?:/i.test(uri)) {
        const file = await File.downloadFileAsync(uri, new File(Paths.cache, `listly-${item.id}-${i + 1}.jpg`), { idempotent: true })
        local = file.uri
      }
      await MediaLibrary.saveToLibraryAsync(local)
      saved++
    } catch {
      // keep going: the seller is told how many were saved
    }
  }
  if (!saved) return { ok: false, error: 'Couldn’t save the photos. Check your connection and storage, then try again.' }
  return { ok: true, saved }
}
