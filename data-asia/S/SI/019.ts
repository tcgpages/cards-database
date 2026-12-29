import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤナップ",
		'zh-tw': "花椰猴"
	},

	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 20,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "木の実を 探すのが 上手で あちこちで 集めて 仲間に 分け与える 優しさを 持つ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587729,
				tcgplayer: 595544,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [511]
}

export default card