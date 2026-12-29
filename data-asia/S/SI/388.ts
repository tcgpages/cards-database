import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エール団の応援",
		'zh-tw': "呐喊隊的加油"
	},

	illustrator: "GOSSAN",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュからポケモンとサポート（「エール団の応援」をのぞく）を合計3枚まで選び、相手に見せて、山札にもどして切る。",
		'zh-tw': "從自己的棄牌區選擇寶可夢卡與支援者卡（「呐喊隊的加油」 除外）合計最多3張，在給對手看過後放回牌庫並重洗。"
	},

	trainerType: "Supporter",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588098,
				tcgplayer: 595998,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595999 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card