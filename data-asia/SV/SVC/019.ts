import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "たんぱんこぞう",
		'zh-tw': "短褲小子"
	},

	illustrator: "Hitoshi Ariga",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。",
		'zh-tw': "將自己的手牌全部放回牌庫並重洗。然後，從牌庫抽出5張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 702927 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card