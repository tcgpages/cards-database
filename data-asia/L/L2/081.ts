import { Card } from "../../../interfaces"
import Set from "../L2"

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
			thirdParty: {
				cardmarket: 669083,
				tcgplayer: 608875,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669083 },
		},
	],
	rarity: "Secret Rare",
}

export default card
