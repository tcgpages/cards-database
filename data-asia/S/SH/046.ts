import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "西餐廚師"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的戰鬥寶可夢恢復「70」HP。"
	},

	trainerType: "Supporter",
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "コック" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のバトルポケモンのHPを「70」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564230,
				tcgplayer: 596219,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export const localized = { ja }
export default card