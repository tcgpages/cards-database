import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "櫻花寶"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: {
		'zh-tw': "身體越紅的櫻花寶含有的營養越豐富，味道也很甜很好吃。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "樹葉"
		},

		damage: 10,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: Set,
	name: { ja: "基本鋼エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 649773,
				cardmarket: 525065,
			},
		},
	],
	rarity: "Promo",
}

export const localized = { ja }
export default card