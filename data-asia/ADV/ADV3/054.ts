import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "まもりのかけら" },
	illustrator: "Katsura Tabata",
	category: "Trainer",
	trainerType: "Tool",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784374,
				tcgplayer: 613008,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784374,
				tcgplayer: 613008,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
