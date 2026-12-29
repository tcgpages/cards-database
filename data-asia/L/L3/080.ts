import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "レスキューエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668865,
				tcgplayer: 608456,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668865 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668865 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668865 },
		},
	],
	rarity: "Uncommon",
}

export default card
