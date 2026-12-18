import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "博士の研究（オーキド博士）",
		'zh-tw': "博士的研究(大木博士)"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Trainer",

	effect: {
		ja: "自分の手札をすべてトラッシュし、山札を7枚引く。",
		'zh-tw': "將自己的手牌全部丟棄，從牌庫抽出7張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "D",
	rarity: "None",

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 577367, tcgplayer: 571795 }
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
			thirdParty: { tcgplayer: 577897 }
		}
	]
}

export default card
