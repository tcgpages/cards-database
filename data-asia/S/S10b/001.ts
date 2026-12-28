import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "フシギダネ",
		'zh-tw': "妙蛙種子"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: {
		ja: "生まれたときから 背中に 植物の タネが あって 少しずつ 大きく 育つ。",
		'zh-tw': "從出生的時候開始背上就有一顆植物種子。這顆種子會漸漸地長大。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つるのムチ",
			'zh-tw': "藤鞭"
		},

		damage: 10,
		cost: ["Grass"]
	}, {
		name: {
			ja: "はっぱカッター",
			'zh-tw': "飛葉快刀"
		},

		damage: 20,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576672 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [1]
}

export default card