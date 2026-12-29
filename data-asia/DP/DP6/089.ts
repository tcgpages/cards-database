import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ワープエネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690648,
				tcgplayer: 608235,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690648,
				tcgplayer: 608235,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
