import type { SupportedLanguages, variant_detailed } from '../../../interfaces'
import catalog from '../data/tcgplayer-products.json' with { type: 'json' }

type Bindings = Record<string, Record<string, Record<string, [string, Record<string, number>, number?]>>>
type Printing = Pick<variant_detailed, 'type' | 'foil' | 'subtype' | 'size' | 'stamp'>
type Source = { variants?: readonly variant_detailed[]; officialCount?: number; rootProductId?: number }

export function printingKey(printing: Printing): string {
	return [printing.type, printing.foil ?? '', printing.subtype ?? '', printing.size ?? 'standard',
		[...(printing.stamp ?? [])].sort().join(',')].join('|')
}

export function tcgplayerProductsForCard(language: SupportedLanguages, setId: string, localId: string, name: string,
	source: Source = {}) {
	const row = (catalog as unknown as Bindings)[language]?.[setId]?.[localId]
	if (!row || row[0] !== name || (row[2] !== undefined && row[2] !== source.officialCount)) return undefined
	if (source.rootProductId != null && !Object.values(row[1]).includes(source.rootProductId)) return undefined
	if (!source.variants) return row[1]
	const products = { ...row[1] }
	const seen = new Set<string>()
	for (const variant of source.variants) {
		const key = printingKey(variant)
		if (seen.has(key)) delete products[key]
		seen.add(key)
		const existing = variant.thirdParty?.tcgplayer
		if (existing != null) {
			for (const [sibling, candidate] of Object.entries(products)) {
				if (key !== sibling && candidate === existing && products[key] !== existing) delete products[sibling]
			}
		}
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
