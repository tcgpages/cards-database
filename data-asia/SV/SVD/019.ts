import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ウルガモス",
		'zh-tw': "火神蛾"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: {
		ja: "暑い 土地では 燃える 体は 嫌がられるが 寒い 土地では 太陽の化身 と 崇められる。",
		'zh-tw': "燃燒的身體在炎熱之地備受嫌棄，但在寒冷之地 卻被信奉為太陽的化身。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほのおをまとう",
			'zh-tw': "火焰纏身"
		},

		effect: {
			ja: "自分のトラッシュから「基本炎エネルギー」を1枚選び、このポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張「基本【火】能量」卡，附於這隻寶可夢身上。"
		},

		damage: 30,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ヒートブラスト",
			'zh-tw': "高溫爆破"
		},

		damage: 130,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "メラルバ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721031,
				tcgplayer: 588864,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [637]
}

export default card