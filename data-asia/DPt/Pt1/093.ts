import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "レインボーエネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678696,
				tcgplayer: 607113,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678696,
				tcgplayer: 607113,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
