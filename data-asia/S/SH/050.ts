import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "博士的研究(木蘭博士)"
	},

	illustrator: "Yusuke Ohmura",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的手牌全部丟棄，從牌庫抽出7張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "博士の研究(マグノリア博士)" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564234 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card