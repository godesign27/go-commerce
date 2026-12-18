// Makes the estimate PDF and sends it the way the operator picks: text message, email, or the share sheet (R-18, R-19).
// The operator picks the recipient in iOS's own screen; Keel never sends anything itself (D-36).
// The PDF is made on the phone: nothing goes to a server or an AI provider.
import { anchorRect, anchorTag } from './popoverAnchor'
import { ActionSheetIOS, Alert, Platform } from 'react-native'
import { File, Paths } from 'expo-file-system'
import * as MailComposer from 'expo-mail-composer'
import { printToFileAsync } from 'expo-print'
import * as Sharing from 'expo-sharing'
import * as SMS from 'expo-sms'
import { logoDataUri } from './logo'
import { estimateFileName, estimateHtml, estimateMessage, textMessage, type EstimatePdfInput } from './estimateHtml'

export type ShareMethod = 'text' | 'email' | 'pdf'
/**
 * What iOS reported. Text and email say whether the message was sent; the share sheet can't,
 * so it's 'unknown' and the caller asks the operator. Keel records "shared", never "delivered" (R-19).
 */
export type ShareOutcome = 'sent' | 'saved' | 'cancelled' | 'unknown' | 'unavailable'

/** Writes the PDF to the cache with a readable name and returns its URI. */
export async function makeEstimatePdf(input: EstimatePdfInput): Promise<string> {
  // iOS ignores CSS @page margins, so they're set here: half an inch on US Letter (72 points per inch).
  const margins = { top: 36, right: 36, bottom: 36, left: 36 }
  // The logo goes in as a data URI: the print view can't read the app's own files (PM, 2026-12-17).
  const logoSrc = (await logoDataUri(input.profile.logo)) ?? undefined
  const { uri } = await printToFileAsync({ html: estimateHtml({ ...input, logoSrc }), margins })
  try {
    const named = new File(Paths.cache, estimateFileName(input.number, input.customer, input.invoice ? 'Invoice' : 'Estimate'))
    if (named.exists) named.delete()
    new File(uri).move(named)
    return named.uri
  } catch {
    return uri // the PDF is fine under its generated name
  }
}

/** Asks how to send it. Resolves null if the operator backs out. */
export function chooseShareMethod(draft: boolean, kind: 'estimate' | 'invoice' = 'estimate'): Promise<ShareMethod | null> {
  const title = draft ? `Share draft ${kind}` : `Share ${kind}`
  const message = 'The PDF is attached. You choose who gets it.'
  const methods: ShareMethod[] = ['text', 'email', 'pdf']
  const labels = ['Text message', 'Email', 'PDF to another app']
  return new Promise((resolve) => void (async () => {
    if (Platform.OS === 'ios') {
      // On iPad the sheet is a popover pointing at the Share button the operator tapped (R-64, Q-155).
      const anchor = await anchorTag()
      ActionSheetIOS.showActionSheetWithOptions(
        { title, message, options: [...labels, 'Cancel'], cancelButtonIndex: labels.length, ...(anchor ? { anchor } : {}) },
        (index) => resolve(methods[index] ?? null),
      )
    } else {
      Alert.alert(title, message, [
        ...labels.map((text, index) => ({ text, onPress: () => resolve(methods[index]!) })),
        { text: 'Cancel', style: 'cancel' as const, onPress: () => resolve(null) },
      ], { cancelable: true, onDismiss: () => resolve(null) })
    }
  })())
}

const unavailableText: Record<ShareMethod, string> = {
  text: 'Messages can’t send from this iPhone. Choose “PDF to another app” instead.',
  email: 'Mail isn’t set up on this iPhone. Choose “PDF to another app” to use another email app.',
  pdf: 'Sharing isn’t available on this device.',
}

/** Makes the PDF and opens the screen for the chosen method. Resolves when that screen closes. */
export async function shareEstimate(input: EstimatePdfInput, method: ShareMethod): Promise<ShareOutcome> {
  const available = method === 'text' ? await SMS.isAvailableAsync()
    : method === 'email' ? await MailComposer.isAvailableAsync()
    : await Sharing.isAvailableAsync()
  if (!available) {
    Alert.alert('Can’t share that way', unavailableText[method])
    return 'unavailable'
  }
  const uri = await makeEstimatePdf(input)
  const filename = estimateFileName(input.number, input.customer, input.invoice ? 'Invoice' : 'Estimate')
  const { subject, body } = estimateMessage(input)

  if (method === 'text') {
    const { result } = await SMS.sendSMSAsync([], textMessage(input), { attachments: { uri, mimeType: 'application/pdf', filename } })
    return result
  }
  if (method === 'email') {
    const { status } = await MailComposer.composeAsync({ subject, body, attachments: [uri] })
    return status === MailComposer.MailComposerStatus.SENT ? 'sent'
      : status === MailComposer.MailComposerStatus.SAVED ? 'saved'
      : status === MailComposer.MailComposerStatus.CANCELLED ? 'cancelled' : 'unknown'
  }
  const anchor = await anchorRect()
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: filename, ...(anchor ? { anchor } : {}) })
  return 'unknown'
}
