import { Card } from "../../../interfaces"
import Set from "../DP3"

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
				cardmarket: 698902,
				tcgplayer: 605937,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698902,
				tcgplayer: 605937,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
