import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "捕蟲少年"
	},

	illustrator: "Yuu Nishida",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫抽出2張卡。擲1次硬幣若為正面，則再抽出2張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "むしとりしょうねん" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。コインを1回投げオモテなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564237 },
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export const localized = { ja }
export default card