import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "メグロコ",
		'zh-tw': "黑眼鱷"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "砂の中に 潜り 泳ぐように 移動。 敵に みつからないためと 体温を 下げない 知恵 なのだ。",
		'zh-tw': "潛藏在沙中像游泳一樣移動。這是種兼具不被敵人發現和 保持體溫效果的生存智慧。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 30,
		cost: ["Fighting", "Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721114,
				tcgplayer: 588835,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [551]
}

export default card