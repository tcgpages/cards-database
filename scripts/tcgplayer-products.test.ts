import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addTcgplayerProduct, tcgplayerProductsForCard } from '../server/compiler/utils/tcgplayerProducts.ts'

const variants = [{ type: 'holo' }, { type: 'reverse', foil: 'pokeball' },
	{ type: 'reverse', foil: 'masterball' }] as const
const find = (language: 'ja' | 'en' | 'zh-tw', name = 'ギャラドス') =>
	tcgplayerProductsForCard(language, 'SV2a', '130', name)

test('Japanese 151 keeps all three products and existing Cardmarket identities', () => {
	assert.deepEqual(variants.map(v => addTcgplayerProduct(find('ja'), v, { cardmarket: 2 })), [
		{ cardmarket: 2, tcgplayer: 566475 }, { cardmarket: 2, tcgplayer: 566672 },
		{ cardmarket: 2, tcgplayer: 566825 },
	])
	assert.deepEqual(addTcgplayerProduct(find('ja'), variants[1], { tcgplayer: 123 }), { tcgplayer: 123 })
})

test('requires matching language, source name, treatment and a unique source printing', () => {
	assert.equal(find('zh-tw'), undefined)
	assert.equal(find('en'), undefined)
	assert.equal(find('ja', 'Other card'), undefined)
	assert.equal(addTcgplayerProduct(find('ja'), { type: 'normal' }), undefined)
	assert.equal(addTcgplayerProduct(find('ja'), { type: 'reverse' }), undefined)
	assert.equal(addTcgplayerProduct(find('ja'), { ...variants[1], size: 'jumbo' }), undefined)
	assert.equal(addTcgplayerProduct(find('ja'), { ...variants[1], stamp: ['staff'] }), undefined)
	const products = tcgplayerProductsForCard('ja', 'SV2a', '130', 'ギャラドス', { variants: [variants[1], ...variants] })
	assert.equal(addTcgplayerProduct(products, variants[1]), undefined)
	assert.equal(addTcgplayerProduct(products, variants[2])?.tcgplayer, 566825)
})


test('keeps an existing root and a product already bound to a different source treatment', () => {
	assert.equal(tcgplayerProductsForCard('ja', 'SV2a', '130', 'ギャラドス', { rootProductId: 42 }), undefined)
	const products = tcgplayerProductsForCard('ja', 'SV2a', '130', 'ギャラドス', {
		variants: [{ ...variants[0], stamp: ['staff'], thirdParty: { tcgplayer: 566825 } }, ...variants],
	})
	assert.equal(addTcgplayerProduct(products, variants[2]), undefined)
	assert.equal(addTcgplayerProduct(products, variants[0])?.tcgplayer, 566475)
})
