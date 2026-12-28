import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ポケモンいれかえ",
		'zh-tw': "寶可夢交替"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "自分のバトルポケモンをベンチポケモンと入れ替える。",
		'zh-tw': "將自己的戰鬥寶可夢與備戰寶可夢互換。"
	},

	trainerType: "Item",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569471 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card