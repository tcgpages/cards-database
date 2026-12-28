import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ジャッジマン",
		'zh-tw': "裁判"
	},

	illustrator: "Ryuta Fuse",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。",
		'zh-tw': "雙方玩家各將手牌全部放回牌庫並重洗。然後，各從牌庫抽出4張。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588108,
				tcgplayer: 596012,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596013 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card