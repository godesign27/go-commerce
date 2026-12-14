// Versioned seller disclosures (docs/compliance/SELLER_DISCLOSURES.md). Self-contained: no imports.
// Changing a disclosure's text means raising its version, so sellers see the new wording and acknowledge it again.
// An acknowledgment is a record that the seller was told. It isn't the marketplace's permission.

export type DisclosureId = 'general-marketplace' | 'inventory' | 'safari-extension' | 'ebay-publish' | 'ai-draft'

export type Disclosure = {
  id: DisclosureId
  version: number
  /** Shown where. Acknowledged = the seller tapped to continue past it. */
  where: string
  /** Whether Listly records an acknowledgment (user, disclosure, version, marketplace, time). */
  recorded: boolean
  text: string
}

export const DISCLOSURES: Record<DisclosureId, Disclosure> = {
  'general-marketplace': {
    id: 'general-marketplace',
    version: 1,
    where: 'Setup step 3 (Finish setup) and Profile → Marketplaces',
    recorded: true,
    text:
      'Listly helps you prepare and manage listings across supported marketplaces. Marketplace rules and available integrations may change. You are responsible for reviewing your listings and complying with each marketplace’s selling policies.',
  },
  inventory: {
    id: 'inventory',
    version: 1,
    where: 'The sold-everywhere checklist',
    recorded: false,
    text: 'Listly does not automatically remove listings from other marketplaces when an item sells. You are responsible for updating or removing your other listings after a sale.',
  },
  'safari-extension': {
    id: 'safari-extension',
    version: 1,
    where: 'Before the first fill, development builds only',
    recorded: true,
    text:
      'Listly helps fill marketplace listing forms using information and photographs you’ve provided. You remain signed in through your own Safari browser. Listly does not collect your marketplace password. You review and publish the listing yourself. Some marketplaces restrict third-party tools and automated form assistance. Using these tools may result in listing removal, account restrictions or suspension. Manual listing is available as an alternative.',
  },
  'ebay-publish': {
    id: 'ebay-publish',
    version: 1,
    where: 'The eBay review, beside Publish to eBay',
    recorded: true,
    text: 'This will create a live listing on your connected eBay account. Review your item information, price and selling policies before publishing.',
  },
  'ai-draft': {
    id: 'ai-draft',
    version: 1,
    where: 'Every listing review screen',
    recorded: false,
    text:
      'Your listing was drafted using AI based on the information you provided. AI can make mistakes. Please verify the title, description, brand, condition, dimensions, price and photographs before publishing.',
  },
}

/** Whether a seller's latest acknowledgment covers the current version. */
export const acknowledged = (id: DisclosureId, version: number | null | undefined) => version != null && version >= DISCLOSURES[id].version
