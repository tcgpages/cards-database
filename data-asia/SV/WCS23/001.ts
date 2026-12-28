import { Card } from '../../../interfaces'
import Set from '../WCS23'

const card: Card = {
	set: Set,

	name: {
		ja: 'ピカチュウex',
	},

	illustrator: 'kantaro',
	rarity: 'Special illustration rare',
	category: 'Pokemon',
	hp: 190,
	types: ['Lightning'],
	stage: 'Basic',
	suffix: 'EX',

	attacks: [
		{
			name: { ja: 'ピカパンチ' },
			damage: 30,
			cost: ['Colorless'],
		},
		{
			name: { ja: 'ダイナミックボルト' },
			damage: 220,
			cost: ['Lightning', 'Lightning', 'Colorless'],
			effect: { ja: 'コインを1回投げウラなら、このポケモンについているエネルギーを、すべてトラッシュする。' },
		},
	],

	weaknesses: [{ type: 'Fighting', value: '×2' }],
	resistances: [],
	retreat: 0,

	variants: [
		{
			type: 'holo',
			thirdParty: {
				cardmarket: 719832,
				tcgplayer: 593325,
			},
		},
	],
	dexId: [25],
	cameoDexIds: [1007, 1008],
	regulationMark: 'G',
}

export default card
