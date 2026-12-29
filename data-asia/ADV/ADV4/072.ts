import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団の男" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784274,
				tcgplayer: 612886,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784274,
				tcgplayer: 612886,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
