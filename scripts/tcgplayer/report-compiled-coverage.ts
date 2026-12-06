import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import type { Card, variant_detailed } from '../../interfaces'
import { getCards } from '../../server/compiler/utils/cardUtil'
import { variantToIdentifier, variantsForLanguage } from '../../server/compiler/utils/variantUtil'
import { resolveText } from '../../server/compiler/utils/util'
import { printingKey, tcgplayerProductsForCard } from '../../server/compiler/utils/tcgplayerProducts.ts'
import index from '../../server/compiler/data/tcgplayer-products.json' with { type: 'json' }
import singletonIds from './unique-market-products.json' with { type: 'json' }

type CompiledPrinting = { variantId: string; type: string; stamp?: string[]; thirdParty?: { tcgplayer?: number } }
type CompiledCard = { id: string; name: string; variants_detailed?: CompiledPrinting[]; thirdParty?: { tcgplayer?: number } }
const singletons = new Set<number>(singletonIds)
const output = process.argv[2]
if (!output) throw new Error('Run from server/ with a new output JSONL path')
const scalars: string[] = []
const reports: Record<string, string | number>[] = []

function declaredPrints(source: Card['variants']) {
	if (Array.isArray(source)) return { complete: source.length > 0, variants: source }
	const variants: variant_detailed[] = []
	for (const type of ['normal', 'holo', 'reverse'] as const) if (source?.[type] === true) variants.push({ type })
	return { complete: source?.normal != null && !source.firstEdition && !source.wPromo, variants }
}

for (const language of ['en', 'ja'] as const) {
	const generated: CompiledCard[] = JSON.parse(await readFile(`generated/${language}/cards.json`, 'utf8'))
	const compiled = new Map(generated.map(card => [card.id, card]))
	const releases = (index as unknown as Record<string, Record<string, Record<string, [string, Record<string, number>, number?]>>>)[language]
	const candidates = Object.values(releases).flatMap(release => Object.values(release))
	const report = { language, candidateCards: candidates.length, candidatePrintings: candidates.reduce((n, row) => n + Object.keys(row[1]).length, 0),
		verifiedCards: 0, verifiedPrintings: 0, addedCards: 0, addedPrintings: 0, existingPrintings: 0, scalarEligible: 0 }
	for (const [localId, card] of await getCards(language)) {
		const name = resolveText(card.name, language) as string
		const localized = variantsForLanguage(card.variants, language)
		const source = declaredPrints(localized)
		const products = tcgplayerProductsForCard(language, card.set.id, localId, name, {
			variants: Array.isArray(localized) ? localized : undefined,
			rootProductId: card.thirdParty?.tcgplayer,
			officialCount: card.set.cardCount?.official,
		})
		if (!products) continue
		const id = `${card.set.id}-${localId}`
		const result = compiled.get(id)
		assert(result?.name === name, `Missing compiled ${language} ${id}`)
		assert.equal(result.thirdParty?.tcgplayer, card.thirdParty?.tcgplayer, `Changed native root ${language} ${id}`)
		let changed = false
		let verified = 0
		const ids = new Set<number>()
		for (const raw of source.variants) {
			const expected = products[printingKey(raw)]
			if (!expected || (raw.thirdParty?.tcgplayer != null && raw.thirdParty.tcgplayer !== expected)) continue
			const nativeId = Array.isArray(localized) ? variantToIdentifier(raw) : 'generated'
			const matching = result.variants_detailed?.filter(print => print.variantId === nativeId &&
				(nativeId !== 'generated' || (print.type === raw.type && !print.stamp?.length))) ?? []
			assert.equal(matching.length, 1, `Compiled printing collision ${language} ${id} ${printingKey(raw)}`)
			assert.equal(matching[0].thirdParty?.tcgplayer, expected, `Wrong compiled ID ${language} ${id} ${printingKey(raw)}`)
			verified++
			ids.add(expected)
			if (raw.thirdParty?.tcgplayer == null) { changed = true; report.addedPrintings++ }
			else report.existingPrintings++
		}
		if (verified) { report.verifiedCards++; report.verifiedPrintings += verified }
		if (changed) report.addedCards++
		const [productId] = ids
		if (!source.complete || !verified || verified !== source.variants.length || ids.size !== 1 || !singletons.has(productId) ||
			source.variants.some(variant => variant.stamp?.length || variant.foil || variant.subtype || (variant.size && variant.size !== 'standard'))) continue
		scalars.push(JSON.stringify({ language, setId: card.set.id, localId, providerId: id, name, productId,
			sourceVariants: source.variants.map(printingKey).sort() }))
		report.scalarEligible++
	}
	reports.push(report)
	console.log('TCGplayer source coverage', JSON.stringify(report))
}
const evidence = scalars.sort().join('\n') + '\n'
await writeFile(output, evidence, { flag: 'wx' })
const receipt = { sourceCommit: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
	pullRequestHead: process.env.TCGPLAYER_PR_HEAD || null, runId: process.env.GITHUB_RUN_ID || null,
	reports, scalarRows: scalars.length, sha256: createHash('sha256').update(evidence).digest('hex') }
await writeFile(output + '.receipt.json', JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' })
console.log('TCGplayer scalar evidence', JSON.stringify(receipt))
