import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "莎娜"
	},

	illustrator: "Yuu Nishida",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的手牌全部放回牌庫並重洗。然後，從牌庫抽出5張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "サナ" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564231 },
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export const localized = { ja }
export default card