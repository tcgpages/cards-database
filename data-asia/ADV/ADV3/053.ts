import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ふうせんのみ" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784373,
				tcgplayer: 613006,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784373,
				tcgplayer: 613006,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
