import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のパルサー" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784273,
				tcgplayer: 612887,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784273,
				tcgplayer: 612887,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
