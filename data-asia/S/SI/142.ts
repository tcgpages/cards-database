import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "レントラー",
		'zh-tw': "倫琴貓"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: {
		ja: "レントラーの 透視能力は 危険な ものを 発見するとき とても 役に立つのだ。",
		'zh-tw': "倫琴貓的透視能力在發現 危險事物時非常有幫助。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "エレキステップ",
			'zh-tw': "電氣舞步"
		},

		effect: {
			ja: "相手のポケモン1匹に、40ダメージ。このポケモンをベンチポケモンと入れ替える。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到40點傷害。將這隻寶可夢與備戰寶可夢互換。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Lightning"]
	}, {
		name: {
			ja: "スカービート",
			'zh-tw': "傷疤律動"
		},

		effect: {
			ja: "相手のバトルポケモンにダメカンがのっているなら、100ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢身上放置有傷害指示物，則增加100點傷害。"
		},

		damage: "100+",
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ルクシオ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587852,
				tcgplayer: 595691,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [405]
}

export default card