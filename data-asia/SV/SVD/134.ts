import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ネモ",
		'zh-tw': "妮莫（未來）"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Trainer",

	effect: {
		ja: "自分の山札を3枚引く。",
		'zh-tw': "從自己的牌庫抽出3張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721192,
				tcgplayer: 588822,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card