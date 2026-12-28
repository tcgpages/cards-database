import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マクワ",
		'zh-tw': "瑪瓜"
	},

	illustrator: "take",
	category: "Trainer",

	effect: {
		ja: "自分の山札を上から7枚見る。その中からエネルギーを好きなだけ選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。",
		'zh-tw': "查看自己的牌庫上方7張卡。從其中選擇任意數量的能量卡，在給對手看過後加入手牌。將剩餘卡放回牌庫並重洗。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588117,
				tcgplayer: 596025,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card