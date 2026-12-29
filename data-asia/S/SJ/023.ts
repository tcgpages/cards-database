import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "メタルソーサー",
		'zh-tw': "金屬碟"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから鋼エネルギーを1枚選び、ベンチの鋼ポケモンにつける。",
		'zh-tw': "從自己的棄牌區選擇1張【鋼】能量卡，附於備戰區的【鋼】寶可夢身上。"
	},

	trainerType: "Item",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583242,
				tcgplayer: 594198,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card