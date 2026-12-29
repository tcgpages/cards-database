import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "デュアルボール" },
	illustrator: "\"Big Mama\" Tagawa",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784268,
				tcgplayer: 612880,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784268,
				tcgplayer: 612880,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
