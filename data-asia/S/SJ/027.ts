import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ホップ",
		'zh-tw': "赫普"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		ja: "自分の山札を3枚引く。",
		'zh-tw': "從自己的牌庫抽出3張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583249,
				tcgplayer: 594190,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card