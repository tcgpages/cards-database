import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ちからのかけら" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784271,
				tcgplayer: 612882,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784271,
				tcgplayer: 612882,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
