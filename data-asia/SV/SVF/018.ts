import { Card } from "../../../interfaces"
import Set from "../SVF"

const card: Card = {
	set: Set,

	name: {
		ja: "バトルVIPパス",
		'zh-tw': "對戰VIP參加證"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "このカードは、最初の自分の番にしか使えない。\n自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。",
		'zh-tw': "このカードは、最初の自分の番にしか使えない。 從自己的牌庫選擇最多2張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 723850,
				tcgplayer: 588957,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card