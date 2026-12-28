import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "高気圧" },
	illustrator: "Ken Ikuji",
	category: "Trainer",
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784098 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784098,
				tcgplayer: 612545,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
