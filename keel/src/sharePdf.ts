// Makes the estimate PDF and opens the iOS share sheet (R-18, R-19).
// The operator picks the app and the recipient; Keel never sends anything itself (D-36).
// The PDF is made on the phone: nothing goes to a server or an AI provider.
import { File, Paths } from 'expo-file-system'
import { printToFileAsync } from 'expo-print'
import { isAvailableAsync, shareAsync } from 'expo-sharing'
import { estimateFileName, estimateHtml, type EstimatePdfInput } from './estimateHtml'

/** Writes the PDF to the cache with a readable name and returns its URI. */
export async function makeEstimatePdf(input: EstimatePdfInput): Promise<string> {
  // iOS ignores CSS @page margins, so they're set here: half an inch on US Letter (72 points per inch).
  const margins = { top: 36, right: 36, bottom: 36, left: 36 }
  const { uri } = await printToFileAsync({ html: estimateHtml(input), margins })
  try {
    const named = new File(Paths.cache, estimateFileName(input.number, input.customer))
    if (named.exists) named.delete()
    new File(uri).move(named)
    return named.uri
  } catch {
    return uri // the PDF is fine under its generated name
  }
}

/**
 * Opens the share sheet with the PDF. Resolves when the sheet closes.
 * iOS doesn't say whether the person actually sent it, so callers record "shared", never "delivered" (R-19).
 */
export async function shareEstimatePdf(input: EstimatePdfInput): Promise<void> {
  if (!(await isAvailableAsync())) throw new Error('Sharing isn’t available on this device.')
  const uri = await makeEstimatePdf(input)
  await shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: estimateFileName(input.number, input.customer) })
}
