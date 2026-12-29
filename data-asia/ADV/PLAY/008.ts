import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンカードファン" },
	illustrator: "Tomokazu Komiya",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613926,
				cardmarket: 570935,
			},
		},
	],
	rarity: "Promo",
}

export default card
