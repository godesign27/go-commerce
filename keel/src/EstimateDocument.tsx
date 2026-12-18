// The estimate as the customer sees it (R-18): the page that gets shared, not Keel's own job card.
// Layered the way trade estimates are (estimate-document-research.md §3): from, for, identity, what, cost, terms.
// It sits on the plain background like paper. The PDF that R-19 shares is rendered from this same content [H].
import { Image, Text as RNText } from 'react-native'
import { Text, XStack, YStack } from 'tamagui'
import { GoButton } from '@go-commerce/mobile-design-system'
import { lineAmount, taxRateText, toFollowNote, unitText, type EstimateLine, type TaxChoice, type Totals } from './estimate'
import { money } from './money'
import { addDays, contactLines, formatDate, initials, type BusinessProfile } from './profile'
import { logoUri } from './logo'
import { Amount, Body, Helper, MoneyRow, Tag, useColors } from './ui'

export type EstimateDocumentProps = {
  profile: BusinessProfile | null
  /** Null until the estimate is issued: drafts have no number (R-17). */
  number: string | null
  date: Date
  customer: string
  title: string
  lines: EstimateLine[]
  tax: TaxChoice
  /** The operator's notes to the customer. */
  notes?: string
  sums: Totals
  /** Draft previews are watermarked (R-18). */
  draft: boolean
  /** A revision names the version it replaces: "Version 2 · replaces version 1 of Nov 28, 2026" (R-21) [H]. */
  replaces?: string
  /** Shown only when there's no profile yet, to set one up. */
  onSetUpProfile?: () => void
  /** Set when this is an invoice (R-22 to R-24): its due date and the estimate version it came from [H — layout]. */
  invoice?: InvoiceTerms
}

export type InvoiceTerms = { dueDays: number; dueDate: Date; fromEstimate: string }

/** The payment line on an invoice [H — copy]. */
export function invoicePaymentLine(terms: InvoiceTerms): string {
  return terms.dueDays === 0 ? 'Payment is due on receipt.' : `Payment is due by ${formatDate(terms.dueDate)}.`
}

