import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "アルフの石版" },
	illustrator: "Milky Isobe",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 670064 },
		},
	],
	rarity: "Secret Rare",
}

export default card
