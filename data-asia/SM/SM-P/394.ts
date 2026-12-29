import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ハウ" },
	illustrator: "You Iribi",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598471,
				cardmarket: 471604,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
