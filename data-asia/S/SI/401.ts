import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "スクールボーイ",
		'zh-tw': "男學生"
	},

	illustrator: "kirisAki",
	category: "Trainer",

	effect: {
		ja: "自分の山札を2枚引く。相手のサイドの残り枚数が5枚・3枚・1枚なら、さらに2枚引く。",
		'zh-tw': "從自己的牌庫抽出2張卡。若對手剩餘獎賞卡的張數為5張・3張・1張，則再抽出2張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588111,
				tcgplayer: 596017,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596018 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card