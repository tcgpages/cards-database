import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "タッチ世代交代!" },
	illustrator: "Tomokazu Komiya",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613735,
				cardmarket: 571214,
			},
		},
	],
	rarity: "Promo",
}

export default card
