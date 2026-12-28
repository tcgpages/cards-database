import { Set } from '../../interfaces'
import serie from '../SV'

const set: Set = {
	id: 'SVHK',
	name: {
		'zh-tw': '未來密勒頓ex',
		id: 'Koraidon ex Purba',
		th: 'โคไรดอนex โบราณ'
	},

	serie: serie,

	cardCount: {
		official: 22
	},
	releaseDate: {
		'zh-tw': '2024-02-02',
		id: '2024-04-26',
		th: '2024-03-29'
	}
}

const ja: Set = {
	id: set.id,
	name: { ja: "スターターデッキ＆ビルドセット「古代のコライドンex」" },
	serie: serie,
	cardCount: { official: 53 },
	releaseDate: { ja: "2024-01-26" },
}

export const localized = { ja }
export default set
