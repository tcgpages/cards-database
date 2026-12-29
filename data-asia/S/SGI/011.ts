import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564268,
				tcgplayer: 593942,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
