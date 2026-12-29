import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "サナ",
		'zh-tw': "莎娜"
	},

	illustrator: "Yuu Nishida",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。",
		'zh-tw': "將自己的手牌全部放回牌庫並重洗。然後，從牌庫抽出5張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588105,
				tcgplayer: 596008,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596009 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card