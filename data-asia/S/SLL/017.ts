import { Card } from "../../../interfaces"
import Set from "../SLL"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "阿馴",
		ja: "ジュン"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		'zh-tw': "從自己的牌庫抽出3張卡。",
		ja: "自分の山札を3枚引く。"
	},

	trainerType: "Supporter",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 609684,
				tcgplayer: 594121,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card