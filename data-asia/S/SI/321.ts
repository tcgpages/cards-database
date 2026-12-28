import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オンバーンV",
		'zh-tw': "音波龍V"
	},

	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 200,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ばくおんぱ",
			'zh-tw': "爆音波"
		},

		effect: {
			ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的所有寶可夢各受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "シンクロラウド",
			'zh-tw': "同步高聲"
		},

		effect: {
			ja: "自分の手札と相手の手札が同じ枚数なら、120ダメージ追加。",
			'zh-tw': "若自己的手牌的張數與對手的手牌的張數相同，則增加120點傷害。"
		},

		damage: "60+",
		cost: ["Psychic", "Darkness"]
	}],

	retreat: 0,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 588031 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [715]
}

export default card