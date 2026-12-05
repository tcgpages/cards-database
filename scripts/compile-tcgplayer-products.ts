import { readFile, writeFile } from 'node:fs/promises'
import type { variant_detailed } from '../interfaces'
import { printingKey } from '../server/compiler/utils/tcgplayerProducts.ts'

type Row = {
	language: string; setId: string; localId: string; name: string
	variant: variant_detailed; productId: number; marketTitle: string; officialCount?: number
}

type Card = { name: string; officialCount?: number; products: Map<string, number> }
const order = ([a]: [string, unknown], [b]: [string, unknown]) => a < b ? -1 : a > b ? 1 : 0

const [output, ...sources] = process.argv.slice(2)
if (!output || !sources.length) throw new Error('Expected OUTPUT.json and one or more verified printing JSONL files')
const catalog = new Map<string, Map<string, Map<string, Card>>>()
const identities = new Map<number, string>()
for (const source of sources) {
	for (const line of (await readFile(source, 'utf8')).trim().split('\n')) {
		const row = JSON.parse(line) as Row
		if (!['en', 'ja'].includes(row.language) || !row.setId?.trim() || !row.localId?.trim() ||
			!row.name?.trim() || !row.marketTitle?.trim() ||
			(row.officialCount !== undefined && (!Number.isSafeInteger(row.officialCount) || row.officialCount < 1)) || !Number.isSafeInteger(row.productId) || row.productId < 1 ||
			!['normal', 'reverse', 'holo', 'metal', 'lenticular'].includes(row.variant?.type) ||
			Object.keys(row.variant).some(key => !['type', 'foil', 'subtype', 'size', 'stamp'].includes(key))) {
			throw new Error(`Incomplete or unsupported printing in ${source}: ${line}`)
		}
		const owner = JSON.stringify([row.language, row.setId, row.localId])
		const priorOwner = identities.get(row.productId)
		if (priorOwner && owner !== priorOwner) throw new Error(`Conflicting source cards for product ${row.productId}`)
		identities.set(row.productId, owner)
		const sets = catalog.get(row.language) ?? new Map<string, Map<string, Card>>()
		catalog.set(row.language, sets)
		const cards = sets.get(row.setId) ?? new Map<string, Card>()
		sets.set(row.setId, cards)
		const card = cards.get(row.localId) ?? { name: row.name, officialCount: row.officialCount, products: new Map<string, number>() }
		cards.set(row.localId, card)
		const key = printingKey(row.variant)
		const priorId = card.products.get(key)
		if (card.name !== row.name || card.officialCount !== row.officialCount || (priorId !== undefined && priorId !== row.productId)) {
			throw new Error(`Conflicting printing for ${owner} ${key}`)
		}
		card.products.set(key, row.productId)
	}
}
const quote = JSON.stringify
const languages = [...catalog].sort(order).map(([language, sets]) => {
	const releases = [...sets].sort(order).map(([setId, cards]) => {
		const entries = [...cards].sort(order).map(([id, card]) =>
			'      ' + quote(id) + ': ' + quote([card.name, Object.fromEntries([...card.products].sort(order)), ...(card.officialCount ? [card.officialCount] : [])]))
		return '    ' + quote(setId) + ': {\n' + entries.join(',\n') + '\n    }'
	})
	return '  ' + quote(language) + ': {\n' + releases.join(',\n') + '\n  }'
})
await writeFile(output, '{\n' + languages.join(',\n') + '\n}\n', { flag: 'wx' })
