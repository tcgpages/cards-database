import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ジャッジマン",
		'zh-tw': "裁判"
	},

	illustrator: "Hideki Ishikawa",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。",
		'zh-tw': "雙方玩家各自將手牌全部放回牌庫並重洗。然後，各自從牌庫抽出4張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721188,
				tcgplayer: 588808,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card