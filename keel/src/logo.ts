// The business logo (PM, 2026-12-17: "add the ability to put a business logo"). Picked from the photo library,
// scaled to at most 600 pixels wide and re-saved as a PNG (which keeps a transparent background and drops the
// photo's metadata), then kept in the app's documents folder named by its SHA-256. Nothing is uploaded.
// Old logo files are kept, so an issued estimate's snapshot still shows the logo it was issued with.
import * as Crypto from 'expo-crypto'
import { Directory, File, Paths } from 'expo-file-system'
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator'
import * as ImagePicker from 'expo-image-picker'
import { LOGO_FILE } from './profile'
import { hex } from './receipts'

const MAX_WIDTH = 600
const folder = () => new Directory(Paths.document, 'logos')

/** Where a saved logo lives on this device, for showing it; null for no logo or a name Keel didn't write. */
export function logoUri(name: string | undefined): string | null {
  if (!name || !LOGO_FILE.test(name)) return null
  const file = new File(folder(), name)
  return file.exists ? file.uri : null
}

/** The logo as a data URI for the PDF page (expo-print can't read app files), or null. */
export async function logoDataUri(name: string | undefined): Promise<string | null> {
  if (!logoUri(name)) return null
  try {
    return `data:image/png;base64,${await new File(folder(), name!).base64()}`
  } catch {
    return null // the PDF falls back to the initials
  }
}

/** Pick a logo from the photo library and keep a copy. Resolves the file name, or null if the operator backs out. */
export async function pickLogo(): Promise<string | null> {
  const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1, exif: false, allowsEditing: false })
  if (picked.canceled || !picked.assets?.[0]) return null
  const asset = picked.assets[0]
  const context = ImageManipulator.manipulate(asset.uri)
  if (asset.width > MAX_WIDTH) context.resize({ width: MAX_WIDTH })
  const image = await context.renderAsync()
  const saved = await image.saveAsync({ format: SaveFormat.PNG })
  const file = new File(saved.uri)
  const sha256 = hex(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(await file.arrayBuffer())))
  const dir = folder()
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true })
  const name = `logo-${sha256}.png`
  const kept = new File(dir, name)
  if (kept.exists) file.delete()
  else file.move(kept)
  return name
}
