import { Card } from "../../../interfaces"
import Set from "../SPD"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "莎娜",
		ja: "サナ"
	},

	illustrator: "Yuu Nishida",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的手牌全部放回牌庫並重洗。然後，從牌庫抽出5張卡。",
		ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 667510,
				tcgplayer: 594028,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card