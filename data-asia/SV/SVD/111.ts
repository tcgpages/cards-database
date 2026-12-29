import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "エネルギーつけかえ",
		'zh-tw': "能量轉移"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。",
		'zh-tw': "選擇1個自己的場上寶可夢身上附加的基本能量，改附於自己的其他寶可夢身上。"
	},

	trainerType: "Item",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721169,
				tcgplayer: 588804,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card