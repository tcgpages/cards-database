import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ゲッコウガex",
		'zh-tw': "甲賀忍蛙ex"
	},

	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 300,
	types: ["Water"],
	stage: "Stage2",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "おんみつしゅりけん",
			'zh-tw': "隱密手裏劍"
		},

		effect: {
			ja: "相手のポケモン1匹に、40ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到40點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "げきりゅうぎり",
			'zh-tw': "激流斬"
		},

		effect: {
			ja: "相手のバトルポケモンにダメカンがのっているなら、120ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢身上放置有傷害指示物，則增加120點傷害。"
		},

		damage: "120+",
		cost: ["Water", "Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ゲコガシラ" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721041 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [658]
}

export default card