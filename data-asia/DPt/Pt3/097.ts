import { Card } from "../../../interfaces"
import Set from "../Pt3"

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
				cardmarket: 677648,
				tcgplayer: 607470,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677648,
				tcgplayer: 607470,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
