import type { Card, variant_detailed } from '../interfaces'

// These two legacy spellings participate in existing Japanese printing IDs.
// New cards should use Card and the canonical '1st-edition' stamp.
type LegacyFirstEdition = Omit<variant_detailed, 'stamp'> & {
	stamp: ['1st edition'] | ['1st Edition']
}

export type LegacyJapaneseCard = Omit<Card, 'name' | 'variants'> & {
	name: Card['name'] & { ja: string }
	variants: Array<variant_detailed | LegacyFirstEdition>
}
