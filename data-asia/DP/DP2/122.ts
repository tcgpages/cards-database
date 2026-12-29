import { Card } from "../../../interfaces"
import Set from "../DP2"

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
				cardmarket: 699116,
				tcgplayer: 605844,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699116,
				tcgplayer: 605844,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
