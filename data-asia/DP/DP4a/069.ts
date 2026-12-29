import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "コール・エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698729,
				tcgplayer: 606748,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698729,
				tcgplayer: 606748,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
