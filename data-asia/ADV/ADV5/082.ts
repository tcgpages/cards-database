import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "低気圧" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Trainer",
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784099,
				tcgplayer: 612546,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784099 },
		},
	],
	rarity: "Uncommon",
}

export default card
