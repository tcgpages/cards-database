import { Set } from '../../interfaces'
import serie from '../S'

const set: Set = {
	id: 'SP5',
	name: {
		'zh-tw': '強大' // TODO: find the correct name
	},

	serie: serie,

	cardCount: {
		official: 0
	},
	releaseDate: {
		'zh-tw': '2021-08-27'
	}
}

const ja: Set = {
	id: set.id,
	name: { ja: "スペシャルカードセット ミュウツーV-UNION、ゲッコウガV-UNION、ザシアンV-UNION" },
	serie: serie,
	cardCount: { official: 13 },
	releaseDate: { ja: "2021-08-20" },
}

export const localized = { ja }
export default set
