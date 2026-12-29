import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ジジーロン",
		'zh-tw': "老翁龍"
	},

	illustrator: "hatachu",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: {
		ja: "人懐っこく 心優しいが ひとたび 怒ると 強風を 巻き起こし すべてを なぎ倒す。",
		'zh-tw': "心地善良愛親近人，但只要生氣就會 颳起強風吹倒一切。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "げきりん",
			'zh-tw': "逆鱗"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×10ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上放置的傷害指示物的數量×10點傷害。"
		},

		damage: "60+",
		cost: ["Colorless", "Colorless"]
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721149,
				tcgplayer: 588913,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [780]
}

export default card