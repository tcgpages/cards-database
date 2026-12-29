import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "エネルギー回収",
		'zh-tw': "能量回收"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから基本エネルギーを2枚まで選び、相手に見せて、手札に加える。",
		'zh-tw': "從自己的棄牌區選擇最多2張基本能量卡，在給對手看過後加入手牌。"
	},

	trainerType: "Item",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721168,
				tcgplayer: 588802,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card