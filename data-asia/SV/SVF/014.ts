import { Card } from "../../../interfaces"
import Set from "../SVF"

const card: Card = {
	set: Set,

	name: {
		ja: "ダークパッチ",
		'zh-tw': "暗黑修正檔"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから「基本悪エネルギー」を1枚選び、ベンチの悪ポケモンにつける。",
		'zh-tw': "從自己的棄牌區選擇1張「基本【惡】能量」卡，附於備戰區的【惡】寶可夢身上。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 723846,
				tcgplayer: 588945,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card