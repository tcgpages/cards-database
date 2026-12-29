import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "裁判"
	},

	illustrator: "Ryuta Fuse",
	category: "Trainer",

	effect: {
		'zh-tw': "雙方玩家各將手牌全部放回牌庫並重洗。然後，各從牌庫抽出4張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ジャッジマン" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564232 },
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export const localized = { ja }
export default card