import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アオギリ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784277 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784277 },
		},
	],
	rarity: "Rare",
}

export default card
