import { Card } from "../../../interfaces"
import Set from "../DP3"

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
				cardmarket: 698901,
				tcgplayer: 605902,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698901,
				tcgplayer: 605902,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
