import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヌイコグマ",
		'zh-tw': "童偶熊"
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ころがる",
			'zh-tw': "滾動"
		},

		damage: 30,
		cost: ["Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "前脚を じたばた 振って 身を 守る 様子が 可愛らしいが 大木を へし折る 威力だ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587946,
				tcgplayer: 595803,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [759]
}

export default card