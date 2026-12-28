import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784424,
				tcgplayer: 613567,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784424 },
		},
	],
	rarity: "Uncommon",
}

export default card
