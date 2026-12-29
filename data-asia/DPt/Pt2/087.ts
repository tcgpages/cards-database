import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "鋼エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678167,
				tcgplayer: 648614,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678167,
				tcgplayer: 648614,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
