import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "メラルバ",
		'zh-tw': "燃燒蟲"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "太陽を 盗んだ 幼虫と 呼ばれていた。 ツノから 噴き出す 炎は 鉄板も 焼き切る。",
		'zh-tw': "過去被稱為盜日幼蟲。從角噴出來的火焰， 就連鐵板都能燒斷。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 10,
		cost: ["Fire"]
	}, {
		name: {
			ja: "とっしん",
			'zh-tw': "猛撞"
		},

		effect: {
			ja: "このポケモンにも10ダメージ。",
			'zh-tw': "這隻寶可夢也受到10點傷害。"
		},

		damage: 40,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721030,
				tcgplayer: 588863,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [636]
}

export default card