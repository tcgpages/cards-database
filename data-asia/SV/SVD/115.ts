import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "きずぐすり",
		'zh-tw': "傷藥"
	},

	illustrator: "Ayaka Yoshida",
	category: "Trainer",

	effect: {
		ja: "自分のポケモン1匹のHPを「30」回復する。",
		'zh-tw': "將自己的1隻寶可夢恢復「30」HP。"
	},

	trainerType: "Item",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721173,
				tcgplayer: 588800,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card