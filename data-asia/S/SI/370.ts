import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "きずぐすり",
		'zh-tw': "傷藥"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "自分のポケモンを1匹選び、HPを「30」回復する。",
		'zh-tw': "選擇自己的1隻寶可夢，恢復「30」HP。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588080,
				tcgplayer: 595970,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595971 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card