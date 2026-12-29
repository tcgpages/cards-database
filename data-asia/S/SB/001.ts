import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524845,
				tcgplayer: 596091,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
