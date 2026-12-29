import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678165,
				tcgplayer: 607215,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678165,
				tcgplayer: 607215,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
