import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "オリーヴァ",
		'zh-tw': "奧利瓦"
	},

	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: {
		ja: "穏やかで とても 慈悲深い。 栄養豊富な 美味しい オイルを 弱った ポケモンに 分け与える。",
		'zh-tw': "性情溫和，慈悲為懷。會把營養豐富且美味可口 的油分給虛弱的寶可夢。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "いやしのかじつ",
			'zh-tw': "治癒果實"
		},

		effect: {
			ja: "自分のベンチポケモン1匹のHPを、すべて回復する。",
			'zh-tw': "將自己的1隻備戰寶可夢的HP全部恢復。"
		},

		cost: ["Grass"]
	}, {
		name: {
			ja: "オイルショット",
			'zh-tw': "油之射擊"
		},

		damage: 90,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "オリーニョ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721021,
				tcgplayer: 588898,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [930]
}

export default card