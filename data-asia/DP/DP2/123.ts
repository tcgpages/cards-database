import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "マルチエネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699117,
				tcgplayer: 605843,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699117 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699117 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699117,
				tcgplayer: 605843,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
