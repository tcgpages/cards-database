import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ビート",
		'zh-tw': "彼特"
	},

	illustrator: "Naoki Saito",
	category: "Trainer",

	effect: {
		ja: "自分の手札から基本エネルギーを1枚選び、ベンチポケモンにつける。",
		'zh-tw': "從自己的手牌選擇1張基本能量卡，附於備戰寶可夢身上。"
	},

	trainerType: "Supporter",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583245,
				tcgplayer: 594193,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card