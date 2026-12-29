import { Card } from "../../../interfaces"
import Set from "../Pt3"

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
				cardmarket: 677647,
				tcgplayer: 607448,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677647 },
		},
	],
	rarity: "Uncommon",
}

export default card
