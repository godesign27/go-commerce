// Line, tax and totals editing, shared by the estimate draft (R-9) and the invoice draft (R-22, R-23).
// Moved out of DraftWorkspace.tsx unchanged, so both drafts edit lines the same way.
import { useState } from 'react'
import { Switch } from 'react-native'
import { XStack, YStack } from 'tamagui'
import { GoButton, GoCard } from '@go-commerce/mobile-design-system'
import { priceSource } from './CaptureFlow'
import type { LineChange } from './versions'
import {
  UNITS, checkText, lineAmount, parseQuantity, parseRate, parseTaxRate, quantityText, rateInput, taxRateText,
  unitSpoken, unitSpokenName, unitText, type EstimateLine, type TaxChoice, type Totals, type Unit,
} from './estimate'
import { ButtonIcon } from './icons'
import { money } from './money'
import { APP_NAME } from './practice'
import { Body, Choice, Field, Helper, IconAction, MoneyRow, Notice, Section, Select, Tag, useColors } from './ui'

export type LineForm = { key: string; description: string; quantity: string; unit: Unit; rate: string; taxable: boolean; source?: 'said' | 'saved'; check?: EstimateLine['check']; extra?: true }
export type TaxForm = { kind: TaxChoice['kind']; label: string; rate: string }

export function toForm(line: EstimateLine): LineForm {
  return {
    key: line.key, description: line.description, unit: line.unit, taxable: line.taxable,
    quantity: line.quantity === null ? '' : quantityText(line.quantity), rate: rateInput(line.rate),
    ...(line.source ? { source: line.source } : {}),
    ...(line.check ? { check: line.check } : {}),
    ...(line.extra ? { extra: true as const } : {}),
  }
}

export function taxForm(tax: TaxChoice): TaxForm {
  return tax.kind === 'rate' ? { kind: 'rate', label: tax.label, rate: taxRateText(tax.rate).slice(0, -1) } :
    { kind: tax.kind, label: 'Sales tax', rate: '' }
}

export type Parsed = { lines: EstimateLine[]; tax: TaxChoice; errors: Record<string, string> }

export function parse(forms: LineForm[], tax: TaxForm): Parsed {
  const errors: Record<string, string> = {}
  const lines = forms.map((form) => {
    const quantity = form.quantity.trim() === '' ? null : parseQuantity(form.quantity)
    const rate = form.rate.trim() === '' ? null : parseRate(form.rate)
    if (form.quantity.trim() !== '' && quantity === null) errors[`${form.key}:q`] = 'Use a number, up to 3 decimal places.'
    if (form.rate.trim() !== '' && rate === null) errors[`${form.key}:r`] = 'Use an amount, up to 2 decimal places.'
    return {
      key: form.key, description: form.description, unit: form.unit, taxable: form.taxable, quantity, rate,
      ...(form.source && rate !== null ? { source: form.source } : {}),
      ...(form.check && quantity !== null ? { check: form.check } : {}),
      ...(form.extra ? { extra: true as const } : {}),
    }
  })
  let choice: TaxChoice = { kind: tax.kind === 'rate' ? 'unset' : tax.kind } as TaxChoice
  if (tax.kind === 'rate') {
    const rate = parseTaxRate(tax.rate)
    if (rate === null) {
      if (tax.rate.trim() !== '') errors['tax:r'] = 'Use a percentage from 0 to 100, up to 3 decimal places.'
    } else choice = { kind: 'rate', label: tax.label.trim() || 'Tax', rate }
  }
  return { lines, tax: choice, errors }
}


