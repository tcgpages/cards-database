import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ミツルの育成" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784426,
				tcgplayer: 613580,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784426,
				tcgplayer: 613580,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
