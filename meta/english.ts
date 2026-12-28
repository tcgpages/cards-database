import type { Card, variant_detailed, VariantStamps } from '../interfaces'

// English product extras can coexist with generated base finishes. Their
// stamp names and TCGplayer product IDs are local to the English catalog.
export type EnglishPrinting = Pick<variant_detailed, 'type' | 'subtype' | 'size' | 'foil'> & {
	stamp?: Array<VariantStamps | 'pokemonxp' | 'whats-your-favorite'>
	thirdParty: { tcgplayer: number }
}

export interface EnglishCard extends Card {
	englishPrintings?: EnglishPrinting[]
}
