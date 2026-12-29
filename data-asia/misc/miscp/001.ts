import { Card } from '../../../interfaces'
import Set from "../miscp"

const card: Card = {
	name: {
		// Ancient Mew
		ja: "エンシェントミュウ"
	},
	rarity: "Promo",
	category: "Pokemon",

	set: Set,
	dexId: [151],
	hp: 30,
	types: ["Psychic"],

	stage: "Basic",
	regulationMark: "C",

	attacks: [
		{
			cost: [
				"Psychic",
				"Psychic",
			],
			name: {
				ja: "PSYCHE",
			},
			damage: "40",
		},
	],
	weaknesses: [
		{
			type: "Psychic",
			value: "×2"
		},
	],

	retreat: 2,

	variants: [
		// japanese version 1 (error)
		{
			type: 'holo',
			foil: 'glitter',
			subtype: 'nintedo-error',
			languages: ["ja"],
			thirdParty: {
				tcgplayer: 674624
			},
		},
		// japanese version 2 (cosmos)
		{
			type: 'holo',
			foil: 'cosmos',
			subtype: '1995-1998-copyright',
			languages: ["ja"],
		},
		// japanese version 1 (corrected)
		{
			type: 'holo',
			languages: ["ja"],
			foil: 'glitter',
		},
		// japanese 2019 reprint
		{
			type: 'holo',
			foil: 'glitter',
			subtype: '2019-copyright',
			languages: ["ja"],
			thirdParty: { tcgplayer: 617407 },
		},
		// korean 2020 reprint
		{
			type: 'holo',
			foil: 'glitter',
			subtype: '2020-copyright',
			languages: ["ko"],
		},
	],

	description: {
		ja: '新種. 小さい神か悪魔'
	},
}

export default card
