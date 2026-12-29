import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "すりかえカップ",
		'zh-tw': "掉包杯"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "自分の手札を1枚選び、山札の上のカードと入れ替える。",
		'zh-tw': "選擇1張自己的手牌，與牌庫上方的卡互換。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588084,
				tcgplayer: 595977,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card