import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "すごいつりざお",
		'zh-tw': "厲害釣竿"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	regulationMark: "G",
	trainerType: "Item",
	effect: {
		ja: "自分のトラッシュからポケモンと基本エネルギーを合計3枚まで選び、相手に見せて、山札にもどして切る。",
		'zh-tw': "從自己的棄牌區選擇寶可夢卡與基本能量卡合計最多3張，在給對手看過後放回牌庫並重洗。",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734207,
				tcgplayer: 588987,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card