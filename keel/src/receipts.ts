// Receipt photos for job costs (PRD R-36, R-55; D-58). PM, 2026-12-14: "do all 3 items".
// The operator takes a photo or picks one from the library. Keel re-saves it as a full-size JPEG, which drops every
// piece of metadata the camera wrote, location included, and keeps that copy in the app's own documents folder with
// a SHA-256 of the file (kept from V1 so duplicate receipts can be found later, R-55). Nothing is uploaded: the photo
// stays on this device and is never sent to an AI (receipts can show card digits). No OCR (R-36).
// [H] "The original is kept" is read as full size, full quality; the bytes differ from the camera's file because the
// metadata is removed. Whether that meets "original" for the accountant export (R-40) is [TBD — PM].
import { Alert, Linking } from 'react-native'
import * as Crypto from 'expo-crypto'
import { Directory, File, Paths } from 'expo-file-system'
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator'
import * as ImagePicker from 'expo-image-picker'
import { unusedReceipts, type Receipt } from './costs'

const folder = () => new Directory(Paths.document, 'receipts')

/** Where a saved receipt lives on this device, for showing it. */
export function receiptUri(receipt: Receipt): string {
  return new File(folder(), receipt.file).uri
}

/** Hex of a SHA-256 digest. */
export function hex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Take or pick a photo and keep a metadata-free copy. Resolves null if the operator backs out or the camera isn't
 * allowed (an alert says how to allow it).
 */
export async function addReceipt(source: 'camera' | 'library'): Promise<Receipt | null> {
  if (source === 'camera') {
    const permission = await ImagePicker.requestCameraPermissionsAsync()
    if (!permission.granted) {
      Alert.alert('Keel can’t use the camera', 'Allow the camera for Keel in Settings, or choose a photo from your library instead.', [
        { text: 'Not now', style: 'cancel' },
        { text: 'Open Settings', onPress: () => void Linking.openSettings() },
      ])
      return null
    }
  }
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 1, exif: false, allowsEditing: false }
  const picked = source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options)
  if (picked.canceled || !picked.assets?.[0]) return null

  // Re-saving through the image renderer writes pixels only: no EXIF, no GPS.
  const image = await ImageManipulator.manipulate(picked.assets[0].uri).renderAsync()
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 1 })
  const file = new File(saved.uri)
  const sha256 = hex(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(await file.arrayBuffer())))

  const dir = folder()
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true })
  const name = `${sha256}.jpg`
  const kept = new File(dir, name)
  // The same photo twice is the same file: keep one copy (the hash names it).
  if (kept.exists) file.delete()
  else file.move(kept)
  return { file: name, sha256 }
}

/**
 * Deletes receipt files that no live cost uses any more (PM, 2026-12-14). Safe to call with any files: one still on a
 * live cost is kept. `inUse` is read by the caller from job_costs. A file that's already gone is skipped.
 */
export function releaseReceipts(candidates: readonly (string | null | undefined)[], inUse: readonly (string | null)[]): void {
  for (const name of unusedReceipts(candidates, inUse)) {
    try {
      const file = new File(folder(), name)
      if (file.exists) file.delete()
    } catch {
      // Not fatal: the photo stays on the phone [H].
    }
  }
}
