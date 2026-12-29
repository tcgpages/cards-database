import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "アッパーエネルギー" },
	illustrator: "Ryo Ueda",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678164,
				tcgplayer: 607223,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678164,
				tcgplayer: 607223,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
