import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "オリーニョ",
		'zh-tw': "奧利紐"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: {
		ja: "フレッシュな 香りの 美味しい オイルを 分けてくれる。 古くから 人間と 共存してきた。",
		'zh-tw': "會分享自己香氣新鮮、美味可口的油。自古以來 就與人類共存，直到現在。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "おひさまウインド",
			'zh-tw': "太陽之風"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 30,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ミニーブ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721020,
				tcgplayer: 588897,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [929]
}

export default card