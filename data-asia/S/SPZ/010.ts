import { Card } from "../../../interfaces"
import Set from "../SPZ"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "寶可夢交替",
		ja: "ポケモンいれかえ"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的戰鬥寶可夢與備戰寶可夢互換。",
		ja: "自分のバトルポケモンをベンチポケモンと入れ替える。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 667530,
				tcgplayer: 594046,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card