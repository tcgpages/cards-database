import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マリィのプライド",
		'zh-tw': "瑪俐的驕傲"
	},

	illustrator: "saino misaki",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。",
		'zh-tw': "從自己的棄牌區選擇1張基本能量卡，附於備戰寶可夢身上。"
	},

	trainerType: "Supporter",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588118,
				tcgplayer: 596026,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596027 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card