// Fixed document type sizes use plain React Native text: Tamagui reads bare numbers on these props as tokens.
function Label({ children }: { children: string }) {
  const { muted } = useColors()
  return (
    <RNText style={{ color: muted, fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
      {children}
    </RNText>
  )
}

function DocText({ children, size, header = false }: { children: string; size: 17 | 20; header?: boolean }) {
  const { color } = useColors()
  return (
    <RNText accessibilityRole={header ? 'header' : undefined}
      style={{ color, fontSize: size, lineHeight: size + 6, fontWeight: size === 20 ? '700' : '600' }}>{children}</RNText>
  )
}

function Rule() {
  return <YStack height={1} backgroundColor="$borderColor" />
}

export function EstimateDocument({ profile, number, date, customer, title, lines, tax, notes = '', sums, draft, replaces, onSetUpProfile, invoice }: EstimateDocumentProps) {
  const ink = useColors().color
  const validUntil = profile ? formatDate(addDays(date, profile.expiryDays)) : null
  return (
    <YStack accessibilityLabel={`${invoice ? 'Invoice' : 'Estimate'} ${draft ? 'preview, draft' : number ?? ''}`} gap="$3" padding="$4"
      overflow="hidden" backgroundColor="$background" borderWidth={1} borderColor="$borderColor" borderRadius="$3">
      {draft && (
        <Text position="absolute" top="40%" left={0} right={0} textAlign="center" fontSize={72} fontWeight="700"
          color="$color" opacity={0.06} style={{ transform: [{ rotate: '-24deg' }] }}
          accessibilityElementsHidden importantForAccessibility="no-hide-descendants">DRAFT</Text>
      )}

      {/* From: the business */}
      {profile ? (
        <XStack gap="$3" alignItems="flex-start">
          {logoUri(profile.logo) ? (
            // The business logo (PM, 2026-12-17), decorative: the name beside it is what VoiceOver reads.
            <Image source={{ uri: logoUri(profile.logo)! }} style={{ width: 96, height: 48 }} resizeMode="contain"
              accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
          ) : (
            <YStack width={48} height={48} borderRadius="$2" borderWidth={1.5} borderColor="$color"
              alignItems="center" justifyContent="center" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <RNText style={{ color: ink, fontSize: 18, lineHeight: 22, fontWeight: '700' }}>{initials(profile.name)}</RNText>
            </YStack>
          )}
          <YStack flex={1} minWidth={0} gap={2}>
            <DocText size={20} header>{profile.name}</DocText>
            {contactLines(profile).map((line) => <Helper key={line}>{line}</Helper>)}
          </YStack>
        </XStack>
      ) : (
        <YStack gap="$2">
          <Body strong>Your business name goes here</Body>
          <Helper>Add your name and contact details once. They go at the top of every estimate.</Helper>
          {onSetUpProfile && <GoButton label="Set up business profile" variant="secondary" size="md" onPress={onSetUpProfile} />}
        </YStack>
      )}

      <Rule />

      {/* Identity and for whom */}
      <XStack flexWrap="wrap" gap="$3">
        <YStack flex={1} minWidth={130} gap={2}>
          <Label>{invoice ? 'Invoice' : 'Estimate'}</Label>
          {number ? <Body strong>{number}</Body> : <Helper>Number given at issue</Helper>}
          {replaces ? <Helper>{replaces}</Helper> : null}
          {invoice ? <Helper>{`From estimate ${invoice.fromEstimate}`}</Helper> : null}
          <Helper>Date: {formatDate(date)}</Helper>
          {invoice ? <Helper>{`Due: ${invoice.dueDays === 0 ? 'on receipt' : formatDate(invoice.dueDate)}`}</Helper>
            : validUntil && <Helper>Valid until: {validUntil}</Helper>}
        </YStack>
        <YStack flex={1} minWidth={130} gap={2}>
          <Label>{invoice ? 'Bill to' : 'Prepared for'}</Label>
          <Body strong>{customer.trim() || '—'}</Body>
        </YStack>
      </XStack>

      <Rule />

      {/* What */}
      <YStack gap={2}>
        <Label>Job</Label>
        <DocText size={17}>{title.trim() || 'Untitled job'}</DocText>
      </YStack>

      <YStack>
        <XStack paddingBottom={4} borderBottomWidth={1} borderColor="$color" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <YStack flex={1}><Label>Description</Label></YStack>
          <Label>Amount</Label>
        </XStack>
        {lines.map((line, index) => {
          const amount = lineAmount(line)
          const description = line.description.trim() || `Line ${index + 1}`
          const quantity = line.quantity === null ? 'Quantity missing' : unitText(line.quantity, line.unit)
          return (
            <XStack key={line.key} accessible alignItems="flex-start" gap="$2" paddingVertical={8} borderBottomWidth={1} borderColor="$borderColor"
              accessibilityLabel={`${description}, ${quantity} at ${line.rate === null ? 'no rate' : money(line.rate)}, ${amount === null ? 'price to follow' : money(amount)}`}>
              <YStack flex={1} minWidth={0} gap={2}>
                <Body>{description}</Body>
                {line.extra ? <Helper>Additional work</Helper> : null}
                <Helper>{quantity} × {line.rate === null ? '—' : money(line.rate)}{line.taxable && tax.kind === 'rate' ? ' · taxed' : ''}</Helper>
              </YStack>
              {amount === null ? <Tag label="Price to follow" /> : <Amount>{money(amount)}</Amount>}
            </XStack>
          )
        })}
        {lines.length === 0 && <Helper>No lines yet.</Helper>}
      </YStack>

      {/* Cost */}
      <YStack>
        <MoneyRow label="Subtotal" value={money(sums.subtotal)} />
        <MoneyRow label={tax.kind === 'rate' ? `${tax.label} (${taxRateText(tax.rate)})` : 'Tax'}
          value={tax.kind === 'unset' ? 'Not set' : money(sums.tax)} />
        <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total />
        {sums.unpriced ? <Helper>{toFollowNote(sums.unpriced)}</Helper> : null}
      </YStack>

      {notes.trim() ? (
        <YStack gap="$1">
          <Label>Notes</Label>
          <Body>{notes.trim()}</Body>
        </YStack>
      ) : null}

      {/* Terms: [H] wording, from ux-copy once it covers the document */}
      {profile && (
        <YStack gap="$1" paddingTop="$2" borderTopWidth={1} borderColor="$borderColor">
          <Label>Terms</Label>
          {invoice ? <Helper>{invoicePaymentLine(invoice)}</Helper> : (
            <>
              <Helper>{`This price is valid until ${validUntil}.`}</Helper>
              <Helper>{profile.paymentDays === 0 ? 'Payment is due when the work is done.'
                : `Payment is due within ${profile.paymentDays} days of the invoice.`}</Helper>
            </>
          )}
          {profile.footer ? <Helper>{profile.footer}</Helper> : null}
        </YStack>
      )}
    </YStack>
  )
}
