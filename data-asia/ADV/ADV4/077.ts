import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のワザマシン01" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784279,
				tcgplayer: 612889,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784279,
				tcgplayer: 612889,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
