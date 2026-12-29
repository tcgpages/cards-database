import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ハクリュー",
		'zh-tw': "哈克龍"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: {
		ja: "全身から オーラが 出されると あたりの 天候が みるみるうちに 変わっていく という。",
		'zh-tw': "據說牠全身上下散發出氣場時，周圍的天氣 就會在轉眼間為之一變。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ドラゴンテール",
			'zh-tw': "龍尾"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×70ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×70點傷害。"
		},

		damage: "70×",
		cost: ["Water", "Lightning"]
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ミニリュウ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721147,
				tcgplayer: 588912,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [148]
}

export default card