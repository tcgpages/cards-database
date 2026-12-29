import { Card } from "../../../interfaces"
import Set from "../SLD"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "暗黑修正檔",
		ja: "ダークパッチ"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的棄牌區選擇1張「基本【惡】能量」卡，附於備戰區的【惡】寶可夢身上。",
		ja: "自分のトラッシュから「基本悪エネルギー」を1枚選び、ベンチの悪ポケモンにつける。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 609701,
				tcgplayer: 596224,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card