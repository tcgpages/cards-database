import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SP5"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "芭內特博士"
	},

	illustrator: "Ryuta Fuse",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫任意選擇最多2張卡，將其丟棄。並且重洗牌庫。"
	},

	trainerType: "Supporter",
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "バーネット博士" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から好きなカードを2枚まで選び、トラッシュする。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 574459 },
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export const localized = { ja }
export default card