export function LineEditor({ line, parsed, index, count, changed = false, versionTag = null, errors, locked, change, move, duplicate, remove, focus = false }: {
  /** VoiceOver focus moves to this line's heading when it appears (just added from saved rates, Q-190). */
  focus?: boolean
  line: LineForm; parsed: EstimateLine; index: number; count: number; changed?: boolean; errors: Record<string, string>; locked: boolean
  /** How this line differs from the version being revised (R-21). */
  versionTag?: LineChange | null
  change: (patch: Partial<LineForm>) => void; move: (by: -1 | 1) => void; duplicate: () => void; remove: () => void
}) {
  const c = useColors()
  const n = index + 1
  const amount = lineAmount(parsed)
  return (
    <GoCard>
      <XStack justifyContent="space-between" alignItems="center" gap="$2" flexWrap="wrap">
        <XStack gap="$2" alignItems="center">
          <Section focus={focus}>{`Line ${n}`}</Section>
          {changed ? <Tag label="Just changed" /> : null}
          {versionTag?.kind === 'new' ? <Tag label="New" flag /> : null}
          {versionTag?.kind === 'changed' ? <Tag label="Changed" flag /> : null}
          {line.extra ? <Tag label="Additional work" flag /> : null}
        </XStack>
        {parsed.quantity === null ? <Tag label="Quantity missing" flag /> : parsed.check ? <Tag label="Check this" flag /> :
          parsed.rate === null ? <Tag label="Not priced" flag /> :
          priceSource(parsed) ? <Tag label={priceSource(parsed)!} /> : null}
      </XStack>
      {parsed.check ? (
        <YStack gap="$2">
          <Helper>{checkText(parsed, 'line')}</Helper>
          {locked ? null : (
            <GoButton variant="secondary" size="md" icon={<ButtonIcon name="checkmark" />} label="Looks right"
              onPress={() => change({ check: undefined })} />
          )}
        </YStack>
      ) : null}
      <Field label={`Line ${n} description`} value={line.description} maxLength={200} editable={!locked}
        onChangeText={(description) => change({ description })} multiline />
      {/* Quantity · unit · rate on one row, in the order the line is priced ("2 hour × $85"). The unit is a select,
          not seven chips, so the card stays short (PM, 2026-12-17). Wraps at large text sizes. */}
      <XStack flexWrap="wrap" gap="$2" alignItems="flex-start">
        <Field label="Quantity" basis={72} value={line.quantity} keyboardType="decimal-pad" maxLength={13} editable={!locked}
          accessibilityLabel={`Line ${n} quantity`} onChangeText={(quantity) => change({ quantity })}
          error={errors[`${line.key}:q`]} />
        <Select label="Unit" basis={104} options={UNITS} value={line.unit} disabled={locked} onChange={(unit) => change({ unit })}
          accessibilityLabel={`Line ${n} unit`} speak={(unit) => unit === 'each' ? 'each' : `per ${unitSpokenName(unit, false)}`} />
        <Field label="Rate ($)" basis={88} value={line.rate} keyboardType="decimal-pad" maxLength={12} editable={!locked}
          accessibilityLabel={`Line ${n} rate in dollars`} onChangeText={(rate) => change({ rate })}
          error={errors[`${line.key}:r`]} />
      </XStack>
      {line.rate.trim() === '' && !errors[`${line.key}:r`] ? <Helper>Leave the rate blank if you don’t know it yet.</Helper> : null}
      <XStack justifyContent="space-between" alignItems="center" minHeight={44}>
        <Body strong>Taxable</Body>
        {/* System switch; only the on colour is the accent (it's the control's own tint). */}
        <Switch value={line.taxable} disabled={locked} onValueChange={(taxable) => change({ taxable })}
          accessibilityLabel={`Line ${n} taxable`} trackColor={{ true: c.action }} />
      </XStack>
      {amount === null ? (
        <Helper>{parsed.quantity === null ? 'A quantity is needed before this line can be priced.' :
          'No rate set, so it isn’t priced. Nothing was guessed.'}</Helper>
      ) : (
        <MoneyRow label={`${unitText(parsed.quantity!, parsed.unit)} × ${money(parsed.rate!)}${parsed.taxable ? ' · taxable' : ''}`}
          spoken={`${unitSpoken(parsed.quantity!, parsed.unit)} at ${money(parsed.rate!)}${parsed.taxable ? ', taxable' : ''}`}
          value={money(amount)} />
      )}
      {/* Icon-only row (PM, 2026-12-17): reorder and duplicate together on the left, remove apart on the right in the
          danger colour so it's hard to hit by mistake. Each names its line for VoiceOver ("Move line 2 up"). */}
      <XStack alignItems="center" justifyContent="space-between" marginHorizontal={-10} marginBottom={-6}>
        <XStack alignItems="center" gap="$1">
          <IconAction name="arrow.up" label={`Move line ${n} up`} disabled={locked || index === 0} onPress={() => move(-1)} />
          <IconAction name="arrow.down" label={`Move line ${n} down`} disabled={locked || index === count - 1} onPress={() => move(1)} />
          <IconAction name="plus.square.on.square" label={`Duplicate line ${n}`} disabled={locked} onPress={duplicate} />
        </XStack>
        <IconAction name="trash" label={`Remove line ${n}`} danger disabled={locked} onPress={remove} />
      </XStack>
    </GoCard>
  )
}

