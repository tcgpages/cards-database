import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "タタッコ",
		'zh-tw': "拳拳蛸"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "３歳児 くらいの 賢さ。 触手は よくちぎれるが 再生するので 気にしない。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587953,
				tcgplayer: 595811,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [852]
}

export default card