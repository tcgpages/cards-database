import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ブルー",
		'zh-tw': "布魯"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: {
		ja: "見た目と 違って 臆病なので 他の こいぬポケモンと 一緒に すると いじめられることも ある。",
		'zh-tw': "個性與外表相反，其實很膽小。要是把牠和其他小狗寶可夢 放在一起，牠有可能會被欺負。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "すてみタックル",
			'zh-tw': "捨身衝撞"
		},

		effect: {
			ja: "このポケモンにも10ダメージ。",
			'zh-tw': "這隻寶可夢也受到10點傷害。"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721068,
				tcgplayer: 588927,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [209]
}

export default card