const TAX_KINDS = ['rate', 'none'] as const

export function TaxEditor({ tax, error, locked, change, noun = 'estimate' }: {
  tax: TaxForm; error?: string; locked: boolean; change: (patch: Partial<TaxForm>) => void
  /** What the tax applies to, in the label: "Tax on this estimate" or "Tax on this invoice". */
  noun?: 'estimate' | 'invoice'
}) {
  return (
    <GoCard>
      <Helper>Set by you. {APP_NAME} doesn’t check tax rules.</Helper>
      <Choice label={`Tax on this ${noun}`} options={TAX_KINDS} value={tax.kind === 'unset' ? null : tax.kind} disabled={locked}
        describe={(kind) => kind === 'rate' ? 'Use a tax rate' : 'No tax'} onChange={(kind) => change({ kind })} />
      {tax.kind === 'unset' && <Notice title="Tax isn’t set">{APP_NAME} doesn’t check tax rules. Choose a rate or “no tax”.</Notice>}
      {tax.kind === 'none' && <Helper>No tax on this job (your choice).</Helper>}
      {tax.kind === 'rate' && (
        <XStack flexWrap="wrap" gap="$3">
          <Field label="Tax name" value={tax.label} maxLength={60} editable={!locked} onChangeText={(label) => change({ label })} />
          <Field label="Rate (%)" value={tax.rate} keyboardType="decimal-pad" maxLength={7} editable={!locked}
            accessibilityLabel="Tax rate in percent" onChangeText={(rate) => change({ rate })} error={error}
            hint={tax.rate.trim() === '' ? 'Enter your rate, for example 7.25.' : undefined} />
        </XStack>
      )}
    </GoCard>
  )
}

export function taxNote(tax: TaxChoice, sums: Totals) {
  if (tax.kind === 'unset') return 'Choose a rate or “no tax” before issuing'
  if (tax.kind === 'none') return 'No tax on this job (your choice)'
  return `${tax.label} ${taxRateText(tax.rate)} × ${money(sums.taxable)} taxable`
}

export function TotalsBreakdown({ sums, tax }: { sums: Totals; tax: TaxChoice }) {
  const [open, setOpen] = useState(false)
  return (
    <YStack>
      <MoneyRow label="Subtotal" value={money(sums.subtotal)}
        note={sums.unpriced ? `${sums.unpriced} ${sums.unpriced === 1 ? 'line' : 'lines'} not priced — not included` : undefined} />
      <MoneyRow label="Tax" value={tax.kind === 'unset' ? 'Not set' : money(sums.tax)} note={taxNote(tax, sums)} />
      <MoneyRow label={sums.unpriced ? 'Total so far' : 'Total'} value={money(sums.total)} total />
      <XStack marginTop="$2">
        <GoButton variant="ghost" size="md" onPress={() => setOpen(!open)} icon={<ButtonIcon name={open ? 'chevron.up' : 'function'} />}
          label={open ? 'Hide how this is calculated' : 'How this is calculated'} />
      </XStack>
      {open && (
        <YStack gap="$1" paddingTop="$1">
          <Helper>Each line: quantity × rate, rounded to the cent (half up).</Helper>
          <Helper>Subtotal: the sum of priced lines = {money(sums.subtotal)}.</Helper>
          <Helper>{tax.kind === 'rate' ?
            `Tax: ${taxRateText(tax.rate)} of the lines marked taxable (${money(sums.taxable)}) = ${money(sums.tax)}, rounded once.` :
            'Tax: none applied.'} Taxable lines are set by you.</Helper>
          <Helper>Total: subtotal + tax = {money(sums.total)}. Calculated by {APP_NAME}, not by AI.</Helper>
        </YStack>
      )}
    </YStack>
  )
}

