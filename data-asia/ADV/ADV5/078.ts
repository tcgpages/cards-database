import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "小島の横穴" },
	illustrator: "Ken Ikuji",
	category: "Trainer",
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784095,
				tcgplayer: 612551,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784095 },
		},
	],
	rarity: "Uncommon",
}

export default card
