import { afterEach, beforeEach, expect, mock, spyOn, test } from 'bun:test'
import type { Card } from '../interfaces'
import { cardToCardSimple, getCardPictures } from '../server/compiler/utils/cardUtil'
import * as sources from '../server/compiler/utils/util'

const manifest = {
	ja: {
		SV: { SV5M: { '002': 'canonical' }, SVSM: { '001': 'a', '002': 'b' } },
		S: { S0: { FIR: 'c' }, SVSM: { '001': 'd' } }
	},
	'zh-tw': { SV: { SVSM: { '001': 'e' } } }
}

function card(serie: string, id: string): Card {
	return {
		name: { ja: 'ストライク' },
		category: 'Pokemon',
		rarity: 'Common',
		set: {
			id, name: {}, serie: { id: serie, name: {} },
			cardCount: { official: 71 }, releaseDate: '2024-01-26'
		}
	}
}

beforeEach(() => { spyOn(sources, 'fetchRemoteFile').mockResolvedValue(manifest) })
afterEach(() => { mock.restore() })

test('Japanese set listings retain the printed code when a picture uses a different folder', async () => {
	const scyther = card('SV', 'SV5M')
	expect(await cardToCardSimple('001', scyther, 'ja')).toEqual({
		id: 'SV5M-001', name: 'ストライク', localId: '001',
		image: 'https://assets.tcgdex.net/ja/SV/SVSM/001'
	})
	expect(scyther.set.id).toBe('SV5M')
	expect(await getCardPictures('FIR', card('S', 'SO'), 'ja')).toBe('https://assets.tcgdex.net/ja/S/S0/FIR')
})

test('prefer the canonical folder per card and omit missing images', async () => {
	const scyther = card('SV', 'SV5M')
	expect(await getCardPictures('002', scyther, 'ja')).toBe('https://assets.tcgdex.net/ja/SV/SV5M/002')
	expect(await getCardPictures('003', scyther, 'ja')).toBeUndefined()
})

test('Japanese image folders do not apply to other series, set codes or languages', async () => {
	expect(await getCardPictures('001', card('S', 'SV5M'), 'ja')).toBeUndefined()
	expect(await getCardPictures('001', card('SV', 'SV5K'), 'ja')).toBeUndefined()
	expect(await getCardPictures('001', card('SV', 'SV5M'), 'zh-tw')).toBeUndefined()
})
