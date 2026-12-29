import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "赫普"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫抽出3張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ホップ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564236 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card