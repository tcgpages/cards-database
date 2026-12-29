import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "サボネア",
		'zh-tw': "刺球仙人掌"
	},

	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "チクッ",
			'zh-tw': "刺痛"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 20,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "砂漠などの 過酷な 環境を 好む。 体の 中に たくわえた 水で ３０日間 生きられる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587720,
				tcgplayer: 595535,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [331]
}

export default card