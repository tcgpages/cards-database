import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "博士の研究（マグノリア博士）",
		'zh-tw': "博士的研究(木蘭博士)"
	},

	illustrator: "Yusuke Ohmura",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべてトラッシュし、山札を7枚引く。",
		'zh-tw': "將自己的手牌全部丟棄，從牌庫抽出7張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583244,
				tcgplayer: 594192,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card