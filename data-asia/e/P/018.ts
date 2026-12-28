import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ひかるイマクニ?" },
	illustrator: "Imakuni?",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613731,
				cardmarket: 571204,
			},
		},
	],
	rarity: "Promo",
}

export default card
