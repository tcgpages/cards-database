import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンセンター トウキョー" },
	illustrator: "Atsuko Ujiie",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613726,
				cardmarket: 571205,
			},
		},
	],
	rarity: "Promo",
}

export default card
