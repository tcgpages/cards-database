import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ハウ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598097,
				cardmarket: 468454,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
