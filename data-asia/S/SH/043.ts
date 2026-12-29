import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "寶可夢交替"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的戰鬥寶可夢與備戰寶可夢互換。"
	},

	trainerType: "Item",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564227 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card