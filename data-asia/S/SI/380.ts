import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "やまびこホーン",
		'zh-tw': "山谷回音喇叭"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "相手のトラッシュからたねポケモンを1枚選び、相手のベンチに出す。",
		'zh-tw': "從對手的棄牌區選擇1張【基礎】寶可夢卡，放置於對手的備戰區。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 588090,
				tcgplayer: 595989,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card