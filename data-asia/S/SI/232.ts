import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ランドロス",
		'zh-tw': "土地雲"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひるがえす",
			'zh-tw': "狡兔三窟"
		},

		effect: {
			ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "若希望，將這隻寶可夢與備戰寶可夢互換。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "だいちのとどろき",
			'zh-tw': "大地轟然"
		},

		effect: {
			ja: "このポケモンについているエネルギーをすべて、ベンチポケモンに好きなようにつけ替える。",
			'zh-tw': "將這隻寶可夢身上附加的所有能量，以任意方式改附於備戰寶可夢身上。"
		},

		damage: 120,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "風や 雷を 取りこみ 変えた エネルギーが 土に 栄養を 与えて 大地を 豊かに する。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587942,
				tcgplayer: 595798,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595799 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [645]
}

export default card