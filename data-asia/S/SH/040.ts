import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "傷藥"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		'zh-tw': "選擇自己的1隻寶可夢，恢復「30」HP。"
	},

	trainerType: "Item",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "きずぐすり" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564224 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card