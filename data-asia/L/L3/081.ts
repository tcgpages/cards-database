import { Card } from "../../../interfaces"
import Set from "../L3"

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
			thirdParty: { cardmarket: 668866 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668866 },
		},
	],
	rarity: "Secret Rare",
}

export default card
