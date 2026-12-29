import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "モココ",
		'zh-tw': "茸茸羊"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 50,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "ふかふかの 毛に 電気を ためこむ。 蓄えすぎて ところどころ つるつるに 禿げあがって しまった。" },
	evolveFrom: { ja: "メリープ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587844,
				tcgplayer: 595681,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [180]
}

export default card