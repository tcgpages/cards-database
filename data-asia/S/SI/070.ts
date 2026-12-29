import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒバニー",
		'zh-tw': "炎兔兒"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: {
		ja: "戦う 準備が 整うと 鼻の 頭と 足の 裏の 肉球が 高熱を 発する。",
		'zh-tw': "一旦做好了戰鬥的準備， 牠鼻頭上和腳底的肉球 就會散發出極度的高溫。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 20,
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587780,
				tcgplayer: 595602,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [813]
}

export default card