import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "特殊悪エネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669081,
				tcgplayer: 608873,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669081 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669081 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669081 },
		},
	],
	rarity: "Uncommon",
}

export default card
