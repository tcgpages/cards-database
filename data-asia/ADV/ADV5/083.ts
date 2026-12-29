import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "磁気嵐" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Trainer",
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784100,
				tcgplayer: 612552,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784100 },
		},
	],
	rarity: "Uncommon",
}

export default card
