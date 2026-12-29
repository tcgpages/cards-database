import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コック",
		'zh-tw': "西餐廚師"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Trainer",

	effect: {
		ja: "自分のバトルポケモンのHPを「70」回復する。",
		'zh-tw': "將自己的戰鬥寶可夢恢復「70」HP。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588103,
				tcgplayer: 596005,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596006 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card