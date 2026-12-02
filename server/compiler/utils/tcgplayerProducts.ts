import type { SupportedLanguages, variant_detailed } from '../../../interfaces'
import catalog from '../data/tcgplayer-products.json' with { type: 'json' }

type Bindings = Record<string, Record<string, Record<string, [string, Record<string, number>]>>>
type Printing = Pick<variant_detailed, 'type' | 'foil' | 'subtype' | 'size' | 'stamp'>

export function printingKey(printing: Printing): string {
	return [printing.type, printing.foil ?? '', printing.subtype ?? '', printing.size ?? 'standard',
		[...(printing.stamp ?? [])].sort().join(',')].join('|')
}

export function tcgplayerProductsForCard(language: SupportedLanguages, setId: string, localId: string, name: string,
	variants?: readonly Printing[]) {
	const row = (catalog as unknown as Bindings)[language]?.[setId]?.[localId]
	if (!row || row[0] !== name) return undefined
	if (!variants) return row[1]
	const products = { ...row[1] }
	const seen = new Set<string>()
	for (const variant of variants) {
		const key = printingKey(variant)
		if (seen.has(key)) delete products[key]
		seen.add(key)
	}
	return products
}

export function addTcgplayerProduct(
	products: Record<string, number> | undefined,
	printing: Printing,
	thirdParty?: variant_detailed['thirdParty'],
): variant_detailed['thirdParty'] {
	if (!products || thirdParty?.tcgplayer != null) return thirdParty
	const id = products[printingKey(printing)]
	return Number.isSafeInteger(id) && id > 0 ? { ...thirdParty, tcgplayer: id } : thirdParty
}
