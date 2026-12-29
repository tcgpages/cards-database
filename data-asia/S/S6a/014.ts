import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "エンテイ",
		'zh-tw': "炎帝"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: {
		ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。",
		'zh-tw': "據說如果炎帝吼叫的話，世界上的某處火山就會爆發。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふんぬのキバ",
			'zh-tw': "憤怒之牙"
		},

		effect: {
			ja: "自分のベンチの「いちげき」のポケモン全員にのっているダメカンの数×10ダメージ。",
			'zh-tw': "造成自己備戰區所有「一擊」寶可夢身上放置的傷害指示物的數量×10點傷害。"
		},

		damage: "10×",
		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "ヒートタックル",
			'zh-tw': "熱力衝撞"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 120,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570477 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [244]
}

export default card