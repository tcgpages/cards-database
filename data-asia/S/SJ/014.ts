import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "メルメタル",
		'zh-tw': "美錄梅塔"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: {
		ja: "寿命が 尽きると 体が 錆びて 崩れる。 やがて 小さな 破片が メルタンに 復活する。",
		'zh-tw': "壽命快到盡頭的時候，身體就會生鏽解體。到最後 細小的碎片會復活為美錄坦。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "エナジーコネクター",
			'zh-tw': "能量連結"
		},

		effect: {
			ja: "自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張能量卡，附於這隻寶可夢身上。"
		},

		damage: 30,
		cost: ["Metal"]
	}, {
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 130,
		cost: ["Metal", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "D",
	evolveFrom: { ja: "メルタン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583229,
				tcgplayer: 594209,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [809]
}

export default card