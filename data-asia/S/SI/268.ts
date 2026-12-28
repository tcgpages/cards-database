import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "グレッグル",
		'zh-tw': "不良蛙"
	},

	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "どつく",
			'zh-tw': "推擊"
		},

		damage: 20,
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "毒を 薄めると 薬に なる。 薬品会社の マスコットに なって 人気者に なった。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587978,
				tcgplayer: 595839,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [453]
}

export default card