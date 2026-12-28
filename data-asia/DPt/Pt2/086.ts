import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "悪エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678166,
				tcgplayer: 607208,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678166,
				tcgplayer: 607208,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
