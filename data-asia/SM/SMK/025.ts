import { Card } from "../../../interfaces"
import Set from "../SMK"

const card: Card = {
	set: Set,
	name: { ja: "タケシのトレーニング" },
	illustrator: "TOKIYA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札にあるエネルギーを1枚、自分の「イシツブテ」「ゴローン」「ゴローニャ」「イワークGX」「カラカラ」「サイホーン」「サイドン」「ウソッキー」の中から1匹につける。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564799,
				tcgplayer: 596593,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
